<template>
  <p v-if="!posts.length" class="py-8 text-center text-sm text-slate-400">No published articles yet.</p>
  <div v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    <Reveal v-for="(post, i) in posts" :key="post.slug" :delay="(i % 3) * 100">
      <TiltCard :max="5" class="h-full">
        <article class="glass group flex h-full flex-col rounded-3xl p-6 shadow-lg shadow-black/20 transition-colors duration-300 hover:border-sky-300/30">
          <span class="mb-4 inline-flex w-fit rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-200">
            Article
          </span>
          <h3 class="font-display text-base font-semibold leading-6">
            <NuxtLink v-if="post.hasArticle" :to="`/blogs/${post.slug}`" class="transition group-hover:text-sky-200">
              {{ post.title }}
            </NuxtLink>
            <span v-else>{{ post.title }}</span>
          </h3>
          <p class="mt-2.5 line-clamp-3 text-sm leading-6 text-slate-400">{{ post.excerpt }}</p>
          <div class="mt-auto flex items-center gap-4 pt-5 text-xs text-slate-500">
            <span class="flex items-center gap-1.5"><CalendarIcon class="h-4 w-4" /> {{ post.date }}</span>
            <span class="flex items-center gap-1.5"><ClockIcon class="h-4 w-4" /> {{ post.readTime }}</span>
            <ArrowRightIcon v-if="post.hasArticle" class="ml-auto h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </article>
      </TiltCard>
    </Reveal>
  </div>
</template>

<script setup lang="ts">
import { ArrowRightIcon, CalendarIcon, ClockIcon } from '@heroicons/vue/24/outline'
import type { Blog } from '~/types/projects'
import Reveal from '~/components/Reveal.vue'
import TiltCard from '~/components/TiltCard.vue'

defineProps<{ posts: Blog[] }>()
</script>
