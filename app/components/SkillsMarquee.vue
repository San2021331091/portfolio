<template>
  <section aria-label="Technologies I work with" class="relative py-10">
    <p class="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
      Technologies I build with
    </p>
    <div class="marquee">
      <div class="marquee-track pr-4">
        <div
          v-for="(skill, i) in doubled"
          :key="`${skill.label}-${i}`"
          class="glass flex shrink-0 items-center gap-3 rounded-2xl px-5 py-3.5"
          :aria-hidden="i >= skills.length ? 'true' : undefined"
        >
          <img :src="skill.logo" :alt="i < skills.length ? skill.label : ''" class="h-7 w-7 object-contain" loading="lazy" />
          <span class="whitespace-nowrap text-sm font-medium text-slate-200">{{ skill.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { skillGroups } from '~/data/skills'

const skills = computed(() => {
  const seen = new Set<string>()
  return skillGroups.flatMap(g => g.skills).filter(s => {
    if (seen.has(s.label)) return false
    seen.add(s.label)
    return true
  })
})
const doubled = computed(() => [...skills.value, ...skills.value])
</script>
