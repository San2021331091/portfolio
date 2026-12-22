<template>
  <section ref="root" aria-label="Highlights" class="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10">
    <div class="glass gradient-border grid grid-cols-2 gap-px overflow-hidden rounded-3xl lg:grid-cols-4">
      <div v-for="stat in stats" :key="stat.label" class="bg-white/[0.02] px-6 py-8 text-center">
        <p class="font-display text-4xl font-bold sm:text-5xl">
          <span class="gradient-text">{{ display(stat) }}</span>
        </p>
        <p class="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">{{ stat.label }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { skillGroups } from '~/data/skills'

const techCount = computed(() => new Set(skillGroups.flatMap(g => g.skills.map(s => s.label))).size)

const stats = computed(() => [
  { value: 27, suffix: '+', label: 'Projects shipped' },
  { value: techCount.value, suffix: '+', label: 'Technologies' },
  { value: skillGroups.length, suffix: '', label: 'Skill domains' },
  { value: 3, suffix: '', label: 'Platforms — web, Android, iOS' },
])

const progress = ref(0)
const root = ref<HTMLElement | null>(null)
let io: IntersectionObserver | null = null
let raf = 0

function display(stat: { value: number; suffix: string }) {
  return `${Math.round(stat.value * progress.value)}${stat.suffix}`
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    progress.value = 1
    return
  }
  io = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    io?.disconnect()
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 1600)
      progress.value = 1 - Math.pow(1 - t, 3)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
  }, { threshold: 0.35 })
  if (root.value) io.observe(root.value)
})
onBeforeUnmount(() => { io?.disconnect(); cancelAnimationFrame(raf) })
</script>
