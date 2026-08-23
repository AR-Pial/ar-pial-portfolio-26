<script setup>
import { onMounted, ref, watch } from 'vue'
import { RouterView } from 'vue-router'
import BackToTop from './components/BackToTop.vue'
import CursorGlow from './components/CursorGlow.vue'
import LoadingScreen from './components/LoadingScreen.vue'

const getInitialTheme = () => {
  const stored = localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const isLoading = ref(true)
const theme = ref(getInitialTheme())

const applyTheme = (nextTheme) => {
  document.documentElement.setAttribute('data-theme', nextTheme)
}

const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

watch(theme, (nextTheme) => {
  localStorage.setItem('theme', nextTheme)
  applyTheme(nextTheme)
})

onMounted(() => {
  applyTheme(theme.value)
  window.setTimeout(() => {
    isLoading.value = false
  }, 650)
})
</script>

<template>
  <LoadingScreen v-if="isLoading" />
  <template v-else>
    <CursorGlow />
    <RouterView :theme="theme" @toggle-theme="toggleTheme" />
    <BackToTop />
  </template>
</template>
