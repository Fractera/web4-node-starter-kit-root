// @local — the small strokes of the scene «Студия ролика» (studio.tsx): a placeholder bar, the play triangle and the voice's wave.
export function Bar({ w, h = 8, c }: { w: number; h?: number; c?: "k" | "r" }) {
  return <i className={c} style={{ width: w, height: h }} />
}

export function Play({ size }: { size: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor"><path d="M7 4.6v14.8c0 .8.9 1.3 1.6.9l11.7-7.4c.6-.4.6-1.3 0-1.7L8.6 3.7C7.9 3.3 7 3.8 7 4.6Z" /></svg>
}

/** The voice as a path of bars under a slow envelope: `n` bars, `gap` px apart, `h` px high. */
export function wave(n: number, h: number, gap: number): string {
  const level = (i: number) => {
    const t = i / n
    const slow = 0.22 + 0.78 * Math.abs(Math.sin(t * Math.PI * 3) * Math.sin(t * Math.PI * 5 + 0.6))
    return Math.max(0.07, slow * (0.55 + 0.45 * ((Math.abs(Math.sin(i * 12.9898)) * 43758.5453) % 1)))
  }
  return Array.from({ length: n }, (_, i) => {
    const v = level(i) * h
    return `M${(i * gap + gap / 2).toFixed(1)} ${((h - v) / 2).toFixed(1)}v${v.toFixed(1)}`
  }).join("")
}
