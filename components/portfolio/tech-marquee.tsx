"use client"

import { useEffect, useRef, useState } from "react"
import {
  Atom, Blocks, Braces, Database, FileType, Flame, Globe, LayoutDashboard,
  Layers, Server, Smartphone, Webhook, Wind, type LucideIcon,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const GROUPS: { en: string; ar: string; items: [string, LucideIcon][] }[] = [
  {
    en: "Mobile", ar: "الموبايل",
    items: [["Flutter", Smartphone], ["Dart", Braces], ["Riverpod", Layers], ["Bloc", Blocks], ["Firebase", Flame], ["Hive", Database]],
  },
  {
    en: "Backend", ar: "الخلفية",
    items: [["Laravel", Server], ["Filament", LayoutDashboard], ["REST APIs", Webhook]],
  },
  {
    en: "Web", ar: "الويب",
    items: [["Next.js", Globe], ["React", Atom], ["TypeScript", FileType], ["Tailwind CSS", Wind]],
  },
]

// Where each chip drifts while scattered: x px, y px, tilt deg.
const SCATTER = [
  [-46, -14, -9], [28, 18, 7], [-18, 24, 5], [52, -20, -6], [-60, 8, 8], [34, -24, -8], [-30, -18, 6],
  [44, 22, -5], [-52, 20, -7], [22, -16, 9], [-24, 26, -10], [58, 6, 6], [-40, -22, 7],
]

/** Technology chips that float loosely, then fly into their groups on hover, focus or tap. */
export function TechMarquee() {
  const { language } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const [tapped, setTapped] = useState(false)
  const [visible, setVisible] = useState(false)
  const gathered = hovered || tapped

  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  let n = 0
  return (
    <div
      ref={ref}
      aria-label="Technologies"
      tabIndex={0}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && setTapped((v) => !v)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative overflow-hidden border-y border-border/40 px-4 py-10 outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-center gap-x-10 gap-y-6">
        {GROUPS.map((group) => (
          <div key={group.en} className="flex max-w-md flex-col items-center gap-3">
            <span
              className={`text-xs font-medium text-primary transition-opacity duration-500 motion-reduce:opacity-100 ${
                gathered ? "opacity-100" : "opacity-0"
              }`}
            >
              {language === "ar" ? group.ar : group.en}
            </span>
            <ul dir="ltr" className="flex flex-wrap justify-center gap-x-3 gap-y-4">
              {group.items.map(([name, Icon]) => {
                const i = n++
                const [x, y, r] = SCATTER[i % SCATTER.length]
                return (
                  <li
                    key={name}
                    className="transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:!transform-none motion-reduce:transition-none"
                    style={{
                      transform: gathered ? "none" : `translate(${x / 12}px, ${y / 4}px) rotate(${r}deg)`,
                      transitionDelay: `${i * 25}ms`,
                    }}
                  >
                    <div
                      className={`glass flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        gathered ? "border-primary/40 text-foreground" : "animate-bob text-muted-foreground"
                      }`}
                      style={{ animationDelay: `${-i * 0.45}s`, animationPlayState: visible ? "running" : "paused" }}
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      {name}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
