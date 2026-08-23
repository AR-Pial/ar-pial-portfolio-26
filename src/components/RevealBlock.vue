<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

defineProps({
  stagger: { type: Boolean, default: false }
})

const root = ref(null)
const isVisible = ref(false)
let observer

const markVisible = () => {
  isVisible.value = true
  if (observer) {
    observer.disconnect()
    observer = null
  }
}

const isInViewport = (el) => {
  const rect = el.getBoundingClientRect()
  return rect.top < window.innerHeight && rect.bottom > 0
}

onMounted(() => {
  const el = root.value
  if (!el) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    markVisible()
    return
  }

  if (isInViewport(el)) {
    markVisible()
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) markVisible()
    },
    { threshold: 0, rootMargin: '0px 0px 60px 0px' }
  )

  observer.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <div ref="root" :class="['reveal', 'reveal-fx', { show: isVisible, 'reveal-stagger': stagger }]">
    <slot />
  </div>
</template>
