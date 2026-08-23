<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const glow = ref(null)
const enabled = ref(false)
let x = 0
let y = 0
let tx = 0
let ty = 0
let raf

const onMove = (e) => {
  tx = e.clientX
  ty = e.clientY
}

const tick = () => {
  x += (tx - x) * 0.12
  y += (ty - y) * 0.12
  if (glow.value) {
    glow.value.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
  }
  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  enabled.value =
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!enabled.value) return
  window.addEventListener('mousemove', onMove, { passive: true })
  tick()
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMove)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <div v-if="enabled" ref="glow" class="cursor-glow" aria-hidden="true" />
</template>
