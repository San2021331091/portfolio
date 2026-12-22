<template>
  <section class="relative isolate overflow-hidden">
    <!-- Real-time Three.js particle sphere / shards backdrop -->
    <div class="absolute inset-0 -z-10 opacity-80 [mask-image:radial-gradient(ellipse_75%_80%_at_68%_42%,black_35%,transparent_78%)]">
      <ThreeHero />
    </div>
    <div class="pointer-events-none absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" aria-hidden="true" />
    <div class="pointer-events-none absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-fuchsia-500/12 blur-3xl" aria-hidden="true" />

    <div class="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pb-20 pt-14 sm:px-10 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:px-12 lg:py-16">
      <div class="hero-copy relative z-10">
        <div class="glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-slate-200">
          <span class="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
          Open to opportunities · Sylhet, Bangladesh
        </div>

        <p class="eyebrow">Full-stack app &amp; web developer</p>
        <h1 class="mt-4 max-w-3xl text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
          Hi, I'm
          <span class="hero-name">
            <span v-for="(word, wi) in nameParts" :key="wi" class="hero-name-word">
              <span
                v-for="letter in word"
                :key="letter.index"
                class="hero-name-letter"
                :class="{ 'is-visible': letter.index <= currentLetter }"
                :style="{ '--n': letter.index }"
              >{{ letter.char }}</span>
            </span>
          </span>
        </h1>
        <p class="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
          I build modern mobile apps, web platforms and AI products — from Flutter and React Native
          to Nuxt, NestJS and machine learning — turning ideas into polished, real-world experiences.
        </p>

        <div class="mt-9 flex flex-wrap items-center gap-3">
          <NuxtLink to="/myprojects" class="btn-primary">
            Explore my work <ArrowUpRightIcon class="h-4 w-4" />
          </NuxtLink>
          <NuxtLink to="/contact" class="btn-ghost">Get in touch</NuxtLink>
        </div>

        <div class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
          <a href="https://github.com/San2021331091" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 transition hover:text-white">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="" class="h-5 w-5 invert" /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/santosh-saha-02685542a/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 transition hover:text-white">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="" class="h-5 w-5" /> LinkedIn
          </a>
          <a href="https://www.facebook.com/santosh.saha.146257" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 transition hover:text-white">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" alt="" class="h-5 w-5" /> Facebook
          </a>
        </div>
      </div>

      <div class="hero-portrait relative mx-auto w-full max-w-[400px]">
        <TiltCard :max="7">
          <div class="gradient-border relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-slate-900 shadow-2xl shadow-indigo-950/60">
            <img
              src="https://i.postimg.cc/wjFVvKSM/img.jpg"
              alt="Santosh Saha"
              class="h-full w-full object-cover object-center"
              fetchpriority="high"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#05070f]/85 via-transparent to-transparent" />
            <div class="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <p class="font-display text-lg font-semibold text-white">Santosh Saha</p>
                <p class="mt-0.5 text-sm text-slate-300">Developer &amp; creative thinker</p>
              </div>
              <SparklesIcon class="mb-1 h-5 w-5 shrink-0 text-fuchsia-300" />
            </div>
          </div>
        </TiltCard>

        <div class="glass floaty absolute -left-4 top-8 hidden items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl shadow-black/30 sm:flex" aria-hidden="true">
          <DevicePhoneMobileIcon class="h-6 w-6 text-sky-300" />
          <div class="text-xs leading-tight">
            <p class="font-semibold text-white">Mobile Apps</p>
            <p class="text-slate-400">Flutter · React Native</p>
          </div>
        </div>
        <div class="glass floaty-slow absolute -right-3 bottom-16 hidden items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl shadow-black/30 sm:flex" aria-hidden="true">
          <CpuChipIcon class="h-6 w-6 text-fuchsia-300" />
          <div class="text-xs leading-tight">
            <p class="font-semibold text-white">AI Products</p>
            <p class="text-slate-400">ML · LLM · RAG</p>
          </div>
        </div>
      </div>
    </div>

    <div class="relative flex justify-center pb-10" aria-hidden="true">
      <div class="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
        <span class="scroll-dot h-2 w-1.5 rounded-full bg-slate-300" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import {
  ArrowTopRightOnSquareIcon, ArrowUpRightIcon, CodeBracketIcon,
  CpuChipIcon, DevicePhoneMobileIcon, SparklesIcon,
} from '@heroicons/vue/24/outline'
import ThreeHero from '~/components/ThreeHero.client.vue'
import TiltCard from '~/components/TiltCard.vue'

const nameWords = ['Santosh', 'Saha.']
let counter = 0
const nameParts = nameWords.map(word => word.split('').map(char => ({ char, index: counter++ })))
const totalLetters = counter
const currentLetter = ref(-1)

const STEP_MS = 150
const HOLD_TICKS = 12
let timer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    currentLetter.value = totalLetters - 1
    return
  }
  let step = -1
  timer = setInterval(() => {
    step++
    if (step < totalLetters) currentLetter.value = step
    else if (step >= totalLetters + HOLD_TICKS) { currentLetter.value = -1; step = -1 }
  }, STEP_MS)
})
onBeforeUnmount(() => { if (timer) clearInterval(timer) })
</script>

<style scoped>
.hero-copy { animation: reveal-up 750ms cubic-bezier(.2,.8,.2,1) both; }
.hero-portrait { animation: reveal-up 900ms 140ms cubic-bezier(.2,.8,.2,1) both; }
.hero-name-word { display: inline-block; white-space: nowrap; }
.hero-name-word + .hero-name-word { margin-left: 0.25em; }
.hero-name-letter {
  display: inline-block; opacity: 0; transform: translateY(0.35em) rotateX(60deg);
  transition: opacity .3s ease-in-out, transform .35s cubic-bezier(.2,.8,.2,1);
  color: transparent;
  background: linear-gradient(110deg, #7dd3fc, #818cf8 35%, #e879f9 65%, #7dd3fc);
  background-size: 280% 100%;
  background-clip: text; -webkit-background-clip: text;
  animation: name-gradient 3.4s ease-in-out infinite alternate;
  animation-delay: calc(var(--n) * -0.15s);
}
.hero-name-letter.is-visible { opacity: 1; transform: none; }
@keyframes name-gradient { from { background-position: 0% 50%; } to { background-position: 100% 50%; } }
@keyframes reveal-up { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
.scroll-dot { animation: scroll-dot 2s ease-in-out infinite; }
@keyframes scroll-dot { 0% { transform: translateY(0); opacity: 1; } 70% { transform: translateY(14px); opacity: 0; } 100% { transform: translateY(0); opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .hero-copy, .hero-portrait, .hero-name-letter, .scroll-dot { animation: none; transition: none; }
}
</style>
