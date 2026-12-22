<template>
  <section class="relative mx-auto w-full max-w-7xl px-6 py-20 text-white sm:px-10 lg:px-12">
    <SectionHeading
      eyebrow="Portfolio"
      title="Featured"
      accent="Projects"
      subtitle="A selection of recent work — mobile apps, web platforms and AI products built end to end."
    />

    <div v-if="loading" class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading projects">
      <div v-for="n in 3" :key="n" class="glass overflow-hidden rounded-3xl">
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
    <p v-else-if="!projects.length" class="text-center text-slate-400">No projects available.</p>
    <Projects v-else :projects="projects" />

    <Reveal>
      <div class="mt-12 text-center">
        <NuxtLink to="/myprojects" class="btn-ghost">
          View all projects <ArrowRightIcon class="h-4 w-4" />
        </NuxtLink>
      </div>
    </Reveal>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowRightIcon } from '@heroicons/vue/24/outline'
import type { Project } from '~/types/projects'
import Projects from '~/components/projects.vue'
import Reveal from '~/components/Reveal.vue'
import SectionHeading from '~/components/SectionHeading.vue'

defineProps<{ title: string }>()

const projects = ref<Project[]>([])
const loading = ref(true)
const error = ref(false)

onMounted(async () => {
  try {
    const res = await fetch('https://portfolio-admin-jet-nine.vercel.app/projects')
    if (!res.ok) throw new Error('Network response not ok')
    const json: Project[] = await res.json()
    const latest = [...json].sort((a, b) => (b.id ?? 0) - (a.id ?? 0)).slice(0, 3)
    for (let i = latest.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[latest[i], latest[j]] = [latest[j]!, latest[i]!]
    }
    projects.value = latest
  } catch (err) {
    console.error('Error fetching projects:', err)
    error.value = true
  } finally {
    loading.value = false
  }
})
</script>
