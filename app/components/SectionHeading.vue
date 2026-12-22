<template>
  <Reveal>
    <div class="mb-12 text-center">
      <p v-if="eyebrow" class="eyebrow justify-center">{{ eyebrow }}</p>
      <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
        {{ title }} <span v-if="accent" class="gradient-text">{{ accent }}</span>
      </h2>
      <p v-if="subtitle" class="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">{{ subtitle }}</p>
    </div>
  </Reveal>
</template>

<script setup lang="ts">
import Reveal from '~/components/Reveal.vue'

defineProps<{ eyebrow?: string; title: string; accent?: string; subtitle?: string }>()
</script>
