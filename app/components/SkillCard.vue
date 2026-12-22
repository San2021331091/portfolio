<template>
  <TiltCard :max="10" class="h-full">
    <div class="glass group flex h-full flex-col items-center rounded-3xl px-4 py-6 shadow-lg shadow-black/20 transition-colors duration-300 hover:border-indigo-300/35">
      <div class="grid h-16 w-16 place-items-center rounded-2xl bg-white/[0.05] ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
        <img :src="logo" :alt="label" loading="lazy" class="h-10 w-10 object-contain" />
      </div>
      <span class="mt-4 text-center text-sm font-medium text-slate-100">{{ label }}</span>
    </div>
  </TiltCard>
</template>

<script setup lang="ts">
import TiltCard from '~/components/TiltCard.vue'

defineProps<{ label: string; logo: string }>()
</script>
