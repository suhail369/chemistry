export type Random = () => number

export function shuffle<T>(list: readonly T[], random: Random): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** A repeatable random source, for tests. */
export function seeded(seed: number): Random {
  let s = (seed % 2147483646) + 1
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}
