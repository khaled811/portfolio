"use client"

import { useEffect, useRef } from "react"
import { useRichMotion } from "@/lib/motion"

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, summary, label[for], [data-cursor]"

/**
 * A soft ring that trails the mouse and grows over interactive elements.
 * The native cursor stays visible. Only mounted for real mouse pointers.
 */
export function CursorFollower() {
  const rich = useRichMotion()
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!rich) return
    const ringEl = ring.current
    const dotEl = dot.current
    if (!ringEl || !dotEl) return

    let tx = -100, ty = -100 // target
    let x = -100, y = -100 // eased position
    let raf = 0
    let visible = false
    let scale = 1
    let targetScale = 1
    let down = false

    const loop = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      scale += (targetScale - scale) * 0.18
      ringEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`
      const moving = Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 || Math.abs(targetScale - scale) > 0.01
      raf = moving ? requestAnimationFrame(loop) : 0
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      tx = e.clientX
      ty = e.clientY
      dotEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`
      if (!visible) {
        visible = true
        x = tx
        y = ty
        ringEl.style.opacity = "1"
        dotEl.style.opacity = "1"
      }
      const hot = (e.target as Element | null)?.closest?.(INTERACTIVE)
      targetScale = down ? 0.8 : hot ? 1.9 : 1
      ringEl.dataset.hot = hot ? "true" : "false"
      kick()
    }
    const onDown = () => {
      down = true
      targetScale = 0.8
      kick()
    }
    const onUp = () => {
      down = false
      targetScale = ringEl.dataset.hot === "true" ? 1.9 : 1
      kick()
    }
    const onLeave = () => {
      visible = false
      ringEl.style.opacity = "0"
      dotEl.style.opacity = "0"
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown, { passive: true })
    window.addEventListener("pointerup", onUp, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [rich])

  if (!rich) return null

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full border border-primary/60 bg-primary/5 opacity-0 transition-[opacity,background-color] duration-200 data-[hot=true]:bg-primary/15"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-primary opacity-0 transition-opacity duration-200"
      />
    </>
  )
}
