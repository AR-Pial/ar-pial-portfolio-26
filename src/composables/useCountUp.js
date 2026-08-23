import { onMounted, onUnmounted, ref } from 'vue'

export function useCountUp(targetValue, options = {}) {
  const { duration = 1400, suffix = '', startOnMount = false } = options
  const display = ref(0)
  const done = ref(false)
  const root = ref(null)
  let observer
  let raf

  const animate = () => {
    if (done.value) return
    const start = performance.now()
    const from = 0
    const to = targetValue

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - t) ** 3
      display.value = Math.round(from + (to - from) * eased)
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        done.value = true
      }
    }

    raf = requestAnimationFrame(tick)
  }

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      display.value = targetValue
      done.value = true
      return
    }

    if (startOnMount) {
      animate()
      return
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate()
          observer?.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (root.value) observer.observe(root.value)
  })

  onUnmounted(() => {
    if (raf) cancelAnimationFrame(raf)
    observer?.disconnect()
  })

  const formatted = () => `${display.value}${suffix}`

  return { root, display, formatted, done }
}
