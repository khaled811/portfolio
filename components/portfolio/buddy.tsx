"use client"

import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import css from "./buddy.module.css"

const SIZE = 60
const SECTIONS = ["about", "projects", "web", "contact"] as const
type Section = "home" | (typeof SECTIONS)[number]

const LINES: Record<Section, { ar: string; en: string }> = {
  home: { ar: "أهلاً! انزل معي", en: "Hi! Scroll down with me" },
  about: { ar: "هذا خالد، اضغط المصباح!", en: "That's Khaled. Try the lamp!" },
  projects: { ar: "تطبيقات اشتغل عليها", en: "Apps he has built" },
  web: { ar: "وأنظمة ويب أيضاً", en: "Web systems too" },
  contact: { ar: "هنا! أرسل فكرتك", en: "Here! Send your idea" },
}

/**
 * A small robot that stands on the edge of the next section (or the bottom of the screen),
 * walks across as the page scrolls, and leads the visitor to the contact form.
 */
export function Buddy() {
  const { language } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const eyesRef = useRef<SVGGElement>(null)
  const [section, setSection] = useState<Section>("home")
  const [walking, setWalking] = useState(false)
  const [talking, setTalking] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [side, setSide] = useState<"left" | "right">("left")
  const [facing, setFacing] = useState(1)
  const [gone, setGone] = useState(false)

  useEffect(() => setGone(sessionStorage.getItem("buddy-gone") === "1"), [])

  useEffect(() => {
    if (gone) return
    let frame = 0
    let stop: ReturnType<typeof setTimeout>
    let lastY = window.scrollY

    const place = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const vw = document.documentElement.clientWidth
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      const progress = max > 0 ? window.scrollY / max : 0

      // Walk from one margin to the other, ending beside the contact form.
      const x = 12 + progress * (vw - SIZE - 24)
      let ground = vh - 8
      let current: Section = "home"
      for (const id of SECTIONS) {
        const rect = document.getElementById(id)?.getBoundingClientRect()
        if (!rect) continue
        if (rect.top < vh * 0.55) current = id
        // Ride a section's edge while it crosses the lower half of the screen.
        else if (rect.top > vh * 0.55 && rect.top < vh - 8) ground = rect.top
      }
      el.style.transform = `translate3d(${x}px, ${ground - SIZE}px, 0)`
      setSection(current)
      setSide(x > vw / 2 ? "right" : "left")
    }

    const onScroll = () => {
      const down = window.scrollY >= lastY
      lastY = window.scrollY
      setFacing(down ? 1 : -1)
      setWalking(true)
      clearTimeout(stop)
      stop = setTimeout(() => setWalking(false), 180)
      if (!frame) frame = requestAnimationFrame(place)
    }
    const onPointer = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect()
      if (!r || !eyesRef.current) return
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 200))
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 3)) / 200))
      eyesRef.current.style.transform = `translate(${dx * 2}px, ${dy * 1.5}px)`
    }

    place()
    // Sections load lazily, so place again once they exist.
    const late = setTimeout(place, 1200)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    window.addEventListener("pointermove", onPointer, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(stop)
      clearTimeout(late)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      window.removeEventListener("pointermove", onPointer)
    }
  }, [gone])

  // Say something for a few seconds whenever a new section is reached.
  useEffect(() => {
    setTalking(true)
    const id = setTimeout(() => setTalking(false), 3500)
    return () => clearTimeout(id)
  }, [section])

  if (gone) return null

  const line = LINES[section][language === "ar" ? "ar" : "en"]
  const open = talking || hovered

  return (
    <div
      ref={ref}
      className="fixed left-0 top-0 z-30 transition-transform duration-300 ease-out will-change-transform motion-reduce:transition-none"
      style={{ width: SIZE, height: SIZE, transform: "translate3d(12px, 100vh, 0)" }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div
        dir={language === "ar" ? "rtl" : "ltr"}
        className={`absolute bottom-full mb-1 flex items-center gap-1 whitespace-nowrap rounded-2xl border border-border bg-card px-3 py-1.5 text-xs font-medium text-card-foreground shadow-md transition-opacity duration-300 ${
          side === "right" ? "right-0" : "left-0"
        } ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        {line}
        <button
          type="button"
          aria-label={language === "ar" ? "إخفاء الروبوت" : "Hide the robot"}
          onClick={() => {
            sessionStorage.setItem("buddy-gone", "1")
            setGone(true)
          }}
          className="ms-1 rounded-full p-0.5 text-muted-foreground hover:text-foreground"
        >
          <X className="h-3 w-3" />
        </button>
      </div>

      <button
        type="button"
        aria-label={language === "ar" ? "انتقل إلى التواصل" : "Go to contact"}
        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        className="block h-full w-full cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg
          viewBox="0 0 60 60"
          className={`h-full w-full ${walking ? css.walking : ""} ${section === "contact" ? css.pointing : ""}`}
          style={{ transform: `scaleX(${facing})` }}
          aria-hidden
        >
          <g className={css.legLeft}><rect x="18" y="46" width="8" height="12" rx="4" fill="#3F7A90" /></g>
          <g className={css.legRight}><rect x="34" y="46" width="8" height="12" rx="4" fill="#3F7A90" /></g>
          <g className={css.body}>
            <path d="M30 12V5" stroke="#3F7A90" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="30" cy="5" r="3.5" fill="#E39A63" className={css.antenna} />
            <rect x="11" y="11" width="38" height="28" rx="13" fill="#F6C79C" />
            <rect x="16" y="17" width="28" height="17" rx="8" fill="#23404D" />
            <g ref={eyesRef}>
              <rect x="21.500" y="22" width="5" height="7" rx="2.500" fill="#BFF0FF" className={css.eye} />
              <rect x="33.500" y="22" width="5" height="7" rx="2.500" fill="#BFF0FF" className={css.eye} />
            </g>
            <rect x="17" y="37" width="26" height="12" rx="6" fill="#5E93A6" />
            <circle cx="30" cy="43" r="2.500" fill="#FFF1E2" />
            <rect x="8" y="38" width="10" height="5" rx="2.500" fill="#F6C79C" />
            <g className={css.arm}><rect x="42" y="38" width="12" height="5" rx="2.500" fill="#F6C79C" /></g>
          </g>
        </svg>
      </button>
    </div>
  )
}
