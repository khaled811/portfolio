"use client"

import { useEffect, useState } from "react"
import { usePrefersReducedMotion } from "@/lib/motion"

interface RotatingWordsProps {
  words: string[]
  interval?: number
  className?: string
}

/** Swaps between words with a short slide-in; stays on the first word when motion is reduced. */
export function RotatingWords({ words, interval = 2600, className = "" }: RotatingWordsProps) {
  const [index, setIndex] = useState(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || words.length < 2) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => window.clearInterval(id)
  }, [reduced, words.length, interval])

  return (
    <span className={`relative inline-block overflow-hidden align-bottom ${className}`}>
      <span key={words[index]} className="inline-block animate-word-in">
        {words[index]}
      </span>
    </span>
  )
}
