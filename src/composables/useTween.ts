import { onBeforeUnmount, ref, watch } from 'vue'

// Animates a number toward `source()` for use in SVG attributes (x, width, transform), so moving
// parts of a diagram stay in the diagram's own units. CSS lengths inside an SVG (transform:
// translate(..px), width: ..px) can be scaled wrongly under browser zoom.
// Starts at the current value without animating (so print and export show the end state).
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

export function useTween(source: () => number, { duration = 450, delay = 0 } = {}) {
  const value = ref(source())
  let frame = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  const stop = () => {
    cancelAnimationFrame(frame)
    clearTimeout(timer)
  }
  watch(source, (to) => {
    stop()
    timer = setTimeout(() => {
      const from = value.value
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        value.value = from + (to - from) * ease(t)
        if (t < 1)
          frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, delay)
  })
  onBeforeUnmount(stop)
  return value
}
