<template>
  <section class="relative mx-auto w-full max-w-7xl px-6 py-20 text-white sm:px-10 lg:px-12">
    <SectionHeading
      eyebrow="Writing"
      title="Latest"
      accent="Blogs"
      subtitle="Notes and tutorials on app development, modern frameworks and AI."
    />
    <p v-if="isGenerating" role="status" class="py-8 text-center text-sm text-slate-400">Loading…</p>
    <p v-else-if="generationError" role="alert" class="py-8 text-center text-sm text-rose-200">{{ generationError }}</p>
    <BlogCardList v-else :posts="latestBlogs" />
    <Reveal>
      <div class="mt-12 text-center">
        <NuxtLink to="/blogs" class="btn-ghost">Read all articles <ArrowRightIcon class="h-4 w-4" /></NuxtLink>
      </div>
    </Reveal>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRightIcon } from '@heroicons/vue/24/outline'
import BlogCardList from '~/components/blogcardlist.vue'
import Reveal from '~/components/Reveal.vue'
import SectionHeading from '~/components/SectionHeading.vue'
import { usePublishedBlogs } from '~/composables/usePublishedBlogs'

defineProps<{ title: string }>()

const { posts, isGenerating, generationError } = usePublishedBlogs()
const latestBlogs = computed(() =>
  [...posts.value]
    .filter(blog => !isNaN(Date.parse(blog.date)))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6),
)
</script>
