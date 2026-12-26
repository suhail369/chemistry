// Turns the PubChem download into src/content/periodic-table/elements.json.
// Names, symbols and numbers were compared with IUPAC (https://iupac.qmul.ac.uk/AtWt/).
import { readFileSync, writeFileSync } from 'node:fs'

const IUPAC_NAMES = { Al: 'Aluminium', Cs: 'Caesium' } // PubChem uses US spelling.

// PubChem gives these a state, but none has been made in an amount big enough to see.
const NEVER_SEEN = new Set(['At', 'Fr', 'Fm', 'Md', 'No', 'Lr'])

// Sources give boiling points more than 300 degrees apart, so the site does not pick one.
const BOILING_NOT_AGREED = new Set(['Ra', 'Am'])

// At normal pressure these skip a step, so the melting points PubChem lists for them are left out.
const ODD = { He: 'neverFreezes', C: 'neverMelts', As: 'neverMelts' }

const celsius = (kelvin) => (kelvin ? Math.round((Number(kelvin) - 273.15) * 10) / 10 : null)

const parse = (text) => {
  const [head, ...rows] = text.trim().split(/\r?\n/).map((l) => [...l.matchAll(/(?:^|,)(?:"([^"]*)"|([^,]*))/g)].map((m) => m[1] ?? m[2]))
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])))
}

const PERIOD_ENDS = [2, 10, 18, 36, 54, 86, 118]
function place(n) {
  const row = PERIOD_ENDS.findIndex((end) => n <= end) + 1
  const start = row === 1 ? 1 : PERIOD_ENDS[row - 2] + 1
  const i = n - start
  if (row === 1) return { row, col: n === 1 ? 1 : 18 }
  if (row <= 3) return { row, col: i < 2 ? i + 1 : i + 11 }
  if (row <= 5) return { row, col: i + 1 }
  if (i < 2) return { row, col: i + 1 }
  if (i < 17) return { row: row + 3, col: i + 1 } // The two long rows below the table: rows 9 and 10.
  return { row, col: i - 13 }
}

// PubChem's groups, under the simple names the children see. Hydrogen is not a fizzer.
const FAMILY = {
  'Alkali metal': 'fizzers', 'Alkaline earth metal': 'earth', 'Transition metal': 'middle', 'Post-transition metal': 'other', Metalloid: 'almost',
  Nonmetal: 'nonmetals', Halogen: 'grabbers', 'Noble gas': 'loners', Lanthanide: 'top', Actinide: 'bottom',
}

const KIND = { Nonmetal: 'nonmetal', 'Noble gas': 'nonmetal', Halogen: 'nonmetal', Metalloid: 'between' }

// How many neutrons most atoms of an element have, for the first 20. From the most common kind in NIST's list:
// https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl
const commonest = {}
for (const { AtomicNumber: n, MassNumber, Share } of parse(readFileSync('data-sources/nist-isotopes.csv', 'utf8'))) {
  if (!commonest[n] || Number(Share) > commonest[n].share) commonest[n] = { share: Number(Share), neutrons: MassNumber - n }
}

// Electrons in each shell, for the first 20. "[Ne]3s2 3p5" is neon's shells, then 7 in shell 3.
const CORE = { He: [2], Ne: [2, 8], Ar: [2, 8, 8] }
function shellsOf(configuration) {
  const shells = [...(CORE[configuration.match(/^\[(\w+)\]/)?.[1]] ?? [])]
  for (const [, shell, count] of configuration.matchAll(/(\d)[spdf](\d+)/g)) shells[shell - 1] = (shells[shell - 1] ?? 0) + Number(count)
  return shells
}

const elements = parse(readFileSync('data-sources/pubchem-periodic-table.csv', 'utf8')).map((r) => {
  const number = Number(r.AtomicNumber)
  const unknown = number > 103 || NEVER_SEEN.has(r.Symbol)
  return {
    number,
    symbol: r.Symbol,
    name: IUPAC_NAMES[r.Symbol] ?? r.Name,
    ...place(number),
    family: number > 103 ? null : FAMILY[r.GroupBlock], // Too few atoms of these were ever made to be sure how they act.
    kind: unknown ? null : (KIND[r.GroupBlock] ?? 'metal'),
    state: unknown ? null : r.StandardState.toLowerCase(),
    melts: unknown || ODD[r.Symbol] ? null : celsius(r.MeltingPoint),
    boils: unknown || BOILING_NOT_AGREED.has(r.Symbol) ? null : celsius(r.BoilingPoint), // For the two that never melt, this is where they turn into a gas.
    ...(ODD[r.Symbol] && { odd: ODD[r.Symbol] }),
    ...(commonest[number] && { neutrons: commonest[number].neutrons, shells: shellsOf(r.ElectronConfiguration) }),
  }
})
writeFileSync('src/content/periodic-table/elements.json', '[\n' + elements.map((e) => '  ' + JSON.stringify(e)).join(',\n') + '\n]\n')
console.log(`${elements.length} elements written`)
