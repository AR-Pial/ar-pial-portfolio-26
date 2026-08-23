<script setup>
defineProps({
  steps: {
    type: Array,
    required: true
  },
  label: { type: String, default: 'Integration flow' }
})
</script>

<template>
  <div class="ai-pipeline-wrap">
    <p v-if="label" class="ai-pipeline-title">{{ label }}</p>
    <div class="ai-pipeline" role="list">
      <template v-for="(step, i) in steps" :key="step.label">
        <div class="ai-pipeline-node" role="listitem">
          <span class="ai-pipeline-icon" aria-hidden="true">
            <span class="ai-pipeline-pulse"></span>
          </span>
          <span class="ai-pipeline-label">{{ step.label }}</span>
          <span v-if="step.sub" class="ai-pipeline-sub">{{ step.sub }}</span>
        </div>
        <div v-if="i < steps.length - 1" class="ai-pipeline-connector" aria-hidden="true">
          <span class="ai-pipeline-line"></span>
          <span class="ai-pipeline-packet"></span>
        </div>
      </template>
    </div>
  </div>
</template>
