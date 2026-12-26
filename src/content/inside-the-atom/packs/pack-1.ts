import type { AtomAsk, Choice, Line, PackContent } from '../../types'

const OS = 'openstax-atom'
const fact = (text: string, source = OS): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const nucleus = 'in.nucleus', protons = 'in.protons', neutrons = 'in.neutrons', decide = 'in.decide'

const plus = { label: 'Plus', art: 'part:p', item: protons }, plain = { label: 'Plain', art: 'part:n', item: neutrons }, minus = { label: 'Minus', art: 'part:e' }
const middle = { label: 'The middle', art: 'core:middle' }, edge = { label: 'The edge', art: 'core:edge' }, outside = { label: 'Beside the atom', art: 'core:outside' }

const choose = (prompt: string, choices: (string | Choice)[], explain: Line, show?: string): AtomAsk =>
  ({ type: 'choose', prompt, choices: choices.map((c) => (typeof c === 'string' ? { label: c } : c)), explain, show })
const nuclei = (p: number, n: number): Choice => ({ label: `${p} protons, ${n} neutrons`, art: `atom:${p},${n},-` })

const pack: PackContent = {
  id: 'in.pack-1',
  phase: 'inside-the-atom',
  order: 7,
  title: 'The middle',
  perDay: 2,
  teach: [{ item: nucleus }, { item: protons }, { item: neutrons }, { item: decide }],
  elements: [],
  sorts: [],
  problems: [],

  ideas: [
    {
      id: nucleus,
      title: 'the nucleus',
      screens: [],
      questions: [],
      parentTip: 'Draw a big soft circle together. Ask where the tiny nucleus goes.',
      askAloud: { question: 'What is in the middle of every atom?', listenFor: 'A tiny middle called the nucleus.' },
      atom: {
        lesson: {
          look: [
            { art: 'core', lines: [line('This is one atom.')], tap: 'Tap to look closer.' },
            { art: 'core:middle', lines: [fact('Every atom has a tiny middle.'), fact('It is called the nucleus.')] },
          ],
          try: { kind: 'pick', ask: 'Where is the nucleus?', choices: [middle, edge, outside], right: [line('Yes! It is right in the middle.')], wrong: line('Not there. Look in the middle.') },
          rule: { art: 'core:middle', lines: [fact('Every atom has a tiny middle.'), fact('It is called the nucleus.')] },
        },
        more: [fact('The nucleus holds nearly all of the weight.')],
        review: [
          [
            choose('What is this middle part called?', ['The nucleus', 'The cloud', 'The bubble'], fact('The middle is called the nucleus.'), 'core:middle'),
            choose('Which word means the middle of an atom?', ['Nucleus', 'Element', 'Symbol'], fact('The middle is called the nucleus.')),
          ],
          [
            choose('Which picture shows the nucleus?', [middle, edge, outside], fact('The nucleus is the tiny middle.')),
            choose('The arrow must show the nucleus. Which one?', [middle, edge, outside], fact('The nucleus is the tiny middle.')),
          ],
          [
            { type: 'order', prompt: 'Fill the nucleus of beryllium with protons.', atom: 'Be', shows: 'p', change: ['p'] },
            { type: 'order', prompt: 'Fill the nucleus of boron with protons.', atom: 'B', shows: 'p', change: ['p'] },
          ],
          [
            choose('Where are the protons of an iron atom?', ['In the nucleus', 'At the edge', 'Beside the atom'], fact('Protons sit in the nucleus.')),
            choose('Where are the protons of a silver atom?', ['In the nucleus', 'At the edge', 'Beside the atom'], fact('Protons sit in the nucleus.')),
          ],
          [
            choose('Which one is not true?', ['The nucleus is at the edge', 'The nucleus is tiny', 'Every atom has a nucleus'], fact('The nucleus is in the middle.')),
            choose('One of these is wrong. Which one?', ['The nucleus is huge', 'The nucleus is in the middle', 'Protons sit in the nucleus'], fact('The nucleus is tiny.')),
          ],
        ],
        show: [
          choose('What do we call the middle of an atom?', ['The nucleus', 'The tile', 'The gas'], fact('The middle is called the nucleus.'), 'core:middle'),
          { type: 'order', prompt: 'Put 2 protons in the nucleus.', atom: 'He', shows: 'p', change: ['p'] },
          { type: 'listen', say: 'Find the nucleus.', choices: [middle, edge, outside], explain: fact('The nucleus is the tiny middle.') },
          choose('How big is a nucleus next to its atom?', ['Tiny', 'Half as big', 'Bigger'], fact('The nucleus is tiny.')),
          { type: 'order', prompt: 'Put 3 protons in the nucleus.', atom: 'Li', shows: 'p', change: ['p'] },
        ],
      },
    },
    {
      id: protons,
      title: 'protons',
      screens: [],
      questions: [],
      clue: [line('Proton and plus both start with P.')],
      parentTip: 'Pick any tile on the table. Ask how many protons one atom has.',
      askAloud: { question: 'Where are the protons, and what sign do they have?', listenFor: 'In the nucleus. Each one is plus.' },
      atom: {
        lesson: {
          look: [
            { art: 'core:middle', lines: [line('What is inside the nucleus?')], tap: 'Tap to look inside.' },
            { art: 'atom:3,-,-', lines: [fact('Protons sit in the nucleus.'), fact('Each one is plus.')] },
          ],
          try: { kind: 'build', ask: 'Lithium is number 3. Add its protons.', atom: 'Li', shows: 'p', change: ['p'], done: [fact('3 protons make lithium.', 'iupac')] },
          rule: { art: 'part:p', lines: [fact('Protons sit in the nucleus.'), fact('Each one is plus.')] },
        },
        more: [fact('One proton weighs more than 1,800 electrons.', 'nist-mass')],
        review: [
          [
            choose('What is this part called?', ['A proton', 'An atom', 'A nucleus'], fact('A proton is plus.'), 'part:p'),
            choose('This part is plus. What is its name?', ['Proton', 'Nucleus', 'Element'], fact('A proton is plus.'), 'part:p'),
          ],
          [
            choose('Which one is a proton?', [plus, plain, minus, middle], fact('A proton is plus.')),
            choose('Pick the proton.', [plus, minus, plain, edge], fact('A proton is plus.')),
          ],
          [
            { type: 'order', prompt: 'Add the protons for carbon.', atom: 'C', shows: 'p', change: ['p'] },
            { type: 'order', prompt: 'Add the protons for nitrogen.', atom: 'N', shows: 'p', change: ['p'] },
          ],
          [
            choose('Fluorine is number 9. How many protons?', ['9', '8', '10'], fact('The number counts the protons.', 'iupac')),
            choose('Phosphorus is number 15. How many protons?', ['15', '14', '16'], fact('The number counts the protons.', 'iupac')),
          ],
          [
            { type: 'mistake', atom: 'O', shows: 'pn', part: 'p', by: -1 },
            { type: 'mistake', atom: 'Na', shows: 'pn', part: 'p', by: 1 },
          ],
        ],
        show: [
          { type: 'order', prompt: 'Build the nucleus of helium. Add its protons.', atom: 'He', shows: 'p', change: ['p'] },
          choose('What sign does a proton have?', ['Plus', 'Minus', 'No sign'], fact('Each proton is plus.')),
          { type: 'listen', say: 'Find the proton.', choices: [plus, plain, minus], explain: fact('A proton is plus.') },
          choose('Where do protons sit?', ['In the nucleus', 'At the edge', 'Beside the atom'], fact('Protons sit in the nucleus.')),
          { type: 'order', prompt: 'Boron is number 5. Add its protons.', atom: 'B', shows: 'p', change: ['p'] },
        ],
      },
    },
    {
      id: neutrons,
      title: 'neutrons',
      screens: [],
      questions: [],
      clue: [line('Neutron and neither both start with N.')],
      parentTip: 'Use two kinds of button for protons and neutrons. Ask which ones have no sign.',
      askAloud: { question: 'How is a neutron different from a proton?', listenFor: 'A proton is plus. A neutron is neither plus nor minus.' },
      atom: {
        lesson: {
          look: [
            { art: 'atom:6,-,-', lines: [fact('Carbon has 6 protons.', 'iupac')], tap: 'Tap to see what else is there.' },
            { art: 'atom:6,6,-', lines: [fact('Neutrons sit there too.'), fact('They are not plus or minus.')] },
          ],
          try: { kind: 'build', ask: 'Add 2 neutrons to this helium.', atom: 'He', shows: 'pn', change: ['n'], done: [line('2 protons and 2 neutrons.')] },
          rule: { art: 'part:n', lines: [fact('Neutrons sit in the nucleus too.'), fact('They are not plus or minus.')] },
        },
        more: [fact('Nearly all hydrogen atoms have no neutron.', 'nist-neutrons')],
        review: [
          [
            choose('What is this part called?', ['A neutron', 'A proton', 'A nucleus'], fact('A neutron is not plus or minus.'), 'part:n'),
            choose('This part has no sign. What is its name?', ['Neutron', 'Proton', 'Element'], fact('A neutron is not plus or minus.'), 'part:n'),
          ],
          [
            choose('Which one is a neutron?', [plain, plus, minus, middle], fact('A neutron is not plus or minus.')),
            choose('Pick the neutron.', [plain, minus, plus, edge], fact('A neutron is not plus or minus.')),
          ],
          [
            { type: 'order', prompt: 'Build this nucleus: boron, with 6 neutrons.', atom: 'B', shows: 'pn', change: ['p', 'n'] },
            { type: 'order', prompt: 'Build this nucleus: beryllium, with 5 neutrons.', atom: 'Be', shows: 'pn', change: ['p', 'n'] },
          ],
          [
            choose('Are the neutrons in gold plus or minus?', ['Neither', 'Plus', 'Minus'], fact('Neutrons are not plus or minus.')),
            choose('Are the neutrons in iron plus or minus?', ['Neither', 'Plus', 'Minus'], fact('Neutrons are not plus or minus.')),
          ],
          [
            { type: 'mistake', atom: 'F', shows: 'pn', part: 'n', by: -1 },
            { type: 'mistake', atom: 'Mg', shows: 'pn', part: 'n', by: 1 },
          ],
        ],
        show: [
          { type: 'order', prompt: 'Build this nucleus: lithium, with 4 neutrons.', atom: 'Li', shows: 'pn', change: ['p', 'n'] },
          choose('What sign does a neutron have?', ['No sign', 'Plus', 'Minus'], fact('Neutrons are not plus or minus.')),
          { type: 'listen', say: 'Find the neutron.', choices: [plain, plus, minus], explain: fact('A neutron is not plus or minus.') },
          choose('Where do neutrons sit?', ['In the nucleus', 'At the edge', 'Beside the atom'], fact('Neutrons sit in the nucleus.')),
          { type: 'order', prompt: 'Add 6 neutrons to this carbon.', atom: 'C', shows: 'pn', change: ['n'] },
        ],
      },
    },
    {
      id: decide,
      title: 'what protons decide',
      screens: [],
      questions: [],
      clue: [line('New proton, new name.')],
      parentTip: 'Put out 6 coins for carbon. Add one more, and ask which element it is now.',
      askAloud: { question: 'What happens if you add a proton? And a neutron?', listenFor: 'A new proton makes a new element. A new neutron does not.' },
      atom: {
        lesson: {
          look: [
            { art: 'atom:6,6,-', lines: [line('This is carbon.')], tap: 'Tap to add a neutron.' },
            { art: 'atom:6,7,-', lines: [fact('Add a neutron, and carbon is still carbon.')], tap: 'Tap to add a proton.' },
            { art: 'atom:7,7,-', lines: [fact('Now it is nitrogen!', 'iupac'), fact('Protons decide which element it is.')] },
          ],
          try: { kind: 'build', ask: 'Turn this boron into carbon.', atom: 'C', shows: 'pn', change: ['p', 'n'], from: { p: 5, n: 6 }, anyNeutrons: true, done: [line('One more proton. Now it is carbon!')] },
          rule: { art: 'atom:7,7,-', lines: [fact('Protons decide which element it is.'), fact('Neutrons do not.')] },
        },
        more: [fact('Gold has 79 protons. Nothing else does.', 'iupac')],
        review: [
          [
            choose('This has 7 protons. Which element is it?', ['Nitrogen', 'Carbon', 'Oxygen'], fact('Every atom with 7 protons is nitrogen.', 'iupac'), 'atom:7,8,-'),
            choose('This has 8 protons. Which element is it?', ['Oxygen', 'Nitrogen', 'Fluorine'], fact('Every atom with 8 protons is oxygen.', 'iupac'), 'atom:8,9,-'),
          ],
          [
            choose('Carbon is number 6. Which one is carbon?', [nuclei(6, 7), nuclei(5, 6), nuclei(7, 6), nuclei(8, 6)], fact('Carbon always has 6 protons.', 'iupac')),
            choose('Helium is number 2. Which one is helium?', [nuclei(2, 1), nuclei(1, 2), nuclei(3, 2), nuclei(4, 2)], fact('Helium always has 2 protons.', 'iupac')),
          ],
          [
            { type: 'order', prompt: 'Turn this nitrogen into oxygen.', atom: 'O', shows: 'pn', change: ['p', 'n'], from: { p: 7, n: 8 }, anyNeutrons: true },
            { type: 'order', prompt: 'Turn this lithium into beryllium.', atom: 'Be', shows: 'pn', change: ['p', 'n'], from: { p: 3, n: 5 }, anyNeutrons: true },
          ],
          [
            choose('Add a neutron to neon. What is it now?', ['Still neon', 'Sodium', 'Fluorine'], fact('Neutrons do not change the element.')),
            choose('Add a proton to magnesium. What is it now?', ['Aluminium', 'Still magnesium', 'Sodium'], fact('A new proton makes a new element.')),
          ],
          [
            { type: 'mistake', atom: 'Al', shows: 'pn', part: 'p', by: -1 },
            { type: 'mistake', atom: 'Si', shows: 'pn', part: 'p', by: 1 },
          ],
        ],
        show: [
          { type: 'order', prompt: 'Turn this carbon into nitrogen.', atom: 'N', shows: 'pn', change: ['p', 'n'], from: { p: 6, n: 7 }, anyNeutrons: true },
          choose('Which part decides the element?', [plus, plain], fact('Protons decide which element it is.')),
          {
            type: 'sort', prompt: 'Carbon has 6 protons. Which ones are carbon?', trays: ['Carbon', 'Not carbon'],
            tiles: [
              { label: '6 protons, 6 neutrons', art: 'atom:6,6,-', tray: 0, reason: '6 protons is carbon.' },
              { label: '6 protons, 7 neutrons', art: 'atom:6,7,-', tray: 0, reason: '6 protons is carbon.' },
              { label: '5 protons, 6 neutrons', art: 'atom:5,6,-', tray: 1, reason: '5 protons is not carbon.' },
              { label: '7 protons, 6 neutrons', art: 'atom:7,6,-', tray: 1, reason: '7 protons is not carbon.' },
            ],
          },
          choose('Add a neutron to oxygen. What is it now?', ['Still oxygen', 'Fluorine', 'Nitrogen'], fact('Neutrons do not change the element.')),
          { type: 'order', prompt: 'Turn this helium into lithium.', atom: 'Li', shows: 'pn', change: ['p', 'n'], from: { p: 2, n: 3 }, anyNeutrons: true },
        ],
      },
    },
  ],

  story: {
    name: 'Atom workshop',
    art: 'atom-workshop',
    opening: ['The atom workshop opens today.', "Let's get it ready!"],
    tasks: [
      { item: protons, ask: { type: 'order', prompt: 'The workshop needs 3 protons for lithium.', atom: 'Li', shows: 'p', change: ['p'] } },
      { item: nucleus, ask: choose('Hang up the poster. Which one shows the nucleus?', [middle, edge, outside], fact('The nucleus is the tiny middle.')) },
      { item: neutrons, ask: { type: 'listen', say: 'Find the neutron for the shelf.', choices: [plain, plus, minus], explain: fact('A neutron is not plus or minus.') } },
      { item: decide, ask: {
        type: 'sort', prompt: 'Nitrogen has 7 protons. Sort the boxes.', trays: ['Nitrogen', 'Not nitrogen'],
        tiles: [
          { label: '7 protons, 7 neutrons', art: 'atom:7,7,-', tray: 0, reason: '7 protons is nitrogen.' },
          { label: '7 protons, 8 neutrons', art: 'atom:7,8,-', tray: 0, reason: '7 protons is nitrogen.' },
          { label: '6 protons, 7 neutrons', art: 'atom:6,7,-', tray: 1, reason: '6 protons is not nitrogen.' },
          { label: '8 protons, 7 neutrons', art: 'atom:8,7,-', tray: 1, reason: '8 protons is not nitrogen.' },
        ],
      } },
      { item: neutrons, ask: { type: 'mistake', atom: 'N', shows: 'pn', part: 'n', by: 1 } },
      { item: protons, ask: choose('Which label goes on the box of protons?', ['Plus', 'Minus', 'No sign'], fact('Each proton is plus.')) },
      { item: decide, ask: { type: 'order', prompt: 'Turn this beryllium into boron.', atom: 'B', shows: 'pn', change: ['p', 'n'], from: { p: 4, n: 5 }, anyNeutrons: true } },
      { item: neutrons, ask: { type: 'order', prompt: 'First order! Build carbon, with 6 neutrons.', atom: 'C', shows: 'pn', change: ['p', 'n'] } },
    ],
    passed: 'The atom workshop is open!',
    again: ["Nearly ready. Let's look at these again.", 'Try the workshop again tomorrow.'],
  },
}

export default pack
