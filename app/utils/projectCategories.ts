import type { Project } from '~/types/projects'

export type ProjectCategory = 'app' | 'website' | 'machine-learning'

export const PROJECT_CATEGORIES: { id: ProjectCategory, label: string, shortLabel: string }[] = [
  { id: 'app', label: 'Apps', shortLabel: 'App' },
  { id: 'website', label: 'Websites', shortLabel: 'Website' },
  { id: 'machine-learning', label: 'Machine Learning', shortLabel: 'ML / AI' },
]

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  'app': 'App',
  'website': 'Website',
  'machine-learning': 'Machine Learning',
}

/**
 * Hand-checked categories for the projects already in the portfolio panel.
 * A project can belong to more than one category (e.g. an ML-powered app,
 * or a machine-learning system with a web interface). Projects added to the
 * panel later are classified automatically by the keyword rules below.
 */
const KNOWN_CATEGORIES: Record<number, ProjectCategory[]> = {
  1: ['app'], // Cadillacs and Dinosaurs (game)
  2: ['app'], // Smart Cart
  7: ['app'], // POFFEE
  10: ['app'], // Moffee
  12: ['website'], // EduConnect
  13: ['app'], // Voxa
  14: ['app'], // Elavo
  22: ['website'], // Live TV Channels Website
  23: ['app'], // Waylo
  24: ['app', 'machine-learning'], // OrganiBot
  25: ['app'], // LinkUp
  26: ['app'], // Limee
  27: ['app'], // Spozfy
  28: ['website', 'machine-learning'], // CreditAlpha
  29: ['website', 'machine-learning'], // VocalSense AI
  30: ['website', 'machine-learning'], // InkLab
  31: ['app', 'machine-learning'], // CodeAlpha Disease Prediction
  32: ['website', 'machine-learning'], // NatureGen
  33: ['app'], // Jungle Runner
  34: ['app'], // Nexo
  35: ['website'], // Edu-Pilot
  36: ['app', 'machine-learning'], // Qynora
  37: ['machine-learning'], // DocuSchema AI
  38: ['machine-learning'], // DocuMind
  39: ['machine-learning'], // Tool-Calling Research Agent
  40: ['website', 'machine-learning'], // AuroraBot
  41: ['app'], // Temple Escape: Lost Relic
  42: ['app'], // Fruit Market - JavaFX Desktop App
  43: ['website'], // Journal Management System
}

const APP_TECH = [
  'flutter', 'react native', 'kotlin', 'android', 'capacitor', 'expo',
  'flame', 'dart', 'getx', 'riverpod', 'swift', 'ios', 'unity',
]
const WEBSITE_TECH = [
  'next.js', 'nuxt', 'vue', 'angular', 'svelte', 'ejs', 'html', 'shadcn',
  'daisyui', 'hls.js', 'jquery', 'streamlit', 'adminjs', 'tailwind css',
  'react', 'redux',
]
const ML_TECH = [
  'pytorch', 'scikit', 'tensorflow', 'keras', 'langchain', 'rag', 'llm',
  'generative ai', 'hugging face', 'machine learning', 'deep learning',
  'gemini', 'openai', 'ai agent', 'emnist', 'librosa',
]

const APP_TEXT = /\b(mobile app|android app|mobile application|android-based|android mobile|mobile game|endless runner|arcade game)\b/
const WEBSITE_TEXT = /\b(website|web platform|web application|web-based|web interface|online educational platform|web app)\b/
const ML_TEXT = /\b(machine[- ]learning|deep learning|neural|rag|llm|chatbot|recognition system|prediction system|credit scoring|generative ai|ai agent)\b/

export function getProjectCategories(project: Project): ProjectCategory[] {
  if (project.id != null && KNOWN_CATEGORIES[project.id]) {
    return KNOWN_CATEGORIES[project.id]!
  }

  const techs = (project.technologies ?? []).map(t => t.toLowerCase())
  const text = `${project.title} ${project.description}`.toLowerCase()
  const hasTech = (list: string[]) =>
    list.some(keyword => techs.some(tech => tech.includes(keyword)))

  const categories: ProjectCategory[] = []
  // "React" alone means web; "React Native" is an app, so exclude it there.
  const webTechs = techs.filter(t => !t.includes('react native'))
  const hasWebTech = WEBSITE_TECH.some(keyword =>
    webTechs.some(tech => tech.includes(keyword) && !tech.includes('nativewind')),
  )

  if (hasTech(APP_TECH) || APP_TEXT.test(text)) categories.push('app')
  if (hasWebTech || WEBSITE_TEXT.test(text)) categories.push('website')
  if (hasTech(ML_TECH) || ML_TEXT.test(text)) categories.push('machine-learning')

  // Everything in the portfolio is at least one of these; default to website
  // so a future project never disappears from every filter.
  return categories.length ? categories : ['website']
}

/** Search words that should act as a category filter when typed exactly. */
export const CATEGORY_SEARCH_ALIASES: Record<string, ProjectCategory> = {
  'app': 'app',
  'apps': 'app',
  'mobile': 'app',
  'mobile app': 'app',
  'android': 'app',
  'game': 'app',
  'games': 'app',
  'website': 'website',
  'websites': 'website',
  'web': 'website',
  'web app': 'website',
  'machine learning': 'machine-learning',
  'ml': 'machine-learning',
  'ai': 'machine-learning',
  'deep learning': 'machine-learning',
}
