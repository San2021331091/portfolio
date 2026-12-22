<template>
  <!-- First screen: the "Ideas, in motion." rocket scene, now the permanent
       homepage hero instead of a splash screen that disappears. -->
  <section ref="hero" class="motion-hero" aria-label="Santosh Saha portfolio introduction">
    <canvas ref="canvas" class="motion-canvas" aria-hidden="true" />
    <div class="screen-grain" aria-hidden="true" />
    <div class="orb orb-one" aria-hidden="true" />
    <div class="orb orb-two" aria-hidden="true" />
    <div class="orbit-ring" aria-hidden="true" />
    <div class="panel-glow" aria-hidden="true" />

    <header class="screen-header">
      <span class="availability">
        <span class="availability-dot" />
        Independent developer
      </span>
      <span class="edition">Portfolio <span>·</span> 2026</span>
    </header>

    <div class="intro-copy">
      <div class="intro-panel">
        <h1>
          Ideas,<br>
          <em>in motion.</em>
        </h1>

        <!-- Animated scene: Santosh at work, with a live-coding laptop.
             The photo slowly zooms/pans with mouse parallax, code types
             itself on the laptop screen, and light sweeps across. -->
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
                  <span class="code-line line-1" />
                  <span class="code-line line-2" />
                  <span class="code-line line-3" />
                  <span class="code-line line-4" />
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
          <NuxtLink to="/myprojects" class="primary-cta">
            View projects
          </NuxtLink>
          <NuxtLink to="/contact" class="secondary-cta">
            Let’s connect
          </NuxtLink>
        </div>

        <ul class="metric-row" aria-label="Key statistics">
          <li><strong>6+</strong><span>Years</span></li>
          <li><strong>24</strong><span>Launches</span></li>
          <li><strong>∞</strong><span>Curiosity</span></li>
        </ul>

        <ul class="skill-pills" aria-label="Core skills">
          <li>Flutter · React Native</li>
          <li>Next.js · NestJS</li>
          <li>ML · LLM · RAG</li>
        </ul>
      </div>
    </div>

    <aside class="floating-card" aria-label="Current focus">
      <span class="floating-badge">Available for product design</span>
      <div class="mini-display">
        <span class="label">Current focus</span>
        <strong>Next-gen web experiences</strong>
      </div>
    </aside>

    <div class="hero-chip chip-apps" aria-hidden="true">
      <span class="chip-dot dot-sky" />
      <span><strong>Mobile Apps</strong><small>Flutter · React Native</small></span>
    </div>
    <div class="hero-chip chip-ai" aria-hidden="true">
      <span class="chip-dot dot-fuchsia" />
      <span><strong>AI Products</strong><small>ML · LLM · RAG</small></span>
    </div>

    <div class="scroll-cue" aria-hidden="true">
      <span class="scroll-cue-dot" />
    </div>

    <footer class="screen-footer">
      <span class="footer-label">Designing &amp; building for the web</span>
      <span class="flight-status">
        <span class="status-line" />
        Entering orbit
      </span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as THREE from 'three'

const canvas = ref<HTMLCanvasElement | null>(null)
const hero = ref<HTMLElement | null>(null)

let renderer: THREE.WebGLRenderer | null = null
let resizeObserver: ResizeObserver | null = null
let intersectionObserver: IntersectionObserver | null = null
let animationFrame = 0
let running = false
let onPointerMove: ((event: PointerEvent) => void) | null = null
let onVisibility: (() => void) | null = null

onMounted(() => {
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
      opacity: 0.8,
    }),
  )
  scene.add(stars)

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(2.7, 48, 32),
    new THREE.MeshStandardMaterial({
      color: 0x1d2a4d,
      roughness: 0.82,
      metalness: 0.12,
    }),
  )
  earth.position.set(1.4, -6.7, -2)
  scene.add(earth)

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.78, 48, 32),
    new THREE.MeshBasicMaterial({
      color: 0x8a8dff,
      transparent: true,
      opacity: 0.18,
      side: THREE.BackSide,
    }),
  )
  atmosphere.position.copy(earth.position)
  scene.add(atmosphere)

  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(3.18, 0.012, 3, 120),
    new THREE.MeshBasicMaterial({
      color: 0xa38dff,
      transparent: true,
      opacity: 0.38,
    }),
  )
  orbit.position.copy(earth.position)
  orbit.rotation.set(0.82, 0.18, -0.16)
  scene.add(orbit)

  // Rocket
  const rocket = new THREE.Group()
  const hullMaterial = new THREE.MeshStandardMaterial({
    color: 0xe9ecff,
    roughness: 0.28,
    metalness: 0.42,
  })
  const accentMaterial = new THREE.MeshStandardMaterial({
    color: 0x7a83ff,
    roughness: 0.35,
    metalness: 0.38,
  })
  const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x202c4a,
    roughness: 0.28,
    metalness: 0.6,
  })

  rocket.add(new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.27, 1.15, 20),
    hullMaterial,
  ))

  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.2, 0.48, 20),
    accentMaterial,
  )
  nose.position.y = 0.81
  rocket.add(nose)

  const cockpitWindow = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 16, 12),
    new THREE.MeshStandardMaterial({
      color: 0xa9d9ff,
      emissive: 0x4473cc,
      emissiveIntensity: 0.8,
      metalness: 0.35,
      roughness: 0.18,
    }),
  )
  cockpitWindow.position.set(0, 0.18, 0.2)
  rocket.add(cockpitWindow)

  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(0.245, 0.245, 0.09, 20),
    darkMaterial,
  )
  band.position.y = -0.36
  rocket.add(band)

  for (const side of [-1, 1]) {
    const fin = new THREE.Mesh(
      new THREE.ConeGeometry(0.19, 0.42, 3),
      accentMaterial,
    )
    fin.position.set(side * 0.2, -0.48, 0)
    fin.rotation.z = side * -0.68
    rocket.add(fin)

    const booster = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.095, 0.7, 12),
      hullMaterial,
    )
    booster.position.set(side * 0.29, -0.13, -0.02)
    rocket.add(booster)
  }

  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.82, 16),
    new THREE.MeshBasicMaterial({
      color: 0x9ec7ff,
      transparent: true,
      opacity: 0.9,
    }),
  )
  flame.position.y = -0.98
  flame.rotation.z = Math.PI
  rocket.add(flame)

  const flameCore = new THREE.Mesh(
    new THREE.ConeGeometry(0.09, 0.48, 12),
    new THREE.MeshBasicMaterial({
      color: 0xd9c2ff,
      transparent: true,
      opacity: 0.92,
    }),
  )
  flameCore.position.y = -0.92
  flameCore.rotation.z = Math.PI
  rocket.add(flameCore)

  const engineGlow = new THREE.PointLight(0x93bdff, 4.2, 3.8)
  engineGlow.position.y = -0.86
  rocket.add(engineGlow)

  scene.add(rocket)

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
    for (let index = 0; index < 900; index++) {
      starPositions[index * 3] = (Math.random() * 2 - 1) * viewport.halfWidth * 1.15
      starPositions[index * 3 + 1] = (Math.random() * 2 - 1) * 5.4
      starPositions[index * 3 + 2] = -5 + Math.random() * 2
    }
    stars.geometry.dispose()
    stars.geometry = new THREE.BufferGeometry()
    stars.geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(starPositions, 3),
    )

    const earthX = viewport.aspect < 0.8
      ? 0.2
      : Math.min(viewport.halfWidth * 0.3, 1.8)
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
    // Parallax for the animated work scene in the panel.
    hero.value?.style.setProperty('--mx', pointer.tx.toFixed(3))
    hero.value?.style.setProperty('--my', pointer.ty.toFixed(3))
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true })

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const startedAt = performance.now()

  const render = (now: number) => {
    if (!renderer) return
    const elapsed = (now - startedAt) / 1000

    pointer.x += (pointer.tx - pointer.x) * 0.04
    pointer.y += (pointer.ty - pointer.y) * 0.04

    // The rocket now hovers in place (it used to fly away with the splash):
    // below the panel on phones, to the right of it on larger screens.
    const mobile = viewport.aspect < 0.8
    const baseX = mobile ? 0.35 : viewport.halfWidth * 0.44
    const baseY = mobile ? -2.85 : -0.35
    const bob = reducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.17

    rocket.position.set(
      baseX + (reducedMotion ? 0 : Math.sin(elapsed * 0.55) * 0.08) + pointer.x * 0.18,
      baseY + bob - pointer.y * 0.12,
      1,
    )
    rocket.rotation.z = -0.32 + (reducedMotion ? 0 : Math.sin(elapsed * 0.7) * 0.045)
    rocket.rotation.y = pointer.x * 0.22

    flame.scale.y = 0.82 + Math.sin(elapsed * 17) * 0.12
    flameCore.scale.y = 0.8 + Math.sin(elapsed * 23 + 0.8) * 0.16
    engineGlow.intensity = 3 + Math.sin(elapsed * 19) * 0.8
    stars.rotation.z = elapsed * 0.002

    renderer.render(scene, camera)

    if (running && !reducedMotion) {
      animationFrame = window.requestAnimationFrame(render)
    }
  }

  const start = () => {
    if (running) return
    running = true
    animationFrame = window.requestAnimationFrame(render)
  }
  const stop = () => {
    running = false
    window.cancelAnimationFrame(animationFrame)
  }

  if (reducedMotion) {
    render(startedAt + 400)
  }
  else {
    intersectionObserver = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !document.hidden) start()
      else stop()
    }, { threshold: 0.02 })
    intersectionObserver.observe(element)

    onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }
    document.addEventListener('visibilitychange', onVisibility)
    start()
  }

  onBeforeUnmount(() => {
    stop()
    resizeObserver?.disconnect()
    intersectionObserver?.disconnect()
    if (onPointerMove) window.removeEventListener('pointermove', onPointerMove)
    if (onVisibility) document.removeEventListener('visibilitychange', onVisibility)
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
.motion-hero {
  --paper: #f4efff;
  --muted: #b4b9e8;
  --signal: #a78bfa;
  --signal-strong: #c4b5fd;
  --panel-border: rgba(196, 181, 253, 0.2);

  position: relative;
  /* Pull up under the fixed navbar so this is the true first screen. */
  margin-top: -4rem;
  width: 100%;
  min-height: max(100dvh, 900px);
  overflow: hidden;
  isolation: isolate;
  color: var(--paper);
  background:
    radial-gradient(circle at 15% 15%, rgba(59, 130, 246, 0.45), transparent 38%),
    radial-gradient(circle at 85% 20%, rgba(147, 51, 234, 0.4), transparent 40%),
    radial-gradient(circle at 50% 100%, rgba(79, 70, 229, 0.35), transparent 45%),
    linear-gradient(135deg, #050a30 0%, #101b55 40%, #312078 75%, #5426a8 100%);
}

.motion-canvas,
.screen-grain,
.orb {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.motion-canvas {
  z-index: -2;
  pointer-events: none;
}

.screen-grain {
  z-index: 0;
  pointer-events: none;
  opacity: 0.12;
  background-image: radial-gradient(rgba(231, 239, 255, 0.38) 0.6px, transparent 0.8px);
  background-size: 5px 5px;
  mask-image: linear-gradient(90deg, black, transparent 82%);
}

.orb {
  z-index: 0;
  pointer-events: none;
  filter: blur(60px);
  opacity: 0.5;
}

.orb-one {
  transform: translate(-12%, 20%);
  background: radial-gradient(circle, rgba(59, 130, 246, 0.45), transparent 55%);
}

.orb-two {
  transform: translate(55%, -15%);
  background: radial-gradient(circle, rgba(168, 85, 247, 0.4), transparent 50%);
}

.screen-header,
.screen-footer {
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
}

.screen-header {
  /* Below the fixed navbar pill. */
  top: calc(4rem + clamp(18px, 3.5vh, 34px));
}

.screen-footer {
  bottom: clamp(22px, 4vh, 44px);
  color: var(--muted);
}

.availability,
.flight-status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.availability-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9af1c6, #5ae4a5);
  box-shadow: 0 0 18px rgba(94, 221, 149, 0.8);
}

.edition {
  color: var(--muted);
}

.edition span {
  padding: 0 5px;
  color: var(--signal);
}

.intro-copy {
  position: absolute;
  z-index: 2;
  top: 54%;
  left: clamp(24px, 8vw, 140px);
  width: min(560px, 54vw);
  transform: translateY(-50%);
  animation: arrive 950ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
}

.intro-panel {
  position: relative;
  padding: clamp(1.15rem, 2vw, 2rem);
  border: 1px solid var(--panel-border);
  border-radius: 30px;
  background:
    radial-gradient(circle at 88% -10%, rgba(217, 70, 239, 0.22), transparent 46%),
    radial-gradient(circle at -10% 110%, rgba(56, 189, 248, 0.18), transparent 48%),
    linear-gradient(135deg, rgba(49, 46, 129, 0.52), rgba(20, 16, 60, 0.34));
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow:
    0 28px 70px rgba(4, 6, 35, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.intro-panel::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(
    120deg,
    rgba(168, 180, 255, 0.12),
    transparent 28%,
    transparent 72%,
    rgba(192, 132, 252, 0.12)
  );
  pointer-events: none;
}

.intro-panel h1 {
  position: relative;
  margin: 0;
  color: var(--paper);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(62px, 7.2vw, 112px);
  font-weight: 400;
  line-height: 0.9;
  letter-spacing: -0.045em;
  text-shadow: 0 0 30px rgba(166, 180, 255, 0.15);
}

.intro-panel h1 em {
  font-style: normal;
  font-weight: 400;
  background: linear-gradient(100deg, #a5b4fc, #c4b5fd 45%, #f0abfc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* ---- Animated work scene (photo + live-coding laptop) ---- */
.work-scene {
  position: relative;
  z-index: 1;
  margin-top: 24px;
  height: 196px;
  border: 1px solid rgba(196, 181, 253, 0.3);
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 22px 48px rgba(4, 6, 35, 0.5), inset 0 1px 0 rgba(255,255,255,0.16);
  background: #141038;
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
  animation: work-zoom 14s ease-in-out infinite alternate;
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
    linear-gradient(90deg, rgba(10, 8, 40, 0.18), transparent 45%, rgba(76, 29, 149, 0.34)),
    linear-gradient(0deg, rgba(8, 6, 34, 0.82), transparent 52%);
}

.work-scene-sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 42%, rgba(196, 181, 253, 0.22) 50%, transparent 58%);
  transform: translateX(-120%);
  animation: work-sweep 5.5s ease-in-out infinite;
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
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 999px;
  background: rgba(12, 10, 44, 0.58);
  backdrop-filter: blur(10px);
  color: #fff;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 12px rgba(52, 211, 153, 0.95);
  animation: live-pulse 1.6s ease-in-out infinite;
}

@keyframes live-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.78); }
}

.typing-dots {
  display: inline-flex;
  gap: 3px;
  margin-left: 2px;
}

.typing-dots i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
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
  filter: drop-shadow(0 18px 26px rgba(2, 2, 18, 0.55));
}

@keyframes laptop-float {
  0%, 100% { transform: translateY(0) rotate(-1deg); }
  50% { transform: translateY(-7px) rotate(0.5deg); }
}

.laptop-screen {
  position: relative;
  height: 104px;
  padding: 10px 12px;
  border: 2px solid rgba(196, 181, 253, 0.55);
  border-radius: 10px 10px 4px 4px;
  background: linear-gradient(160deg, #0b1026, #171238);
  overflow: hidden;
}

.laptop-bar {
  display: flex;
  gap: 5px;
  margin-bottom: 10px;
}

.laptop-bar i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #f87171;
}

.laptop-bar i:nth-child(2) { background: #fbbf24; }
.laptop-bar i:nth-child(3) { background: #34d399; }

.code-lines {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.code-line {
  height: 6px;
  border-radius: 999px;
  transform-origin: left;
  animation: code-type 4.8s steps(24) infinite;
}

.line-1 { width: 72%; background: linear-gradient(90deg, #38bdf8, #818cf8); }
.line-2 { width: 88%; margin-left: 12px; background: linear-gradient(90deg, #a78bfa, #e879f9); animation-delay: 0.5s; }
.line-3 { width: 58%; margin-left: 12px; background: linear-gradient(90deg, #34d399, #38bdf8); animation-delay: 1s; }
.line-4 { width: 80%; background: linear-gradient(90deg, #f0abfc, #818cf8); animation-delay: 1.5s; }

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
  margin: 0;
  color: #d7ddff;
  max-width: 52%;
  font-size: 13px;
  line-height: 1.5;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.65);
}

.work-caption strong {
  display: block;
  color: #fff;
  font-size: 18px;
  font-weight: 650;
}

.skill-pills {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}

.skill-pills li {
  padding: 0.42rem 0.8rem;
  border: 1px solid rgba(196, 181, 253, 0.28);
  border-radius: 999px;
  background: rgba(139, 92, 246, 0.14);
  color: #e9ddff;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.cta-row {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 26px;
}

.primary-cta,
.secondary-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
  padding: 0.85rem 1.5rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.74rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
}

.primary-cta {
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: white;
  box-shadow: 0 16px 32px rgba(99, 102, 241, 0.35);
}

.secondary-cta {
  background: rgba(255, 255, 255, 0.06);
  color: var(--paper);
}

.primary-cta:hover,
.secondary-cta:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.3);
}

.metric-row {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 26px 0 0;
  padding: 0;
  list-style: none;
}

.metric-row li {
  padding: 0.85rem 0.95rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.04);
}

.metric-row strong {
  display: block;
  font-size: clamp(1.2rem, 1.8vw, 1.8rem);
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

.floating-card {
  position: absolute;
  right: clamp(24px, 6vw, 86px);
  bottom: 15%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: min(260px, 28vw);
  padding: 1rem 1rem 0.9rem;
  border: 1px solid rgba(196, 181, 253, 0.2);
  border-radius: 22px;
  background: rgba(30, 27, 75, 0.5);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 26px 56px rgba(5, 6, 40, 0.4);
  animation: float 6s ease-in-out infinite;
}

.floating-badge {
  display: inline-flex;
  align-self: flex-start;
  padding: 0.38rem 0.75rem;
  border-radius: 999px;
  background: rgba(139, 92, 246, 0.18);
  color: #e9ddff;
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.mini-display {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mini-display .label {
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.mini-display strong {
  color: var(--paper);
  font-size: clamp(1rem, 1.3vw, 1.35rem);
  line-height: 1.3;
}

.status-line {
  width: 28px;
  height: 1px;
  background: linear-gradient(90deg, #a78bfa, #60a5fa);
}

.orbit-ring {
  position: absolute;
  z-index: 0;
  right: -12vw;
  top: 8%;
  width: 62vw;
  height: 62vw;
  max-width: 880px;
  max-height: 880px;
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

.panel-glow {
  position: absolute;
  z-index: 0;
  left: -6%;
  top: 18%;
  width: 58vw;
  height: 58vw;
  max-width: 720px;
  max-height: 720px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.32), transparent 65%);
  filter: blur(30px);
  pointer-events: none;
}

.hero-chip {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0.75rem 1rem;
  border: 1px solid rgba(196, 181, 253, 0.24);
  border-radius: 18px;
  background: rgba(30, 27, 75, 0.52);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 20px 44px rgba(5, 6, 40, 0.38);
  animation: float 6s ease-in-out infinite;
}

.hero-chip strong {
  display: block;
  color: #fff;
  font-size: 13px;
  line-height: 1.25;
}

.hero-chip small {
  color: var(--muted);
  font-size: 11px;
}

.chip-apps {
  right: clamp(24px, 16vw, 260px);
  top: 21%;
}

.chip-ai {
  right: clamp(24px, 5vw, 76px);
  top: 38%;
  animation-delay: -3s;
}

.chip-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.dot-sky {
  background: #38bdf8;
  box-shadow: 0 0 16px rgba(56, 189, 248, 0.85);
}

.dot-fuchsia {
  background: #e879f9;
  box-shadow: 0 0 16px rgba(232, 121, 249, 0.85);
}

.scroll-cue {
  position: absolute;
  z-index: 3;
  left: 50%;
  bottom: 20px;
  display: flex;
  justify-content: center;
  width: 24px;
  height: 40px;
  padding-top: 7px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  transform: translateX(-50%);
}

.scroll-cue-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ddd6fe;
  animation: scroll-cue 2s ease-in-out infinite;
}

@keyframes scroll-cue {
  0% { transform: translateY(0); opacity: 1; }
  70% { transform: translateY(15px); opacity: 0; }
  100% { transform: translateY(0); opacity: 0; }
}

@keyframes arrive {
  from {
    opacity: 0;
    transform: translate3d(0, calc(-50% + 24px), 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, -50%, 0);
  }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@media (max-width: 960px) {
  .floating-card {
    right: 26px;
    bottom: 13%;
    min-width: 215px;
  }
}

@media (max-width: 640px) {
  .motion-hero {
    /* Tall enough for the panel, the rocket below it, and the footer. */
    min-height: max(100dvh, 1120px);
  }

  .hero-chip {
    display: none;
  }

  .orbit-ring {
    right: -45vw;
    top: 46%;
    width: 120vw;
    height: 120vw;
  }

  .screen-header,
  .screen-footer {
    left: 20px;
    right: 20px;
    font-size: 9px;
    letter-spacing: 0.07em;
  }

  .screen-header {
    top: calc(4rem + 16px);
  }

  .intro-copy {
    top: calc(4rem + 52px);
    bottom: auto;
    left: 16px;
    right: 16px;
    width: auto;
    transform: none;
    animation: arrive-mobile 950ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
  }

  .intro-panel {
    padding: 1.25rem 1.1rem;
  }

  .intro-panel h1 {
    font-size: clamp(58px, 17.5vw, 84px);
  }

  .work-scene {
    height: 188px;
    margin-top: 20px;
  }

  .laptop {
    width: 138px;
    right: 22px;
    bottom: 20px;
  }

  .laptop-screen {
    height: 88px;
  }

  .work-caption {
    left: 22px;
    bottom: 20px;
    max-width: 46%;
    font-size: 11.5px;
  }

  .work-caption strong {
    font-size: 16px;
  }

  .live-pill {
    top: 22px;
    left: 22px;
  }

  .skill-pills li {
    font-size: 10.5px;
    padding: 0.38rem 0.7rem;
  }

  .cta-row {
    flex-direction: column;
    align-items: stretch;
  }

  .primary-cta,
  .secondary-cta {
    width: 100%;
  }

  .floating-card {
    display: none;
  }

  .footer-label {
    max-width: 46%;
  }

  @keyframes arrive-mobile {
    from {
      opacity: 0;
      transform: translate3d(0, 24px, 0);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .intro-copy,
  .floating-card,
  .work-photo,
  .work-scene-sweep,
  .laptop,
  .code-line,
  .scroll-cue-dot {
    animation: none;
  }
}
</style>
