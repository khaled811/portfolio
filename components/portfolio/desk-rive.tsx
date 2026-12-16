"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Alignment, Fit, Layout, useRive } from "@rive-app/react-canvas"
import { useLanguage } from "@/lib/language-context"
import { usePrefersReducedMotion } from "@/lib/motion"
import { useTheme } from "@/lib/theme-context"

/**
 * The desk scene (public/desk-scene.riv), drawn straight on the page background.
 * Its day/night follows the site theme, its lamp is a theme switch,
 * and the developer watches the pointer and waves.
 */
export default function DeskRive({ label, waveSignal }: { label: string; waveSignal: number }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [used, setUsed] = useState(false)
  const reduced = usePrefersReducedMotion()
  const { theme, toggleTheme } = useTheme()
  const { language } = useLanguage()
  const night = theme === "dark"

  const { rive, RiveComponent } = useRive({
    src: "/desk-scene.riv",
    artboard: "DeskScene",
    stateMachines: "State Machine 1",
    autoplay: true,
    autoBind: true,
    layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
  })

  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    obs.observe(box)
    return () => obs.disconnect()
  }, [])

  // Stop rendering off-screen. With reduced motion, run only long enough to reach the current theme.
  useEffect(() => {
    if (!rive) return
    const isNight = rive.viewModelInstance?.boolean("isNight")
    if (isNight) isNight.value = night
    if (!visible) {
      rive.pause()
      return
    }
    rive.play("State Machine 1")
    if (!reduced) return
    const id = setTimeout(() => rive.pause(), 2500)
    return () => clearTimeout(id)
  }, [rive, visible, reduced, night])

  // The raised arm is posed from here: it swaps in for the typing arm, waves, and swaps back.
  const waveFrame = useRef(0)
  const pose = useCallback(
    (show: number, angle = 0) => {
      const vm = rive?.viewModelInstance
      if (!vm) return
      const set = (name: string, value: number) => {
        const prop = vm.number(name)
        if (prop) prop.value = value
      }
      set("waveShow", show)
      set("typeShow", 1 - show)
      set("waveAngle", angle)
    },
    [rive],
  )
  const wave = useCallback(() => {
    if (waveFrame.current) return
    const start = performance.now()
    const tick = (now: number) => {
      const t = (now - start) / 1600
      if (t >= 1) {
        waveFrame.current = 0
        pose(0)
        return
      }
      // Three side-to-side swings of the open palm.
      pose(1, Math.sin(t * Math.PI * 6) * 0.2)
      waveFrame.current = requestAnimationFrame(tick)
    }
    waveFrame.current = requestAnimationFrame(tick)
  }, [pose])

  useEffect(() => {
    pose(0)
    return () => {
      cancelAnimationFrame(waveFrame.current)
      waveFrame.current = 0
    }
  }, [pose])

  // Say hello when the scene scrolls into view, and whenever the parent asks.
  useEffect(() => {
    if (visible && !reduced) wave()
  }, [visible, reduced, waveSignal, wave])

  // The character's head and eyes follow the pointer anywhere on the page.
  useEffect(() => {
    const vm = rive?.viewModelInstance
    const box = boxRef.current
    if (!vm || !box || !visible || reduced) return
    let frame = 0
    const set = (name: string, value: number) => {
      const prop = vm.number(name)
      if (prop) prop.value = value
    }
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = box.getBoundingClientRect()
        // -1..1 from the character's face (485,98 on the 680x224 artboard).
        const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width * (485 / 680))) / 320))
        const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * (98 / 224))) / 240))
        set("headX", dx * 4)
        set("headY", dy * 3)
        set("eyeX", dx * 6)
        set("eyeY", dy * 4.5)
      })
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
    }
  }, [rive, visible, reduced])

  const action =
    language === "ar"
      ? night ? "اضغط المصباح: وضع نهاري" : "اضغط المصباح: وضع ليلي"
      : night ? "Tap the lamp: light mode" : "Tap the lamp: dark mode"

  return (
    <div ref={boxRef} className="relative aspect-[680/224] w-full">
      <div className="h-full w-full" role="img" aria-label={label}>
        <RiveComponent />
      </div>

      {/* Tap the developer to get a wave back. */}
      <div aria-hidden onClick={wave} onPointerEnter={wave} className="absolute left-[62%] top-[20%] h-[74%] w-[18%] cursor-pointer" />

      {/* Positions are percentages of the 680x224 artboard, over the lamp. */}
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
