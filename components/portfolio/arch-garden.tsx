/** Soft arches, steps and potted plants framing the bottom corners of the hero. */
export function ArchGarden() {
  const leaves = (x: number, y: number, s: number, list: [number, number, number][]) =>
    list.map(([dx, dy, r], i) => (
      <ellipse key={i} cx={x + dx * s} cy={y + dy * s} rx={5 * s} ry={14 * s} transform={`rotate(${r} ${x + dx * s} ${y + dy * s})`} fill="var(--arch-leaf)" />
    ))
  const base = "pointer-events-none absolute bottom-0 h-auto w-[30vw] min-w-28 max-w-sm opacity-60 sm:opacity-100"
  return (
    <>
      <svg viewBox="0 0 300 360" className={`${base} left-0`} aria-hidden>
        <path d="M0 360V110C0 40 45 0 100 0S190 40 190 110V360Z" fill="var(--arch-blue)" />
        <path d="M120 360V190C120 150 145 126 175 126S230 150 230 190V360Z" fill="var(--arch-blue-deep)" />
        <path d="M150 360V292Q150 258 190 258H210V360Z" fill="var(--arch-cream)" />
        {/* olive tree */}
        <path d="M70 290C68 240 72 200 66 150M69 225L42 190M70 210L98 175" fill="none" stroke="var(--arch-leaf)" strokeWidth="4" />
        {leaves(68, 160, 1, [[-2, -28, 0], [-20, -10, -42], [18, -12, 40], [-30, 16, -65], [28, 14, 62], [-34, 40, -30], [36, 34, 35], [-14, 34, -55], [14, 46, 50]])}
        <path d="M38 280H104L96 350Q94 360 84 360H58Q48 360 46 350Z" fill="var(--arch-peach)" />
      </svg>
      <svg viewBox="0 0 300 360" className={`${base} right-0`} aria-hidden>
        <path d="M70 360V150C70 80 118 36 175 36S280 80 280 150V360Z" fill="var(--arch-cream)" />
        <path d="M108 360V160C108 110 138 80 175 80S242 110 242 160V360Z" fill="var(--arch-peach)" />
        <path d="M132 360V172C132 136 152 114 176 114S222 136 222 172V360Z" fill="var(--arch-blue)" />
        <path d="M132 300L170 262L196 284L222 258V360H132Z" fill="var(--arch-blue-deep)" />
        {/* steps */}
        <path d="M104 318H250V332H104ZM84 332H270V346H84ZM64 346H290V360H64Z" fill="var(--arch-cream)" />
        <path d="M104 318H250V322H104ZM84 332H270V336H84ZM64 346H290V350H64Z" fill="var(--arch-peach)" />
        {leaves(52, 290, 1.2, [[0, -18, 0], [-14, -6, -48], [14, -6, 48], [-20, 10, -75], [20, 10, 75]])}
        <path d="M24 304H80V360H24Z" fill="var(--arch-peach)" />
      </svg>
    </>
  )
}
