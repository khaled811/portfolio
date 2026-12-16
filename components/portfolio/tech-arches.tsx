import type { CSSProperties } from "react"

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

// Git history drawn as a tree: [path, seconds before it grows].
const BRANCHES: [string, number][] = [
  ["M62 318V96", 0],
  ["M62 268C62 244 24 248 24 222V190", 0.7],
  ["M62 236C62 212 106 214 106 190V142", 1],
  ["M106 170C106 150 130 152 130 134V118", 1.6],
  ["M62 170C62 148 28 150 28 128V106", 1.5],
  ["M24 190C24 172 62 176 62 156", 1.9],
]
// Commits: [x, y, colour, seconds before it appears].
const COMMITS: [number, number, string, number][] = [
  [62, 290, "var(--arch-leaf)", 0.4], [24, 216, "var(--arch-accent)", 1.3], [24, 190, "var(--arch-accent)", 1.6],
  [106, 190, "var(--arch-leaf)", 1.5], [106, 142, "var(--arch-leaf)", 2], [130, 118, "var(--arch-accent)", 2.3],
  [28, 106, "var(--arch-leaf)", 2.2], [62, 156, "var(--primary)", 2.5], [62, 96, "var(--primary)", 2.1],
]
// Code lines in the editor: [x, y, width, colour].
const CODE: [number, number, number, string][] = [
  [118, 112, 46, "var(--arch-accent)"], [132, 130, 70, "var(--primary)"], [132, 148, 52, "var(--arch-leaf)"],
  [146, 166, 60, "var(--arch-blue-deep)"], [146, 184, 38, "var(--arch-accent)"], [132, 202, 66, "var(--primary)"],
  [118, 220, 30, "var(--arch-leaf)"],
]

/** Two quiet corners of the hero: a Git tree beside a code editor, and an app screen above the steps of a project. */
export function TechArches() {
  const base = "pointer-events-none absolute bottom-0 h-auto w-[30vw] min-w-28 max-w-sm opacity-60 sm:opacity-100"
  return (
    <>
      <svg viewBox="0 0 300 360" className={`${base} left-0`} aria-hidden>
        {/* code editor with an arched top */}
        <path d="M84 360V128C84 72 124 40 165 40S246 72 246 128V360Z" fill="var(--arch-blue)" />
        <path d="M98 360V132C98 84 130 56 165 56S232 84 232 132V360Z" fill="var(--arch-panel)" />
        {["var(--arch-peach)", "var(--arch-accent)", "var(--arch-leaf)"].map((c, i) => (
          <circle key={c} cx={150 + i * 15} cy="84" r="4.5" fill={c} />
        ))}
        {CODE.map(([x, y, w, c], i) => (
          <rect key={y} x={x} y={y} width={w} height="7" rx="3.5" fill={c} className="arch-type" style={delay(i * 0.45)} />
        ))}

        {/* Git tree */}
        <g fill="none" stroke="var(--arch-leaf)" strokeWidth="4" strokeLinecap="round">
          {BRANCHES.map(([d, s]) => (
            <path key={d} d={d} pathLength={1} className="arch-grow" style={delay(s)} />
          ))}
        </g>
        {COMMITS.map(([x, y, c, s], i) => (
          <g key={`${x}-${y}`} className="arch-pop" style={delay(s)}>
            <circle cx={x} cy={y} r="9" fill={c} className="arch-sway" style={delay(-i * 0.7)} />
            <circle cx={x} cy={y} r="3.5" fill="var(--arch-panel)" className="arch-sway" style={delay(-i * 0.7)} />
          </g>
        ))}

        {/* small server */}
        {[318, 340].map((y, i) => (
          <g key={y}>
            <rect x="30" y={y} width="78" height="18" rx="6" fill="var(--arch-peach)" />
            <circle cx="44" cy={y + 9} r="3.5" fill="var(--arch-leaf)" className="arch-blink" style={delay(i * 0.6)} />
            <circle cx="56" cy={y + 9} r="3.5" fill="var(--arch-accent)" className="arch-blink" style={delay(i * 0.6 + 0.3)} />
            <rect x="72" y={y + 7} width="24" height="4" rx="2" fill="var(--arch-panel)" />
          </g>
        ))}
      </svg>

      <svg viewBox="0 0 300 360" className={`${base} right-0`} aria-hidden>
        <path d="M54 360V144C54 70 108 30 170 30S286 70 286 144V360Z" fill="var(--arch-cream)" />
        {/* phone with an arched screen */}
        <path d="M108 318V128C108 90 136 66 172 66S236 90 236 128V318Z" fill="var(--arch-peach)" />
        <path d="M118 318V130C118 98 142 77 172 77S226 98 226 130V318Z" fill="var(--arch-panel)" />
        <rect x="156" y="90" width="32" height="8" rx="4" fill="var(--arch-blue-deep)" />
        <g className="arch-card" style={delay(0)}>
          <rect x="130" y="114" width="84" height="54" rx="10" fill="var(--primary)" />
          <rect x="140" y="126" width="42" height="7" rx="3.5" fill="var(--arch-panel)" />
          <rect x="140" y="140" width="60" height="5" rx="2.5" fill="var(--arch-panel)" opacity="0.7" />
        </g>
        {[182, 222].map((y, i) => (
          <g key={y} className="arch-card" style={delay(0.5 + i * 0.5)}>
            <rect x="130" y={y} width="84" height="30" rx="9" fill="var(--arch-blue)" />
            <circle cx="146" cy={y + 15} r="7" fill={i ? "var(--arch-leaf)" : "var(--arch-accent)"} />
            <rect x="160" y={y + 9} width="40" height="5" rx="2.5" fill="var(--arch-blue-deep)" />
            <rect x="160" y={y + 18} width="26" height="4" rx="2" fill="var(--arch-blue-deep)" opacity="0.6" />
          </g>
        ))}
        <g className="arch-card" style={delay(1.6)}>
          <rect x="142" y="262" width="60" height="18" rx="9" fill="var(--arch-accent)" />
        </g>

        {/* steps of a project, lighting one after another */}
        {[
          [150, 276, 150], [118, 297, 182], [86, 318, 214], [54, 339, 246],
        ].reverse().map(([x, y, w], i) => (
          <g key={y}>
            <rect x={x} y={y} width={w} height="21" rx="4" fill="var(--arch-cream)" />
            <rect x={x} y={y} width={w} height="5" rx="2.5" fill="var(--arch-peach)" />
            <rect x={x} y={y} width={w} height="5" rx="2.5" fill="var(--arch-accent)" className="arch-step" style={delay(i * 0.8)} />
          </g>
        ))}

        {/* coffee */}
        <path d="M40 318H76V346Q76 358 64 358H52Q40 358 40 346Z" fill="var(--primary)" />
        <path d="M76 324C90 324 90 342 76 342" fill="none" stroke="var(--primary)" strokeWidth="5" />
        {[50, 64].map((x, i) => (
          <path key={x} d={`M${x} 310C${x - 6} 302 ${x + 6} 296 ${x} 286`} fill="none" stroke="var(--arch-blue-deep)" strokeWidth="3" strokeLinecap="round" className="arch-steam" style={delay(i * 0.9)} />
        ))}
      </svg>
    </>
  )
}
