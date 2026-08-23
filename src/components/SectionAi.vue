<script setup>
defineProps({
  id: { type: String, required: true },
  glowSide: { type: String, default: 'right' },
  compact: { type: Boolean, default: false },
  variant: { type: String, default: 'default' }
})
</script>

<template>
  <section
    :id="id"
    :class="[
      'section-block',
      'section-ai',
      'section-with-ambient',
      `section-ai--${variant}`,
      { 'section-compact-top': compact }
    ]"
  >
    <div class="section-ambient-line" aria-hidden="true"></div>
    <div :class="['section-ai-glow', `section-ai-glow--${glowSide}`]" aria-hidden="true"></div>
    <div class="section-fx" aria-hidden="true">
      <div class="section-fx-mesh"></div>
      <div class="section-fx-ring"></div>
      <span v-for="n in 8" :key="n" class="section-fx-dot" :style="{ '--n': n }"></span>
    </div>
    <div class="container">
      <slot />
    </div>
  </section>
</template>
