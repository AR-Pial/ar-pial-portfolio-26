<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  lines: {
    type: Array,
    default: () => [
      '> bridge.init() — connecting LLM provider',
      '> auth.verify() — JWT scope OK',
      '> queue.listen() — celery worker ready',
      '> status — awaiting prompts'
    ]
  },
  interval: { type: Number, default: 2400 }
})

const active = ref(0)
let timer

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = window.setInterval(() => {
    active.value = (active.value + 1) % props.lines.length
  }, props.interval)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="ai-terminal" aria-live="polite">
    <div class="ai-terminal-bar">
      <span class="ai-terminal-dot"></span>
      <span class="ai-terminal-dot"></span>
      <span class="ai-terminal-dot"></span>
      <span class="ai-terminal-title">inference.log</span>
    </div>
    <div class="ai-terminal-body">
      <p
        v-for="(line, i) in lines"
        :key="line"
        :class="['ai-terminal-line', { active: i === active }]"
      >
        <span class="ai-terminal-prompt">›</span>{{ line }}
      </p>
    </div>
  </div>
</template>
