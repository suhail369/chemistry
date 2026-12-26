import type { Line, PackContent } from '../../types'

const fact = (text: string, source: string): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const Na = 'pt.Na', Cl = 'pt.Cl', Mg = 'pt.Mg', I = 'pt.I', F = 'pt.F'
const fizzers = 'pt.idea.fizzers', grabbers = 'pt.idea.grabbers'

/** Living things hold all of these, so none of them can be a wrong answer beside another. */
const LIVING = ['pt.H', 'pt.N', 'pt.O', 'pt.C', 'pt.P', 'pt.S', 'pt.K', 'pt.Ca', Na, Cl, Mg, I, F, 'pt.Fe', 'pt.Cu', 'pt.Zn', 'pt.Co', 'pt.Si']

const pack: PackContent = {
  id: 'pt.pack-3',
  phase: 'periodic-table',
  order: 3,
  title: 'Kitchen and bathroom',
  teach: [
    { item: Na, after: [fizzers] },
    { item: Cl, after: [grabbers] },
    { item: Mg },
    { item: I },
    { item: F },
  ],

  elements: [
    {
      id: Na,
      symbol: 'Na',
      pictures: [
        { art: 'salt', label: 'Table salt', fits: [Na, Cl, I] },
        { art: 'street-light', label: 'Yellow street light', fits: [Na, 'pt.Ne', 'pt.P', 'pt.Fe', 'pt.Al', 'pt.Cu', 'pt.Zn', 'pt.Si', 'pt.Pb'] },
      ],
      front: fact('Sodium is in table salt.', 'rsc-na'),
      clue: [fact("Sodium's old name was natrium.", 'wiki-names'), fact("That's why it's [Na].", 'wiki-names')],
      lesson: {
        meet: {
          art: 'salt',
          ask: 'What is hiding in this salt?',
          tap: 'Tap the salt to look closer.',
          found: [fact('Salt has sodium in it.', 'rsc-na'), fact('It has joined with chlorine, another element.', 'rsc-na')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'soft-metal', lines: [fact('On its own, sodium is a soft metal.', 'rsc-na'), fact('It is so soft, a knife cuts it.', 'wiki-alkali')] },
            { label: 'In salt', art: 'salt', lines: [fact('In salt, it has joined with chlorine.', 'rsc-na'), fact('Inside salt, it is safe to eat.', 'wiki-salt')] },
          ],
        },
        home: { shape: 'Big N, small a.' },
      },
      more: [
        { label: 'On its own', lines: [fact('Its shine fades in seconds.', 'rsc-na')] },
        { label: 'Family', lines: [fact('Sodium is one of the fizzers.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, sodium is a solid.', 'pubchem')] },
        { label: 'In Hindi', lines: [fact('Namak is the Hindi word for salt.', 'wiktionary-namak'), line('It starts with [Na] too!')] },
        { label: 'Your body', lines: [fact('Your body needs a little sodium.', 'rsc-na'), fact('Most people eat more than they need.', 'rsc-na')] },
        { label: 'Surprise', lines: [fact('Some street lights glow yellow with sodium.', 'rsc-na')] },
      ],
      match: { right: fact('Table salt has sodium in it.', 'rsc-na'), wrong: fact('Sodium is in table salt.', 'rsc-na') },
      decoys: ['S', 'o', 'd', 'C'],
      parentTip: 'Look at the salt at dinner. Ask which two elements joined up to make it.',
    },
    {
      id: Cl,
      symbol: 'Cl',
      pictures: [
        { art: 'pool', label: 'Clean pool water', fits: [Cl, 'pt.H', 'pt.O', Na, I, 'pt.Cu', 'pt.Ag'] },
        { art: 'chlorine-gas', label: 'A yellow-green gas', fits: [Cl, F] },
      ],
      front: fact('Chlorine keeps pools clean. It is in salt too.', 'rsc-cl'),
      clue: [line('[Cl] for clean.'), fact('Chlorine keeps pools clean.', 'rsc-cl')],
      lesson: {
        meet: {
          art: 'pool',
          ask: 'What keeps pool water clean?',
          tap: 'Tap the pool to find out.',
          found: [fact('Chlorine keeps the water clean.', 'rsc-cl'), fact('It kills germs.', 'rsc-cl')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'chlorine-gas', lines: [fact('On its own, chlorine is a yellow-green gas.', 'rsc-cl'), fact('It is poisonous.', 'rsc-cl')] },
            { label: 'In salt', art: 'salt', lines: [fact('In salt, it has joined with sodium.', 'rsc-na'), fact('Inside salt, it is safe to eat.', 'wiki-salt')] },
          ],
        },
        home: { shape: 'Big C, small l.' },
      },
      more: [
        { label: 'On its own', lines: [fact('It has a choking smell.', 'rsc-cl')] },
        { label: 'Family', lines: [fact('Chlorine is one of the grabbers.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, chlorine is a gas.', 'pubchem')] },
        { label: 'Its name', lines: [fact('It comes from a Greek word.', 'rsc-cl'), fact('That word means greenish yellow.', 'rsc-cl')] },
        { label: 'Stay safe', lines: [line('Only grown-ups should use pool or cleaning chemicals.')] },
        { label: 'Surprise', lines: [fact('Most medicines need chlorine while being made.', 'rsc-cl')] },
      ],
      match: { right: fact('Chlorine keeps the pool clean.', 'rsc-cl'), wrong: fact('Chlorine keeps pool water clean.', 'rsc-cl') },
      decoys: ['h', 'o', 'K', 'r'],
      parentTip: 'When you next see a swimming pool, ask which element keeps the water clean.',
    },
    {
      id: Mg,
      symbol: 'Mg',
      pictures: [
        { art: 'leaf', label: 'The green in leaves', fits: LIVING },
        // Many elements burn, so most of them are left out beside this picture.
        { art: 'bright-metal', label: 'A very bright flame', fits: [Mg, 'pt.H', 'pt.C', 'pt.P', 'pt.S', 'pt.K', 'pt.Ca', Na, 'pt.Al', 'pt.Fe', 'pt.Ti', 'pt.Cr', 'pt.Ni', 'pt.Li', 'pt.Zn'] },
      ],
      front: fact('Magnesium is in the green of leaves.', 'rsc-mg'),
      clue: [line('[Mg] for mighty green.'), fact('Green leaves have magnesium in them.', 'rsc-mg')],
      lesson: {
        meet: {
          art: 'leaf',
          ask: 'What is hiding in a green leaf?',
          tap: 'Tap the leaf to look closer.',
          found: [fact('The green in leaves has magnesium in it.', 'rsc-mg'), fact('Magnesium is a metal!', 'pubchem')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'bright-metal', lines: [fact('On its own, magnesium is a silvery metal.', 'rsc-mg'), fact('It burns with a very bright light.', 'rsc-mg')] },
            { label: 'In leaves', art: 'leaf', lines: [fact('In leaves, it has joined with other elements.', 'rsc-mg'), line('You cannot see any metal there.')] },
          ],
        },
        home: { shape: 'Big M, small g.' },
      },
      more: [
        { label: 'On its own', lines: [fact('It is even lighter than aluminium.', 'rsc-mg'), fact('It helps to build planes and cars.', 'rsc-mg')] },
        { label: 'Family', lines: [fact('Magnesium is one of the earth metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, magnesium is a solid.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('Magnesium makes some fireworks bright.', 'rsc-mg')] },
      ],
      match: { right: fact('Green leaves have magnesium.', 'rsc-mg'), wrong: fact('Magnesium is in green leaves.', 'rsc-mg') },
      decoys: ['n', 'a', 'N', 'e'],
      parentTip: 'Look at a green leaf on a walk. Ask which metal is in the green.',
    },
    {
      id: I,
      symbol: 'I',
      pictures: [
        { art: 'iodised-salt', label: 'Iodised salt', fits: [I, Na, Cl, 'pt.K', 'pt.Fe'] },
        { art: 'purple-gas', label: 'A purple gas', fits: [I] },
      ],
      front: fact('Iodine is added to some salt.', 'rsc-i'),
      clue: [line('Say iodine out loud.'), line('You hear [I] first.')],
      lesson: {
        meet: {
          art: 'iodised-salt',
          ask: 'What is added to this salt?',
          tap: 'Tap the packet to look closer.',
          found: [fact('A little iodine is added to it.', 'rsc-i'), fact('Your body needs just a tiny bit.', 'rsc-i')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'purple-gas', lines: [fact('On its own, iodine is a shiny black solid.', 'rsc-i'), fact('Warm iodine turns into a purple gas.', 'rsc-i')] },
            { label: 'In salt', art: 'iodised-salt', lines: [fact('In salt, it has joined with other elements.', 'rsc-i'), line('You cannot see any purple there.')] },
          ],
        },
        home: { shape: 'Just one big I.' },
      },
      more: [
        { label: 'Your body', lines: [fact('Your body needs a tiny bit every day.', 'rsc-i')] },
        { label: 'Family', lines: [fact('Iodine is one of the grabbers.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, iodine is a solid.', 'pubchem')] },
        { label: 'Its name', lines: [fact('It comes from a Greek word.', 'rsc-i'), fact('That word means violet, a kind of purple.', 'rsc-i')] },
        { label: 'Surprise', lines: [fact('People used to get iodine from seaweed.', 'rsc-i')] },
      ],
      match: { right: fact('Iodised salt has iodine in it.', 'rsc-i'), wrong: fact('Iodine is in iodised salt.', 'rsc-i') },
      decoys: ['O', 'd', 'n', 'J'],
      parentTip: 'Read a salt packet together. If it says iodised, ask which element was added.',
    },
    {
      id: F,
      symbol: 'F',
      pictures: [
        { art: 'toothpaste', label: 'Toothpaste', fits: [F, Na, Cl, Mg, 'pt.H', 'pt.C', 'pt.O', 'pt.P', 'pt.S', 'pt.K', 'pt.Ca', 'pt.Al', 'pt.Si', 'pt.Sn', 'pt.Ti', 'pt.Zn'] },
        { art: 'pan', label: 'Non-stick pan', fits: [F, 'pt.C', 'pt.Al', 'pt.Fe', 'pt.Ti', 'pt.Cr', 'pt.Ni', 'pt.Cu', 'pt.Si'] },
      ],
      front: fact('Fluorine is in many toothpastes.', 'wiki-toothpaste'),
      clue: [line('[F] for fight.'), fact('It helps to fight holes in teeth.', 'harvard-f')],
      lesson: {
        meet: {
          art: 'toothpaste',
          ask: 'What in toothpaste helps your teeth?',
          tap: 'Tap the tube to find out.',
          found: [fact('Many toothpastes have fluorine in them.', 'wiki-toothpaste'), fact('It helps to stop holes in teeth.', 'harvard-f')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'fluorine-gas', lines: [fact('On its own, fluorine is a pale yellow gas.', 'rsc-f'), fact('It is very poisonous.', 'rsc-f')] },
            { label: 'In toothpaste', art: 'toothpaste', lines: [fact('In toothpaste, it has joined with other elements.', 'rsc-f'), fact('The tube calls it fluoride.', 'rsc-f')] },
          ],
        },
        home: { shape: 'Just one big F.' },
      },
      more: [
        { label: 'On its own', lines: [fact('No other element grabs so hard.', 'rsc-f')] },
        { label: 'Family', lines: [fact('Fluorine is one of the grabbers.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, fluorine is a gas.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('Many non-stick pans have fluorine on them.', 'rsc-f'), fact('It stops food from sticking.', 'rsc-f')] },
      ],
      match: { right: fact('Toothpaste with fluorine helps your teeth.', 'harvard-f'), wrong: fact('Fluorine is in many toothpastes.', 'wiki-toothpaste') },
      decoys: ['P', 'u', 'o', 'r'],
      parentTip: 'Read a toothpaste tube together. Find the word fluoride, and ask which element it is.',
    },
  ],

  ideas: [
    {
      id: fizzers,
      title: 'The fizzers',
      screens: [
        { art: 'fizz-column', lines: [fact('Sodium and potassium share one column.', 'pubchem'), fact('They are both soft metals.', 'wiki-alkali')] },
        { art: 'fizz', realName: 'alkali metals', lines: [line('This family is called the fizzers.'), fact('They fizz fast in water.', 'rsc-fizz')] },
        { art: 'fizz-column', lines: [fact('Hydrogen sits above the fizzers.', 'pubchem'), fact('But it is not one of them.', 'pubchem')] },
      ],
      questions: [
        {
          prompt: 'What do the fizzers do in water?',
          options: [{ id: 'a', label: 'They fizz fast' }, { id: 'b', label: 'They turn into milk' }, { id: 'c', label: 'Nothing at all' }],
          answer: 'a',
          explain: line('Fizzers fizz fast in water.'),
        },
        {
          prompt: 'Which one is a fizzer?',
          options: [{ id: 'a', label: 'Potassium' }, { id: 'b', label: 'Hydrogen' }, { id: 'c', label: 'Neon' }],
          answer: 'a',
          explain: line('Potassium is a fizzer. Hydrogen is not.'),
        },
      ],
      askAloud: { question: 'What are the fizzers like?', listenFor: 'They are soft metals that fizz fast in water.' },
    },
    {
      id: grabbers,
      title: 'The grabbers',
      screens: [
        { art: 'grab-column', realName: 'halogens', lines: [fact('Chlorine has a family too.', 'pubchem'), line('They are called the grabbers.')] },
        { art: 'grab', lines: [fact('They love to join with other elements.', 'wiki-halogen'), fact('Chlorine grabs sodium to make salt!', 'rsc-na')] },
      ],
      questions: [
        {
          prompt: 'What do the grabbers love to do?',
          options: [{ id: 'a', label: 'Join with other elements' }, { id: 'b', label: 'Stay all alone' }, { id: 'c', label: 'Float up high' }],
          answer: 'a',
          explain: line('Grabbers love to join with other elements.'),
        },
        {
          prompt: 'Which one is a grabber?',
          options: [{ id: 'a', label: 'Chlorine' }, { id: 'b', label: 'Helium' }, { id: 'c', label: 'Sodium' }],
          answer: 'a',
          explain: line('Chlorine is a grabber. It grabs sodium.'),
        },
      ],
      askAloud: { question: 'How are the grabbers different from the loners?', listenFor: 'Grabbers love to join with other elements. Loners almost never do.' },
    },
  ],

  sorts: [
    {
      id: 'fizzers',
      needs: fizzers,
      prompt: 'Which ones are fizzers?',
      trays: ['Fizzer', 'Not a fizzer'],
      members: [Na, 'pt.K', 'pt.Li'],
      isYes: '{item} is a fizzer.',
      isNo: '{item} is not a fizzer.',
    },
    {
      id: 'grabbers',
      needs: grabbers,
      prompt: 'Which ones are grabbers?',
      trays: ['Grabber', 'Not a grabber'],
      members: [Cl, I, F],
      isYes: '{item} is a grabber.',
      isNo: '{item} is not a grabber.',
    },
  ],

  problems: [
    {
      id: 'lamp',
      item: Na,
      art: 'street-light',
      prompt: ['This street light must glow yellow.', 'Pick the right element.'],
      right: line('The whole street glows yellow!'),
      wrong: fact('Sodium makes some street lights yellow.', 'rsc-na'),
      fits: [Na, 'pt.He', 'pt.Ne', 'pt.S'],
    },
    {
      id: 'pool',
      item: Cl,
      art: 'pool',
      prompt: ['This pool is full of germs.', 'Which element will clean it?'],
      right: line('The water is clean and clear!'),
      wrong: fact('Chlorine kills germs in pools.', 'rsc-cl'),
      fits: [Cl, I, F, 'pt.O', 'pt.Ag', 'pt.Cu'],
    },
    {
      id: 'pale-leaf',
      item: Mg,
      art: 'pale-plant',
      prompt: ['This plant needs its green back.', 'Which metal is in leaf green?'],
      right: line('Now the leaves are green!'),
      wrong: fact('Magnesium is in the green of leaves.', 'rsc-mg'),
      fits: [Mg],
    },
    {
      id: 'purple',
      item: I,
      art: 'purple-gas',
      prompt: ['We need a purple gas in here.', 'Pick the right element.'],
      right: line('Look at that purple!'),
      wrong: fact('Warm iodine makes a purple gas.', 'rsc-i'),
      fits: [I],
    },
    {
      id: 'teeth',
      item: F,
      art: 'toothpaste',
      prompt: ['This toothpaste must fight holes in teeth.', 'Pick the right element.'],
      right: line('Those teeth look strong!'),
      wrong: fact('Fluorine helps to stop holes in teeth.', 'harvard-f'),
      fits: [F, 'pt.Ca', 'pt.P', Na, 'pt.Sn', 'pt.Zn'],
    },
  ],

  joins: [
    {
      id: 'salt',
      parts: [Na, Cl],
      art: 'salt-bowl',
      prompt: ["Let's make pretend salt.", 'Which two elements join up?'],
      right: fact('Sodium and chlorine join up. Now they are salt!', 'rsc-na'),
      wrong: fact('Salt is sodium and chlorine, joined up.', 'rsc-na'),
      // Each of these can also join with sodium or chlorine and make a different kind of salt.
      fits: ['pt.K', 'pt.Ca', Mg, I, F, 'pt.Li', 'pt.Al', 'pt.Fe', 'pt.Ti', 'pt.Cr', 'pt.Ni', 'pt.Cu', 'pt.Ag', 'pt.Sn', 'pt.Pt', 'pt.Au', 'pt.Co', 'pt.Zn', 'pt.Pb', 'pt.Si'],
    },
  ],

  story: {
    name: 'Holiday house',
    art: 'house',
    opening: ['Guests are coming to the holiday house.', "Let's get it ready!"],
    tasks: [
      { type: 'join', join: 'salt' },
      { type: 'spell', item: Na, prompt: 'Spell the sodium label for the salt pot.' },
      { type: 'fix', problem: 'teeth' },
      { type: 'build', item: Mg, prompt: 'The plant needs one atom of magnesium.' },
      { type: 'fix', problem: 'pool' },
      { type: 'place', item: I, prompt: 'Put iodine on the wall chart.' },
      { type: 'sort', sort: 'grabbers' },
      { type: 'listen', item: F },
    ],
    passed: 'The holiday house is ready!',
    again: ["Nearly ready. Let's look at these again.", 'Try the house again tomorrow.'],
  },
}

export default pack
