<template>
  <div>
    <Herosections />
    <SkillsMarquee />
    <StatsBar />
    <Featuredprojects title="Featured Projects" />
    <Latestblogs title="Latest Blogs" />

    <section class="mx-auto w-full max-w-7xl px-6 pb-24 pt-4 sm:px-10 lg:px-12">
      <Reveal>
        <div class="glass gradient-border relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12">
          <div class="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" aria-hidden="true" />
          <p class="eyebrow justify-center">Let's work together</p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
            Have an idea? Let's build something <span class="gradient-text">extraordinary</span>.
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-slate-400">
            From mobile apps to AI-powered platforms, I can help take your product from concept to launch.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <NuxtLink to="/contact" class="btn-primary">Start a conversation</NuxtLink>
            <NuxtLink to="/about" class="btn-ghost">More about me</NuxtLink>
          </div>
        </div>
      </Reveal>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import Featuredprojects from '~/components/featuredprojects.vue'
import Herosections from '~/components/herosections.vue'
import Latestblogs from '~/components/latestblogs.vue'
import Reveal from '~/components/Reveal.vue'
import SkillsMarquee from '~/components/SkillsMarquee.vue'
import StatsBar from '~/components/StatsBar.vue'

useHead({ title: 'Home' })
</script>
