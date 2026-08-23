<script setup>
import AiOrbit from './AiOrbit.vue'

defineProps({
  eyebrow: { type: String, default: 'AI · Backend' },
  title: { type: String, required: true },
  description: { type: String, required: true },
  tags: { type: Array, default: () => [] },
  compact: { type: Boolean, default: false }
})
</script>

<template>
  <article :class="['ai-insight-card', 'ai-glow-border', { 'ai-insight-card--compact': compact }]">
    <div class="ai-insight-card-inner">
      <div class="ai-insight-head">
        <AiOrbit v-if="!compact" size="sm" />
        <div>
          <p class="ai-insight-eyebrow">
            <span class="ai-dot" aria-hidden="true"></span>
            {{ eyebrow }}
          </p>
          <h3 class="ai-insight-title">{{ title }}</h3>
        </div>
      </div>
      <p class="ai-insight-desc">{{ description }}</p>
      <div v-if="tags.length" class="tag-row">
        <span v-for="tag in tags" :key="tag" class="tag tag-ai tag-animated">{{ tag }}</span>
      </div>
      <slot />
    </div>
  </article>
</template>
