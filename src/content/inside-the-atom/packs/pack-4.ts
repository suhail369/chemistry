import type { AtomAsk, Choice, Line, PackContent } from '../../types'

const OS = 'openstax-shells', GIVE = 'openstax-give', LONE = 'openstax-loners'
const fact = (text: string, source = OS): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const rows = 'in.rows', fizzers = 'in.fizzers', grabbers = 'in.grabbers', loners = 'in.loners'

const ATOMS = {
  He: ['Helium', '2'], Li: ['Lithium', '2,1'], C: ['Carbon', '2,4'], O: ['Oxygen', '2,6'], F: ['Fluorine', '2,7'], Ne: ['Neon', '2,8'], Na: ['Sodium', '2,8,1'], Al: ['Aluminium', '2,8,3'],
  S: ['Sulfur', '2,8,6'], Cl: ['Chlorine', '2,8,7'], Ar: ['Argon', '2,8,8'], K: ['Potassium', '2,8,8,1'],
} as const
type Known = keyof typeof ATOMS
const atom = (s: Known) => ({ label: ATOMS[s][0] as string, art: `shells:${ATOMS[s][1]}` })
const atoms = (...list: Known[]) => list.map(atom)

const choose = (prompt: string, choices: (string | Choice)[], explain: Line, show?: string): AtomAsk =>
  ({ type: 'choose', prompt, choices: choices.map((c) => (typeof c === 'string' ? { label: c } : c)), explain, show })
const fill = (prompt: string, symbol: string, explain: Line, from?: number[]): AtomAsk => ({ type: 'fill', prompt, atom: symbol, from, explain })
const misfit = (symbol: string, shell: number, by: 1 | -1): AtomAsk => ({ type: 'misfit', atom: symbol, shell, by })
const sort = (prompt: string, trays: [string, string], a: Known[], b: Known[], why: [string, string]): AtomAsk => ({
  type: 'sort', prompt, trays,
  tiles: [...atoms(...a).map((t) => ({ ...t, tray: 0 as const, reason: `${t.label} ${why[0]}.` })), ...atoms(...b).map((t) => ({ ...t, tray: 1 as const, reason: `${t.label} ${why[1]}.` }))],
})

const FIZZ = 'The fizzers', GRAB = 'The grabbers', ALONE = 'The loners'
const has1 = fact('Fizzers have 1 electron outside.'), has7 = fact('Grabbers have 7 electrons outside.'), has8 = fact('Most loners have 8 outside.')

const pack: PackContent = {
  id: 'in.pack-4',
  phase: 'inside-the-atom',
  order: 10,
  title: 'The family secret',
  perDay: 2,
  teach: [{ item: rows }, { item: fizzers }, { item: grabbers }, { item: loners }],
  elements: [],
  sorts: [],
  problems: [],

  ideas: [
    {
      id: rows,
      title: 'rows',
      screens: [],
      questions: [],
      parentTip: 'Pick a tile from the top three rows together. The row it is in is its number of shells.',
      askAloud: { question: 'How can you tell which row an atom is in?', listenFor: 'Count its shells.' },
      atom: {
        lesson: {
          look: [
            { art: 'shells:2,1', lines: [line('Lithium has 2 shells.')], tap: 'Tap to find lithium on the table.' },
            { art: 'row:2', lines: [fact('Lithium is in row 2.'), line('The numbers match!')] },
          ],
          try: { kind: 'pick', ask: 'Sodium has 3 shells. Which row is it in?', choices: [{ label: 'Row 3', art: 'row:3' }, { label: 'Row 1', art: 'row:1' }, { label: 'Row 2', art: 'row:2' }], right: [line('Yes! 3 shells, so row 3.')], wrong: line('Not that one. Sodium has 3 shells.') },
          rule: { art: 'row:3', lines: [fact('Count the shells. That is the row.')] },
        },
        more: [fact('The table has 7 rows.', 'pubchem'), fact('Atoms at the bottom have 7 shells.', 'pubchem')],
        review: [
          [
            choose('Count the shells. Which row is this atom in?', ['Row 3', 'Row 2', 'Row 1'], line('3 shells, so row 3.'), 'shells:2,8,4'),
            choose('Which row does this atom live in?', ['Row 2', 'Row 3', 'Row 4'], line('2 shells, so row 2.'), 'shells:2,5'),
          ],
          [
            choose('Which atom lives in row 4?', atoms('K', 'Cl', 'O', 'He'), line('4 shells, so row 4.')),
            choose('Which atom lives in row 1?', atoms('He', 'Li', 'Ne', 'Na'), line('1 shell, so row 1.')),
          ],
          [
            fill('Fill the shells of carbon. Then count them.', 'C', line('2 shells, so row 2.')),
            fill('Fill the shells of boron. Then count them.', 'B', line('2 shells, so row 2.')),
          ],
          [
            choose('Phosphorus is in row 3. How many shells?', ['3', '2', '5'], line('Row 3, so 3 shells.')),
            choose('Calcium is in row 4. How many shells?', ['4', '3', '2'], line('Row 4, so 4 shells.')),
          ],
          [
            choose('One of these is wrong. Can you find it?', ['Sodium has 2 shells', 'Carbon has 2 shells', 'Potassium has 4 shells'], line('Sodium is in row 3, so 3 shells.')),
            choose('Which of these shell counts is not true?', ['Helium has 2 shells', 'Neon has 2 shells', 'Chlorine has 3 shells'], line('Helium is in row 1, so 1 shell.')),
          ],
        ],
        show: [
          sort('Which row is each one in?', ['Row 2', 'Row 3'], ['Li', 'O'], ['Al', 'Cl'], ['has 2 shells, so row 2', 'has 3 shells, so row 3']),
          choose('Nitrogen is in row 2. How many shells?', ['2', '5', '7'], line('Row 2, so 2 shells.')),
          { type: 'listen', say: 'Find the atom from row 3.', choices: atoms('S', 'O', 'He'), explain: line('3 shells, so row 3.') },
          fill('Fill the shells of oxygen. Then count them.', 'O', line('2 shells, so row 2.')),
          choose('Potassium has 4 shells. Which row is it in?', ['Row 4', 'Row 1', 'Row 3'], line('4 shells, so row 4.')),
        ],
      },
    },
    {
      id: fizzers,
      title: 'the fizzers',
      screens: [],
      questions: [],
      clue: [line('One to give away.')],
      parentTip: 'Find lithium, sodium and potassium on the table. Ask what they have the same.',
      askAloud: { question: 'What do all the fizzers have the same?', listenFor: '1 electron in the outside shell.' },
      atom: {
        lesson: {
          look: [
            { art: 'outer:2,1', lines: [fact('Lithium has 1 electron outside.')], tap: 'Tap to see sodium.' },
            { art: 'outer:2,8,1', lines: [fact('Sodium has 1 outside too.')], tap: 'Tap to see potassium.' },
            { art: 'outer:2,8,8,1', lines: [fact('So does potassium.'), line('They are all fizzers!')] },
          ],
          try: { kind: 'fill', ask: 'Add the last 3 electrons to sodium.', atom: 'Na', from: [2, 6], done: [line('1 electron outside. Sodium is a fizzer.')] },
          rule: { art: 'outer:2,8,1', lines: [fact('Fizzers have 1 electron in the outside shell.')] },
        },
        more: [fact('Sodium gives 1 electron to chlorine.', GIVE), fact('That is how they make salt.', GIVE)],
        review: [
          [
            choose('This atom has 1 electron outside. Which family?', [FIZZ, GRAB, ALONE], has1, 'outer:2,8,1'),
            choose('Look at the outside shell. Which family is this?', [FIZZ, ALONE, GRAB], has1, 'outer:2,1'),
          ],
          [
            choose('Which of these is a fizzer?', atoms('Na', 'Ne', 'F', 'C'), has1),
            choose('Pick the fizzer. Look at the outside shell.', atoms('Li', 'Ar', 'Cl', 'O'), has1),
          ],
          [
            fill('Fill the shells of lithium. Then look outside.', 'Li', line('1 electron outside. It is a fizzer.')),
            fill('Finish sodium. Then look outside.', 'Na', line('1 electron outside. It is a fizzer.'), [2, 4]),
          ],
          [
            choose('Potassium is a fizzer. How many electrons are outside?', ['1', '7', '8'], has1),
            fill('Finish potassium. Then look outside.', 'K', line('1 electron outside. It is a fizzer.'), [2, 8, 5]),
          ],
          [misfit('Na', 3, 1), misfit('Li', 2, 1)],
        ],
        show: [
          fill('Lithium is a fizzer. Fill its shells.', 'Li', line('1 electron outside. It is a fizzer.')),
          sort('How many are outside?', ['1 outside', 'More than 1'], ['Na', 'Li'], ['F', 'Ne'], ['has 1 outside', 'has more than 1 outside']),
          choose('Why do the fizzers act alike?', ['They have 1 electron outside', 'They are all gases', 'They are all the same size'], fact('They all have 1 to give away.', GIVE)),
          misfit('Na', 3, 1),
          { type: 'listen', say: 'Find the fizzer.', choices: atoms('Na', 'Cl', 'Ne'), explain: has1 },
        ],
      },
    },
    {
      id: grabbers,
      title: 'the grabbers',
      screens: [],
      questions: [],
      clue: [line('One short of 8, so they grab.')],
      parentTip: 'Put out 7 buttons in a row of 8 spaces. Ask what a grabber wants.',
      askAloud: { question: 'Why do grabbers grab?', listenFor: 'They have 7 outside. One more makes 8.' },
      atom: {
        lesson: {
          look: [
            { art: 'outer:2,7', lines: [fact('Fluorine has 7 electrons outside.')], tap: 'Tap to see chlorine.' },
            { art: 'outer:2,8,7', lines: [fact('Chlorine has 7 outside too.')], tap: 'Tap to find the empty space.' },
            { art: 'space:2,8,7', lines: [line('One more would make 8.'), fact('So grabbers take one.', GIVE)] },
          ],
          try: { kind: 'fill', ask: 'Add the last 5 electrons to fluorine.', atom: 'F', from: [2, 2], done: [line('7 outside. One short of 8.')] },
          rule: { art: 'space:2,7', lines: [fact('Grabbers have 7 in the outside shell.')] },
        },
        more: [fact('Chlorine takes 1 electron from sodium.', GIVE), line('Then its outside shell has 8.')],
        review: [
          [
            choose('This atom has 7 electrons outside. Which family?', [GRAB, FIZZ, ALONE], has7, 'outer:2,7'),
            choose('Count the outside shell. Which family is this?', [GRAB, ALONE, FIZZ], has7, 'outer:2,8,7'),
          ],
          [
            choose('Which of these is a grabber?', atoms('F', 'Li', 'Ne', 'C'), has7),
            choose('Pick the grabber. Look at the outside shell.', atoms('Cl', 'Na', 'Ar', 'Al'), has7),
          ],
          [
            fill('Fill the shells of fluorine. Then look outside.', 'F', line('7 outside. It is a grabber.')),
            fill('Finish fluorine. Then look outside.', 'F', line('7 outside. It is a grabber.'), [2, 3]),
          ],
          [
            choose('Chlorine is a grabber. How many electrons are outside?', ['7', '1', '8'], has7),
            fill('Finish chlorine. Then look outside.', 'Cl', line('7 outside. It is a grabber.'), [2, 5]),
          ],
          [misfit('F', 2, 1), choose('Which of these is wrong about grabbers and fizzers?', ['Grabbers have 1 outside', 'Grabbers take 1 electron', 'Fizzers have 1 outside'], has7)],
        ],
        show: [
          fill('Fluorine is a grabber. Finish its shells.', 'F', line('7 outside. It is a grabber.'), [2, 2]),
          sort('Which family is each one in?', ['Fizzers', 'Grabbers'], ['Na', 'K'], ['F', 'Cl'], ['has 1 outside', 'has 7 outside']),
          choose('A grabber has 7 outside. How many more make 8?', ['1', '7', '8'], line('7 and 1 more make 8.')),
          { type: 'listen', say: 'Find the grabber.', choices: atoms('F', 'Na', 'Ne'), explain: has7 },
          choose('What does a grabber do?', ['Takes 1 electron', 'Gives 1 electron', 'Hides its electrons'], fact('One more makes 8, so it takes one.', GIVE)),
        ],
      },
    },
    {
      id: loners,
      title: 'the loners',
      screens: [],
      questions: [],
      clue: [line('Nothing to give. Nothing to grab.')],
      parentTip: 'Ask who would swap an electron: a fizzer, a grabber or a loner. Ask why.',
      askAloud: { question: 'Why do the loners hardly ever join?', listenFor: 'Their outside shell has all it needs.' },
      atom: {
        lesson: {
          look: [
            { art: 'outer:2,8', lines: [fact('Neon has 8 electrons outside.')], tap: 'Tap to see argon.' },
            { art: 'outer:2,8,8', lines: [fact('Argon has 8 outside too.')], tap: 'Tap to see helium.' },
            { art: 'outer:2', lines: [fact('Helium has 2, and its shell is full.')] },
          ],
          try: { kind: 'pick', ask: 'Which one is a loner?', choices: [{ label: '8 outside', art: 'outer:2,8' }, { label: '1 outside', art: 'outer:2,1' }, { label: '7 outside', art: 'outer:2,7' }], right: [line('Yes! Nothing to give. Nothing to grab.')], wrong: line('Not that one. Look for 8 outside.') },
          rule: { art: 'outer:2,8', lines: [has8, fact('Helium has 2, and its shell is full.')] },
        },
        more: [fact('A few loners can be made to join.', LONE), line('It is not easy.')],
        review: [
          [
            choose('This atom has 8 electrons outside. Which family?', [ALONE, FIZZ, GRAB], has8, 'outer:2,8'),
            choose('Nothing to give or grab. Which family is this?', [ALONE, GRAB, FIZZ], has8, 'outer:2,8,8'),
          ],
          [
            choose('Which of these is a loner?', atoms('Ne', 'Na', 'F', 'O'), has8),
            choose('Pick the loner. Look at the outside shell.', atoms('Ar', 'K', 'Cl', 'S'), has8),
          ],
          [
            fill('Finish neon. Then look outside.', 'Ne', line('8 outside. It is a loner.'), [2]),
            fill('Fill the shell of helium. Then look outside.', 'He', line('Its shell is full. It is a loner.')),
          ],
          [
            choose('Argon is a loner. How many electrons are outside?', ['8', '1', '7'], has8),
            fill('Finish argon. Then look outside.', 'Ar', line('8 outside. It is a loner.'), [2, 6]),
          ],
          [misfit('Ne', 2, -1), choose('Which of these is wrong about loners?', ['Loners have 7 outside', 'Loners have nothing to give', 'Loners have nothing to grab'], has8)],
        ],
        show: [
          sort('Is it a loner?', ['A loner', 'Not a loner'], ['Ne', 'He'], ['Na', 'F'], ['has nothing to give or grab', 'is not a loner']),
          choose('Helium has only 2 electrons. Why is it a loner?', ['Its shell is full', 'It has no protons', 'It is a metal'], fact('Shell 1 holds 2, so it is full.')),
          { type: 'listen', say: 'Find the loner.', choices: atoms('Ar', 'Cl', 'K'), explain: has8 },
          fill('Neon is a loner. Finish its shells.', 'Ne', line('8 outside. It is a loner.'), [2, 3]),
          choose('Why do loners hardly ever join?', ['Nothing to give or grab', 'They have no electrons', 'They are too heavy'], fact('Their outside shell has all it needs.', LONE)),
        ],
      },
    },
  ],

  story: {
    name: 'The big order',
    art: 'big-order',
    opening: ['A big order has come in!', 'Build the atoms, and find their families.'],
    tasks: [
      { item: rows, ask: choose('We need sodium. It is in row 3. How many shells?', ['3', '11', '1'], line('Row 3, so 3 shells.')) },
      { item: rows, ask: fill('Now fill the shells of sodium.', 'Na', line('3 shells, so row 3.')) },
      { item: fizzers, ask: choose('Look outside our sodium. Which family is it?', [FIZZ, GRAB, ALONE], has1, 'outer:2,8,1') },
      { item: grabbers, ask: { type: 'listen', say: 'Find the grabber for the order.', choices: atoms('Cl', 'Na', 'Ne'), explain: has7 } },
      { item: grabbers, ask: fill('Finish this chlorine for the order.', 'Cl', line('7 outside. It is a grabber.'), [2, 8, 3]) },
      { item: loners, ask: misfit('Ne', 2, -1) },
      { item: fizzers, ask: sort('Pack them. How many are outside?', ['1 outside', '7 outside'], ['Li', 'K'], ['F', 'Cl'], ['has 1 outside', 'has 7 outside']) },
      { item: loners, ask: fill('The last atom: finish argon.', 'Ar', line('8 outside. It is a loner.'), [2, 8, 3]) },
    ],
    passed: 'The big order is ready!',
    again: ["Nearly there. Let's look at these again.", 'Try the big order again tomorrow.'],
  },
}

export default pack
