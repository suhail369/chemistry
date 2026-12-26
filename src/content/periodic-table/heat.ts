import type { State } from '..'
import type { Line } from '../types'

/** Familiar places along the hot and cold slider, evenly spaced from left to right. */
export const PLACES = [
  { art: 'coldest', name: 'Coldest', celsius: -273, source: 'wiki-absolute-zero' },
  { art: 'freezer', name: 'Freezer', celsius: -18, source: 'fda-freezer' },
  { art: 'room', name: 'Room', celsius: 25, source: 'pubchem' },
  { art: 'oven', name: 'Hot oven', celsius: 200, source: 'wiki-oven' },
  { art: 'lava', name: 'Lava', celsius: 1100, source: 'wiki-lava' },
  { art: 'sun', name: "Sun's surface", celsius: 5500, source: 'nasa-sun' },
] as const

/** Small slider steps between one place and the next. */
export const STEPS = 20
export const LAST = (PLACES.length - 1) * STEPS
export const ROOM = 2 * STEPS

/** The slider moves evenly, but the degrees do not. Otherwise freezer, room and oven would sit on one spot. */
export function celsiusAt(step: number): number {
  const i = Math.min(Math.floor(step / STEPS), PLACES.length - 2)
  const from = PLACES[i].celsius, to = PLACES[i + 1].celsius
  return Math.round(from + ((to - from) * (step - i * STEPS)) / STEPS)
}

interface HeatNote {
  /** This sentence shows below this many °C, down to where the one before it ends. */
  below: number
  line: Line
  /** The tiles it talks about, and what they must be. The tests check this at every step of the slider. */
  about: Record<string, State | `not ${State}`>
}

const fact = (text: string, source = 'pubchem'): Line => ({ text, source })

/** One sentence for each stretch of the slider, from coldest to hottest. */
export const HEAT_NOTES: HeatNote[] = [
  { below: -268.9, line: fact('Helium will not freeze, even here.', 'wiki-he'), about: { He: 'liquid' } },
  { below: -218.8, line: fact('Nitrogen and oxygen are frozen solid.'), about: { N: 'solid', O: 'solid' } },
  { below: -38.8, line: fact('In this cold, chlorine is not a gas.'), about: { Cl: 'not gas' } },
  { below: 15, line: fact('Mercury is a metal, but it is still liquid.'), about: { Hg: 'liquid' } },
  { below: 29.7, line: fact('In a normal room, most elements are solid.'), about: {} },
  { below: 97.8, line: fact('Gallium is a metal, but it has melted.'), about: { Ga: 'liquid' } },
  { below: 613.9, line: fact('The metal sodium has melted.'), about: { Na: 'liquid' } },
  { below: 1064.2, line: fact('Arsenic went straight from solid to gas.', 'rsc-as'), about: { As: 'gas' } },
  { below: 1537.8, line: fact('Even gold has melted.'), about: { Au: 'liquid' } },
  { below: 2860.8, line: fact('Even iron has melted.'), about: { Fe: 'liquid' } },
  { below: 3824.8, line: fact('It is so hot that iron is a gas.'), about: { Fe: 'gas' } },
  { below: 5458, line: fact('Carbon went straight from solid to gas.', 'rsc-c'), about: { C: 'gas' } },
  { below: Infinity, line: fact('Almost everything we know about is a gas.'), about: {} },
]
export const heatNote = (celsius: number) => HEAT_NOTES.find((n) => celsius < n.below)!
