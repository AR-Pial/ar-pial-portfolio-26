<script setup>
import { onMounted, ref, watch } from 'vue'
import HomeView from './views/HomeView.vue'
import LoadingScreen from './components/LoadingScreen.vue'

const isLoading = ref(true)
const theme = ref(localStorage.getItem('theme') || 'dark')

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
  }, 900)
})
</script>

<template>
  <LoadingScreen v-if="isLoading" />
  <HomeView v-else :theme="theme" @toggle-theme="toggleTheme" />
</template>
