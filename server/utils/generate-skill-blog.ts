import { skillGroups } from '../../app/data/skills'

interface ChatCompletionResponse {
  model?: string
  choices?: Array<{
    finish_reason?: string | null
    message?: {
      content?: string | Array<{ text?: string }> | null
    }
  }>
}

interface GeneratedDraft {
  title?: unknown
  excerpt?: unknown
  contentMarkdown?: unknown
}

export interface SkillBlogDraft {
  title: string
  excerpt: string
  contentMarkdown: string
  readTime: string
}

function parseMarkdownDraft(content: string): GeneratedDraft | undefined {
  const markdown = content.trim().replace(/^```(?:markdown|md)?\s*/i, '').replace(/\s*```$/, '')
  const lines = markdown.split(/\r?\n/)
  const titleIndex = lines.findIndex(line => line.trim())
  if (titleIndex < 0) return undefined

  const title = lines[titleIndex].trim().replace(/^#{1,6}\s*/, '').replace(/\*\*/g, '')
  const contentMarkdown = lines.slice(titleIndex + 1).join('\n').trim()
  const excerpt = contentMarkdown
    .split(/\n\s*\n/)
    .map(paragraph => paragraph.replace(/^\s*(?:#{1,6}\s*|>\s*|[-*]\s*)/gm, '').trim())
    .find(Boolean)

  if (!title || !excerpt || contentMarkdown.length < 300) return undefined
  return { title, excerpt, contentMarkdown }
}

const openRouterModels = [
  'google/gemma-4-31b-it:free',
  'google/gemma-4-26b-a4b-it:free',
  'nvidia/nemotron-3-ultra-550b-a55b:free',
  'z-ai/glm-5.3:free',
] as const

// Groq fallback (OpenAI-compatible). Note: llama-3.3-70b-versatile and
// llama-3.1-8b-instant were shut down for free/developer tiers in Aug 2026,
// so use Groq's current free-tier production models.
const groqModels = [
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
] as const

interface ProviderConfig {
  name: string
  endpoint: string
  apiKey: string
  models: readonly string[]
}

async function fetchProviderDraft(
  provider: ProviderConfig,
  model: string,
  skillContext: string,
  topic: string,
): Promise<{ content: string, completion: ChatCompletionResponse }> {
  const completion = await $fetch<ChatCompletionResponse>(provider.endpoint, {
    method: 'POST',
    timeout: 90_000,
    headers: {
      Authorization: `Bearer ${provider.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: {
      model,
      max_tokens: 3000,
      temperature: 0.65,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: [
            'You are a careful technical editor creating a useful educational blog article for Santosh Saha.',
            'Use the listed skills as the author’s known technical background.',
            'Do not invent personal projects, employment, years of experience, test results, or achievements.',
            'Explain technical concepts accurately and distinguish general guidance from personal experience.',
            'Write a focused article of about 600 to 850 words in clear Markdown.',
            'Return only a JSON object with string fields: title, excerpt, contentMarkdown.',
            'The contentMarkdown field must contain the complete article and must not repeat the title as an H1.',
          ].join(' '),
        },
        {
          role: 'user',
          content: [
            `Known skills:\n${skillContext}`,
            topic ? `Requested topic: ${topic}` : 'Choose one specific, useful topic based on these skills.',
          ].join('\n\n'),
        },
      ],
    },
  })

  const responseContent = completion.choices?.[0]?.message?.content
  const content = typeof responseContent === 'string'
    ? responseContent.trim()
    : Array.isArray(responseContent)
      ? responseContent.map(part => part.text ?? '').join('\n').trim()
      : ''

  return { content, completion }
}

function draftFromContent(content: string, providerName: string): SkillBlogDraft {
  let generated: GeneratedDraft
  try {
    const jsonContent = content.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
    generated = JSON.parse(jsonContent) as GeneratedDraft
  } catch {
    const markdownDraft = parseMarkdownDraft(content)
    if (!markdownDraft) {
      throw createError({ statusCode: 502, statusMessage: `${providerName} returned neither valid JSON nor a complete Markdown article.` })
    }
    generated = markdownDraft
  }

  if (
    typeof generated.title !== 'string'
    || typeof generated.excerpt !== 'string'
    || typeof generated.contentMarkdown !== 'string'
    || !generated.title.trim()
    || !generated.excerpt.trim()
    || generated.contentMarkdown.trim().length < 300
  ) {
    throw createError({ statusCode: 502, statusMessage: `${providerName} returned an incomplete article.` })
  }

  const contentMarkdown = generated.contentMarkdown.trim().slice(0, 24000)
  const wordCount = contentMarkdown.split(/\s+/).length

  return {
    title: generated.title.trim().slice(0, 160),
    excerpt: generated.excerpt.trim().slice(0, 360),
    contentMarkdown,
    readTime: `${Math.max(1, Math.ceil(wordCount / 200))} min`,
  }
}

function errorStatus(error: unknown): number | undefined {
  const upstream = error as { statusCode?: number; response?: { status?: number } } | undefined
  return upstream?.response?.status ?? upstream?.statusCode
}

export async function generateSkillBlogDraft(apiKey: string, topic = '', groqApiKey = ''): Promise<SkillBlogDraft> {
  const skillContext = skillGroups
    .map(group => `${group.title}: ${group.skills.map(skill => skill.label).join(', ')}`)
    .join('\n')

  const providers: ProviderConfig[] = []
  if (apiKey) {
    providers.push({
      name: 'OpenRouter',
      endpoint: 'https://openrouter.ai/api/v1/chat/completions',
      apiKey,
      models: openRouterModels,
    })
  }
  if (groqApiKey) {
    providers.push({
      name: 'Groq',
      endpoint: 'https://api.groq.com/openai/v1/chat/completions',
      apiKey: groqApiKey,
      models: groqModels,
    })
  }

  const failures: string[] = []
  for (const provider of providers) {
    let providerError: unknown
    for (const model of provider.models) {
      try {
        for (let attempt = 0; attempt < 2; attempt++) {
          const { content, completion } = await fetchProviderDraft(provider, model, skillContext, topic)

          if (!content || !completion) {
            const modelName = completion?.model ? ` from ${completion.model}` : ''
            const finishReason = completion?.choices?.[0]?.finish_reason
            const finishDetails = finishReason ? ` (${finishReason})` : ''
            throw createError({
              statusCode: 502,
              statusMessage: `${provider.name} returned no article text${modelName}${finishDetails} after a retry. Try again shortly.`,
            })
          }

          return draftFromContent(content, provider.name)
        }
      } catch (error) {
        providerError = error
        const statusCode = errorStatus(error)
        if (statusCode === 401 || statusCode === 403) break
        // 429 / 5xx / parse failures: try the next model, then the next provider.
        continue
      }
    }
    const statusCode = errorStatus(providerError)
    failures.push(
      statusCode === 401 || statusCode === 403
        ? `${provider.name} rejected the configured key (HTTP ${statusCode})`
        : statusCode === 429
          ? `${provider.name} is rate-limited (HTTP 429)`
          : `${provider.name} failed${statusCode ? ` (HTTP ${statusCode})` : ''}`,
    )
  }

  const allRateLimited = failures.length > 0 && failures.every(failure => failure.includes('rate-limited'))
  throw createError({
    statusCode: allRateLimited ? 429 : 502,
    statusMessage: failures.length
      ? `Blog generation failed: ${failures.join('; ')}. Try again later.`
      : 'No blog generation provider is configured.',
  })
}
