<template>
  <div class="mx-auto w-full max-w-7xl px-6 py-16 text-white sm:px-10 lg:px-12">
    <SectionHeading
      eyebrow="Writing"
      title="My Blog"
      accent="Posts"
      subtitle="Articles, tips and tutorials about web development, mobile apps and modern technologies."
    />
    <p v-if="isGenerating" role="status" class="py-8 text-center text-sm text-slate-400">Loading…</p>
    <p v-else-if="generationError" role="alert" class="py-8 text-center text-sm text-rose-200">{{ generationError }}</p>
    <BlogCardList v-else :posts="posts" />
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import BlogCardList from '~/components/blogcardlist.vue'
import SectionHeading from '~/components/SectionHeading.vue'
import { usePublishedBlogs } from '~/composables/usePublishedBlogs'

useHead({ title: 'My Blog Posts' })

const { posts, isGenerating, generationError } = usePublishedBlogs()
</script>
