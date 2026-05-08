<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const root = ref(null)
const isVisible = ref(false)
let observer

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        isVisible.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.2 }
  )

  if (root.value) {
    observer.observe(root.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
  <div ref="root" :class="['reveal-block', { show: isVisible }]">
    <slot />
  </div>
</template>
