"use client"

import { useMemo } from "react"
import { usePrefersReducedMotion } from "@/lib/motion"

const COLORS = ["var(--primary)", "var(--chart-2)", "#fbbf24", "#f472b6", "#34d399"]

interface ConfettiProps {
  /** Change this number to fire a new burst (0 = nothing). */
  burst: number
  count?: number
}

/** Small celebratory burst from the centre of its (relatively positioned) parent. */
export function Confetti({ burst, count = 26 }: ConfettiProps) {
  const reduced = usePrefersReducedMotion()
  const pieces = useMemo(() => {
    if (!burst) return []
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5
      const dist = 70 + Math.random() * 90
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 30,
        rot: Math.round(Math.random() * 540 - 270),
        color: COLORS[i % COLORS.length],
        w: 6 + Math.round(Math.random() * 5),
        h: 4 + Math.round(Math.random() * 6),
        delay: Math.round(Math.random() * 80),
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [burst])

  if (!burst || reduced) return null

  return (
    <span aria-hidden key={burst} className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute animate-confetti rounded-[2px]"
          style={
            {
              width: p.w,
              height: p.h,
              background: p.color,
              animationDelay: `${p.delay}ms`,
              "--cx": `${p.x}px`,
              "--cy": `${p.y}px`,
              "--cr": `${p.rot}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  )
}
