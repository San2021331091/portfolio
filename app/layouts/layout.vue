<template>
  <div class="site-shell flex min-h-screen flex-col text-white">
    <CursorGlow />
    <Navbar />
    <main class="relative flex-1 pt-16">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/navbar.vue'
import Footer from '@/components/footer.vue'
import CursorGlow from '@/components/CursorGlow.client.vue'
</script>
