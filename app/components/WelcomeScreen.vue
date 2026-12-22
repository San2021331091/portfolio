<template>
  <!-- Opening screen: a short cinematic intro (rocket launch + Santosh
       coding live + counter), then a curtain lift into the homepage.
       The homepage itself is unchanged. -->
  <main
    ref="screen"
    class="welcome-screen"
    aria-label="Santosh Saha portfolio introduction"
  >
    <canvas ref="canvas" class="welcome-canvas" aria-hidden="true" />
    <div class="screen-grain" aria-hidden="true" />
    <div class="orb orb-one" aria-hidden="true" />
    <div class="orb orb-two" aria-hidden="true" />
    <div class="orbit-ring" aria-hidden="true" />

    <header class="screen-header">
      <span class="availability">
        <span class="availability-dot" />
        Independent developer
      </span>
      <span class="edition">Portfolio <span>·</span> 2026</span>
    </header>

    <section class="intro-copy">
      <div class="intro-panel">
        <p class="panel-eyebrow"><span>01</span> A personal universe</p>
        <h1 aria-label="Ideas, in motion.">
          <span class="line-mask"><span class="line line-1">Ideas,</span></span>
          <span class="line-mask"><span class="line line-2"><em>in motion.</em></span></span>
        </h1>

        <!-- Animated scene: Santosh at work, live-coding laptop -->
        <div class="work-scene" aria-label="Santosh Saha working on a laptop">
          <div class="work-scene-inner">
            <img
              src="https://i.postimg.cc/wjFVvKSM/img.jpg"
              alt=""
              class="work-photo"
              fetchpriority="high"
            >
            <div class="work-scene-shade" aria-hidden="true" />
            <div class="work-scene-sweep" aria-hidden="true" />
            <span class="live-pill" aria-hidden="true">
              <span class="live-dot" /> Coding live
              <span class="typing-dots"><i /><i /><i /></span>
            </span>
            <div class="laptop" aria-hidden="true">
              <div class="laptop-screen">
                <div class="laptop-bar"><i /><i /><i /></div>
                <div class="code-lines">
                  <span class="code-line code-1" />
                  <span class="code-line code-2" />
                  <span class="code-line code-3" />
                  <span class="code-line code-4" />
                </div>
                <span class="code-cursor" />
              </div>
              <div class="laptop-base" />
            </div>
            <p class="work-caption">
              <strong>Santosh Saha</strong>
              <span>Developer &amp; creative thinker</span>
            </p>
          </div>
        </div>

        <div class="cta-row">
          <NuxtLink to="/myprojects" class="primary-cta">View projects</NuxtLink>
          <NuxtLink to="/contact" class="secondary-cta">Let’s connect</NuxtLink>
        </div>

        <ul class="metric-row" aria-label="Key statistics">
          <li><strong>6+</strong><span>Years</span></li>
          <li><strong>24</strong><span>Launches</span></li>
          <li><strong>∞</strong><span>Curiosity</span></li>
        </ul>
      </div>
    </section>

    <div class="hero-chip chip-apps" aria-hidden="true">
      <span class="chip-dot dot-sky" />
      <span><strong>Mobile Apps</strong><small>Flutter · React Native</small></span>
    </div>
    <div class="hero-chip chip-ai" aria-hidden="true">
      <span class="chip-dot dot-fuchsia" />
      <span><strong>AI Products</strong><small>ML · LLM · RAG</small></span>
    </div>

    <footer class="screen-footer">
      <span class="footer-label">Designing &amp; building for the web</span>
      <span class="loader-status" aria-live="polite">
        <span class="status-text">{{ statusText }}</span>
        <span class="status-count">{{ counter }}%</span>
      </span>
      <span class="flight-status">
        <span class="status-line" />
        Entering orbit
      </span>
    </footer>

    <p class="tap-hint" aria-hidden="true">Tap anywhere to enter</p>

    <div class="launch-progress" aria-hidden="true">
      <span :style="{ transform: `scaleX(${counter / 100})` }" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import * as THREE from 'three'

const canvas = ref<HTMLCanvasElement | null>(null)
const screen = ref<HTMLElement | null>(null)
const counter = ref(0)

const statusText = computed(() => {
  if (counter.value < 30) return 'Loading universe'
  if (counter.value < 58) return 'Compiling ideas'
  if (counter.value < 85) return 'Launching rocket'
  return 'Entering orbit'
})

let renderer: THREE.WebGLRenderer | null = null
let resizeObserver: ResizeObserver | null = null
let animationFrame = 0
let counterTimer: ReturnType<typeof setInterval> | null = null
let onPointerMove: ((event: PointerEvent) => void) | null = null

onMounted(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Preloader counter, synced with the ~4.6s opening sequence in app.vue.
  if (reducedMotion) {
    counter.value = 100
  }
  else {
    const started = performance.now()
    counterTimer = setInterval(() => {
      const t = Math.min(1, (performance.now() - started) / 4300)
      counter.value = Math.round((1 - Math.pow(1 - t, 2)) * 100)
      if (t >= 1 && counterTimer) clearInterval(counterTimer)
    }, 40)
  }

  const element = canvas.value
  if (!element) return

  try {
    renderer = new THREE.WebGLRenderer({
      canvas: element,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    })
  }
  catch {
    return
  }

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 100)
  camera.position.z = 20
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6))
  renderer.outputColorSpace = THREE.SRGBColorSpace

  scene.add(new THREE.HemisphereLight(0xb6c3ff, 0x0d1124, 2.1))
  const keyLight = new THREE.DirectionalLight(0x9d8cff, 3.5)
  keyLight.position.set(-3, 5, 8)
  scene.add(keyLight)

  const stars = new THREE.Points(
    new THREE.BufferGeometry(),
    new THREE.PointsMaterial({
      color: 0xcfe2ff,
      size: 0.035,
      transparent: true,
      opacity: 0.85,
    }),
  )
  scene.add(stars)

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(2.7, 48, 32),
    new THREE.MeshStandardMaterial({ color: 0x1d2a4d, roughness: 0.82, metalness: 0.12 }),
  )
  earth.position.set(1.4, -6.7, -2)
  scene.add(earth)

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.78, 48, 32),
    new THREE.MeshBasicMaterial({
      color: 0x8a8dff, transparent: true, opacity: 0.18, side: THREE.BackSide,
    }),
  )
  atmosphere.position.copy(earth.position)
  scene.add(atmosphere)

  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(3.18, 0.012, 3, 120),
    new THREE.MeshBasicMaterial({ color: 0xa38dff, transparent: true, opacity: 0.38 }),
  )
  orbit.position.copy(earth.position)
  orbit.rotation.set(0.82, 0.18, -0.16)
  scene.add(orbit)

  // Rocket
  const rocket = new THREE.Group()
  const hullMaterial = new THREE.MeshStandardMaterial({ color: 0xe9ecff, roughness: 0.28, metalness: 0.42 })
  const accentMaterial = new THREE.MeshStandardMaterial({ color: 0x7a83ff, roughness: 0.35, metalness: 0.38 })
  const darkMaterial = new THREE.MeshStandardMaterial({ color: 0x202c4a, roughness: 0.28, metalness: 0.6 })

  rocket.add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.27, 1.15, 20), hullMaterial))
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.48, 20), accentMaterial)
  nose.position.y = 0.81
  rocket.add(nose)

  const cockpitWindow = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 16, 12),
    new THREE.MeshStandardMaterial({
      color: 0xa9d9ff, emissive: 0x4473cc, emissiveIntensity: 0.8,
      metalness: 0.35, roughness: 0.18,
    }),
  )
  cockpitWindow.position.set(0, 0.18, 0.2)
  rocket.add(cockpitWindow)

  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.09, 20), darkMaterial)
  band.position.y = -0.36
  rocket.add(band)

  for (const side of [-1, 1]) {
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.42, 3), accentMaterial)
    fin.position.set(side * 0.2, -0.48, 0)
    fin.rotation.z = side * -0.68
    rocket.add(fin)
    const booster = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.7, 12), hullMaterial)
    booster.position.set(side * 0.29, -0.13, -0.02)
    rocket.add(booster)
  }

  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.82, 16),
    new THREE.MeshBasicMaterial({ color: 0x9ec7ff, transparent: true, opacity: 0.9 }),
  )
  flame.position.y = -0.98
  flame.rotation.z = Math.PI
  rocket.add(flame)

  const flameCore = new THREE.Mesh(
    new THREE.ConeGeometry(0.09, 0.48, 12),
    new THREE.MeshBasicMaterial({ color: 0xd9c2ff, transparent: true, opacity: 0.92 }),
  )
  flameCore.position.y = -0.92
  flameCore.rotation.z = Math.PI
  rocket.add(flameCore)

  const engineGlow = new THREE.PointLight(0x93bdff, 4.2, 3.8)
  engineGlow.position.y = -0.86
  rocket.add(engineGlow)
  scene.add(rocket)

  // Exhaust trail particles left behind the rocket.
  const TRAIL = 160
  const trailPositions = new Float32Array(TRAIL * 3).fill(999)
  const trailGeometry = new THREE.BufferGeometry()
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3))
  const trail = new THREE.Points(
    trailGeometry,
    new THREE.PointsMaterial({
      color: 0xc4b5fd, size: 0.07, transparent: true, opacity: 0.55,
    }),
  )
  scene.add(trail)
  let trailIndex = 0

  const viewport = { halfWidth: 5, aspect: 1 }
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

  const resize = () => {
    const width = element.clientWidth
    const height = element.clientHeight
    if (!width || !height || !renderer) return
    viewport.aspect = width / height
    viewport.halfWidth = 5 * viewport.aspect
    camera.left = -viewport.halfWidth
    camera.right = viewport.halfWidth
    camera.top = 5
    camera.bottom = -5
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)

    const starPositions = new Float32Array(900 * 3)
    for (let i = 0; i < 900; i++) {
      starPositions[i * 3] = (Math.random() * 2 - 1) * viewport.halfWidth * 1.15
      starPositions[i * 3 + 1] = (Math.random() * 2 - 1) * 5.4
      starPositions[i * 3 + 2] = -5 + Math.random() * 2
    }
    stars.geometry.dispose()
    stars.geometry = new THREE.BufferGeometry()
    stars.geometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))

    const earthX = viewport.aspect < 0.8 ? 0.2 : Math.min(viewport.halfWidth * 0.3, 1.8)
    earth.position.x = earthX
    atmosphere.position.x = earthX
    orbit.position.x = earthX
  }

  resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(element)
  resize()

  onPointerMove = (event: PointerEvent) => {
    pointer.tx = (event.clientX / window.innerWidth) * 2 - 1
    pointer.ty = (event.clientY / window.innerHeight) * 2 - 1
    screen.value?.style.setProperty('--mx', pointer.tx.toFixed(3))
    screen.value?.style.setProperty('--my', pointer.ty.toFixed(3))
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true })

  const startedAt = performance.now()
  const render = (now: number) => {
    if (!renderer) return
    const elapsed = (now - startedAt) / 1000
    pointer.x += (pointer.tx - pointer.x) * 0.04
    pointer.y += (pointer.ty - pointer.y) * 0.04

    const progress = reducedMotion
      ? 0.34
      : THREE.MathUtils.clamp((elapsed - 0.55) / 3.9, 0, 1)
    const flight = progress * progress * (3 - 2 * progress)
    const mobile = viewport.aspect < 0.8

    rocket.position.set(
      THREE.MathUtils.lerp(
        mobile ? 0.3 : viewport.halfWidth * 0.34,
        viewport.halfWidth * (mobile ? 0.72 : 0.62),
        flight,
      ) + pointer.x * 0.16,
      THREE.MathUtils.lerp(mobile ? -3.7 : -3.3, 5.9, flight) - pointer.y * 0.1,
      1,
    )
    rocket.rotation.z = -0.34 - flight * 0.12
    rocket.rotation.y = pointer.x * 0.2
    flame.scale.y = 0.82 + Math.sin(elapsed * 17) * 0.12
    flameCore.scale.y = 0.8 + Math.sin(elapsed * 23 + 0.8) * 0.16
    engineGlow.intensity = 3 + Math.sin(elapsed * 19) * 0.8
    stars.rotation.z = elapsed * 0.002

    if (!reducedMotion && progress > 0 && progress < 1) {
      for (let k = 0; k < 3; k++) {
        const i = trailIndex % TRAIL
        trailPositions[i * 3] = rocket.position.x + (Math.random() - 0.5) * 0.16
        trailPositions[i * 3 + 1] = rocket.position.y - 1.25 + (Math.random() - 0.5) * 0.16
        trailPositions[i * 3 + 2] = 0.6
        trailIndex++
      }
      trailGeometry.attributes.position!.needsUpdate = true
    }

    renderer.render(scene, camera)
    if (!reducedMotion) animationFrame = window.requestAnimationFrame(render)
  }
  render(startedAt)

  onBeforeUnmount(() => {
    window.cancelAnimationFrame(animationFrame)
    if (counterTimer) clearInterval(counterTimer)
    resizeObserver?.disconnect()
    if (onPointerMove) window.removeEventListener('pointermove', onPointerMove)
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
        object.geometry.dispose()
        const material = object.material as THREE.Material | THREE.Material[]
        if (Array.isArray(material)) material.forEach(m => m.dispose())
        else material.dispose()
      }
    })
    renderer?.dispose()
    renderer = null
  })
})
</script>

<style scoped>
.welcome-screen {
  --paper: #f4efff;
  --muted: #b4b9e8;
  --signal: #a78bfa;
  --signal-strong: #c4b5fd;
  --panel-border: rgba(196, 181, 253, 0.22);

  position: fixed;
  inset: 0;
  z-index: 60;
  width: 100%;
  height: 100dvh;
  overflow: hidden;
  isolation: isolate;
  color: var(--paper);
  cursor: pointer;
  background:
    radial-gradient(circle at 15% 15%, rgba(59, 130, 246, 0.45), transparent 38%),
    radial-gradient(circle at 85% 20%, rgba(147, 51, 234, 0.42), transparent 40%),
    radial-gradient(circle at 50% 100%, rgba(79, 70, 229, 0.36), transparent 45%),
    linear-gradient(135deg, #050a30 0%, #101b55 40%, #312078 75%, #5426a8 100%);
}

.welcome-canvas, .screen-grain, .orb {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.welcome-canvas { z-index: -2; pointer-events: none; }
.screen-grain {
  z-index: 0;
  pointer-events: none;
  opacity: 0.12;
  background-image: radial-gradient(rgba(231, 239, 255, 0.38) 0.6px, transparent 0.8px);
  background-size: 5px 5px;
  mask-image: linear-gradient(90deg, black, transparent 82%);
}
.orb { z-index: 0; pointer-events: none; filter: blur(60px); opacity: 0.5; }
.orb-one { transform: translate(-12%, 20%); background: radial-gradient(circle, rgba(59,130,246,0.45), transparent 55%); }
.orb-two { transform: translate(55%, -15%); background: radial-gradient(circle, rgba(168,85,247,0.42), transparent 50%); }

.orbit-ring {
  position: absolute;
  z-index: 0;
  right: -14vw;
  top: 6%;
  width: 64vw;
  height: 64vw;
  max-width: 900px;
  max-height: 900px;
  border: 1px solid rgba(167, 139, 250, 0.22);
  border-radius: 50%;
  transform: rotate(-18deg) scaleY(0.42);
  pointer-events: none;
}
.orbit-ring::after {
  content: "";
  position: absolute;
  inset: 9%;
  border: 1px dashed rgba(147, 197, 253, 0.16);
  border-radius: 50%;
}

.screen-header, .screen-footer {
  position: absolute;
  z-index: 3;
  left: clamp(24px, 5.5vw, 84px);
  right: clamp(24px, 5.5vw, 84px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  animation: fade-in 900ms 150ms ease both;
}
.screen-header { top: clamp(24px, 4.5vh, 48px); }
.screen-footer { bottom: clamp(26px, 5vh, 52px); color: var(--muted); }

.availability, .flight-status, .loader-status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.availability-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: linear-gradient(135deg, #9af1c6, #5ae4a5);
  box-shadow: 0 0 18px rgba(94, 221, 149, 0.8);
}
.edition { color: var(--muted); }
.edition span { padding: 0 5px; color: var(--signal); }
.status-line {
  width: 28px; height: 1px;
  background: linear-gradient(90deg, #a78bfa, #60a5fa);
}
.loader-status { color: #ddd6fe; letter-spacing: 0.12em; }
.status-count {
  min-width: 44px;
  text-align: right;
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  font-variant-numeric: tabular-nums;
}

.intro-copy {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: clamp(24px, 8vw, 140px);
  width: min(560px, 54vw);
  transform: translateY(-50%);
}
.intro-panel {
  position: relative;
  padding: clamp(1.15rem, 2vw, 1.9rem);
  border: 1px solid var(--panel-border);
  border-radius: 30px;
  background:
    radial-gradient(circle at 88% -10%, rgba(217, 70, 239, 0.22), transparent 46%),
    radial-gradient(circle at -10% 110%, rgba(56, 189, 248, 0.18), transparent 48%),
    linear-gradient(135deg, rgba(49, 46, 129, 0.52), rgba(20, 16, 60, 0.34));
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 28px 70px rgba(4, 6, 35, 0.48), inset 0 1px 0 rgba(255,255,255,0.14);
  animation: panel-arrive 950ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
}
@keyframes panel-arrive {
  from { opacity: 0; transform: translateY(34px) scale(0.985); }
  to { opacity: 1; transform: none; }
}
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }

.panel-eyebrow {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 14px;
  color: var(--muted);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  animation: fade-in 800ms 250ms ease both;
}
.panel-eyebrow span { color: var(--signal-strong); }

.intro-panel h1 {
  position: relative;
  margin: 0;
  color: var(--paper);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(56px, 6.6vw, 104px);
  font-weight: 400;
  line-height: 0.92;
  letter-spacing: -0.045em;
  text-shadow: 0 0 30px rgba(166, 180, 255, 0.15);
}
.line-mask { display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em; }
.line { display: block; animation: line-rise 950ms cubic-bezier(0.22, 0.8, 0.2, 1) both; }
.line-1 { animation-delay: 180ms; }
.line-2 { animation-delay: 340ms; }
@keyframes line-rise {
  from { transform: translateY(112%) rotate(2deg); opacity: 0; }
  to { transform: none; opacity: 1; }
}
.intro-panel h1 em {
  font-style: normal;
  background: linear-gradient(100deg, #a5b4fc, #c4b5fd 45%, #f0abfc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Animated work scene */
.work-scene {
  position: relative;
  z-index: 1;
  margin-top: 20px;
  height: 196px;
  border: 1px solid rgba(196, 181, 253, 0.3);
  border-radius: 22px;
  overflow: hidden;
  background: #141038;
  box-shadow: 0 22px 48px rgba(4, 6, 35, 0.5), inset 0 1px 0 rgba(255,255,255,0.16);
  animation: scene-reveal 1000ms 520ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
}
@keyframes scene-reveal {
  from { opacity: 0; clip-path: inset(0 0 100% 0 round 22px); transform: translateY(16px); }
  to { opacity: 1; clip-path: inset(0 0 0 0 round 22px); transform: none; }
}
.work-scene-inner {
  position: absolute;
  inset: -14px;
  transform: translate3d(calc(var(--mx, 0) * -10px), calc(var(--my, 0) * -8px), 0);
  transition: transform 300ms ease-out;
  will-change: transform;
}
.work-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 18%;
  animation: work-zoom 12s ease-in-out infinite alternate;
  will-change: transform;
}
@keyframes work-zoom {
  from { transform: scale(1.02) translateY(0); }
  to { transform: scale(1.16) translateY(-2.5%); }
}
.work-scene-shade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(10,8,40,0.18), transparent 45%, rgba(76,29,149,0.34)),
    linear-gradient(0deg, rgba(8,6,34,0.82), transparent 52%);
}
.work-scene-sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 42%, rgba(196,181,253,0.22) 50%, transparent 58%);
  transform: translateX(-120%);
  animation: work-sweep 4.6s ease-in-out infinite;
}
@keyframes work-sweep {
  0%, 55% { transform: translateX(-120%); }
  90%, 100% { transform: translateX(120%); }
}
.live-pill {
  position: absolute;
  top: 26px;
  left: 26px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0.4rem 0.75rem;
  border: 1px solid rgba(255,255,255,0.22);
  border-radius: 999px;
  background: rgba(12,10,44,0.58);
  backdrop-filter: blur(10px);
  color: #fff;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.live-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 12px rgba(52,211,153,0.95);
  animation: live-pulse 1.6s ease-in-out infinite;
}
@keyframes live-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.78); }
}
.typing-dots { display: inline-flex; gap: 3px; margin-left: 2px; }
.typing-dots i {
  width: 4px; height: 4px; border-radius: 50%;
  background: #c4b5fd;
  animation: typing-bounce 1.2s ease-in-out infinite;
}
.typing-dots i:nth-child(2) { animation-delay: 0.15s; }
.typing-dots i:nth-child(3) { animation-delay: 0.3s; }
@keyframes typing-bounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
  30% { transform: translateY(-4px); opacity: 1; }
}
.laptop {
  position: absolute;
  right: 30px;
  bottom: 24px;
  width: 168px;
  animation: laptop-float 4.5s ease-in-out infinite;
  filter: drop-shadow(0 18px 26px rgba(2,2,18,0.55));
}
@keyframes laptop-float {
  0%, 100% { transform: translateY(0) rotate(-1deg); }
  50% { transform: translateY(-7px) rotate(0.5deg); }
}
.laptop-screen {
  position: relative;
  height: 104px;
  padding: 10px 12px;
  border: 2px solid rgba(196,181,253,0.55);
  border-radius: 10px 10px 4px 4px;
  background: linear-gradient(160deg, #0b1026, #171238);
  overflow: hidden;
}
.laptop-bar { display: flex; gap: 5px; margin-bottom: 10px; }
.laptop-bar i { width: 7px; height: 7px; border-radius: 50%; background: #f87171; }
.laptop-bar i:nth-child(2) { background: #fbbf24; }
.laptop-bar i:nth-child(3) { background: #34d399; }
.code-lines { display: flex; flex-direction: column; gap: 7px; }
.code-line {
  height: 6px;
  border-radius: 999px;
  transform-origin: left;
  animation: code-type 4.2s steps(24) infinite;
}
.code-1 { width: 72%; background: linear-gradient(90deg, #38bdf8, #818cf8); }
.code-2 { width: 88%; margin-left: 12px; background: linear-gradient(90deg, #a78bfa, #e879f9); animation-delay: 0.45s; }
.code-3 { width: 58%; margin-left: 12px; background: linear-gradient(90deg, #34d399, #38bdf8); animation-delay: 0.9s; }
.code-4 { width: 80%; background: linear-gradient(90deg, #f0abfc, #818cf8); animation-delay: 1.35s; }
@keyframes code-type {
  0% { transform: scaleX(0); opacity: 0.4; }
  35%, 82% { transform: scaleX(1); opacity: 1; }
  100% { transform: scaleX(1); opacity: 0.25; }
}
.code-cursor {
  position: absolute;
  left: 12px;
  bottom: 10px;
  width: 8px;
  height: 13px;
  background: #ddd6fe;
  animation: cursor-blink 0.9s steps(1) infinite;
}
@keyframes cursor-blink {
  0%, 55% { opacity: 1; }
  56%, 100% { opacity: 0; }
}
.laptop-base {
  width: 112%;
  height: 9px;
  margin-left: -6%;
  border-radius: 3px 3px 12px 12px;
  background: linear-gradient(180deg, #c7d2fe, #6366f1);
}
.work-caption {
  position: absolute;
  left: 26px;
  bottom: 24px;
  max-width: 52%;
  margin: 0;
  color: #d7ddff;
  font-size: 13px;
  line-height: 1.5;
  text-shadow: 0 2px 14px rgba(0,0,0,0.65);
}
.work-caption strong {
  display: block;
  color: #fff;
  font-size: 18px;
  font-weight: 650;
}

.cta-row {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
  animation: fade-up 850ms 760ms cubic-bezier(0.22,0.8,0.2,1) both;
}
.primary-cta, .secondary-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
  padding: 0.85rem 1.5rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.12);
  font-size: 0.74rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 180ms ease, border-color 180ms ease;
}
.primary-cta {
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: white;
  box-shadow: 0 16px 32px rgba(99,102,241,0.35);
}
.secondary-cta { background: rgba(255,255,255,0.06); color: var(--paper); }
.primary-cta:hover, .secondary-cta:hover {
  transform: translateY(-2px);
  border-color: rgba(255,255,255,0.3);
}

.metric-row {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
  animation: fade-up 850ms 900ms cubic-bezier(0.22,0.8,0.2,1) both;
}
.metric-row li {
  padding: 0.8rem 0.95rem;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 18px;
  background: rgba(255,255,255,0.04);
}
.metric-row strong {
  display: block;
  font-size: clamp(1.15rem, 1.8vw, 1.7rem);
  color: var(--paper);
}
.metric-row span {
  display: block;
  margin-top: 4px;
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: none; }
}

.hero-chip {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0.75rem 1rem;
  border: 1px solid rgba(196,181,253,0.24);
  border-radius: 18px;
  background: rgba(30,27,75,0.52);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 20px 44px rgba(5,6,40,0.38);
  animation: chip-in 900ms cubic-bezier(0.22,0.8,0.2,1) both, float 6s 1.2s ease-in-out infinite;
}
.hero-chip strong { display: block; color: #fff; font-size: 13px; line-height: 1.25; }
.hero-chip small { color: var(--muted); font-size: 11px; }
.chip-apps { right: clamp(24px, 16vw, 260px); top: 20%; animation-delay: 700ms, 1.6s; }
.chip-ai { right: clamp(24px, 5vw, 76px); top: 37%; animation-delay: 900ms, 1.8s; }
.chip-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.dot-sky { background: #38bdf8; box-shadow: 0 0 16px rgba(56,189,248,0.85); }
.dot-fuchsia { background: #e879f9; box-shadow: 0 0 16px rgba(232,121,249,0.85); }
@keyframes chip-in {
  from { opacity: 0; transform: translateY(18px) scale(0.94); }
  to { opacity: 1; transform: none; }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.tap-hint {
  position: absolute;
  z-index: 3;
  left: 50%;
  bottom: 64px;
  transform: translateX(-50%);
  margin: 0;
  padding: 0.45rem 0.9rem;
  border: 1px solid rgba(255,255,255,0.18);
  border-radius: 999px;
  background: rgba(12,10,44,0.45);
  backdrop-filter: blur(10px);
  color: #ddd6fe;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  white-space: nowrap;
  animation: hint-pulse 2s ease-in-out infinite;
}
@keyframes hint-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

.launch-progress {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 4;
  height: 3px;
  background: rgba(238,233,255,0.12);
}
.launch-progress span {
  display: block;
  width: 100%;
  height: 100%;
  transform-origin: left;
  background: linear-gradient(90deg, #3b82f6, #8b5cf6, #c084fc);
  transition: transform 60ms linear;
}

@media (max-width: 960px) {
  .hero-chip { display: none; }
}

@media (max-width: 640px) {
  .screen-header, .screen-footer {
    left: 20px;
    right: 20px;
    font-size: 9px;
    letter-spacing: 0.07em;
  }
  .screen-header { top: 22px; }
  .screen-footer { bottom: 22px; }
  .footer-label { display: none; }
  .flight-status { display: none; }
  .loader-status { margin-left: auto; }

  .intro-copy {
    top: 64px;
    left: 16px;
    right: 16px;
    width: auto;
    transform: none;
  }
  .intro-panel { padding: 1.1rem; border-radius: 26px; }
  .panel-eyebrow { margin-bottom: 10px; font-size: 10px; }
  .intro-panel h1 { font-size: clamp(52px, 15.5vw, 72px); }
  .work-scene { height: 172px; margin-top: 16px; }
  .laptop { width: 132px; right: 22px; bottom: 20px; }
  .laptop-screen { height: 84px; }
  .work-caption { left: 22px; bottom: 20px; max-width: 46%; font-size: 11.5px; }
  .work-caption strong { font-size: 16px; }
  .live-pill { top: 22px; left: 22px; }
  .cta-row { flex-wrap: nowrap; margin-top: 16px; }
  .primary-cta, .secondary-cta {
    flex: 1;
    min-height: 46px;
    padding: 0.7rem 0.5rem;
    font-size: 0.66rem;
    letter-spacing: 0.1em;
    white-space: nowrap;
  }
  .metric-row { margin-top: 14px; gap: 9px; }
  .metric-row li { padding: 0.65rem 0.75rem; border-radius: 15px; }
  .orbit-ring { right: -45vw; top: 48%; width: 120vw; height: 120vw; }
  .tap-hint { bottom: 54px; }
}

@media (prefers-reduced-motion: reduce) {
  .intro-panel, .line, .work-scene, .cta-row, .metric-row,
  .hero-chip, .work-photo, .work-scene-sweep, .laptop,
  .code-line, .tap-hint, .screen-header, .screen-footer {
    animation: none;
  }
}
</style>
