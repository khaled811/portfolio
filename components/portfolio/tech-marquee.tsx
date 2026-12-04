"use client"

const TECH = [
  "Flutter",
  "Dart",
  "Riverpod",
  "Bloc",
  "Firebase",
  "Hive",
  "Laravel",
  "Filament",
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "REST APIs",
]

/** Slow, CSS-only scrolling strip of technologies. Pauses on hover. */
export function TechMarquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pe-3" aria-hidden={hidden || undefined}>
      {TECH.map((name) => (
        <li
          key={name}
          className="glass flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {name}
        </li>
      ))}
    </ul>
  )

  return (
    <div
      dir="ltr"
      aria-label="Technologies"
      className="group relative overflow-hidden border-y border-border/40 py-5"
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
      }}
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
