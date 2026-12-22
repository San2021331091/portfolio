<script setup lang="ts">
import { onMounted, ref } from 'vue'
import WelcomeScreen from './components/WelcomeScreen.vue'

const route = useRoute()
const showWelcome = ref(route.path === '/')

onMounted(() => {
  if (!showWelcome.value) return
  // Shorter, and skipped entirely for reduced-motion users
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.setTimeout(() => { showWelcome.value = false }, reduced ? 0 : 2200)
})
</script>

<template>
  <WelcomeScreen v-if="showWelcome" />
  <NuxtLayout v-else name="layout">
    <NuxtPage />
  </NuxtLayout>
</template>
