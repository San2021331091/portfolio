<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <nav
        class="glass mt-3 flex h-14 items-center justify-between rounded-2xl px-4 shadow-2xl shadow-black/30 transition-all duration-300 sm:px-5"
        :class="scrolled ? 'bg-[#0a0e1d]/85' : 'bg-white/[0.03]'"
        aria-label="Primary"
      >
        <NuxtLink to="/" class="group inline-flex items-center gap-2.5 font-display text-base font-semibold">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500 text-sm font-bold shadow-lg shadow-indigo-500/40 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">S</span>
          Santosh<span class="gradient-text">Saha</span>
          <span class="sr-only">home</span>
        </NuxtLink>

        <ul class="hidden items-center gap-1 md:flex">
          <li v-for="item in menuItems" :key="item.href">
            <NuxtLink
              :to="item.href"
              class="relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300"
              :class="isActive(item.href) ? 'text-white' : 'text-slate-400 hover:text-white'"
            >
              <span v-if="isActive(item.href)" class="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500/25 via-indigo-500/25 to-fuchsia-500/25 ring-1 ring-white/15" />
              <span class="relative">{{ item.label }}</span>
            </NuxtLink>
          </li>
          <li class="ml-2">
            <NuxtLink to="/contact?intent=hire" class="btn-primary !px-4 !py-2">Hire me</NuxtLink>
          </li>
        </ul>

        <button
          class="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-200 transition hover:bg-white/[0.08] md:hidden"
          aria-label="Toggle menu"
          :aria-expanded="isMobileMenuOpen"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <component :is="isMobileMenuOpen ? XMarkIcon : Bars3Icon" class="h-6 w-6" />
        </button>
      </nav>

      <Transition name="menu">
        <ul v-if="isMobileMenuOpen" class="glass mt-2 flex flex-col gap-1 rounded-2xl bg-[#0a0e1d]/95 p-3 shadow-2xl shadow-black/40 md:hidden">
          <li v-for="item in menuItems" :key="item.href">
            <NuxtLink
              :to="item.href"
              class="block rounded-xl px-4 py-3 text-sm font-medium transition"
              :class="isActive(item.href) ? 'bg-white/[0.08] text-white' : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'"
            >{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </Transition>
    </div>
    <div class="absolute inset-x-0 top-0 -z-10 h-1 origin-left bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500" :style="{ transform: `scaleX(${scrollProgress})` }" aria-hidden="true" />
  </header>
</template>

<script setup lang="ts">
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isMobileMenuOpen = ref(false)
const scrolled = ref(false)
const scrollProgress = ref(0)

const menuItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/myprojects', label: 'Projects' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
]
const isActive = (href: string) => href === '/' ? route.path === '/' : route.path.startsWith(href)

watch(() => route.path, () => { isMobileMenuOpen.value = false })

function onScroll() {
  scrolled.value = window.scrollY > 24
  const max = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
}
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.menu-enter-active, .menu-leave-active { transition: opacity .25s ease, transform .25s ease; }
.menu-enter-from, .menu-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
