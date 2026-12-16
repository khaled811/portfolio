"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import { CONTACT_INFO, useLanguage } from "@/lib/language-context"

// The Rive runtime only loads in the browser, in its own chunk.
const DeskRive = dynamic(() => import("./desk-rive"), {
  ssr: false,
  loading: () => <div className="aspect-[680/224] w-full" />,
})

/** Developer's desk in front of Sana'a-style towers, with an invitation to talk. */
export function DeskScene() {
  const { language } = useLanguage()
  const isAr = language === "ar"
  const [waves, setWaves] = useState(0)

  const question = isAr ? "ما الفكرة التي تريدها أن تعمل؟" : "What idea do you want to make work?"
  const cta = isAr ? "احكِ لي عنها" : "Tell me about it"
  const text = isAr ? "مرحباً خالد، عندي فكرة وأريد أن نتحدث عنها." : "Hi Khaled, I have an idea I'd like to talk about."
  const href = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(text)}`

  return (
    <div className="mb-16">
      <DeskRive
        waveSignal={waves}
        label={isAr ? "مشهد تفاعلي لمكتب مطوّر أمام أبراج يمنية، يتبدل بين النهار والليل مع وضع الموقع" : "Interactive developer desk in front of Yemeni towers. It follows the site's light or dark mode"}
      />

      <div className="px-6 pt-10 text-center">
        <p className="mx-auto mb-5 max-w-xl text-2xl font-semibold leading-snug sm:text-3xl">{question}</p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onPointerEnter={() => setWaves((n) => n + 1)}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-105 active:scale-95 sm:text-base"
        >
          {cta}
        </a>
      </div>
    </div>
  )
}
