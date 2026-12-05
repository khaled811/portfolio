"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"
import { Check, Cloud, CloudOff, Wifi, WifiOff, Save } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { usePrefersReducedMotion } from "@/lib/motion"

export interface ValueItem {
  id: "code" | "perf" | "reliable" | "ux"
  icon: ComponentType<{ className?: string }>
  title: string
  description: string
}

const CYCLE_MS = 6500

/* ------------------------------------------------------------------ demos */

/** "Code that lasts": a clean-architecture folder tree that types itself in. */
function CodeDemo({ isAr }: { isAr: boolean }) {
  const lines: [string, boolean?][] = [
    ["lib/"],
    ["├─ core/"],
    ["│   ├─ network/"],
    ["│   └─ theme/"],
    ["├─ features/"],
    ["│   └─ orders/"],
    ["│       ├─ data/"],
    ["│       ├─ domain/", true],
    ["│       └─ presentation/"],
    ["└─ main.dart"],
  ]
  return (
    <div className="space-y-4">
      <div dir="ltr" className="rounded-xl border border-border/60 bg-background/60 p-4 font-mono text-[13px] leading-6 sm:text-sm">
        {lines.map(([text, hot], i) => (
          <div
            key={text}
            className={`animate-line-in whitespace-pre ${hot ? "text-primary font-semibold" : "text-muted-foreground"}`}
            style={{ animationDelay: `${i * 120}ms` }}
          >
            {text}
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        {isAr
          ? "كل ميزة في طبقاتها: بيانات، ومنطق، وواجهة. فإضافة ميزة جديدة لا تكسر القديمة."
          : "Every feature lives in its own layers: data, domain and UI, so adding one never breaks another."}
      </p>
    </div>
  )
}

/** "Reliability": the app keeps working offline and syncs when the connection returns. */
function ReliabilityDemo({ isAr }: { isAr: boolean }) {
  const [online, setOnline] = useState(false)
  const [manual, setManual] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (manual || reduced) return
    const id = window.setInterval(() => setOnline((o) => !o), 2800)
    return () => window.clearInterval(id)
  }, [manual, reduced])

  const rows = isAr
    ? ["فاتورة #1042", "سند قبض #318", "مرتجع #77"]
    : ["Invoice #1042", "Receipt #318", "Return #77"]

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border/60 bg-background/60 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium transition-colors duration-500 ${
              online ? "bg-green-500/15 text-green-500" : "bg-amber-500/15 text-amber-500"
            }`}
          >
            {online ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
            {online ? (isAr ? "متصل" : "Online") : isAr ? "بدون إنترنت" : "Offline"}
          </span>
          <button
            type="button"
            onClick={() => {
              setManual(true)
              setOnline((o) => !o)
            }}
            className="rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {isAr ? "جرّب بنفسك" : "Try it"}
          </button>
        </div>
        <ul className="space-y-2">
          {rows.map((r, i) => (
            <li
              key={r}
              className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2.5 text-sm"
            >
              <span>{r}</span>
              <span
                className={`inline-flex items-center gap-1.5 text-xs transition-colors duration-500 ${
                  online ? "text-green-500" : "text-amber-500"
                }`}
                style={{ transitionDelay: `${i * 140}ms` }}
              >
                {online ? <Cloud className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
                {online ? (isAr ? "تمت المزامنة" : "Synced") : isAr ? "محفوظة محلياً" : "Saved locally"}
                {online ? <Check className="h-3.5 w-3.5" /> : <CloudOff className="h-3.5 w-3.5 opacity-60" />}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-sm text-muted-foreground">
        {isAr
          ? "العمل لا يتوقف عند انقطاع الإنترنت: يُحفظ محلياً ثم يُزامَن تلقائياً (كما في تطبيق ناجح)."
          : "Work doesn't stop when the network drops: it's saved locally and synced automatically (as in the Najeh app)."}
      </p>
    </div>
  )
}

/** "Real performance": a smooth 60 fps target visualised as a live frame graph. */
function PerformanceDemo({ isAr }: { isAr: boolean }) {
  const bars = Array.from({ length: 28 }, (_, i) => i)
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border/60 bg-background/60 p-4">
        <div className="mb-3 flex items-end justify-between">
          <div dir="ltr" className="font-mono">
            <span className="text-3xl font-bold text-primary">60</span>
            <span className="ms-1 text-xs text-muted-foreground">FPS</span>
          </div>
          <span className="text-xs text-muted-foreground">{isAr ? "هدف السلاسة" : "Smoothness target"}</span>
        </div>
        <div dir="ltr" className="relative flex h-24 items-end gap-[3px]">
          <span className="pointer-events-none absolute inset-x-0 top-[12%] border-t border-dashed border-primary/40" />
          {bars.map((i) => (
            <span
              key={i}
              className="animate-bar-bounce flex-1 origin-bottom rounded-t-sm bg-gradient-to-t from-primary/30 to-primary"
              style={{
                height: `${72 + ((i * 37) % 26)}%`,
                animationDelay: `${(i * 90) % 900}ms`,
                animationDuration: `${1100 + ((i * 53) % 500)}ms`,
              }}
            />
          ))}
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        {isAr
          ? "أبني للسلاسة منذ البداية: قوائم خفيفة، وصور مضغوطة، وتحميل عند الحاجة."
          : "Built for smoothness from day one: lean lists, compressed images and loading only when needed."}
      </p>
    </div>
  )
}

/** "Clear UX": a three-step request flow that plays itself. */
function UxDemo({ isAr }: { isAr: boolean }) {
  const [step, setStep] = useState(0)
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setStep((s) => (s + 1) % 3), 1900)
    return () => window.clearInterval(id)
  }, [reduced])

  const services = isAr
    ? ["تصميم داخلي", "تشطيب", "هوية بصرية"]
    : ["Interior", "Fit-out", "Branding"]

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border/60 bg-background/60 p-4">
        <div className="mb-4 flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="flex flex-1 items-center gap-2">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors duration-500 ${
                  step >= i ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                }`}
              >
                {step > i ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              {i < 2 && (
                <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-border/60">
                  <span
                    className="block h-full origin-left bg-primary transition-transform duration-700"
                    style={{ transform: `scaleX(${step > i ? 1 : 0})` }}
                  />
                </span>
              )}
            </span>
          ))}
        </div>

        <div key={step} className="animate-slide-up min-h-[120px]">
          {step === 0 && (
            <>
              <p className="mb-3 text-sm font-medium">{isAr ? "اختر الخدمة" : "Pick a service"}</p>
              <div className="flex flex-wrap gap-2">
                {services.map((s, i) => (
                  <span
                    key={s}
                    className={`rounded-full border px-3 py-1.5 text-xs ${
                      i === 0 ? "border-primary bg-primary/15 text-foreground" : "border-border/60 text-muted-foreground"
                    }`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <p className="mb-3 text-sm font-medium">{isAr ? "أخبرنا عن مشروعك" : "Tell us about your project"}</p>
              <div className="space-y-2">
                <div className="h-3 w-full rounded bg-secondary" />
                <div className="h-3 w-4/5 rounded bg-secondary" />
                <div className="h-3 w-3/5 rounded bg-secondary" />
              </div>
            </>
          )}
          {step === 2 && (
            <div className="flex flex-col items-center justify-center gap-2 py-4 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/15">
                <Check className="h-6 w-6 text-green-500" />
              </span>
              <p className="text-sm font-medium">{isAr ? "تم استلام طلبك" : "Request received"}</p>
            </div>
          )}
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        {isAr
          ? "ثلاث خطوات واضحة بدل شاشة مزدحمة: كل خطوة سؤال واحد."
          : "Three clear steps instead of one crowded screen: one question per step."}
      </p>
    </div>
  )
}

/* --------------------------------------------------------------- explorer */

export function ValueExplorer({ items }: { items: ValueItem[] }) {
  const { language } = useLanguage()
  const isAr = language === "ar"
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (reduced || paused || !visible) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % items.length), CYCLE_MS)
    return () => window.clearTimeout(id)
  }, [active, paused, visible, reduced, items.length])

  const current = items[active]

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6"
    >
      {/* list */}
      <div role="tablist" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {items.map((item, i) => {
          const on = i === active
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`relative overflow-hidden rounded-2xl p-4 text-start transition-colors sm:p-5 ${
                on ? "bg-primary/10 ring-1 ring-primary/40" : "glass hover:bg-secondary/40"
              }`}
            >
              <span className="flex items-start gap-4">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    on ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="mb-1 block text-base font-semibold sm:text-lg">{item.title}</span>
                  <span className="block text-sm leading-relaxed text-muted-foreground">{item.description}</span>
                </span>
              </span>
              {on && !reduced && (
                <span
                  key={`${active}-${visible}`}
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-0.5 animate-step-run bg-primary"
                  style={{
                    animationDuration: `${CYCLE_MS}ms`,
                    animationPlayState: paused || !visible ? "paused" : "running",
                    transformOrigin: isAr ? "right" : "left",
                  }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* live demo */}
      <div className="glass rounded-2xl p-5 sm:p-6 lg:min-h-[420px]">
        <div key={current.id} className="animate-slide-up">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <current.icon className="h-5 w-5 text-primary" />
            </span>
            <h4 className="text-base font-semibold sm:text-lg">{current.title}</h4>
          </div>
          {current.id === "code" && <CodeDemo isAr={isAr} />}
          {current.id === "perf" && <PerformanceDemo isAr={isAr} />}
          {current.id === "reliable" && <ReliabilityDemo isAr={isAr} />}
          {current.id === "ux" && <UxDemo isAr={isAr} />}
        </div>
      </div>
    </div>
  )
}
