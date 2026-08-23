<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const visible = ref(false)

const onScroll = () => {
  visible.value = window.scrollY > 400
}

const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <button
    type="button"
    class="back-to-top"
    :class="{ visible }"
    aria-label="Back to top"
    @click="scrollTop"
  >
    <i class="bi bi-arrow-up" aria-hidden="true"></i>
  </button>
</template>