"use client"

import { useEffect, useState } from "react"
import { Briefcase, GraduationCap, MapPin, Clock } from "lucide-react"
import { TiltCard } from "./tilt-card"

interface AboutBentoProps {
  isAr: boolean
  visible: boolean
  education: string
  experience: string
  experienceSub: string
}

/** Local time in Yemen, ticking every second (client only, to avoid hydration mismatch). */
function useYemenClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  if (!now) return null
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Aden",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ""
  return { hour: get("hour"), minute: get("minute"), second: Number(get("second")), period: get("dayPeriod") }
}

export function AboutBento({ isAr, visible, education, experience, experienceSub }: AboutBentoProps) {
  const clock = useYemenClock()
  const tile = "glass h-full rounded-2xl p-5 sm:p-6"
  const fade = `transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`

  return (
    <div className={`mb-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 ${fade}`}>
      {/* Education */}
      <TiltCard className="col-span-2 rounded-2xl">
        <div className={`${tile} flex items-start gap-4`}>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <GraduationCap className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="mb-1 text-lg font-semibold">{education}</h3>
            <p className="text-muted-foreground">Class of 2025</p>
          </div>
        </div>
      </TiltCard>

      {/* Experience */}
      <TiltCard className="col-span-2 rounded-2xl">
        <div className={`${tile} flex items-start gap-4`}>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Briefcase className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="mb-1 text-lg font-semibold">{experience}</h3>
            <p className="text-muted-foreground">{experienceSub}</p>
          </div>
        </div>
      </TiltCard>

      {/* Live clock */}
      <TiltCard className="rounded-2xl">
        <div className={`${tile} flex flex-col justify-between gap-4`}>
          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-4 w-4 text-primary" />
            {isAr ? "الوقت عندي الآن" : "My local time"}
          </span>
          <div dir="ltr" className="font-mono text-3xl font-bold tabular-nums sm:text-4xl">
            {clock ? (
              <>
                {clock.hour}
                <span className={clock.second % 2 === 0 ? "opacity-100" : "opacity-30"}>:</span>
                {clock.minute}
                <span className="ms-1.5 text-sm font-medium text-muted-foreground">
                  {isAr ? (clock.period === "AM" ? "ص" : "م") : clock.period}
                </span>
              </>
            ) : (
              <span className="opacity-30">--:--</span>
            )}
          </div>
          {/* seconds as a thin progress line */}
          <div className="h-0.5 overflow-hidden rounded-full bg-border/60">
            <div
              className="h-full origin-left rounded-full bg-primary transition-transform duration-1000 ease-linear"
              style={{ transform: `scaleX(${clock ? (clock.second + 1) / 60 : 0})` }}
            />
          </div>
        </div>
      </TiltCard>

      {/* Location */}
      <TiltCard className="rounded-2xl">
        <div className={`${tile} flex flex-col justify-between gap-4`}>
          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            {isAr ? "أعمل من" : "Based in"}
          </span>
          <div className="relative flex h-12 items-center">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
            </span>
            <span className="ms-3 text-2xl font-bold">{isAr ? "اليمن" : "Yemen"}</span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            <span className="hidden sm:inline">Asia/Aden · </span>UTC+3
          </span>
        </div>
      </TiltCard>

      {/* Availability */}
      <TiltCard className="col-span-2 rounded-2xl">
        <div className={`${tile} flex items-center justify-between gap-4`}>
          <div>
            <span className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              {isAr ? "الحالة" : "Status"}
            </span>
            <h3 className="text-lg font-semibold sm:text-xl">
              {isAr ? "متاح لمشاريع جديدة" : "Open to new projects"}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {isAr ? "أرد على رسالتك خلال 24 ساعة" : "I reply to your message within 24 hours"}
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 active:scale-95"
          >
            {isAr ? "ابدأ مشروعك" : "Start a project"}
          </a>
        </div>
      </TiltCard>
    </div>
  )
}
