import { onMounted, onUnmounted, ref } from 'vue'

export function usePrefersReducedMotion() {
  const reduced = ref(false)
  let mq
  let handler

  onMounted(() => {
    mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.value = mq.matches
    handler = (e) => {
      reduced.value = e.matches
    }
    mq.addEventListener('change', handler)
  })

  onUnmounted(() => {
    if (mq && handler) mq.removeEventListener('change', handler)
  })

  return reduced
}
