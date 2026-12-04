'use client'

import { useEffect, useRef, useState } from 'react'
import { CheckCircle, Globe } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { usePrefersReducedMotion, useRichMotion } from '@/lib/motion'
import { RevealWords } from './reveal-words'

/**
 * One story, two screens: the admin dashboard on a laptop and the client app on a phone.
 * Every step swaps both screens so the visitor sees the same project from both sides.
 */
const STEPS = [
  {
    laptop: '/images/thulathi/dashboard.webp',
    phone: '/images/thulathi-app/home-new.webp',
    ar: { title: 'نظرة شاملة', desc: 'الإيرادات والمشاريع الجارية وتطور العملاء والخدمات في شاشة واحدة للإدارة.' },
    en: { title: 'Overview', desc: 'Revenue, active projects, client growth and services in one management screen.' },
  },
  {
    laptop: '/images/thulathi/requests.webp',
    phone: '/images/thulathi-app/onboarding-1.webp',
    ar: { title: 'طلب الخدمة', desc: 'يرسل العميل طلبه من التطبيق فيصل إلى لوحة الإدارة مع المرفقات وحالته المحدّثة.' },
    en: { title: 'Request', desc: 'The client submits from the app and it reaches the dashboard with attachments and live status.' },
  },
  {
    laptop: '/images/thulathi/contract.webp',
    phone: '/images/thulathi-app/onboarding-2.webp',
    ar: { title: 'توقيع العقد', desc: 'تُرسل الإدارة العقد ويوقّعه العميل من هاتفه، وتتابع الحالة خطوة بخطوة.' },
    en: { title: 'Contract', desc: 'Management sends the contract, the client signs on their phone, and every step is tracked.' },
  },
  {
    laptop: '/images/thulathi/installments.webp',
    phone: '/images/thulathi-app/home-active.webp',
    ar: { title: 'الدفعات', desc: 'جدولة الدفعات مع حالة كل واحدة وتذكير بالمستحق، وإيصالات السداد من العميل.' },
    en: { title: 'Payments', desc: 'Installment schedule with each status, due reminders and payment receipts from the client.' },
  },
  {
    laptop: '/images/thulathi/progress.webp',
    phone: '/images/thulathi-app/onboarding-3.webp',
    ar: { title: 'متابعة التنفيذ', desc: 'مراحل المشروع ونسبة الإنجاز تظهر للعميل في تطبيقه أولاً بأول.' },
    en: { title: 'Progress', desc: 'Project stages and completion appear in the client’s app as the work advances.' },
  },
]

const TAGS = ['Laravel', 'Filament', 'REST API', 'Playwright', 'Tailwind CSS', 'Flutter']
const STEP_MS = 5400

export function WebShowcase() {
  const { language } = useLanguage()
  const isAr = language === 'ar'
  const reduced = usePrefersReducedMotion()
  const rich = useRichMotion()

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false) // section is on screen
  const [seen, setSeen] = useState(false) // has been on screen once (entrance + preload)

  const sectionRef = useRef<HTMLElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { threshold: 0.25 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Preload every screen once, so changing step never shows a blank frame.
  useEffect(() => {
    if (!seen) return
    STEPS.forEach((s) => {
      new window.Image().src = s.laptop
      new window.Image().src = s.phone
    })
  }, [seen])

  // Auto-advance while visible and not hovered.
  useEffect(() => {
    if (reduced || paused || !visible) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % STEPS.length), STEP_MS)
    return () => window.clearTimeout(id)
  }, [active, paused, visible, reduced])

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current
    if (!rich || !el || frame.current) return
    const box = e.currentTarget.getBoundingClientRect()
    const { clientX, clientY } = e
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      const px = (clientX - box.left) / box.width - 0.5
      const py = (clientY - box.top) / box.height - 0.5
      el.style.transform = `rotateX(${-py * 5}deg) rotateY(${px * 7}deg)`
    })
  }
  const onLeave = () => {
    cancelAnimationFrame(frame.current)
    frame.current = 0
    if (tiltRef.current) tiltRef.current.style.transform = ''
  }

  const features = isAr
    ? ['لوحة تحكم كاملة للإدارة', 'تتبع الطلبات والعقود والتوقيع', 'جدولة الدفعات والفواتير', 'صلاحيات وإشعارات فورية', 'واجهة عربية RTL', 'اختبارات E2E آلية']
    : ['Complete admin dashboard', 'Requests, contracts & signing flow', 'Payment & invoice scheduling', 'Roles and real-time notifications', 'Arabic RTL interface', 'Automated E2E tests']

  const step = STEPS[active]
  const text = isAr ? step.ar : step.en

  return (
    <section id="web" ref={sectionRef} className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            seen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-flex items-center gap-2 text-primary font-mono text-sm tracking-wider uppercase">
            <Globe className="w-4 h-4" />
            {isAr ? 'مواقع وأنظمة ويب' : 'Web & Systems'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-4">
            <RevealWords text={isAr ? 'ثلاثي — نظام إدارة المشاريع' : 'Thulathi — Project Management System'} />
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {isAr
              ? 'لوحة تحكم وAPI متكاملة لشركة تصميم وتشطيب، مرتبطة بتطبيق للعملاء: من استلام الطلب وتوقيع العقد إلى الدفعات ومتابعة التنفيذ.'
              : 'A complete admin dashboard and API for a design & fit-out company, linked to a client app: from request intake and contract signing to payments and project follow-up.'}
          </p>
        </div>

        {/* Devices */}
        <div
          dir="ltr"
          onPointerMove={onMove}
          onPointerLeave={() => {
            onLeave()
            setPaused(false)
          }}
          onPointerEnter={() => setPaused(true)}
          className={`relative mx-auto w-full max-w-[980px] [perspective:1500px] transition-all duration-1000 ${
            seen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* soft glow */}
          <div
            aria-hidden
            className="absolute inset-x-[10%] top-[10%] bottom-[4%] rounded-full bg-gradient-to-br from-primary to-chart-2 opacity-20 blur-3xl"
          />

          <div ref={tiltRef} className="relative transition-transform duration-300 ease-out [transform-style:preserve-3d]">
            {/* Laptop */}
            <div className="relative mx-auto w-[90%]">
              <div className="rounded-t-[1.1rem] sm:rounded-t-[1.5rem] border-[6px] sm:border-[10px] border-b-0 border-neutral-900 bg-neutral-900 shadow-2xl ring-1 ring-white/10">
                {/* camera */}
                <span className="absolute left-1/2 top-[-2px] z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-neutral-600 sm:top-[-5px] sm:h-1.5 sm:w-1.5" />
                <div className="relative aspect-[16/10] overflow-hidden rounded-[0.35rem] sm:rounded-[0.55rem] bg-white">
                  {STEPS.map((s, i) => (
                    <img
                      key={s.laptop}
                      src={s.laptop}
                      alt={isAr ? s.ar.title : s.en.title}
                      width={1440}
                      height={900}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                      className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                        active === i ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-[1.04]'
                      }`}
                    />
                  ))}
                </div>
              </div>
              {/* base */}
              <div className="relative mx-auto -mt-px h-2 w-[104%] -translate-x-[1.9%] rounded-b-[1.2rem] bg-gradient-to-b from-neutral-300 to-neutral-500 shadow-xl dark:from-neutral-700 dark:to-neutral-800 sm:h-3.5">
                <span className="absolute left-1/2 top-0 h-1 w-[14%] -translate-x-1/2 rounded-b-md bg-black/25 sm:h-1.5" />
              </div>
            </div>

            {/* Phone */}
            <div className="absolute -bottom-4 right-[-1%] z-20 w-[22%] sm:-bottom-8 sm:right-[0%] sm:w-[19%]">
              <div className="relative aspect-[0.48] rounded-[14%/6.2%] bg-neutral-950 p-[3.4%] shadow-2xl ring-1 ring-white/15">
                <div className="relative h-full w-full overflow-hidden rounded-[12%/5.4%] bg-white">
                  {STEPS.map((s, i) => (
                    <img
                      key={s.phone}
                      src={s.phone}
                      alt=""
                      width={390}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                        active === i ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-3'
                      }`}
                    />
                  ))}
                </div>
                <span className="pointer-events-none absolute left-1/2 top-[1.8%] h-[1.1%] w-[26%] -translate-x-1/2 rounded-full bg-neutral-950" />
              </div>
            </div>

            {/* labels */}
            <span className="glass absolute -top-3 left-[8%] z-20 hidden items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-mono text-muted-foreground sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Laravel · Filament
            </span>
            <span className="glass absolute -top-3 right-[2%] z-30 hidden items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-mono text-muted-foreground sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-chart-2" /> Flutter
            </span>
          </div>
        </div>

        {/* Story steps */}
        <div
          className="mt-14 sm:mt-16"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          <div
            role="tablist"
            aria-label={isAr ? 'خطوات القصة' : 'Story steps'}
            className="mx-auto flex max-w-3xl snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:justify-center"
          >
            {STEPS.map((s, i) => {
              const t = isAr ? s.ar : s.en
              const on = active === i
              return (
                <button
                  key={t.title}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 snap-start overflow-hidden rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                    on ? 'bg-primary/15 text-foreground' : 'glass text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                        on ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                      }`}
                    >
                      {i + 1}
                    </span>
                    {t.title}
                  </span>
                  {on && !reduced && (
                    <span
                      key={`${active}-${visible}`}
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-primary animate-step-run"
                      style={{
                        animationDuration: `${STEP_MS}ms`,
                        animationPlayState: paused || !visible ? 'paused' : 'running',
                        transformOrigin: isAr ? 'right' : 'left',
                      }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          <p
            key={active}
            aria-live="polite"
            className="mx-auto mt-5 max-w-xl text-center text-sm sm:text-base leading-relaxed text-muted-foreground animate-slide-up"
          >
            {text.desc}
          </p>
        </div>

        {/* Features + tech */}
        <div className="mt-14 grid md:grid-cols-2 gap-8 items-start">
          <div className="grid sm:grid-cols-2 gap-3">
            {features.map((f) => (
              <div key={f} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">{f}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 md:justify-end">
            {TAGS.map((tag) => (
              <span key={tag} className="px-3 py-1.5 text-xs font-mono rounded-full bg-secondary text-secondary-foreground">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
