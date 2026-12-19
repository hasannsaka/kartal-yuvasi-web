import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useBrandScroll(viewport: Ref<HTMLElement | null>) {
  let resize: ResizeObserver | undefined
  let period = 0

  function loopPosition(position: number) {
    if (!period) return position
    return period + ((position % period) + period) % period
  }

  function move(element: HTMLElement, distance: number, start: number) {
    element.scrollLeft = loopPosition(start + distance)
  }

  onMounted(() => {
    const element = viewport.value
    const group = element?.querySelector('.brands-group')
    if (!element || !group) return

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
  })

  onBeforeUnmount(() => resize?.disconnect())

  return { move }
}
