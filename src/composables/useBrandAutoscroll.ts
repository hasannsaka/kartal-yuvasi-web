import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useBrandAutoscroll(viewport: Ref<HTMLElement | null>) {
  let frame = 0
  let observer: IntersectionObserver | undefined
  let hover = false
  let visible = false
  let touchUntil = 0
  let lastTime: number | undefined
  let remainder = 0
  let reducedMotion: MediaQueryList | undefined

  function loopPosition(position: number) {
    const element = viewport.value
    const period = element?.querySelector('.brands-group')?.getBoundingClientRect().width
    if (reducedMotion?.matches || !period) return position
    return period + ((position % period) + period) % period
  }

  function move(element: HTMLElement, distance: number, start: number) {
    element.scrollLeft = loopPosition(start + distance)
  }

  function animate(time: number) {
    const element = viewport.value
    if (!visible || reducedMotion?.matches || !element) return
    if (lastTime && !hover && time >= touchUntil && !element.matches(':focus-visible, :has(:focus-visible), .is-dragging')) {
      remainder += Math.min(time - lastTime, 32) * .048
      const pixels = Math.floor(remainder)
      if (pixels) {
        element.scrollLeft = loopPosition(element.scrollLeft + pixels)
        remainder -= pixels
      }
    }
    lastTime = time
    frame = requestAnimationFrame(animate)
  }

  function sync() {
    cancelAnimationFrame(frame)
    lastTime = undefined
    if (visible && !reducedMotion?.matches) frame = requestAnimationFrame(animate)
  }

  onMounted(() => {
    if (!viewport.value) return
    reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    viewport.value.scrollLeft = loopPosition(0)
    reducedMotion.addEventListener('change', sync)
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(viewport.value)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    reducedMotion?.removeEventListener('change', sync)
    cancelAnimationFrame(frame)
  })

  return {
    move,
    pauseHover: () => { hover = true },
    resumeHover: () => { hover = false },
    pauseTouch: () => { touchUntil = Infinity },
    resumeTouch: () => { touchUntil = performance.now() + 650 }
  }
}
