import type { AtomAsk, Choice, Line, PackContent } from '../../types'

const OS = 'openstax-shells'
const fact = (text: string, source = OS): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const shells = 'in.shells', one = 'in.shell-1', two = 'in.shell-2', three = 'in.shell-3'

const NAMES = { H: 'Hydrogen', He: 'Helium', Li: 'Lithium', Be: 'Beryllium', B: 'Boron', C: 'Carbon', N: 'Nitrogen', O: 'Oxygen', F: 'Fluorine', Ne: 'Neon', Na: 'Sodium', Mg: 'Magnesium', Al: 'Aluminium', P: 'Phosphorus', S: 'Sulfur', Cl: 'Chlorine', Ar: 'Argon', K: 'Potassium', Ca: 'Calcium' }
const FILLED: Record<keyof typeof NAMES, string> = { H: '1', He: '2', Li: '2,1', Be: '2,2', B: '2,3', C: '2,4', N: '2,5', O: '2,6', F: '2,7', Ne: '2,8', Na: '2,8,1', Mg: '2,8,2', Al: '2,8,3', P: '2,8,5', S: '2,8,6', Cl: '2,8,7', Ar: '2,8,8', K: '2,8,8,1', Ca: '2,8,8,2' }
const atom = (s: keyof typeof NAMES) => ({ label: NAMES[s], art: `shells:${FILLED[s]}` })
const atoms = (...list: (keyof typeof NAMES)[]) => list.map(atom)

const choose = (prompt: string, choices: (string | Choice)[], explain: Line, show?: string): AtomAsk =>
  ({ type: 'choose', prompt, choices: choices.map((c) => (typeof c === 'string' ? { label: c } : c)), explain, show })
const fill = (prompt: string, symbol: string, from?: number[]): AtomAsk => ({ type: 'fill', prompt, atom: symbol, from })
const misfit = (symbol: string, shell: number, by: 1 | -1): AtomAsk => ({ type: 'misfit', atom: symbol, shell, by })

const nearest = fact('The shell nearest the middle fills first.'), holds2 = fact('Shell 1 holds 2 electrons.'), holds8 = fact('Shell 2 holds 8 electrons.'), then4 = fact('Then shell 4 starts.')

const pack: PackContent = {
  id: 'in.pack-3',
  phase: 'inside-the-atom',
  order: 9,
  title: 'Shells',
  perDay: 2,
  teach: [{ item: shells }, { item: one }, { item: two }, { item: three }],
  elements: [],
  sorts: [],
  problems: [],

  ideas: [
    {
      id: shells,
      title: 'shells',
      screens: [],
      questions: [],
      parentTip: 'Draw three wide circles, one inside another. Put buttons in the smallest first.',
      askAloud: { question: 'What are the layers of electrons called, and which one fills first?', listenFor: 'Shells. The one nearest the middle fills first.' },
      atom: {
        lesson: {
          look: [
            { art: 'atom:3,4,3', lines: [line('Here are 3 electrons.')], tap: 'Tap to see where they sit.' },
            { art: 'shells:2,1', lines: [fact('Electrons sit in layers called shells.')] },
          ],
          try: { kind: 'fill', ask: 'Fill the shells. Start nearest the middle.', atom: 'Li', done: [line('2 near the middle, then 1 further out.')] },
          rule: { art: 'shells:2,4', lines: [fact('Electrons sit in layers called shells.'), nearest] },
        },
        more: [fact('The biggest atoms have 7 shells.', 'pubchem')],
        review: [
          [
            choose('What are the layers around this atom called?', ['Shells', 'Families', 'Protons'], fact('Electrons sit in layers called shells.'), 'shells:2,6'),
            choose('Electrons sit in layers. What is one layer called?', ['A shell', 'A proton', 'A nucleus'], fact('Electrons sit in layers called shells.')),
          ],
          [
            choose('Which atom has 3 shells?', atoms('Mg', 'C', 'He', 'N'), line('Count the layers. There are 3.')),
            choose('Which atom has 2 shells?', atoms('N', 'H', 'Al', 'P'), line('Count the layers. There are 2.')),
          ],
          [fill('Boron has 5 electrons. Fill its shells.', 'B'), fill('Carbon has 6 electrons. Fill its shells.', 'C')],
          [fill('Nitrogen has 7 electrons. Fill its shells.', 'N'), fill('Oxygen has 8 electrons. Fill its shells.', 'O')],
          [misfit('F', 1, -1), misfit('Si', 2, -1)],
        ],
        show: [
          fill('Beryllium has 4 electrons. Fill its shells.', 'Be'),
          choose('Which shell fills first?', ['The one nearest the middle', 'The one furthest out', 'Any of them'], nearest),
          { type: 'listen', say: 'Find the atom with 2 shells.', choices: atoms('C', 'H', 'Na'), explain: line('Count the layers. There are 2.') },
          byShells('How many shells does each one have?', ['C', 'Ne'], ['Mg', 'Cl']),
          misfit('Al', 2, -1),
        ],
      },
    },
    {
      id: one,
      title: 'shell 1',
      screens: [],
      questions: [],
      clue: [line('2, 8, 8, 2.'), line('The first 2 is shell 1.')],
      parentTip: 'Draw a small circle and put 2 buttons in it. Ask where a third button goes.',
      askAloud: { question: 'How many electrons does shell 1 hold?', listenFor: '2.' },
      atom: {
        lesson: {
          look: [
            { art: 'shells:1', lines: [fact('Hydrogen has 1 electron, in shell 1.')], tap: 'Tap to see helium.' },
            { art: 'shells:2', lines: [fact('Helium has 2. Shell 1 is full.')], tap: 'Tap to see lithium.' },
            { art: 'shells:2,1', lines: [fact('Lithium has 3. The next one starts shell 2.')] },
          ],
          try: { kind: 'fill', ask: 'Beryllium has 4 electrons. Fill its shells.', atom: 'Be', done: [line('2 in shell 1, then 2 in shell 2.')] },
          rule: { art: 'shells:2', lines: [holds2] },
        },
        more: [fact('Hydrogen has just 1 electron.'), fact('It needs only one shell.')],
        review: [
          [
            choose('How many electrons fill shell 1?', ['2', '8', '1'], holds2, 'shells:2'),
            choose('Shell 1 is full here. How many are in it?', ['2', '4', '8'], holds2, 'shells:2'),
          ],
          [
            choose('Which atom needs only shell 1?', atoms('He', 'Li', 'Be', 'C'), fact('Helium has 2, and shell 1 holds 2.')),
            choose('Which atom has just one shell?', atoms('H', 'O', 'Ne', 'Na'), fact('Hydrogen has 1, so shell 1 is enough.')),
          ],
          [fill('Fill shell 1 first. Then finish lithium.', 'Li'), fill('Fill shell 1 first. Then finish boron.', 'B')],
          [
            choose('Carbon has 6 electrons. How many are in shell 1?', ['2', '6', '4'], holds2),
            choose('Sulfur has 16 electrons. How many are in shell 1?', ['2', '8', '6'], holds2),
          ],
          [misfit('N', 1, 1), misfit('F', 1, -1)],
        ],
        show: [
          fill('Lithium has 3 electrons. Fill its shells.', 'Li'),
          choose('Boron has 5 electrons. How many are in shell 1?', ['2', '5', '3'], holds2),
          choose('Shell 1 has 2. Where does the next one go?', ['Shell 2', 'Shell 1', 'The nucleus'], fact('Shell 1 is full, so shell 2 starts.')),
          full('Is shell 1 full?', 1, ['He', 'Be'], ['H']),
          misfit('O', 1, 1),
        ],
      },
    },
    {
      id: two,
      title: 'shell 2',
      screens: [],
      questions: [],
      clue: [line('2, 8, 8, 2.'), line('It reads the same backwards.')],
      parentTip: 'Say 2, 8, 8, 2 together, forwards and then backwards.',
      askAloud: { question: 'How many electrons does shell 2 hold?', listenFor: '8.' },
      atom: {
        lesson: {
          look: [
            { art: 'shells:2,1', lines: [line('Shell 2 has 1 electron here.')], tap: 'Tap to add more.' },
            { art: 'shells:2,5', lines: [line('Now it has 5. There is still room.')], tap: 'Tap to add more.' },
            { art: 'shells:2,8', lines: [fact('Now it has 8. Shell 2 is full.')] },
          ],
          try: { kind: 'fill', ask: 'Fill shell 2 of this neon atom.', atom: 'Ne', from: [2], done: [line('8 electrons. Shell 2 is full.')] },
          rule: { art: 'shells:2,8', lines: [holds8] },
        },
        more: [fact('Neon has just enough electrons to fill shell 2.')],
        review: [
          [
            choose('How many electrons fill shell 2?', ['8', '2', '10'], holds8, 'shells:2,8'),
            choose('Shell 2 is full here. How many are in it?', ['8', '6', '10'], holds8, 'shells:2,8'),
          ],
          [
            choose('Which atom has a full shell 2?', atoms('Ne', 'C', 'F', 'O'), holds8),
            choose('Shell 2 is full in one of these. Which one?', atoms('Mg', 'N', 'B', 'Li'), holds8),
          ],
          [fill('Sodium has 11 electrons. Fill its shells.', 'Na'), fill('Magnesium has 12 electrons. Fill its shells.', 'Mg')],
          [
            choose('Aluminium has 13 electrons. How many are in shell 2?', ['8', '11', '3'], holds8),
            choose('Chlorine has 17 electrons. How many are in shell 2?', ['8', '7', '15'], holds8),
          ],
          [misfit('P', 2, -1), misfit('Si', 2, 1)],
        ],
        show: [
          fill('Finish the shells of this sodium atom.', 'Na', [2, 3]),
          choose('How many electrons can shell 2 hold?', ['8', '2', '4'], holds8),
          full('Is shell 2 full?', 2, ['Ne', 'Na'], ['C', 'O']),
          misfit('S', 2, -1),
          { type: 'listen', say: 'Find the atom with a full shell 2.', choices: atoms('Ne', 'N', 'B'), explain: holds8 },
        ],
      },
    },
    {
      id: three,
      title: 'shells 3 and 4',
      screens: [],
      questions: [],
      clue: [line('2, 8, 8, 2.'), line('Add them up. You get 20.')],
      parentTip: 'Add 2, 8, 8 and 2 together. Then find number 20, calcium, on the table.',
      askAloud: { question: 'What happens when shell 3 has 8 electrons, in the first 20 atoms?', listenFor: 'Shell 4 starts.' },
      atom: {
        lesson: {
          look: [
            { art: 'shells:2,8,8', lines: [fact('This is argon. Shell 3 has 8.')], tap: 'Tap to see potassium.' },
            { art: 'shells:2,8,8,1', lines: [fact('Here, shell 3 stops at 8.'), then4] },
          ],
          try: { kind: 'fill', ask: 'Add the last 4 electrons to calcium.', atom: 'Ca', from: [2, 8, 6], done: [line('Shell 3 stopped at 8. Shell 4 has 2.')] },
          rule: { art: 'shells:2,8,8,2', lines: [fact('Here, shell 3 stops at 8.'), then4] },
        },
        more: [fact('In bigger atoms, shell 3 can hold 18.', 'openstax-shell-3')],
        review: [
          [
            choose('Shell 3 has 8 here. Which shell is next?', ['Shell 4', 'Shell 3', 'Shell 1'], then4, 'shells:2,8,8'),
            choose('Shell 3 stops at 8 here. What starts now?', ['Shell 4', 'Shell 5', 'Shell 2'], then4, 'shells:2,8,8'),
          ],
          [
            choose('Which atom has 4 shells?', atoms('K', 'Na', 'Ne', 'Cl'), line('Count the layers. There are 4.')),
            choose('Which atom has started shell 4?', atoms('Ca', 'Mg', 'Ar', 'S'), then4),
          ],
          [fill('Finish the shells of this potassium atom.', 'K', [2, 8]), fill('Finish the shells of this sulfur atom.', 'S', [2, 4])],
          [
            choose('Argon has 18 electrons. How many are in shell 3?', ['8', '10', '6'], fact('Here, shell 3 stops at 8.')),
            choose('Phosphorus has 15 electrons. How many are in shell 3?', ['5', '8', '3'], fact('2 and 8 fill first. That leaves 5.')),
          ],
          [misfit('K', 3, -1), misfit('Ca', 3, 1)],
        ],
        show: [
          fill('Add the last 3 electrons to potassium.', 'K', [2, 8, 6]),
          choose('Where does the last electron of potassium go?', ['Shell 4', 'Shell 3', 'Shell 2'], then4),
          { type: 'sort', prompt: 'Has shell 4 started?', trays: ['Started', 'Not yet'], tiles: [
            ...atoms('K', 'Ca').map((t) => ({ ...t, tray: 0 as const, reason: `${t.label} has 4 shells.` })),
            ...atoms('Ar', 'Na').map((t) => ({ ...t, tray: 1 as const, reason: `${t.label} has 3 shells.` })),
          ] },
          misfit('Mg', 3, 1),
          choose('Shell 3 has 8. Where does electron 19 go?', ['Shell 4', 'Shell 3', 'Shell 1'], then4),
        ],
      },
    },
  ],

  story: {
    name: 'Pack the shells',
    art: 'shell-boxes',
    opening: ['Every atom needs its shells packed.', "Let's fill all the boxes!"],
    tasks: [
      { item: shells, ask: fill('First box: beryllium. Fill its shells.', 'Be') },
      { item: one, ask: choose('Pack shell 1. How many electrons fit?', ['2', '8', '4'], holds2) },
      { item: two, ask: { type: 'listen', say: 'Find the box with a full shell 2.', choices: atoms('Ne', 'C', 'O'), explain: holds8 } },
      { item: two, ask: misfit('Na', 2, -1) },
      { item: shells, ask: byShells('Sort the boxes by their shells.', ['N', 'F'], ['Al', 'S']) },
      { item: two, ask: fill('Finish the shells of this magnesium atom.', 'Mg', [2, 3]) },
      { item: three, ask: choose('Shell 3 has stopped at 8. Pack which shell now?', ['Shell 4', 'Shell 1', 'Shell 3'], then4) },
      { item: three, ask: fill('The last box: finish calcium.', 'Ca', [2, 8, 4]) },
    ],
    passed: 'Every shell is packed!',
    again: ["Nearly there. Let's look at these again.", 'Try the packing again tomorrow.'],
  },
}

function byShells(prompt: string, two: (keyof typeof NAMES)[], three: (keyof typeof NAMES)[]): AtomAsk {
  return { type: 'sort', prompt, trays: ['2 shells', '3 shells'], tiles: [
    ...atoms(...two).map((t) => ({ ...t, tray: 0 as const, reason: `${t.label} has 2 shells.` })),
    ...atoms(...three).map((t) => ({ ...t, tray: 1 as const, reason: `${t.label} has 3 shells.` })),
  ] }
}
function full(prompt: string, shell: number, yes: (keyof typeof NAMES)[], no: (keyof typeof NAMES)[]): AtomAsk {
  return { type: 'sort', prompt, trays: ['Full', 'Still has room'], tiles: [
    ...atoms(...yes).map((t) => ({ ...t, tray: 0 as const, reason: `${t.label} has a full shell ${shell}.` })),
    ...atoms(...no).map((t) => ({ ...t, tray: 1 as const, reason: `${t.label} has room in shell ${shell}.` })),
  ] }
}

export default pack
