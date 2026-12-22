<template>
  <!-- Opening screen: Santosh alive at his PC, typing, full screen.
       A few seconds of this, then a curtain lift into the homepage,
       which stays exactly as it was. Tap anywhere to enter at once. -->
  <section ref="screen" class="welcome-screen" aria-label="Santosh Saha typing on a PC">
    <picture class="welcome-media" aria-hidden="true">
      <source media="(max-width: 760px)" srcset="https://i.postimg.cc/26zqsQL7/santosh-alive-mobile-light.webp">
      <img src="https://i.postimg.cc/nL1bPBtG/santosh-alive-wide.webp" alt="" fetchpriority="high">
    </picture>
    <div class="welcome-shade" aria-hidden="true" />

    <div class="welcome-caption">
      <p class="welcome-name">
        Santosh Saha
      </p>
      <p class="welcome-role">
        Developer &amp; creative thinker
      </p>
      <div class="welcome-actions">
        <NuxtLink to="/myprojects" class="welcome-button welcome-button-primary">
          View Projects
          <span aria-hidden="true">→</span>
        </NuxtLink>
        <NuxtLink to="/contact" class="welcome-button welcome-button-ghost">
          Let’s Connect
        </NuxtLink>
      </div>
    </div>

    <p class="welcome-hint">
      Tap anywhere to enter
    </p>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const screen = ref<HTMLElement | null>(null)

let onPointerMove: ((event: PointerEvent) => void) | null = null

onMounted(() => {
  // Gentle parallax: the scene leans a little with the cursor / finger.
  onPointerMove = (event: PointerEvent) => {
    const x = (event.clientX / window.innerWidth) * 2 - 1
    const y = (event.clientY / window.innerHeight) * 2 - 1
    screen.value?.style.setProperty('--mx', x.toFixed(3))
    screen.value?.style.setProperty('--my', y.toFixed(3))
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true })
})

onBeforeUnmount(() => {
  if (onPointerMove) window.removeEventListener('pointermove', onPointerMove)
})
</script>

<style scoped>
.welcome-screen {
  --mx: 0;
  --my: 0;
  position: fixed;
  inset: 0;
  z-index: 60;
  overflow: hidden;
  background: #07031a;
  color: #fff;
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
  cursor: pointer;
}

/* The typing animation itself, covering the whole screen on any device. */
.welcome-media {
  position: absolute;
  inset: -2.5%;
  display: block;
  transform: translate3d(calc(var(--mx) * -10px), calc(var(--my) * -8px), 0);
  transition: transform 0.35s ease-out;
}

.welcome-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 42%;
  display: block;
  animation: welcome-zoom 6s ease-out both;
}

@keyframes welcome-zoom {
  from { transform: scale(1.08); }
  to { transform: scale(1); }
}

.welcome-shade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(7, 3, 26, 0.18), transparent 32%, transparent 55%, rgba(7, 3, 26, 0.82)),
    radial-gradient(circle at 50% 42%, transparent 45%, rgba(7, 3, 26, 0.35));
  pointer-events: none;
}

.welcome-caption {
  position: absolute;
  left: clamp(20px, 6vw, 84px);
  bottom: clamp(64px, 11vh, 110px);
  max-width: min(560px, 88vw);
  animation: caption-rise 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 0.35s both;
}

@keyframes caption-rise {
  from { opacity: 0; transform: translateY(26px); }
  to { opacity: 1; transform: translateY(0); }
}

.welcome-name {
  margin: 0;
  font-family: "Space Grotesk", Inter, ui-sans-serif, system-ui, sans-serif;
  font-size: clamp(40px, 6vw, 76px);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.02em;
  text-shadow: 0 4px 32px rgba(0, 0, 0, 0.55);
}

.welcome-role {
  margin: 10px 0 0;
  font-size: clamp(15px, 2vw, 19px);
  font-weight: 600;
  color: rgba(255, 255, 255, 0.88);
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.6);
}

.welcome-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

.welcome-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 50px;
  padding: 0 24px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.welcome-button:hover { transform: translateY(-2px); }

.welcome-button-primary {
  color: #0a0620;
  background: linear-gradient(135deg, #fff, #d9d2ff);
  box-shadow: 0 18px 44px rgba(139, 92, 246, 0.45);
}

.welcome-button-ghost {
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(14px);
}

.welcome-hint {
  position: absolute;
  left: 50%;
  bottom: 22px;
  transform: translateX(-50%);
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.75);
  white-space: nowrap;
  animation: hint-pulse 1.8s ease-in-out infinite;
}

@keyframes hint-pulse {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 1; }
}

@media (max-width: 760px) {
  .welcome-media img { object-position: 50% 38%; }
  .welcome-caption {
    left: 20px;
    right: 20px;
    bottom: 76px;
  }
  .welcome-button {
    min-height: 48px;
    padding: 0 20px;
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .welcome-media,
  .welcome-media img,
  .welcome-caption,
  .welcome-hint {
    animation: none;
    transition: none;
  }
}
</style>
