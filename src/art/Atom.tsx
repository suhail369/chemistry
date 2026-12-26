/** One atom: a soft cloud with its protons in the middle. The cloud has no rings, so nothing has to be unlearned later. */
export function Atom({ protons, done = false }: { protons: number; done?: boolean }) {
  const size = protons > 30 ? 7 : protons > 12 ? 10 : 15
  return (
    <svg viewBox="0 0 320 240" className={`atom${done ? ' is-done' : ''}`} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="cloud">
          <stop offset="0" stopColor="#8fd0e6" stopOpacity=".95" /><stop offset=".6" stopColor="#8fd0e6" stopOpacity=".45" /><stop offset="1" stopColor="#8fd0e6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="120" r="118" fill="url(#cloud)" className="cloud" />
      {Array.from({ length: protons }, (_, i) => {
        const r = protons === 1 ? 0 : size * 1.02 * Math.sqrt(i + 0.45)
        const a = i * 2.39996
        return <circle key={i} cx={160 + r * Math.cos(a)} cy={120 + r * Math.sin(a)} r={size * 0.92} fill="#d63d2e" stroke="#fdf8ec" strokeWidth="2.5" className="proton" />
      })}
    </svg>
  )
}
