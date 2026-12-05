"use client"

import { useEffect, useRef } from "react"
import { CONTACT_INFO, useLanguage } from "@/lib/language-context"
import { usePrefersReducedMotion } from "@/lib/motion"

const DUR = "16s"
const SKY_KT = "0;0.3;0.5;0.62;0.9;1"
const NIGHT_KT = "0;0.5;0.62;0.9;1"

// x, width, height of each tower (Sana'a-style tower houses)
const TOWERS: [number, number, number][] = [
  [22, 54, 150],
  [84, 44, 192],
  [136, 62, 128],
  [206, 42, 172],
  [256, 54, 118],
]
const GLASS = ["#E24B4A", "#EF9F27", "#1D9E75", "#378ADD"]
const FLOOR = 214

function Anim({
  off,
  attr,
  values,
  keyTimes,
  dur = DUR,
}: {
  off: boolean
  attr: string
  values: string
  keyTimes: string
  dur?: string
}) {
  if (off) return null
  return <animate attributeName={attr} dur={dur} repeatCount="indefinite" values={values} keyTimes={keyTimes} />
}

/**
 * Animated desk scene: a developer's desk in front of Sana'a-style towers,
 * moving from morning through sunset to night over 16 seconds.
 * Pure SVG/SMIL: no scripts, pauses while off-screen, static for reduced motion.
 */
export function DeskScene() {
  const { language } = useLanguage()
  const isAr = language === "ar"
  const reduced = usePrefersReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)

  // Pause the SMIL timeline while the scene is not on screen.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg || typeof svg.pauseAnimations !== "function") return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) svg.unpauseAnimations()
      else svg.pauseAnimations()
    })
    obs.observe(svg)
    return () => obs.disconnect()
  }, [])

  const stars = Array.from({ length: 16 }, (_, i) => ({
    x: 30 + ((i * 97) % 620),
    y: 16 + ((i * 53) % 96),
    r: 1 + (i % 3) * 0.5,
  }))

  const question = isAr ? "ما الفكرة التي تريدها أن تعمل؟" : "What idea do you want to make work?"
  const cta = isAr ? "احكِ لي عنها" : "Tell me about it"
  const text = isAr ? "مرحباً خالد، عندي فكرة وأريد أن نتحدث عنها." : "Hi Khaled, I have an idea I'd like to talk about."
  const href = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(text)}`

  return (
    <div className="mb-16 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
      <svg
        ref={svgRef}
        viewBox="0 0 680 280"
        width="100%"
        role="img"
        aria-label={isAr ? "مشهد متحرك لمكتب مطوّر أمام أبراج يمنية يمرّ من النهار إلى الليل" : "Animated developer desk in front of Yemeni towers, moving from day to night"}
        className="block h-auto w-full"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8EC5F2">
              <Anim off={reduced} attr="stop-color" values="#8EC5F2;#8EC5F2;#E8957A;#1B1B3A;#1B1B3A;#8EC5F2" keyTimes={SKY_KT} />
            </stop>
            <stop offset="1" stopColor="#DDEEFB">
              <Anim off={reduced} attr="stop-color" values="#DDEEFB;#DDEEFB;#FBD8B8;#3A3A6E;#3A3A6E;#DDEEFB" keyTimes={SKY_KT} />
            </stop>
          </linearGradient>
          <clipPath id="screenClip">
            <rect x="410" y="128" width="142" height="70" rx="2" />
          </clipPath>
        </defs>

        <rect width="680" height="280" fill="url(#sky)" />

        {/* stars (night only) */}
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#F1EFE8" opacity="0">
            <Anim off={reduced} attr="opacity" values="0;0;0.95;0.35;0.95;0;0" keyTimes={`0;0.55;${0.64 + (i % 4) * 0.01};0.72;0.86;0.93;1`} />
          </circle>
        ))}

        {/* sun and moon */}
        <g>
          <circle r="34" fill="#FAC775" opacity="0.28">
            <Anim off={reduced} attr="cx" values="70;300;520;520" keyTimes="0;0.3;0.55;1" />
            <Anim off={reduced} attr="cy" values="112;42;122;122" keyTimes="0;0.3;0.55;1" />
            <Anim off={reduced} attr="opacity" values="0.28;0.28;0;0;0.28" keyTimes="0;0.5;0.58;0.98;1" />
          </circle>
          <circle cx="70" cy="112" r="19" fill="#FAC775">
            <Anim off={reduced} attr="cx" values="70;300;520;520" keyTimes="0;0.3;0.55;1" />
            <Anim off={reduced} attr="cy" values="112;42;122;122" keyTimes="0;0.3;0.55;1" />
            <Anim off={reduced} attr="opacity" values="1;1;0;0;1" keyTimes="0;0.5;0.58;0.98;1" />
          </circle>
          <circle cx="140" cy="122" r="15" fill="#F1EFE8" opacity="0">
            <Anim off={reduced} attr="cx" values="140;140;330;570;570" keyTimes="0;0.55;0.75;0.95;1" />
            <Anim off={reduced} attr="cy" values="122;122;42;112;112" keyTimes="0;0.55;0.75;0.95;1" />
            <Anim off={reduced} attr="opacity" values="0;0;1;1;0" keyTimes="0;0.55;0.62;0.92;0.98" />
          </circle>
        </g>

        {/* clouds */}
        {[
          { x: 360, y: 52, s: 1 },
          { x: 560, y: 86, s: 0.75 },
        ].map((c, i) => (
          <g key={i} opacity="0.9">
            <Anim off={reduced} attr="opacity" values="0.9;0.9;0.55;0.08;0.08;0.9" keyTimes={SKY_KT} />
            <g transform={`translate(${c.x} ${c.y}) scale(${c.s})`}>
              <animateTransform attributeName="transform" type="translate" additive="sum" dur={`${46 + i * 14}s`} repeatCount="indefinite" values="-40 0;40 0;-40 0" />
              <ellipse cx="0" cy="0" rx="34" ry="11" fill="#FFFFFF" />
              <ellipse cx="-14" cy="-8" rx="17" ry="11" fill="#FFFFFF" />
              <ellipse cx="12" cy="-10" rx="20" ry="13" fill="#FFFFFF" />
            </g>
          </g>
        ))}

        {/* far hills */}
        <path d="M0 176 q90 -44 180 -10 t180 -6 t170 8 t150 -14 V214 H0z" fill="#BBD3E8">
          <Anim off={reduced} attr="fill" values="#BBD3E8;#BBD3E8;#D9A58F;#34345F;#34345F;#BBD3E8" keyTimes={SKY_KT} />
        </path>

        {/* Sana'a-style towers */}
        {TOWERS.map(([x, w, h], t) => {
          const top = FLOOR - h
          const floors = Math.floor((h - 26) / 38)
          return (
            <g key={t}>
              <rect x={x} y={top} width={w} height={h} fill="#D8C5A3">
                <Anim off={reduced} attr="fill" values="#D8C5A3;#D8C5A3;#C99F7B;#6E6A66;#6E6A66;#D8C5A3" keyTimes={SKY_KT} />
              </rect>
              <rect x={x - 2} y={top - 3} width={w + 4} height="7" rx="1.5" fill="#F4EFE6" />
              {Array.from({ length: floors }, (_, r) => {
                const wy = top + 22 + r * 38
                return (
                  <g key={r}>
                    <rect x={x} y={wy + 26} width={w} height="3" fill="#F4EFE6" />
                    {[0, 1].map((c) => {
                      const wx = x + 8 + c * (w / 2 - 2)
                      const lit = (t * 7 + r * 3 + c) % 3 !== 0
                      return (
                        <g key={c}>
                          <path d={`M${wx} ${wy + 22} v-11 a6 6 0 0 1 12 0 v11z`} fill="#4A4A47" stroke="#F4EFE6" strokeWidth="1.6">
                            {lit && <Anim off={reduced} attr="fill" values="#4A4A47;#4A4A47;#FAC775;#FAC775;#4A4A47" keyTimes={NIGHT_KT} />}
                          </path>
                          <circle cx={wx + 6} cy={wy + 1.5} r="3.2" fill={GLASS[(t + r + c) % 4]} />
                        </g>
                      )
                    })}
                  </g>
                )
              })}
            </g>
          )
        })}

        {/* desk */}
        <rect y={FLOOR} width="680" height="66" fill="#6B4F3A" />
        <rect y={FLOOR} width="680" height="4" fill="#8A6A50" />

        {/* lamp + light cone */}
        <polygon points="344,150 296,214 396,214" fill="#FAC775" opacity="0">
          <Anim off={reduced} attr="opacity" values="0;0;0.3;0.3;0" keyTimes={NIGHT_KT} />
        </polygon>
        <rect x="330" y="206" width="26" height="8" rx="3" fill="#444441" />
        <path d="M343 206 L343 168 L362 146" fill="none" stroke="#444441" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M352 140 h24 l-5 14 h-14z" fill="#5F5E5A" />

        {/* laptop */}
        <rect x="396" y="112" width="170" height="96" rx="7" fill="#2C2C2A" />
        <rect x="404" y="120" width="154" height="82" rx="3" fill="#1F1F1E" />
        <g clipPath="url(#screenClip)">
          <g>
            {!reduced && <animateTransform attributeName="transform" type="translate" dur="6s" repeatCount="indefinite" values="0 0;0 -48" keyTimes="0;1" />}
            {Array.from({ length: 14 }, (_, i) => {
              const cols = ["#5DCAA5", "#F0997B", "#AFA9EC", "#85B7EB"]
              const wd = [70, 100, 56, 86, 110, 64, 92][i % 7]
              const ind = [0, 14, 14, 28, 14, 0, 14][i % 7]
              return <rect key={i} x={416 + ind} y={132 + i * 12} width={wd} height="5" rx="2.5" fill={cols[i % 4]} />
            })}
          </g>
        </g>
        <path d="M382 214 h198 l-11 -8 h-176z" fill="#A8A69E" />

        {/* phone */}
        <g>
          <rect x="590" y="172" width="26" height="42" rx="5" fill="#2C2C2A" />
          <rect x="593" y="176" width="20" height="34" rx="3" fill="#5DCAA5" opacity="0.55">
            <Anim off={reduced} attr="opacity" values="0.45;0.45;0.95;0.95;0.45" keyTimes={NIGHT_KT} />
          </rect>
        </g>

        {/* mug with steam */}
        <rect x="628" y="190" width="24" height="24" rx="4" fill="#F4EFE6" />
        <path d="M652 197 q9 2 0 12" fill="none" stroke="#F4EFE6" strokeWidth="3" />
        {[0, 1].map((k) => (
          <path key={k} d={`M${634 + k * 8} 184 q-5 -8 0 -14 q5 -6 0 -12`} fill="none" stroke="#F4EFE6" strokeWidth="2" strokeLinecap="round" opacity="0">
            {!reduced && (
              <>
                <animate attributeName="opacity" dur="2.6s" begin={`${k * 0.9}s`} repeatCount="indefinite" values="0;0.75;0" keyTimes="0;0.5;1" />
                <animateTransform attributeName="transform" type="translate" dur="2.6s" begin={`${k * 0.9}s`} repeatCount="indefinite" values="0 4;0 -8" keyTimes="0;1" />
              </>
            )}
          </path>
        ))}

        {/* plant */}
        <rect x="654" y="196" width="20" height="18" rx="3" fill="#D85A30" />
        <ellipse cx="660" cy="188" rx="5" ry="12" fill="#1D9E75" transform="rotate(-22 660 188)" />
        <ellipse cx="670" cy="186" rx="5" ry="13" fill="#3B6D11" transform="rotate(18 670 186)" />
      </svg>

      <div className="px-6 py-7 text-center sm:py-9">
        <p className="mx-auto mb-5 max-w-xl text-2xl font-semibold leading-snug sm:text-3xl">{question}</p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-105 active:scale-95 sm:text-base"
        >
          {cta}
        </a>
      </div>
    </div>
  )
}
