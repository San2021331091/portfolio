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
            placeholder="Search apps, websites, ML projects, technologies…"
            class="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
          />
        </label>

        <!-- Category filter: App / Website / Machine Learning -->
        <div class="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter by project category">
          <button
            v-for="option in categoryOptions"
            :key="option.id"
            class="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300"
            :class="activeCategory === option.id
              ? 'bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/40'
              : 'glass text-slate-300 hover:text-white'"
            :aria-pressed="activeCategory === option.id"
            @click="setCategory(option.id)"
          >
            <component :is="option.icon" class="h-[18px] w-[18px]" />
            {{ option.label }}
            <span
              class="rounded-full px-2 py-0.5 text-[11px] font-bold"
              :class="activeCategory === option.id ? 'bg-white/20 text-white' : 'bg-white/[0.07] text-slate-400'"
            >{{ option.count }}</span>
          </button>
        </div>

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
        <template v-if="activeCategory !== 'all'">
          in <span class="font-semibold text-indigo-300">{{ activeCategoryLabel }}</span>
        </template>
      </p>
      <Projects v-if="filtered.length" :projects="filtered" />
      <div v-else class="py-16 text-center">
        <p class="text-slate-400">No projects match your search.</p>
        <button class="btn-ghost mt-6" @click="clearFilters">
          Clear search &amp; filters
        </button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useHead, useRoute, useRouter } from '#imports'
import { computed, onMounted, ref } from 'vue'
import {
  CpuChipIcon, DevicePhoneMobileIcon, GlobeAltIcon,
  MagnifyingGlassIcon, Squares2X2Icon,
} from '@heroicons/vue/24/outline'
import type { Project } from '~/types/projects'
import type { ProjectCategory } from '~/utils/projectCategories'
import {
  CATEGORY_LABELS, CATEGORY_SEARCH_ALIASES, PROJECT_CATEGORIES,
  getProjectCategories,
} from '~/utils/projectCategories'
import Projects from '~/components/projects.vue'
import Reveal from '~/components/Reveal.vue'
import SectionHeading from '~/components/SectionHeading.vue'

useHead({ title: 'My Projects' })

type CategoryFilter = ProjectCategory | 'all'

const route = useRoute()
const router = useRouter()

const projects = ref<Project[]>([])
const loading = ref(true)
const error = ref(false)
const query = ref('')
const activeTech = ref('All')

const initialCategory = route.query.category
const activeCategory = ref<CategoryFilter>(
  PROJECT_CATEGORIES.some(c => c.id === initialCategory)
    ? initialCategory as ProjectCategory
    : 'all',
)

const categoryIcons: Record<CategoryFilter, typeof Squares2X2Icon> = {
  'all': Squares2X2Icon,
  'app': DevicePhoneMobileIcon,
  'website': GlobeAltIcon,
  'machine-learning': CpuChipIcon,
}

const categoryOptions = computed(() => [
  {
    id: 'all' as CategoryFilter,
    label: 'All Projects',
    icon: categoryIcons.all,
    count: projects.value.length,
  },
  ...PROJECT_CATEGORIES.map(category => ({
    id: category.id as CategoryFilter,
    label: category.label,
    icon: categoryIcons[category.id],
    count: projects.value.filter(p => getProjectCategories(p).includes(category.id)).length,
  })),
])

const activeCategoryLabel = computed(() =>
  activeCategory.value === 'all' ? '' : CATEGORY_LABELS[activeCategory.value],
)

function setCategory(category: CategoryFilter) {
  activeCategory.value = category
  // Keep the filter in the URL so a filtered view can be shared,
  // e.g. /myprojects?category=machine-learning
  router.replace({
    query: category === 'all' ? {} : { category },
  })
}

function clearFilters() {
  query.value = ''
  activeTech.value = 'All'
  setCategory('all')
}

const topTechs = computed(() => {
  const counts = new Map<string, number>()
  for (const p of projects.value) for (const t of p.technologies ?? []) counts.set(t, (counts.get(t) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => t)
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  // Typing "app", "website", "machine learning" or "ml" in the search box
  // filters by that category, just like tapping the category button.
  const aliasCategory = q ? CATEGORY_SEARCH_ALIASES[q] : undefined

  return projects.value.filter((p) => {
    const categories = getProjectCategories(p)
    const categoryOk = activeCategory.value === 'all'
      || categories.includes(activeCategory.value)
    const techOk = activeTech.value === 'All'
      || (p.technologies ?? []).includes(activeTech.value)
    const queryOk = !q
      || (aliasCategory
        ? categories.includes(aliasCategory)
        : p.title.toLowerCase().includes(q)
          || p.description.toLowerCase().includes(q)
          || (p.technologies ?? []).some(t => t.toLowerCase().includes(q))
          || categories.some(c => CATEGORY_LABELS[c].toLowerCase().includes(q)))
    return categoryOk && techOk && queryOk
  })
})

onMounted(async () => {
  try {
    const res = await fetch('https://portfolio-admin-jet-nine.vercel.app/projects')
    if (!res.ok) throw new Error('Network error')
    projects.value = await res.json()
  }
  catch (e) {
    error.value = true
    console.error('Error fetching projects:', e)
  }
  finally {
    loading.value = false
  }
})
</script>
