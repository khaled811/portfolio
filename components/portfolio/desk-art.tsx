"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { usePrefersReducedMotion } from "@/lib/motion"
import { useTheme } from "@/lib/theme-context"
import * as art from "./desk-character"
import css from "./desk-art.module.css"

const WAVE_MS = 1600
const STARS: [number, number, number][] = [
  [30, 16, 1], [127, 69, 1.5], [224, 26, 2], [321, 79, 1], [418, 36, 1.5], [515, 89, 2], [612, 46, 1],
  [89, 99, 1.5], [186, 56, 2], [283, 109, 1], [380, 66, 1.5], [477, 23, 2], [574, 76, 1],
]

/** A fragment of the character's artwork (static strings from desk-character.ts). */
const Part = ({ svg, className }: { svg: string; className?: string }) => (
  <g className={className} dangerouslySetInnerHTML={{ __html: svg }} />
)

/**
 * The desk scene, drawn straight on the page background in the 680x224 space.
 * Its day/night follows the site theme, its lamp is a theme switch,
 * and the developer watches the pointer and waves.
 */
export function DeskArt({ label, waveSignal }: { label: string; waveSignal: number }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<SVGGElement>(null)
  const eyesRef = useRef<SVGGElement>(null)
  const waveTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [visible, setVisible] = useState(false)
  const [waving, setWaving] = useState(false)
  const [used, setUsed] = useState(false)
  const reduced = usePrefersReducedMotion()
  const { theme, toggleTheme } = useTheme()
  const { language } = useLanguage()
  const night = theme === "dark"

  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    obs.observe(box)
    return () => obs.disconnect()
  }, [])

  const wave = useCallback(() => {
    if (waveTimer.current) return
    setWaving(true)
    waveTimer.current = setTimeout(() => {
      waveTimer.current = undefined
      setWaving(false)
    }, WAVE_MS)
  }, [])

  useEffect(() => () => clearTimeout(waveTimer.current), [])

  // Say hello when the scene scrolls into view, and whenever the parent asks.
  useEffect(() => {
    if (visible && !reduced) wave()
  }, [visible, reduced, waveSignal, wave])

  // The head and eyes follow the pointer anywhere on the page.
  useEffect(() => {
    const box = boxRef.current
    if (!box || !visible || reduced) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = box.getBoundingClientRect()
        // -1..1 from the character's face, at (485, 98) in the drawing.
        const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width * (485 / 680))) / 320))
        const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * (98 / 224))) / 240))
        if (headRef.current) headRef.current.style.transform = `translate(${dx * 4}px, ${dy * 3}px)`
        // Inside the head group, so this is only the extra the eyes move.
        if (eyesRef.current) eyesRef.current.style.transform = `translate(${dx * 2}px, ${dy * 1.5}px)`
      })
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
    }
  }, [visible, reduced])

  const action =
    language === "ar"
      ? night ? "اضغط المصباح: وضع نهاري" : "اضغط المصباح: وضع ليلي"
      : night ? "Tap the lamp: light mode" : "Tap the lamp: dark mode"

  return (
    <div ref={boxRef} className="relative aspect-[680/224] w-full">
      <svg
        viewBox="0 0 680 224"
        role="img"
        aria-label={label}
        data-running={visible}
        className={`${css.scene} ${night ? css.isNight : ""} ${waving ? css.isWaving : ""}`}
      >
        <defs>
          <linearGradient id="deskLine" x1="0" x2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset="0.25" stopColor="var(--primary)" />
            <stop offset="0.8" stopColor="var(--primary)" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* sky */}
        <circle className={css.sun} cx="300" cy="46" r="19" fill="#F6C07A" />
        <circle className={css.moon} cx="420" cy="46" r="15" fill="#F1EFE8" />
        <g className={css.night}>
          {STARS.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} fill="#F1EFE8" />
          ))}
        </g>
        <g className={css.clouds} fill="#CFE3EC">
          <g className={css.drift}>
            <path d="M326 52C326 44 333 40 340 41C343 32 360 33 362 39C372 27 392 33 390 46C398 50 396 63 380 62H340C331 62 326 58 326 52Z" />
            <path d="M534 86C534 80 539 77 545 78C547 71 560 72 562 76C569 67 584 72 583 81C589 84 587 94 575 93H545C538 93 534 91 534 86Z" />
          </g>
        </g>

        {/* Old Sana'a */}
        <image href="/desk/sanaa-day.svg" width="680" height="224" />
        <image href="/desk/sanaa-night.svg" width="680" height="224" className={css.night} />

        <rect y="212" width="680" height="4" fill="url(#deskLine)" />

        {/* lamp */}
        <path className={css.night} d="M364 150L396 214H296Z" fill="#F6C07A" fillOpacity="0.3" />
        <rect x="330" y="206" width="26" height="8" rx="3" fill="#444441" />
        <path d="M343 208V168L362 146" fill="none" stroke="#444441" strokeWidth="3.2" />
        <path d="M352 140H376L371 154H357Z" fill="#5F5E5A" />

        {/* developer */}
        <Part svg={art.body} />
        <Part svg={art.arm} className={css.typingArm} />
        <g ref={headRef} className={css.follow}>
          <Part svg={art.head} />
          <g ref={eyesRef} className={css.follow}>
            <Part svg={art.eyes} />
          </g>
          <Part svg={art.lids} className={css.blink} />
        </g>
        <Part svg={art.laptop} />
        <Part svg={art.handL} className={css.typeLeft} />
        <g className={css.typingArm}>
          <Part svg={art.handR} className={css.typeRight} />
        </g>
        <Part svg={art.wave} className={css.waveArm} />

        {/* phone */}
        <rect x="590" y="172" width="26" height="42" rx="5" fill="#2C2C2A" />
        <rect x="593" y="176" width="20" height="34" rx="3" fill="#90A4AE" fillOpacity="0.55" />

        {/* mug */}
        <rect x="628" y="190" width="24" height="24" rx="4" fill="#F4EFE6" />
        <path d="M652 197C661 198 661 207 652 209" fill="none" stroke="#F4EFE6" strokeWidth="3" />
        <g fill="none" stroke="#CFE3EC" strokeWidth="2" strokeLinecap="round">
          <path className={css.steam} d="M634 184C631 179 631 174 634 170S637 162 634 158" />
          <path className={css.steamLate} d="M644 184C641 179 641 174 644 170S647 162 644 158" />
        </g>

        {/* plant */}
        <g className={css.plant}>
          <ellipse className={`${css.leaf} ${css.leafLeft}`} cx="660" cy="188" rx="5" ry="12" fill="#7A8B55" />
          <ellipse className={`${css.leaf} ${css.leafRight}`} cx="670" cy="186" rx="5" ry="13" fill="#566A3A" />
          <rect x="654" y="196" width="20" height="18" rx="3" fill="#E8C4A0" />
        </g>
      </svg>

      {/* Positions below are percentages of the drawing. Tap the developer for a wave. */}
      <div aria-hidden onClick={wave} onPointerEnter={wave} className="absolute left-[62%] top-[20%] h-[74%] w-[18%] cursor-pointer" />

      <button
        type="button"
        dir={language === "ar" ? "rtl" : "ltr"}
        aria-label={action}
        onClick={(e) => {
          setUsed(true)
          const r = e.currentTarget.getBoundingClientRect()
          toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 3 })
        }}
        className="group absolute left-[47%] top-[58%] h-[40%] min-h-11 w-[11%] min-w-11 cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="absolute left-[59%] top-[18%] flex h-4 w-4 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-0 rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
          <span className="relative m-auto h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-background" />
        </span>
        <span
          className={`pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-full border border-primary/40 bg-background/90 px-3 py-1 text-xs font-medium text-foreground shadow-sm transition-opacity duration-300 sm:text-sm ${
            used ? "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" : "opacity-100"
          }`}
        >
          {action}
        </span>
      </button>
    </div>
  )
}
