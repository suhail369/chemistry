import type { Line, PackContent } from '../../types'

const fact = (text: string, source: string): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const H = 'pt.H', He = 'pt.He', N = 'pt.N', O = 'pt.O', Ne = 'pt.Ne'
const atoms = 'pt.idea.atoms', number = 'pt.idea.number', states = 'pt.idea.states', family = 'pt.idea.family'

const gasWord = (source: string) => ({ term: 'gas', art: 'gas', line: fact('A gas spreads out to fill its space.', source) })

const pack: PackContent = {
  id: 'pt.pack-1',
  phase: 'periodic-table',
  order: 1,
  title: 'Air and balloons',
  teach: [
    { before: [atoms], item: H, after: [number] },
    { item: He },
    { item: N, after: [states] },
    { item: O },
    { item: Ne, after: [family] },
  ],

  elements: [
    {
      id: H,
      symbol: 'H',
      pictures: [
        { art: 'sun', label: "The Sun's main fuel", fits: [H, He] },
        { art: 'water', label: 'Part of water', fits: [H, O, 'pt.Cl'] },
      ],
      front: fact("Hydrogen is the Sun's main fuel.", 'nasa-sun'),
      clue: [line('[H] for hydro.'), fact('Hydro means water.', 'rsc-h')],
      lesson: {
        meet: {
          art: 'sun',
          ask: 'What makes the Sun shine?',
          tap: 'Tap the Sun to find out.',
          found: [fact('The Sun runs on hydrogen.', 'nasa-sun'), fact('Hydrogen is part of water too.', 'rsc-h')],
        },
        like: {
          word: gasWord('nasa-states'),
          sides: [
            { label: 'On its own', art: 'jar', lines: [fact('On its own, hydrogen is a gas.', 'pubchem'), fact('It can burn very fast.', 'rsc-h')] },
            { label: 'In water', art: 'water', lines: [fact('Inside water, hydrogen has joined with oxygen.', 'rsc-h'), line('Water does not burn at all.')] },
          ],
        },
        home: { shape: 'Just one big H.' },
      },
      more: [
        { label: 'On its own', lines: [fact('You cannot see it or smell it.', 'rsc-h')] },
        { label: 'Family', lines: [line('Hydrogen sits above a family called the fizzers.'), fact('It is not one of them.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, hydrogen is a gas.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('Hydrogen is the most common element in space.', 'rsc-h')] },
      ],
      match: { right: fact('Hydrogen makes the Sun shine.', 'nasa-sun'), wrong: fact("Hydrogen is the Sun's main fuel.", 'nasa-sun') },
      decoys: ['e', 'N', 'y', 'O'],
      parentTip: 'Pour a glass of water together. Ask which two elements join to make it.',
    },
    {
      id: He,
      symbol: 'He',
      // Rubber has carbon in it, so carbon is left out of questions with this picture.
      pictures: [{ art: 'balloon', label: 'Floating balloon', fits: [He, H, Ne, 'pt.C', 'pt.Al'] }],
      front: fact('Helium makes party balloons float.', 'rsc-he'),
      clue: [line('[He] spells he.'), line('He holds the balloon.')],
      lesson: {
        meet: {
          art: 'balloon',
          ask: 'What makes this balloon float?',
          tap: 'Tap the balloon to find out.',
          found: [line('There is helium inside.'), fact('Helium is lighter than air.', 'rsc-he')],
        },
        like: {
          word: gasWord('nasa-states'),
          sides: [
            { label: 'On its own', art: 'jar', lines: [fact('On its own, helium is a gas.', 'pubchem'), fact('You cannot see it or smell it.', 'rsc-he')] },
            { label: 'In the balloon', art: 'balloon', lines: [line('Inside the balloon, it is still just helium.'), fact('It almost never joins with anything.', 'rsc-he')] },
          ],
        },
        home: { shape: 'Big H, small e.' },
      },
      more: [
        { label: 'On its own', lines: [fact('You cannot see it or smell it.', 'rsc-he')] },
        { label: 'Family', lines: [line('Helium is one of the loners.'), fact('They almost never join with anything.', 'rsc-he')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, helium is a gas.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('People found helium in the Sun first.', 'aps-he'), fact('They found it on Earth 27 years later.', 'aps-he')] },
        { label: 'Very cold', lines: [fact('Cold alone cannot freeze helium.', 'aalto-he'), fact('You have to squeeze it hard too.', 'aalto-he')] },
        { label: 'Stay safe', lines: [line('Never breathe in balloon gas.'), line('You need air.')] },
      ],
      match: { right: fact('Helium lifts the balloon.', 'rsc-he'), wrong: fact('Helium is in floating balloons.', 'rsc-he') },
      decoys: ['N', 'o', 'l', 'i'],
      parentTip: 'Look for a floating balloon at a shop or party. Ask what is inside.',
    },
    {
      id: N,
      symbol: 'N',
      pictures: [{ art: 'air', label: 'Most of the air', fits: [N] }],
      front: fact('Most of the air is nitrogen.', 'rsc-n'),
      clue: [line('[N] for nose.'), fact('You mostly breathe in nitrogen.', 'rsc-n')],
      lesson: {
        meet: {
          art: 'air',
          ask: 'What is most of the air made of?',
          tap: 'Tap the air to look closer.',
          found: [fact('Most of the air is nitrogen.', 'rsc-n'), line('You breathe it in and out.')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'jar', lines: [fact('On its own, nitrogen is a gas.', 'pubchem'), fact('You cannot see it or smell it.', 'rsc-n')] },
            { label: 'In the air', art: 'air', lines: [fact('In the air, nitrogen mixes with other gases.', 'rsc-n')] },
          ],
        },
        home: { shape: 'Just one big N.' },
      },
      more: [
        { label: 'On its own', lines: [fact('You cannot see it or smell it.', 'rsc-n')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, nitrogen is a gas.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('Nitrogen helps keep packed food fresh.', 'rsc-n')] },
      ],
      match: { right: fact('Nitrogen is all around you.', 'rsc-n'), wrong: fact('Nitrogen is most of the air.', 'rsc-n') },
      decoys: ['e', 'H', 'i', 'O'],
      parentTip: 'Wave a hand through the air together. Ask what most of it is made of.',
    },
    {
      id: O,
      symbol: 'O',
      // A pool has chlorine in it, so chlorine is left out of questions with this picture.
      pictures: [{ art: 'swimmer', label: 'The part of air our bodies use', fits: [O, 'pt.Cl'] }],
      front: fact('Oxygen is the part of air our bodies use.', 'rsc-o'),
      clue: [line('[O] is round, like an open mouth.'), line('Breathe in!')],
      lesson: {
        meet: {
          art: 'swimmer',
          ask: 'Why does this swimmer need air?',
          tap: 'Tap the swimmer to find out.',
          found: [fact('Our bodies use one part of air.', 'rsc-o'), line('It is oxygen.')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'jar', lines: [fact('On its own, oxygen is a gas.', 'pubchem'), fact('You cannot see it or smell it.', 'rsc-o')] },
            { label: 'In the air', art: 'swimmer', lines: [fact('Each breath brings oxygen into your body.', 'rsc-o')] },
          ],
        },
        home: { shape: 'Just one big O.' },
      },
      more: [
        { label: 'On its own', lines: [fact('You cannot see it or smell it.', 'rsc-o')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, oxygen is a gas.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('By weight, most of your body is oxygen.', 'rsc-o')] },
      ],
      match: { right: fact('Now the swimmer can breathe.', 'rsc-o'), wrong: fact('Our bodies use oxygen from the air.', 'rsc-o') },
      decoys: ['x', 'N', 'H', 'y'],
      parentTip: 'Take a slow breath together. Ask which part of the air your body uses.',
    },
    {
      id: Ne,
      symbol: 'Ne',
      pictures: [{ art: 'sign', label: 'Red-orange glowing sign', fits: [Ne, 'pt.Na'] }],
      front: fact('Neon glows red-orange in shop signs.', 'rsc-ne'),
      clue: [line('[Ne] for new.'), fact('Neon means new.', 'rsc-ne')],
      lesson: {
        meet: {
          art: 'sign',
          ask: 'What makes this sign glow?',
          tap: 'Tap the sign to switch it on.',
          found: [fact('The glass tube has neon inside.', 'rsc-ne'), fact('Electricity makes neon glow red-orange.', 'rsc-ne')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'jar', lines: [fact('On its own, neon is a gas.', 'pubchem'), fact('You cannot see it or smell it.', 'rsc-ne')] },
            { label: 'In the sign', art: 'sign', lines: [line('Inside the sign, it is still just neon.'), fact('It almost never joins with anything.', 'rsc-ne')] },
          ],
        },
        home: { shape: 'Big N, small e.' },
      },
      more: [
        { label: 'On its own', lines: [fact('You cannot see it or smell it.', 'rsc-ne')] },
        { label: 'Family', lines: [line('Neon is one of the loners.'), fact('They almost never join with anything.', 'rsc-ne')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, neon is a gas.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('Its name comes from a Greek word for new.', 'rsc-ne')] },
      ],
      match: { right: fact('Neon lights up the sign.', 'rsc-ne'), wrong: fact('Neon glows in red-orange signs.', 'rsc-ne') },
      decoys: ['O', 'H', 'o', 'n'],
      parentTip: 'Look for a glowing red-orange shop sign. Ask which gas is inside.',
    },
  ],

  ideas: [
    {
      id: atoms,
      title: 'Atoms',
      screens: [
        { art: 'atoms-zoom', lines: [line('Everything is made of tiny bits called atoms.')] },
        { art: 'atoms-kinds', lines: [fact('We know 118 kinds of atom.', 'iupac'), line('Each kind is called an element.')] },
      ],
      questions: [
        {
          prompt: 'What is everything made of?',
          options: [{ id: 'a', label: 'Tiny atoms' }, { id: 'b', label: 'Tiny bubbles' }, { id: 'c', label: 'Only water' }],
          answer: 'a',
          explain: line('Everything is made of tiny atoms.'),
        },
        {
          prompt: 'What do we call one kind of atom?',
          options: [{ id: 'a', label: 'An element' }, { id: 'b', label: 'A bubble' }, { id: 'c', label: 'A balloon' }],
          answer: 'a',
          explain: line('Each kind of atom is an element.'),
        },
      ],
      askAloud: { question: 'What is everything made of?', listenFor: 'Tiny bits called atoms.' },
    },
    {
      id: number,
      title: 'The number',
      screens: [{ art: 'tile-number', lines: [fact('The number on a tile counts protons.', 'iupac'), line('Each element has its own number.')] }],
      questions: [
        {
          prompt: 'What does the number on this tile count?',
          symbol: H,
          options: [{ id: 'a', label: 'Protons in one atom' }, { id: 'b', label: 'How heavy it is' }, { id: 'c', label: 'How old it is' }],
          answer: 'a',
          explain: line('The number counts protons in one atom.'),
        },
      ],
      askAloud: { question: 'What does the number on a tile count?', listenFor: 'The protons in one atom.' },
    },
    {
      id: states,
      title: 'Solid, liquid, gas',
      screens: [
        { art: 'ice', lines: [fact('Ice is a solid.', 'nasa-states'), fact('A solid keeps its shape.', 'nasa-states')] },
        { art: 'pour', lines: [fact('Water is a liquid.', 'nasa-states'), fact('A liquid flows and pours.', 'nasa-states')] },
        { art: 'gas', lines: [fact('Air is a gas.', 'nasa-states'), fact('A gas spreads out to fill its space.', 'nasa-states')] },
      ],
      questions: [
        {
          prompt: 'Which one is a liquid?',
          options: [{ id: 'ice', label: 'Ice', art: 'ice' }, { id: 'water', label: 'Water', art: 'pour' }, { id: 'air', label: 'Air', art: 'gas' }],
          answer: 'water',
          explain: line('Water flows and pours. It is a liquid.'),
        },
        {
          prompt: 'Which one is a gas?',
          options: [{ id: 'ice', label: 'Ice', art: 'ice' }, { id: 'water', label: 'Water', art: 'pour' }, { id: 'air', label: 'Air', art: 'gas' }],
          answer: 'air',
          explain: line('Air spreads out. It is a gas.'),
        },
        {
          prompt: 'Which one is a solid?',
          options: [{ id: 'ice', label: 'Ice', art: 'ice' }, { id: 'water', label: 'Water', art: 'pour' }, { id: 'air', label: 'Air', art: 'gas' }],
          answer: 'ice',
          explain: line('Ice keeps its shape. It is a solid.'),
        },
      ],
      askAloud: { question: 'How is a gas different from a solid?', listenFor: 'A gas spreads out. A solid keeps its shape.' },
    },
    {
      id: family,
      title: 'Families',
      screens: [
        { art: 'column', lines: [line('Helium and neon share one column.')] },
        { art: 'column', lines: [line('A column is a family.'), fact('Families act alike.', 'pubchem')] },
        { art: 'column', realName: 'noble gases', lines: [line('This family is called the loners.'), fact('They almost never join with anything.', 'rsc-he')] },
      ],
      questions: [
        {
          prompt: 'Why are helium and neon a family?',
          options: [{ id: 'a', label: 'They act alike' }, { id: 'b', label: 'They are both metals' }, { id: 'c', label: 'They are both yellow' }],
          answer: 'a',
          explain: line('A family acts alike.'),
        },
        {
          prompt: 'What makes the loners special?',
          options: [{ id: 'a', label: 'They almost never join' }, { id: 'b', label: 'They are always hot' }, { id: 'c', label: 'They are all solids' }],
          answer: 'a',
          explain: line('Loners almost never join with anything.'),
        },
      ],
      askAloud: { question: 'What is a family on the table?', listenFor: 'A column of elements that act alike.' },
    },
  ],

  sorts: [
    {
      id: 'loners',
      needs: family,
      prompt: 'Which ones are loners?',
      trays: ['Loner', 'Not a loner'],
      members: [He, Ne],
      isYes: '{item} is a loner.',
      isNo: '{item} is not a loner.',
    },
  ],

  problems: [
    {
      id: 'float',
      item: He,
      art: 'balloon',
      prompt: ['These balloons must float.', 'Pick the right gas.'],
      right: line('Up they go!'),
      wrong: fact('Helium makes balloons float.', 'rsc-he'),
      fits: [He, H, Ne],
    },
    {
      id: 'glow',
      item: Ne,
      art: 'sign',
      prompt: ['The sign must glow red-orange.', 'Pick the right gas.'],
      right: line('The sign is glowing!'),
      wrong: fact('Neon glows red-orange.', 'rsc-ne'),
      fits: [Ne, 'pt.Na'],
    },
    {
      id: 'breathe',
      item: O,
      art: 'swimmer',
      prompt: ['This swimmer needs to breathe.', 'Which gas does the body use?'],
      right: line('A big, deep breath!'),
      wrong: fact('Our bodies use oxygen.', 'rsc-o'),
      fits: [O],
    },
  ],

  story: {
    name: 'Balloon shop',
    art: 'shop',
    opening: ['The balloon shop opens soon.', "Let's get it ready!"],
    tasks: [
      { type: 'fix', problem: 'float' },
      { type: 'spell', item: Ne, prompt: 'Spell the label for the neon box.' },
      { type: 'match', item: H, prompt: 'Drag [H] to the right poster.' },
      { type: 'build', item: O, prompt: 'The shop needs one atom of oxygen.' },
      { type: 'fix', problem: 'glow' },
      { type: 'place', item: N, prompt: 'Put nitrogen back on the wall chart.' },
      { type: 'sort', sort: 'loners' },
      { type: 'listen', item: He },
    ],
    passed: 'The shop is open!',
    again: ["Nearly ready. Let's look at these again.", 'Try the shop again tomorrow.'],
  },
}

export default pack
