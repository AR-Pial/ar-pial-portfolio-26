<script setup>
defineProps({
  size: { type: String, default: 'md' }
})
</script>

<template>
  <div :class="['ai-orbit', `ai-orbit--${size}`]" aria-hidden="true">
    <span class="ai-orbit-ring ai-orbit-ring-1"></span>
    <span class="ai-orbit-ring ai-orbit-ring-2"></span>
    <span class="ai-orbit-core"></span>
    <span class="ai-orbit-node ai-orbit-node-1"></span>
    <span class="ai-orbit-node ai-orbit-node-2"></span>
    <span class="ai-orbit-node ai-orbit-node-3"></span>
  </div>
</template>
