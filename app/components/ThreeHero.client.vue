<template>
  <div ref="host" class="three-hero" aria-hidden="true">
    <canvas ref="canvas" class="h-full w-full" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const host = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)

let cleanup: (() => void) | null = null

onMounted(async () => {
  if (!host.value || !canvas.value) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Lazy-load Three.js only on the client, only when the hero mounts.
  const THREE = await import('three')
  if (!host.value || !canvas.value) return

  const renderer = new THREE.WebGLRenderer({ canvas: canvas.value, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)
  camera.position.set(0, 0, 9)

  const group = new THREE.Group()
  scene.add(group)

  // --- Particle sphere (fibonacci distribution) ---
  const COUNT = window.innerWidth < 640 ? 1400 : 2600
  const positions = new Float32Array(COUNT * 3)
  const colors = new Float32Array(COUNT * 3)
  const palette = [new THREE.Color('#38bdf8'), new THREE.Color('#818cf8'), new THREE.Color('#e879f9')]
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < COUNT; i++) {
    const y = 1 - (i / (COUNT - 1)) * 2
    const radius = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = golden * i
    const r = 2.55 + (Math.random() - 0.5) * 0.22
    positions[i * 3] = Math.cos(theta) * radius * r
    positions[i * 3 + 1] = y * r
    positions[i * 3 + 2] = Math.sin(theta) * radius * r
    const c = palette[i % palette.length]!
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const pMat = new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending })
  const points = new THREE.Points(pGeo, pMat)
  group.add(points)

  // --- Wireframe core + orbit rings ---
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.35, 1),
    new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true, transparent: true, opacity: 0.35 }),
  )
  group.add(core)

  const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.4 })
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.012, 8, 160), ringMat)
  ring1.rotation.x = Math.PI / 2.35
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.01, 8, 160),
    new THREE.MeshBasicMaterial({ color: 0xe879f9, transparent: true, opacity: 0.3 }))
  ring2.rotation.set(Math.PI / 1.8, 0.5, 0)
  group.add(ring1, ring2)

  // --- Floating geometric shards ---
  const shardGeos = [
    new THREE.OctahedronGeometry(0.22),
    new THREE.TetrahedronGeometry(0.26),
    new THREE.IcosahedronGeometry(0.18, 0),
  ]
  const shards: InstanceType<typeof THREE.Mesh>[] = []
  for (let i = 0; i < 14; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: palette[i % palette.length], wireframe: i % 2 === 0, transparent: true, opacity: 0.75,
    })
    const shard = new THREE.Mesh(shardGeos[i % shardGeos.length], mat)
    const angle = (i / 14) * Math.PI * 2
    shard.position.set(Math.cos(angle) * (3.9 + Math.random()), (Math.random() - 0.5) * 4.4, (Math.random() - 0.5) * 2.4)
    shard.userData = { speed: 0.4 + Math.random() * 0.8, offset: Math.random() * Math.PI * 2, baseY: shard.position.y }
    shards.push(shard)
    group.add(shard)
  }

  // --- Sizing ---
  const resize = () => {
    if (!host.value) return
    const { clientWidth: w, clientHeight: h } = host.value
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(host.value)

  // --- Mouse parallax (lerped) ---
  let targetX = 0, targetY = 0, mouseX = 0, mouseY = 0
  const onPointer = (e: PointerEvent) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2
    targetY = (e.clientY / window.innerHeight - 0.5) * 2
  }
  if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true })

  // --- Visibility gating: pause offscreen / hidden tab ---
  let visible = true
  const io = new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting }, { threshold: 0.02 })
  io.observe(host.value)
  let tabVisible = !document.hidden
  const onVis = () => { tabVisible = !document.hidden }
  document.addEventListener('visibilitychange', onVis)

  let raf = 0
  const clock = new THREE.Clock()
  const tick = () => {
    raf = requestAnimationFrame(tick)
    if (!visible || !tabVisible) return
    const t = clock.getElapsedTime()
    mouseX += (targetX - mouseX) * 0.045
    mouseY += (targetY - mouseY) * 0.045

    points.rotation.y = t * 0.07
    points.rotation.x = Math.sin(t * 0.18) * 0.12
    core.rotation.y = -t * 0.12
    core.rotation.x = t * 0.06
    ring1.rotation.z = t * 0.1
    ring2.rotation.z = -t * 0.07
    for (const s of shards) {
      s.position.y = s.userData.baseY + Math.sin(t * s.userData.speed + s.userData.offset) * 0.28
      s.rotation.x += 0.006 * s.userData.speed
      s.rotation.y += 0.008 * s.userData.speed
    }
    group.rotation.y = mouseX * 0.35
    group.rotation.x = mouseY * 0.22
    group.position.y = Math.sin(t * 0.6) * 0.08
    renderer.render(scene, camera)
  }

  if (reduced) {
    renderer.render(scene, camera) // single static frame
  } else {
    tick()
  }

  cleanup = () => {
    cancelAnimationFrame(raf)
    ro.disconnect(); io.disconnect()
    window.removeEventListener('pointermove', onPointer)
    document.removeEventListener('visibilitychange', onVis)
    scene.traverse((obj) => {
      const mesh = obj as InstanceType<typeof THREE.Mesh>
      mesh.geometry?.dispose?.()
      const mat = mesh.material as { dispose?: () => void } | undefined
      mat?.dispose?.()
    })
    renderer.dispose()
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<style scoped>
.three-hero { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.three-hero canvas { display: block; }
</style>
