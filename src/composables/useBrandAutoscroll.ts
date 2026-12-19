import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useBrandAutoscroll(viewport: Ref<HTMLElement | null>) {
  let frame = 0
  let intersection: IntersectionObserver | undefined
  let resize: ResizeObserver | undefined
  let hoverable: MediaQueryList | undefined
  let period = 0
  let touchUntil = 0
  let lastTime: number | undefined
  let remainder = 0

  function loopPosition(position: number) {
    if (!period) return position
    return period + ((position % period) + period) % period
  }

  function move(element: HTMLElement, distance: number, start: number) {
    element.scrollLeft = loopPosition(start + distance)
  }

  function animate(time: number) {
    const element = viewport.value
    if (!element) return
    const hovered = hoverable?.matches && element.matches(':hover')
    const interacting = element.matches(':focus-visible, :has(:focus-visible), .is-dragging')
    if (lastTime !== undefined && !hovered && !interacting && time >= touchUntil) {
      remainder += Math.min(time - lastTime, 32) * .048
      const pixels = Math.floor(remainder)
      if (pixels) {
        move(element, pixels, element.scrollLeft)
        remainder -= pixels
      }
    }
    lastTime = time
    frame = requestAnimationFrame(animate)
  }

  onMounted(() => {
    const element = viewport.value
    const group = element?.querySelector('.brands-group')
    if (!element || !group) return

    hoverable = matchMedia('(any-hover: hover)')
    const updatePeriod = () => {
      const width = group.getBoundingClientRect().width
      if (!width || width === period) return
      const position = period ? element.scrollLeft / period * width : 0
      period = width
      element.scrollLeft = loopPosition(position)
    }
    updatePeriod()
    resize = new ResizeObserver(updatePeriod)
    resize.observe(group)

    intersection = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      lastTime = undefined
      if (entry.isIntersecting) frame = requestAnimationFrame(animate)
    })
    intersection.observe(element)
  })

  onBeforeUnmount(() => {
    intersection?.disconnect()
    resize?.disconnect()
    cancelAnimationFrame(frame)
  })

  return {
    move,
    pauseTouch: () => { touchUntil = Infinity },
    resumeTouch: () => { touchUntil = performance.now() + 650 }
  }
}
