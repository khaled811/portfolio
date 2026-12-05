"use client"

import { useEffect, useRef } from "react"
import { usePrefersReducedMotion } from "@/lib/motion"

interface ScrollReadTextProps {
  text: string
  className?: string
}

/**
 * Paragraph whose words light up one by one as it scrolls up the screen.
 * Splits on spaces only, so Arabic letters inside a word stay joined.
 * Opacity is written straight to the DOM (no React state) to keep scrolling smooth.
 */
export function ScrollReadText({ text, className = "" }: ScrollReadTextProps) {
  const root = useRef<HTMLParagraphElement>(null)
  const reduced = usePrefersReducedMotion()
  const words = text.split(/\s+/).filter(Boolean)

  useEffect(() => {
    const el = root.current
    if (!el || reduced) return
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"))
    const lit = new Array(spans.length).fill(true)
    let raf = 0

    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the paragraph enters at the bottom, 1 once it is in the upper part of the screen
      const p = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.5)))
      spans.forEach((s, i) => {
        const on = p * (spans.length + 1) > i + 0.5
        if (on !== lit[i]) {
          lit[i] = on
          s.style.opacity = on ? "1" : "0.22"
        }
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    spans.forEach((s) => {
      s.style.opacity = "0.22"
      lit.fill(false)
    })
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [reduced, text])

  return (
    <p ref={root} className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} data-w className="transition-opacity duration-300">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  )
}
