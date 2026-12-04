"use client"

import { useEffect, useRef } from "react"
import { useLanguage } from "@/lib/language-context"

/** Thin gradient bar at the top that fills as the page is scrolled. Updated without React re-renders. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  const { dir } = useLanguage()

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = bar.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div
      ref={bar}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-primary to-chart-2"
      style={{ transform: "scaleX(0)", transformOrigin: dir === "rtl" ? "right" : "left" }}
    />
  )
}
