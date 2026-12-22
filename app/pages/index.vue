<template>
  <div>
    <Herosections />

    <div class="home-body">
      <SkillsMarquee />
      <StatsBar />

      <!-- What I do -->
      <section class="mx-auto w-full max-w-7xl px-6 py-16 text-white sm:px-10 lg:px-12">
        <SectionHeading
          eyebrow="What I do"
          title="Building"
          accent="digital products"
          subtitle="From the first sketch to a launched product — apps, websites and intelligent systems, crafted end to end."
        />
        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Reveal v-for="(service, index) in services" :key="service.title" :delay="index * 120">
            <article class="service-card glass gradient-border group h-full rounded-3xl p-7">
              <div
                class="mb-5 grid h-14 w-14 place-items-center rounded-2xl shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                :class="service.iconClass"
              >
                <component :is="service.icon" class="h-7 w-7 text-white" />
              </div>
              <h3 class="font-display text-xl font-semibold">{{ service.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-400">{{ service.description }}</p>
              <ul class="mt-5 flex flex-wrap gap-1.5">
                <li
                  v-for="tag in service.tags"
                  :key="tag"
                  class="rounded-full border border-violet-300/20 bg-violet-400/10 px-2.5 py-1 text-[11px] font-medium text-violet-100/90"
                >
                  {{ tag }}
                </li>
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <Featuredprojects title="Featured Projects" />
      <Latestblogs title="Latest Blogs" />

      <section class="mx-auto w-full max-w-7xl px-6 pb-24 pt-4 sm:px-10 lg:px-12">
        <Reveal>
          <div class="glass gradient-border relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12">
            <div class="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" aria-hidden="true" />
            <div class="pointer-events-none absolute -bottom-28 right-0 h-56 w-56 rounded-full bg-fuchsia-500/15 blur-3xl" aria-hidden="true" />
            <p class="eyebrow justify-center">Let's work together</p>
            <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
              Have an idea? Let's build something <span class="gradient-text">extraordinary</span>.
            </h2>
            <p class="mx-auto mt-4 max-w-xl text-slate-400">
              From mobile apps to AI-powered platforms, I can help take your product from concept to launch.
            </p>
            <div class="mt-8 flex flex-wrap justify-center gap-3">
              <NuxtLink to="/contact" class="btn-primary">Start a conversation</NuxtLink>
              <NuxtLink to="/about" class="btn-ghost">More about me</NuxtLink>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import {
  CpuChipIcon, DevicePhoneMobileIcon, GlobeAltIcon,
} from '@heroicons/vue/24/outline'
import Featuredprojects from '~/components/featuredprojects.vue'
import Herosections from '~/components/herosections.vue'
import Latestblogs from '~/components/latestblogs.vue'
import Reveal from '~/components/Reveal.vue'
import SectionHeading from '~/components/SectionHeading.vue'
import SkillsMarquee from '~/components/SkillsMarquee.vue'
import StatsBar from '~/components/StatsBar.vue'

useHead({ title: 'Home' })

const services = [
  {
    title: 'Mobile Apps',
    description: 'Fast, polished Android and cross-platform apps with real-time features, payments, ads and offline-first data.',
    tags: ['Flutter', 'React Native', 'Kotlin', 'Firebase'],
    icon: DevicePhoneMobileIcon,
    iconClass: 'bg-gradient-to-br from-sky-400 to-indigo-600 shadow-sky-500/30',
  },
  {
    title: 'Websites & Platforms',
    description: 'Modern, animated web experiences and full-stack platforms — dashboards, streaming, e-learning and admin systems.',
    tags: ['Next.js', 'Nuxt', 'NestJS', 'PostgreSQL'],
    icon: GlobeAltIcon,
    iconClass: 'bg-gradient-to-br from-indigo-500 to-violet-600 shadow-indigo-500/30',
  },
  {
    title: 'Machine Learning & AI',
    description: 'Practical ML and LLM products — prediction systems, document intelligence, RAG chatbots and AI agents.',
    tags: ['PyTorch', 'scikit-learn', 'LangChain', 'FastAPI'],
    icon: CpuChipIcon,
    iconClass: 'bg-gradient-to-br from-fuchsia-500 to-purple-700 shadow-fuchsia-500/30',
  },
]
</script>

<style scoped>
/* Continue the hero's purple universe down the rest of the homepage. */
.home-body {
  position: relative;
  background:
    radial-gradient(ellipse 54rem 30rem at 8% 4%, rgba(99, 102, 241, 0.16), transparent 62%),
    radial-gradient(ellipse 48rem 28rem at 94% 34%, rgba(168, 85, 247, 0.13), transparent 62%),
    radial-gradient(ellipse 52rem 30rem at 50% 96%, rgba(79, 70, 229, 0.14), transparent 62%),
    linear-gradient(180deg, #0b0f2e 0%, #070a1c 38%, #05070f 100%);
}

.service-card {
  transition: transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1), border-color 450ms;
}

.service-card:hover {
  transform: translateY(-8px);
  border-color: rgba(196, 181, 253, 0.4);
}

@media (prefers-reduced-motion: reduce) {
  .service-card {
    transition: none;
  }
  .service-card:hover {
    transform: none;
  }
}
</style>
