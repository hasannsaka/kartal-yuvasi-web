import { onBeforeUnmount } from 'vue'

const dragThreshold = 6

interface DragOptions {
  onMove?: (track: HTMLElement, distance: number, start: number) => void
  onRelease?: (distance: number, cancelled: boolean, start: number) => void
  touch?: boolean
}

interface Gesture {
  id: number
  track: HTMLElement
  startX: number
  startY: number
  scroll: number
  distance: number
}

export function useHorizontalDrag({ onMove, onRelease, touch = false }: DragOptions = {}) {
  let dragging = false
  let gesture: Gesture | undefined
  let blockClick = false

  function pointerdown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return
    finish(true)
    blockClick = false
    if (event.pointerType === 'touch' && !touch) return

    const track = event.currentTarget as HTMLElement
    gesture = {
      id: event.pointerId,
      track,
      startX: event.clientX,
      startY: event.clientY,
      scroll: track.scrollLeft,
      distance: 0
    }
    const doc = track.ownerDocument
    // Kayarken işaretçinin altındaki ürün değişse de hareketi izlemeye devam et.
    doc.addEventListener('pointermove', pointermove, { capture: true, passive: false })
    doc.addEventListener('pointerup', pointerup, true)
    doc.addEventListener('pointercancel', pointercancel, true)
    doc.defaultView?.addEventListener('blur', cancel)
  }

  function pointermove(event: PointerEvent) {
    if (gesture?.id !== event.pointerId) return
    if (event.pointerType === 'mouse' && !(event.buttons & 1)) {
      finish(true)
      return
    }

    const { track, startX, startY, scroll } = gesture
    const distance = startX - event.clientX
    if (!dragging) {
      const horizontal = Math.abs(distance)
      if (horizontal < dragThreshold || horizontal <= Math.abs(event.clientY - startY)) return
      track.classList.add('is-dragging')
      dragging = true
      blockClick = true
    }
    event.preventDefault()
    gesture.distance = distance
    if (onMove) onMove(track, distance, scroll)
    else track.scrollLeft = scroll + distance
  }

  function finish(cancelled: boolean) {
    if (!gesture) return
    const { track, distance, scroll } = gesture
    gesture = undefined

    const doc = track.ownerDocument
    doc.removeEventListener('pointermove', pointermove, true)
    doc.removeEventListener('pointerup', pointerup, true)
    doc.removeEventListener('pointercancel', pointercancel, true)
    doc.defaultView?.removeEventListener('blur', cancel)

    if (dragging) {
      track.classList.remove('is-dragging')
      dragging = false
      onRelease?.(distance, cancelled, scroll)
    }
  }

  function pointerup(event: PointerEvent) {
    if (gesture?.id === event.pointerId) finish(false)
  }

  function pointercancel(event: PointerEvent) {
    if (gesture?.id === event.pointerId) cancel()
  }

  function cancel() {
    finish(true)
  }

  onBeforeUnmount(cancel)

  const listeners = {
    pointerdown,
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
