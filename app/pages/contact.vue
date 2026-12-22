<template>
  <div class="mx-auto w-full max-w-6xl px-6 py-16 text-white sm:px-10">
    <SectionHeading
      eyebrow="Contact"
      title="Let's build something"
      accent="great"
      subtitle="Have a project in mind, a role to fill, or just want to say hello? My inbox is open — I usually reply within 24 hours."
    />

    <div class="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
      <Reveal>
        <div class="flex h-full flex-col gap-5">
          <a
            v-for="item in contactItems"
            :key="item.label"
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            class="glass group flex items-center gap-4 rounded-3xl p-5 transition duration-300 hover:-translate-y-0.5 hover:border-sky-300/30"
          >
            <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/25 to-fuchsia-500/25 ring-1 ring-white/10">
              <component :is="item.icon" class="h-6 w-6 text-sky-200" />
            </span>
            <span>
              <span class="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{{ item.label }}</span>
              <span class="mt-0.5 block text-sm font-medium text-slate-100 group-hover:text-white">{{ item.value }}</span>
            </span>
          </a>
          <div class="glass flex items-center gap-3 rounded-3xl p-5 text-sm text-slate-300">
            <span class="pulse-dot h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
            Currently open to freelance projects and full-time opportunities.
          </div>
        </div>
      </Reveal>

      <Reveal :delay="120">
        <form class="glass gradient-border relative rounded-[1.75rem] p-7 sm:p-8" @submit.prevent="submitForm">
          <div class="space-y-5">
            <div>
              <label for="name" class="mb-2 block text-sm font-medium text-slate-200">Your name</label>
              <input id="name" v-model="form.name" type="text" placeholder="John Doe" autocomplete="name" class="field" required />
            </div>
            <div>
              <label for="email" class="mb-2 block text-sm font-medium text-slate-200">Your email</label>
              <input id="email" v-model="form.email" type="email" placeholder="john@example.com" autocomplete="email" class="field" required />
            </div>
            <div>
              <label for="message" class="mb-2 block text-sm font-medium text-slate-200">Message</label>
              <textarea id="message" v-model="form.message" rows="5" placeholder="Tell me about your project…" class="field resize-y" required />
            </div>

            <p v-if="status" role="status" class="rounded-xl px-4 py-3 text-sm"
               :class="status.ok ? 'border border-emerald-300/25 bg-emerald-400/10 text-emerald-200' : 'border border-rose-300/25 bg-rose-400/10 text-rose-200'">
              {{ status.text }}
            </p>

            <button type="submit" class="btn-primary w-full justify-center !py-3.5 disabled:cursor-not-allowed disabled:opacity-60" :disabled="sending">
              <PaperAirplaneIcon class="h-4 w-4" />
              {{ sending ? 'Sending…' : 'Send message' }}
            </button>
          </div>
        </form>
      </Reveal>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import emailjs from 'emailjs-com'
import { useHead, useRoute, useRuntimeConfig } from '#imports'
import { EnvelopeIcon, MapPinIcon, PaperAirplaneIcon, PhoneIcon } from '@heroicons/vue/24/outline'
import Reveal from '~/components/Reveal.vue'
import SectionHeading from '~/components/SectionHeading.vue'

useHead({ title: 'Contact Me' })

const contactItems = [
  { label: 'Email', value: 'santoshsaha2003@gmail.com', href: 'mailto:santoshsaha2003@gmail.com', icon: EnvelopeIcon, external: false },
  { label: 'Phone', value: '+8801874926802', href: 'tel:+8801874926802', icon: PhoneIcon, external: false },
  { label: 'Location', value: 'Sylhet, Bangladesh', href: 'https://www.google.com/maps/search/Sylhet,+Bangladesh', icon: MapPinIcon, external: true },
]

const route = useRoute()
const form = reactive({
  name: '',
  email: '',
  // Arriving via the navbar "Hire me" button pre-fills the message so
  // a potential client can just add their project details and send.
  message: route.query.intent === 'hire'
    ? 'Hi Santosh, I would like to hire you for a project. Here are the details: '
    : '',
})
const sending = ref(false)
const status = ref<{ ok: boolean; text: string } | null>(null)

const submitForm = () => {
  if (!form.name || !form.email || !form.message) {
    status.value = { ok: false, text: 'Please fill in all fields.' }
    return
  }
  const templateParams = {
    user_name: form.name,
    user_email: form.email,
    message: form.message,
  }
  const config = useRuntimeConfig().public
  sending.value = true
  status.value = null

  emailjs.send(
    config.EMAILJS_SERVICE_ID as string,
    config.EMAILJS_TEMPLATE_ID as string,
    templateParams,
    config.EMAILJS_PUBLIC_KEY as string,
  ).then(() => {
    status.value = { ok: true, text: 'Message sent successfully! I will get back to you soon.' }
    form.name = ''
    form.email = ''
    form.message = ''
  }).catch((error) => {
    console.error('EmailJS Error:', error)
    status.value = { ok: false, text: 'Failed to send message. Please try again later.' }
  }).finally(() => {
    sending.value = false
  })
}
</script>
