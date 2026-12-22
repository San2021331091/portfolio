<template>
  <div class="mx-auto w-full max-w-7xl px-6 py-16 text-white sm:px-10 lg:px-12">
    <SectionHeading
      eyebrow="Showcase"
      title="My"
      accent="Projects"
      subtitle="Real-world applications across full-stack web, mobile and AI — built to solve problems and deliver great user experiences."
    />

    <Reveal>
      <div class="mb-10 flex flex-col items-center gap-5">
        <label class="glass flex w-full max-w-md items-center gap-3 rounded-full px-5 py-3">
          <MagnifyingGlassIcon class="h-5 w-5 shrink-0 text-slate-400" />
          <span class="sr-only">Search projects</span>
          <input
            v-model="query"
            type="search"
            placeholder="Search projects or technologies…"
            class="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
          />
        </label>
        <div v-if="topTechs.length" class="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by technology">
          <button
            v-for="tech in ['All', ...topTechs]"
            :key="tech"
            class="rounded-full px-4 py-1.5 text-xs font-semibold transition duration-300"
            :class="activeTech === tech
              ? 'bg-gradient-to-r from-sky-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/30'
              : 'glass text-slate-300 hover:text-white'"
            :aria-pressed="activeTech === tech"
            @click="activeTech = tech"
          >{{ tech }}</button>
        </div>
      </div>
    </Reveal>

    <div v-if="loading" class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading projects">
      <div v-for="n in 6" :key="n" class="glass overflow-hidden rounded-3xl">
        <div class="skeleton aspect-video" />
        <div class="space-y-3 p-6">
          <div class="skeleton h-5 w-2/3 rounded" />
          <div class="skeleton h-4 w-full rounded" />
          <div class="skeleton h-4 w-4/5 rounded" />
        </div>
      </div>
    </div>
    <p v-else-if="error" role="alert" class="glass mx-auto max-w-md rounded-2xl px-6 py-5 text-center text-sm text-rose-200">
      Failed to load projects. Please try again later.
    </p>
    <template v-else>
      <p class="mb-6 text-center text-sm text-slate-500" role="status">
        Showing {{ filtered.length }} of {{ projects.length }} projects
      </p>
      <Projects v-if="filtered.length" :projects="filtered" />
      <p v-else class="py-16 text-center text-slate-400">No projects match your search.</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import { computed, onMounted, ref } from 'vue'
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
import type { Project } from '~/types/projects'
import Projects from '~/components/projects.vue'
import Reveal from '~/components/Reveal.vue'
import SectionHeading from '~/components/SectionHeading.vue'

useHead({ title: 'My Projects' })

const projects = ref<Project[]>([])
const loading = ref(true)
const error = ref(false)
const query = ref('')
const activeTech = ref('All')

const topTechs = computed(() => {
  const counts = new Map<string, number>()
  for (const p of projects.value) for (const t of p.technologies ?? []) counts.set(t, (counts.get(t) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => t)
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return projects.value.filter(p => {
    const techOk = activeTech.value === 'All' || (p.technologies ?? []).includes(activeTech.value)
    const queryOk = !q
      || p.title.toLowerCase().includes(q)
      || p.description.toLowerCase().includes(q)
      || (p.technologies ?? []).some(t => t.toLowerCase().includes(q))
    return techOk && queryOk
  })
})

onMounted(async () => {
  try {
    const res = await fetch('https://portfolio-admin-jet-nine.vercel.app/projects')
    if (!res.ok) throw new Error('Network error')
    projects.value = await res.json()
  } catch (e) {
    error.value = true
    console.error('Error fetching projects:', e)
  } finally {
    loading.value = false
  }
})
</script>
