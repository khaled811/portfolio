"use client"

import { useInView, usePrefersReducedMotion } from "@/lib/motion"

interface RevealWordsProps {
  text: string
  className?: string
  /** delay between words in ms */
  step?: number
}

/**
 * Reveals a heading word by word when it scrolls into view.
 * It splits on spaces only (never on letters), so Arabic letters stay joined.
 */
export function RevealWords({ text, className = "", step = 70 }: RevealWordsProps) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.3)
  const reduced = usePrefersReducedMotion()
  const words = text.split(/\s+/).filter(Boolean)

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block will-change-transform"
            style={{
              opacity: inView || reduced ? 1 : 0,
              transform: inView || reduced ? "none" : "translateY(0.55em)",
              transition: reduced
                ? "none"
                : `opacity 0.6s ease-out ${i * step}ms, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * step}ms`,
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </span>
  )
}
