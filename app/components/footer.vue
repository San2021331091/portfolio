<template>
  <footer class="relative mt-10 border-t border-white/[0.07]">
    <div class="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <NuxtLink to="/" class="inline-flex items-center gap-2.5 font-display text-lg font-semibold">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500 text-sm font-bold shadow-lg shadow-indigo-500/40">S</span>
          Santosh<span class="gradient-text">Saha</span>
        </NuxtLink>
        <p class="mt-4 max-w-sm text-sm leading-6 text-slate-400">
          Full-stack app &amp; web developer crafting modern mobile, web and AI experiences from Sylhet, Bangladesh.
        </p>
        <div class="mt-5 flex gap-3">
          <a v-for="s in socials" :key="s.label" :href="s.href" target="_blank" rel="noopener noreferrer"
             class="glass grid h-10 w-10 place-items-center rounded-xl text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:text-white" :aria-label="s.label">
            <component :is="s.icon" class="h-5 w-5" />
          </a>
        </div>
      </div>
      <nav aria-label="Footer">
        <h3 class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Explore</h3>
        <ul class="mt-4 space-y-2.5 text-sm text-slate-400">
          <li v-for="l in links" :key="l.href"><NuxtLink :to="l.href" class="transition hover:text-white">{{ l.label }}</NuxtLink></li>
        </ul>
      </nav>
      <div>
        <h3 class="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Get in touch</h3>
        <ul class="mt-4 space-y-2.5 text-sm text-slate-400">
          <li><a href="mailto:santoshsaha2003@gmail.com" class="transition hover:text-white">santoshsaha2003@gmail.com</a></li>
          <li>Sylhet, Bangladesh</li>
          <li class="flex items-center gap-2 pt-1">
            <span class="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
            Open to new opportunities
          </li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/[0.06] py-5 text-center text-xs text-slate-500">
      &copy; {{ new Date().getFullYear() }} Santosh Saha · Built with Nuxt, Vue &amp; Three.js
    </div>
  </footer>
</template>

<script setup lang="ts">
import { CodeBracketIcon, ArrowTopRightOnSquareIcon, EnvelopeIcon } from '@heroicons/vue/24/outline'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/myprojects', label: 'Projects' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
]
const socials = [
  { label: 'GitHub', href: 'https://github.com/San2021331091', icon: CodeBracketIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/santosh-saha-02685542a/', icon: ArrowTopRightOnSquareIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/santosh.saha.146257', icon: ArrowTopRightOnSquareIcon },
  { label: 'Email', href: 'mailto:santoshsaha2003@gmail.com', icon: EnvelopeIcon },
]
</script>
