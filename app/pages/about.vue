<template>
  <div class="mx-auto w-full max-w-7xl px-6 py-16 text-white sm:px-10 lg:px-12">
    <SectionHeading
      eyebrow="About me"
      title="Developer,"
      accent="builder, problem solver"
      subtitle="I'm a web and app developer studying Computer Science and Engineering at Shahjalal University of Science and Technology (SUST), actively building modern web and mobile applications across a wide frontend and backend stack."
    />

    <div class="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
      <!-- Education timeline -->
      <Reveal>
        <section aria-label="Education" class="glass h-full rounded-[1.75rem] p-7 sm:p-8">
          <h2 class="flex items-center gap-2.5 font-display text-xl font-semibold">
            <AcademicCapIcon class="h-6 w-6 text-sky-300" /> Education
          </h2>
          <ol class="relative mt-8 space-y-9 border-l border-white/10 pl-7">
            <li v-for="item in education" :key="item.title" class="relative">
              <span class="absolute -left-[2.05rem] top-1 grid h-4 w-4 place-items-center">
                <span class="h-3 w-3 rounded-full bg-gradient-to-br from-sky-400 to-fuchsia-500 shadow-[0_0_14px_rgb(129_140_248/70%)]" />
              </span>
              <p class="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">{{ item.period }}</p>
              <h3 class="mt-1.5 font-display text-base font-semibold">{{ item.title }}</h3>
              <p class="mt-1 text-sm leading-6 text-slate-400">{{ item.detail }}</p>
            </li>
          </ol>
          <a
            href="https://drive.google.com/file/d/1ZSiO9Zp_MSwBaxs37KIl8iKvXjMCM5vG/view?usp=drivesdk"
            target="_blank" rel="noopener noreferrer"
            class="btn-primary mt-10"
          >
            <ArrowDownTrayIcon class="h-4 w-4" /> Download my CV
          </a>
        </section>
      </Reveal>

      <!-- What I do -->
      <div class="grid gap-5 sm:grid-cols-2">
        <Reveal v-for="(card, i) in focus" :key="card.title" :delay="i * 100">
          <TiltCard :max="6" class="h-full">
            <article class="glass h-full rounded-[1.75rem] p-7 transition-colors duration-300 hover:border-indigo-300/30">
              <div class="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/25 to-fuchsia-500/25 ring-1 ring-white/10">
                <component :is="card.icon" class="h-6 w-6 text-sky-200" />
              </div>
              <h3 class="mt-5 font-display text-lg font-semibold">{{ card.title }}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-400">{{ card.detail }}</p>
            </article>
          </TiltCard>
        </Reveal>
      </div>
    </div>

    <!-- Experience -->
    <section class="pt-24" aria-label="Experience">
      <SectionHeading eyebrow="Career" title="Internship" accent="Experience" subtitle="Remote internship experience across data science, Generative AI, full-stack development and machine learning." />
      <div class="grid gap-5 sm:grid-cols-2">
        <Reveal v-for="(job, i) in experience" :key="`${job.company}-${job.role}`" :delay="i * 100">
          <article class="glass h-full rounded-[1.75rem] p-7 transition-colors duration-300 hover:border-indigo-300/30">
            <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
              <BriefcaseIcon class="h-4 w-4" /> {{ job.period }}
            </p>
            <h3 class="mt-3 font-display text-lg font-semibold">{{ job.role }}</h3>
            <p class="mt-1 text-sm font-semibold text-fuchsia-300">{{ job.company }} · Remote</p>
            <p class="mt-3 text-sm leading-6 text-slate-400">{{ job.detail }}</p>
          </article>
        </Reveal>
      </div>

      <Reveal>
        <div class="glass mt-6 rounded-[1.75rem] p-7 sm:p-8">
          <h3 class="flex items-center gap-2.5 font-display text-xl font-semibold">
            <TrophyIcon class="h-6 w-6 text-amber-300" /> Achievements
          </h3>
          <ul class="mt-5 grid gap-4 text-sm leading-6 text-slate-300 md:grid-cols-2">
            <li><strong class="text-white">Grade A+ (Distinction with High Honors)</strong> — Datheon Python + Generative AI &amp; LangChain Internship Academic Audit Cleared &amp; Certified, Composite Performance Rating <strong class="text-white">9.7/10.0</strong>.</li>
            <li><strong class="text-white">500+ problems solved</strong> on Codeforces, CodeChef, LeetCode and SPOJ using C++, Java, Kotlin, Dart and C#.</li>
          </ul>
        </div>
      </Reveal>
    </section>

    <!-- Skills -->
    <section class="pt-24" aria-label="Skills">
      <SectionHeading eyebrow="Toolbox" title="My" accent="Skills" subtitle="Languages, frameworks and tools I use to ship real products." />
      <div v-for="group in skillGroups" :key="group.title" class="mb-14">
        <Reveal>
          <h3 class="mb-6 text-center font-display text-xl font-bold" :class="group.headingClass">{{ group.title }}</h3>
        </Reveal>
        <div class="mx-auto grid max-w-6xl grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          <Reveal v-for="(skill, index) in group.skills" :key="`${skill.label}-${index}`" :delay="(index % 5) * 70">
            <SkillCard :label="skill.label" :logo="skill.logo" />
          </Reveal>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import {
  AcademicCapIcon, ArrowDownTrayIcon, BriefcaseIcon, CpuChipIcon,
  DevicePhoneMobileIcon, GlobeAltIcon, ServerStackIcon, TrophyIcon,
} from '@heroicons/vue/24/outline'
import Reveal from '~/components/Reveal.vue'
import SectionHeading from '~/components/SectionHeading.vue'
import SkillCard from '~/components/SkillCard.vue'
import TiltCard from '~/components/TiltCard.vue'
import { skillGroups } from '~/data/skills'

useHead({ title: 'About Me' })

const education = [
  {
    period: '2023 — Expected 2027',
    title: 'B.Sc. in Computer Science & Engineering',
    detail: 'Shahjalal University of Science and Technology (SUST), Sylhet.',
  },
  {
    period: '2021',
    title: 'HSC — GPA 5.00',
    detail: 'St. Gregory High School and College.',
  },
]

const experience = [
  {
    period: 'Dec 2026 — Present',
    role: 'Data Science and Analytics Intern',
    company: 'Logicveda Technologies',
    detail: 'Applying Python, statistical analysis and machine-learning workflows to practical data problems.',
  },
  {
    period: 'Nov 2026 — Dec 2026',
    role: 'Python & Generative AI Intern (LangChain)',
    company: 'Datheon',
    detail: 'Built DocuMind RAG document workspace, DocuSchema structured extraction, a tool-calling research agent and AuroraBot streaming RAG chat with Python, LangChain, LLMs and FastAPI.',
  },
  {
    period: 'Nov 2026 — Dec 2026',
    role: 'Full Stack Web Development Intern',
    company: 'Datheon',
    detail: 'Built full-stack web application deliverables with APIs, modular documentation and real-world integrations, published through GitHub.',
  },
  {
    period: 'Oct 2026 — Nov 2026',
    role: 'Machine Learning Intern',
    company: 'CodeAlpha',
    detail: 'Hands-on machine-learning model development, data preprocessing, model evaluation and integrating ML models with web/app interfaces using Python, PyTorch, scikit-learn and FastAPI.',
  },
]

const focus = [
  { icon: DevicePhoneMobileIcon, title: 'Mobile Apps', detail: 'Cross-platform Android & iOS apps with Flutter and React Native, from UI to Play Store release.' },
  { icon: GlobeAltIcon, title: 'Web Platforms', detail: 'Fast, modern web apps with Vue, Nuxt, React and Next.js — responsive, accessible and SEO-friendly.' },
  { icon: ServerStackIcon, title: 'Backend & APIs', detail: 'Scalable services with NestJS, Express, Fastify, FastAPI, Go Fiber and PostgreSQL, containerised with Docker.' },
  { icon: CpuChipIcon, title: 'AI & Machine Learning', detail: 'ML models, LLM features and RAG systems with Python, PyTorch, FastAPI and LangChain.' },
]
</script>
