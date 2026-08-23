<script setup>
import { computed } from 'vue'
import { useCountUp } from '../composables/useCountUp'

const props = defineProps({
  value: { type: Number, required: true },
  suffix: { type: String, default: '' },
  label: { type: String, required: true }
})

const { root, display } = useCountUp(props.value, { suffix: props.suffix })

const text = computed(() => `${display.value}${props.suffix}`)
</script>

<template>
  <div ref="root" class="hero-metric">
    <strong>{{ text }}</strong>
    <span>{{ label }}</span>
  </div>
</template>
