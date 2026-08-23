<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

defineProps({
  theme: { type: String, required: true }
})

defineEmits(['toggle-theme'])

const route = useRoute()
const scrolled = ref(false)
const mobileOpen = ref(false)

const links = [
  { hash: '#home', label: 'Home' },
  { hash: '#about', label: 'About' },
  { hash: '#skills', label: 'Skills' },
  { hash: '#projects', label: 'Work' },
  { hash: '#experience', label: 'Experience' },
  { hash: '#contact', label: 'Contact' }
]

const sectionHref = (hash) => (route.path === '/' ? hash : `/${hash}`)

const onScroll = () => {
  scrolled.value = window.scrollY > 24
}

const closeMobile = () => {
  mobileOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header :class="['nav-wrap', { scrolled }]" role="banner">
    <div class="container nav-inner position-relative">
      <RouterLink class="nav-logo" to="/" @click="closeMobile">
        AR <span>Pial</span>
      </RouterLink>

      <ul class="nav-links">
        <li v-for="link in links" :key="link.hash">
          <a :href="sectionHref(link.hash)">{{ link.label }}</a>
        </li>
      </ul>

      <div class="nav-actions">
        <button type="button" class="nav-theme-btn" aria-label="Toggle theme" @click="$emit('toggle-theme')">
          <i :class="theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon'"></i>
        </button>
        <a :href="sectionHref('#contact')" class="btn-primary d-none d-lg-inline-flex" style="padding: 0.5rem 1rem; font-size: 0.8125rem">
          Contact
        </a>
        <button
          type="button"
          class="nav-mobile-btn d-lg-none"
          aria-label="Menu"
          @click="mobileOpen = !mobileOpen"
        >
          <i :class="mobileOpen ? 'bi bi-x-lg' : 'bi bi-list'"></i>
        </button>
      </div>

      <nav :class="['nav-mobile-menu', { open: mobileOpen }]" aria-label="Mobile">
        <a v-for="link in links" :key="link.hash" :href="sectionHref(link.hash)" @click="closeMobile">{{ link.label }}</a>
      </nav>
    </div>
  </header>
</template>
