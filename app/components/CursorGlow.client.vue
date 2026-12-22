<template>
  <div v-if="enabled" ref="glow" class="cursor-glow" aria-hidden="true" />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const glow = ref<HTMLElement | null>(null)
const enabled = ref(false)
let raf = 0
let x = -9999, y = -9999, cx = -9999, cy = -9999

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!window.matchMedia('(pointer: fine)').matches) return
  enabled.value = true

  const onMove = (e: PointerEvent) => { x = e.clientX; y = e.clientY }
  window.addEventListener('pointermove', onMove, { passive: true })

  const loop = () => {
    raf = requestAnimationFrame(loop)
    cx += (x - cx) * 0.08
    cy += (y - cy) * 0.08
    if (glow.value) glow.value.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
  }
  loop()

  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('pointermove', onMove)
  })
})
</script>
