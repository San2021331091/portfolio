<template>
  <div class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
    <Reveal v-for="(project, index) in projects" :key="project.id ?? project.title" :delay="(index % 3) * 110">
      <TiltCard :max="6" class="h-full">
        <article class="glass group flex h-full flex-col overflow-hidden rounded-3xl shadow-xl shadow-black/25 transition-colors duration-300 hover:border-indigo-300/30">
          <div class="relative aspect-video overflow-hidden bg-slate-900">
            <img
              :src="project?.image"
              :alt="project?.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#05070f]/70 via-transparent to-transparent opacity-80" />
            <span class="absolute left-4 top-4 flex flex-wrap gap-1.5">
              <span
                v-for="category in getProjectCategories(project)"
                :key="category"
                class="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#141038]/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md"
              >
                <component :is="categoryIcons[category]" class="h-3.5 w-3.5 text-violet-300" />
                {{ CATEGORY_LABELS[category] }}
              </span>
            </span>
          </div>

          <div class="flex flex-grow flex-col p-6">
            <h3 class="font-display text-lg font-semibold leading-snug">{{ project?.title }}</h3>
            <p class="mb-5 mt-2 line-clamp-3 text-sm leading-6 text-slate-400">{{ project?.description }}</p>

            <div class="mb-6 flex flex-wrap gap-1.5">
              <span
                v-for="tech in project?.technologies?.slice(0, 5)"
                :key="tech"
                class="rounded-full border border-indigo-300/15 bg-indigo-400/10 px-2.5 py-1 text-[11px] font-medium text-indigo-100/85"
              >{{ tech }}</span>
              <span v-if="(project?.technologies?.length ?? 0) > 5" class="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-400">
                +{{ (project?.technologies?.length ?? 0) - 5 }} more
              </span>
            </div>

            <div class="mt-auto flex flex-wrap gap-5 border-t border-white/[0.07] pt-4 text-sm font-medium">
              <a
                v-if="project?.repositoryLink"
                :href="project.repositoryLink"
                target="_blank" rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-sky-300"
              >
                <CodeBracketIcon class="h-5 w-5" /> Code
              </a>
              <a
                v-if="project?.demoLink"
                :href="project.demoLink"
                target="_blank" rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-fuchsia-300"
              >
                <ArrowTopRightOnSquareIcon class="h-5 w-5" /> Live demo
              </a>
            </div>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  </div>
</template>

<script setup lang="ts">
import {
  ArrowTopRightOnSquareIcon, CodeBracketIcon, CpuChipIcon,
  DevicePhoneMobileIcon, GlobeAltIcon,
} from '@heroicons/vue/24/outline'
import type { Project } from '~/types/projects'
import type { ProjectCategory } from '~/utils/projectCategories'
import { CATEGORY_LABELS, getProjectCategories } from '~/utils/projectCategories'
import Reveal from '~/components/Reveal.vue'
import TiltCard from '~/components/TiltCard.vue'

defineProps<{ projects: Project[] }>()

const categoryIcons: Record<ProjectCategory, typeof DevicePhoneMobileIcon> = {
  'app': DevicePhoneMobileIcon,
  'website': GlobeAltIcon,
  'machine-learning': CpuChipIcon,
}
</script>
