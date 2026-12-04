"use client"

import { useRef, type ReactNode } from "react"
import { useRichMotion } from "@/lib/motion"

interface TiltCardProps {
  children: ReactNode
  className?: string
  /** max rotation in degrees */
  max?: number
}

/** Card that tilts toward the pointer and shows a moving light glare. Plain div on touch / reduced motion. */
export function TiltCard({ children, className = "", max = 7 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const rich = useRichMotion()

  if (!rich) return <div className={className}>{children}</div>

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || frame.current) return
    const { clientX, clientY } = e
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      const r = el.getBoundingClientRect()
      const px = (clientX - r.left) / r.width
      const py = (clientY - r.top) / r.height
      el.style.transform = `perspective(800px) rotateX(${(0.5 - py) * max * 2}deg) rotateY(${(px - 0.5) * max * 2}deg) translateZ(0)`
      el.style.setProperty("--gx", `${px * 100}%`)
      el.style.setProperty("--gy", `${py * 100}%`)
      el.style.setProperty("--glare", "1")
    })
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    cancelAnimationFrame(frame.current)
    frame.current = 0
    el.style.transform = ""
    el.style.setProperty("--glare", "0")
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "var(--glare, 0)",
          background:
            "radial-gradient(260px circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.22), transparent 60%)",
          mixBlendMode: "soft-light",
        }}
      />
    </div>
  )
}
