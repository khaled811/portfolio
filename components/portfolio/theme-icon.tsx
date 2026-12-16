"use client"

import { Moon, Sun } from "lucide-react"

/** Sun and moon that trade places with a turn when the theme changes. */
export function ThemeIcon({ dark }: { dark: boolean }) {
  const base = "absolute inset-0 h-5 w-5 transition-all duration-500 motion-reduce:transition-none"
  return (
    <span className="relative block h-5 w-5">
      <Sun className={`${base} ${dark ? "rotate-0 scale-100 opacity-100 group-hover:rotate-90" : "-rotate-180 scale-0 opacity-0"}`} />
      <Moon className={`${base} ${dark ? "rotate-180 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100 group-hover:-rotate-12"}`} />
    </span>
  )
}
