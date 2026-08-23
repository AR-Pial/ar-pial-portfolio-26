<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  items: { type: Array, required: true },
  interval: { type: Number, default: 3200 }
})

const index = ref(0)
const visible = ref(true)
let timer

const cycle = () => {
  visible.value = false
  window.setTimeout(() => {
    index.value = (index.value + 1) % props.items.length
    visible.value = true
  }, 280)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = window.setInterval(cycle, props.interval)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <span class="rotating-text" aria-live="polite">
    <span :class="['rotating-text-inner', { 'is-fading': !visible }]">{{ items[index] }}</span>
  </span>
</template>
