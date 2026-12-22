<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import WelcomeScreen from './components/WelcomeScreen.vue'

const route = useRoute()
const showWelcome = ref(route.path === '/')
let timer: ReturnType<typeof setTimeout> | null = null

function enterSite() {
  if (timer) clearTimeout(timer)
  showWelcome.value = false
}

onMounted(() => {
  if (!showWelcome.value) return
  // Give the opening animation time to play (Santosh typing at his PC),
  // but skip it entirely for reduced-motion users. Tapping anywhere
  // on the opening screen also enters the site immediately.
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  timer = setTimeout(enterSite, reduced ? 0 : 5200)
})
onBeforeUnmount(() => { if (timer) clearTimeout(timer) })
</script>

<template>
  <!-- Opening animation first, then the curtain lifts into the homepage,
       which stays exactly as it was. -->
  <Transition name="curtain">
    <WelcomeScreen v-if="showWelcome" @click="enterSite" />
  </Transition>
  <NuxtLayout v-if="!showWelcome" name="layout">
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
.curtain-leave-active {
  transition: transform 750ms cubic-bezier(0.76, 0, 0.24, 1), opacity 750ms ease;
}
.curtain-leave-to {
  transform: translateY(-100%);
  opacity: 0.96;
}
@media (prefers-reduced-motion: reduce) {
  .curtain-leave-active { transition: none; }
}
</style>
