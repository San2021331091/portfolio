<template>
  <div ref="wrap" class="tilt-wrap" @pointermove="onMove" @pointerleave="onLeave">
    <div ref="inner" class="tilt-inner relative h-full" :style="style">
      <slot />
      <div class="tilt-glare" aria-hidden="true" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ max?: number }>(), { max: 9 })

const wrap = ref<HTMLElement | null>(null)
const rx = ref(0)
const ry = ref(0)
const hovering = ref(false)

const style = computed(() => ({
  transform: `rotateX(${rx.value}deg) rotateY(${ry.value}deg)${hovering.value ? ' translateZ(0) scale(1.015)' : ''}`,
  transition: hovering.value ? 'transform 120ms ease-out' : 'transform 550ms cubic-bezier(.2,.8,.2,1)',
}))

function onMove(e: PointerEvent) {
  if (!wrap.value || e.pointerType !== 'mouse') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = wrap.value.getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width
  const py = (e.clientY - rect.top) / rect.height
  ry.value = (px - 0.5) * props.max * 2
  rx.value = (0.5 - py) * props.max * 2
  hovering.value = true
  wrap.value.style.setProperty('--glare-x', `${px * 100}%`)
  wrap.value.style.setProperty('--glare-y', `${py * 100}%`)
}
function onLeave() {
  rx.value = 0; ry.value = 0; hovering.value = false
}
</script>
