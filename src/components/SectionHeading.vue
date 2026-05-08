<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  }
})
</script>

<template>
  <div class="section-heading text-center mb-5">
    <p class="section-subtitle text-uppercase">{{ subtitle }}</p>
    <h2 class="section-title">{{ title }}</h2>
  </div>
</template>
