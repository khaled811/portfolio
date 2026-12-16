"use client"

/** A folded-paper plane, drawn pointing right. */
export function PaperPlane({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden>
      <path d="M2 4 L46 20 L14 22 Z" fill="var(--primary)" />
      <path d="M14 22 L46 20 L4 36 Z" fill="var(--primary)" opacity="0.65" />
      <path d="M14 22 L46 20 L16 29 Z" fill="var(--foreground)" opacity="0.25" />
    </svg>
  )
}

/**
 * The message's flight line: the plane advances as the form fills up,
 * and dips a little on every keystroke.
 */
export function FlightPath({ progress, keystrokes, rtl }: { progress: number; keystrokes: number; rtl: boolean }) {
  return (
    <div dir="ltr" aria-hidden className={`relative h-10 ${rtl ? "-scale-x-100" : ""}`}>
      <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-border" />
      <div
        className="absolute left-0 top-1/2 h-0.5 -translate-y-px rounded-full bg-primary transition-[width] duration-500"
        style={{ width: `${progress * 100}%` }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 transition-[left] duration-500 ease-out"
        style={{ left: `calc(${progress} * (100% - 2.75rem))` }}
      >
        {/* Re-keyed so the dip replays for each keystroke. */}
        <div key={keystrokes} className={keystrokes ? "animate-plane-dip" : ""}>
          <PaperPlane className="h-9 w-11" />
        </div>
      </div>
    </div>
  )
}
