<template>
  <div ref="el" class="reveal" :class="{ 'is-visible': visible }" :style="{ '--reveal-delay': `${delay}ms` }">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

withDefaults(defineProps<{ delay?: number }>(), { delay: 0 })

const el = ref<HTMLElement | null>(null)
const visible = ref(false)
let io: IntersectionObserver | null = null

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !el.value) {
    visible.value = true
    return
  }
  io = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        visible.value = true
        io?.disconnect()
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  )
  io.observe(el.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>
