import type { Ref, RefObject } from "react"
import css from "./desk-art.module.css"

/*
 * The developer, from three 576x1024 renders that share the same head position
 * (typing, waving, waving with eyes shut). Coordinates below are in that space.
 */
const SCALE = 0.21
/** Where the picture sits on the 680x224 scene: face centred at x=485, laptop resting on the desk. */
export const PLACE = { x: 485 - 289 * SCALE, y: 214 - 1024 * SCALE }
/** The middle of the face, in scene coordinates. */
export const FACE = { x: 485, y: PLACE.y + 480 * SCALE }

const frame = (name: string) => ({ href: `/desk/dev-${name}.png`, width: 576, height: 1024 })

const HEAD = "M110 180H470V560L430 600Q390 672 289 678Q195 672 168 600L148 560L110 540Z"
// The hand overlaps the arm at the wrist, so no gap opens while it swings.
const WAVING_HAND = "M0 485H118V560L162 585V610L104 704L92 728H0Z"
const BODY = "M0 590H576V1024H0Z"
const BODY_WITHOUT_HAND = "M0 708H92L172 590H576V1024H0Z"
const HANDS = ["M60 912H158V1014H60Z", "M418 912H516V1014H418Z"]

// Each eye: the outline of its white, the upper lid, and where the iris rests.
const EYES = [
  { id: "eyeLeft", white: "M198.5 452.5Q208 436 228 436T255 453Q244 461.5 228 461.5T198.5 452.5Z", lid: "M198.5 452.5Q208 436 228 436T255 453", x: 230 },
  { id: "eyeRight", white: "M320.5 453Q329 437 347 437T377.5 452.5Q367 461.5 348 461.5T320.5 453Z", lid: "M320.5 453Q329 437 347 437T377.5 452.5", x: 345 },
]

export function Developer({
  headRef,
  irisRefs,
}: {
  headRef: Ref<SVGGElement>
  irisRefs: RefObject<(SVGGElement | null)[]>
}) {
  return (
    <g transform={`translate(${PLACE.x} ${PLACE.y}) scale(${SCALE})`}>
      <defs>
        <clipPath id="devHead"><path d={HEAD} /></clipPath>
        <clipPath id="devBody"><path d={BODY} /></clipPath>
        <clipPath id="devWaveBody"><path d={BODY_WITHOUT_HAND} /></clipPath>
        <clipPath id="devHand"><path d={WAVING_HAND} /></clipPath>
        <clipPath id="devBlink">
          <ellipse cx="228" cy="449" rx="46" ry="24" />
          <ellipse cx="347" cy="449" rx="46" ry="24" />
        </clipPath>
        {HANDS.map((d, i) => (
          <clipPath key={d} id={`devTyping${i}`}><path d={d} /></clipPath>
        ))}
        {EYES.map((eye) => (
          <clipPath key={eye.id} id={eye.id}><path d={eye.white} /></clipPath>
        ))}
      </defs>

      {/* typing: both hands on the keyboard, tapping in turn */}
      <g className={css.typingPose}>
        <image {...frame("typing")} clipPath="url(#devBody)" />
        {HANDS.map((d, i) => (
          <g key={d} className={i ? css.typeRight : css.typeLeft}>
            <image {...frame("typing")} clipPath={`url(#devTyping${i})`} />
          </g>
        ))}
      </g>

      {/* waving: the raised hand swings from the wrist */}
      <g className={css.wavingPose}>
        <image {...frame("wave")} clipPath="url(#devWaveBody)" />
        <g className={css.wavingHand}>
          <image {...frame("wave")} clipPath="url(#devHand)" />
        </g>
      </g>

      <g className={css.nod}>
        <g ref={headRef} className={css.follow} style={{ transformOrigin: "289px 640px" }}>
          <image {...frame("typing")} clipPath="url(#devHead)" />
          {EYES.map((eye, i) => (
            <g key={eye.id}>
              <path d={eye.white} fill="#EAE5E3" />
              <g clipPath={`url(#${eye.id})`}>
                <g ref={(el) => { irisRefs.current[i] = el }} className={css.follow}>
                  <circle cx={eye.x} cy="449" r="14.5" fill="#3A1D12" />
                  <circle cx={eye.x} cy="449" r="8" fill="#120806" />
                  <circle cx={eye.x + 4.7} cy="444.5" r="3.8" fill="#FFFFFF" />
                </g>
              </g>
              <path d={eye.lid} fill="none" stroke="#3A2118" strokeWidth="4" strokeLinecap="round" />
            </g>
          ))}
          <g className={css.blink}>
            <image {...frame("blink")} clipPath="url(#devBlink)" />
          </g>
        </g>
      </g>
    </g>
  )
}
