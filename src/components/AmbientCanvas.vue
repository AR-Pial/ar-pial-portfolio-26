<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  density: { type: Number, default: 80 },
  linkDistance: { type: Number, default: 150 },
  lineAlpha: { type: Number, default: 0.22 },
  fixed: { type: Boolean, default: false }
})

const canvasRef = ref(null)
let ctx
let particles = []
let raf
let w = 0
let h = 0
let reducedMotion = false

class Particle {
  constructor() {
    this.reset(true)
  }

  reset(initial = false) {
    this.x = Math.random() * w
    this.y = Math.random() * h
    this.vx = (Math.random() - 0.5) * 0.4
    this.vy = (Math.random() - 0.5) * 0.4
    this.r = 0.9 + Math.random() * 1.4
    if (!initial) this.y = Math.random() < 0.5 ? 0 : h
  }

  step() {
    this.x += this.vx
    this.y += this.vy
    if (this.x < 0 || this.x > w) this.vx *= -1
    if (this.y < 0 || this.y > h) this.vy *= -1
  }
}

const measure = () => {
  if (props.fixed) {
    w = window.innerWidth
    h = window.innerHeight
    return
  }
  const el = canvasRef.value
  const parent = el?.parentElement
  w = parent?.clientWidth || window.innerWidth
  h = parent?.clientHeight || window.innerHeight
}

const resize = () => {
  const el = canvasRef.value
  if (!el) return
  measure()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  el.width = w * dpr
  el.height = h * dpr
  el.style.width = `${w}px`
  el.style.height = `${h}px`
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
}

const draw = () => {
  if (!ctx || reducedMotion) return
  ctx.clearRect(0, 0, w, h)

  particles.forEach((p) => p.step())

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i]
      const b = particles[j]
      const dx = a.x - b.x
      const dy = a.y - b.y
      const dist = Math.hypot(dx, dy)
      if (dist < props.linkDistance) {
        const alpha = (1 - dist / props.linkDistance) * props.lineAlpha
        ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
  }

  particles.forEach((p) => {
    ctx.fillStyle = 'rgba(59, 130, 246, 0.55)'
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
    ctx.fill()
  })

  raf = requestAnimationFrame(draw)
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const el = canvasRef.value
  if (!el || reducedMotion) return

  ctx = el.getContext('2d')
  resize()
  particles = Array.from({ length: props.density }, () => new Particle())

  window.addEventListener('resize', resize)
  draw()
})

onUnmounted(() => {
  if (raf) cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <canvas ref="canvasRef" :class="['ambient-canvas', { 'ambient-canvas--fixed': fixed }]" aria-hidden="true" />
</template>
