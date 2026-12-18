const dragThreshold = 6

interface DragOptions {
  onMove?: (track: HTMLElement, distance: number, start: number) => void
  onRelease?: (distance: number, cancelled: boolean, start: number) => void
  touch?: boolean
}
interface Gesture { id: number; start: number; scroll: number; distance: number }

export function useHorizontalDrag({ onMove, onRelease, touch = false }: DragOptions = {}) {
  let dragging = false
  let gesture: Gesture | undefined
  let blockClick = false

  function pointerdown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || (event.pointerType === 'touch' && !touch)) return
    blockClick = false
    gesture = { id: event.pointerId, start: event.clientX, scroll: (event.currentTarget as HTMLElement).scrollLeft, distance: 0 }
  }

  function pointermove(event: PointerEvent) {
    if (gesture?.id !== event.pointerId) return
    const track = event.currentTarget as HTMLElement
    const distance = gesture.start - event.clientX
    if (!dragging) {
      if (Math.abs(distance) < dragThreshold) return
      track.setPointerCapture(event.pointerId)
      track.classList.add('is-dragging')
      dragging = true
      blockClick = true
    }
    event.preventDefault()
    gesture.distance = distance
    if (onMove) onMove(track, distance, gesture.scroll)
    else track.scrollLeft = gesture.scroll + distance
  }

  function finish(event: PointerEvent, cancelled: boolean) {
    if (gesture?.id !== event.pointerId) return
    const track = event.currentTarget as HTMLElement
    if (dragging) {
      track.classList.remove('is-dragging')
      if (onRelease) onRelease(gesture.distance, cancelled, gesture.scroll)
      dragging = false
    }
    gesture = undefined
  }

  const listeners = {
    pointerdown,
    pointermove,
    pointerup: (event: PointerEvent) => finish(event, false),
    pointercancel: (event: PointerEvent) => finish(event, true),
    lostpointercapture: (event: PointerEvent) => {
      if (event.target === event.currentTarget) finish(event, true)
    },
    pointerleave: (event: PointerEvent) => { if (!dragging) finish(event, true) },
    dragstart: (event: DragEvent) => event.preventDefault()
  }

  function stopDragClick(event: MouseEvent) {
    if (!blockClick || event.detail === 0) return
    event.preventDefault()
    event.stopPropagation()
    blockClick = false
  }

  return { listeners, stopDragClick }
}
