import type { Line, PackContent } from '../../types'

const fact = (text: string, source: string): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const C = 'pt.C', P = 'pt.P', S = 'pt.S', K = 'pt.K', Ca = 'pt.Ca'
const metal = 'pt.idea.metal'

/** Living things and food hold all of these, so none of them can be a wrong answer beside another. */
const LIVING = ['pt.H', 'pt.N', 'pt.O', C, P, S, K, Ca, 'pt.Na', 'pt.Cl', 'pt.Mg', 'pt.I', 'pt.F', 'pt.Fe', 'pt.Cu', 'pt.Zn', 'pt.Co', 'pt.Si']

const pack: PackContent = {
  id: 'pt.pack-2',
  phase: 'periodic-table',
  order: 2,
  title: 'Inside my body',
  teach: [
    { item: C },
    { item: P },
    { item: S },
    { before: [metal], item: K },
    { item: Ca },
  ],

  elements: [
    {
      id: C,
      symbol: 'C',
      // People call it pencil lead, so lead is never offered as a trap.
      pictures: [{ art: 'pencil', label: 'The black in a pencil', fits: [C, 'pt.Pb'] }],
      front: fact('Carbon is in every living thing.', 'rsc-c'),
      clue: [line('Draw a [C] with carbon.')],
      lesson: {
        meet: {
          art: 'pencil',
          ask: 'What makes this black line?',
          tap: 'Tap the pencil to find out.',
          found: [fact('The black in a pencil is carbon.', 'rsc-c'), fact('People call it lead, but it is not.', 'wiki-pencil')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'carbon-forms', lines: [fact('On its own, carbon is a solid.', 'pubchem'), fact('Pencil black and diamond are both carbon!', 'rsc-c')] },
            { label: 'In living things', art: 'living', lines: [fact('Carbon is in every living thing.', 'rsc-c'), line('That means trees, cats and you.')] },
          ],
        },
        home: { shape: 'Just one big C.' },
      },
      more: [
        { label: 'On its own', lines: [fact('Pencil black is soft.', 'rsc-c'), fact('Diamond is very, very hard.', 'rsc-c')] },
        { label: 'Family', lines: [fact('Carbon is a non-metal, like oxygen and nitrogen.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, carbon is a solid.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('Someone once burned a diamond to test it.', 'rsc-c'), fact('That is how we know it is carbon.', 'rsc-c')] },
      ],
      match: { right: fact('Carbon draws the black line.', 'rsc-c'), wrong: fact('Carbon is the black in a pencil.', 'rsc-c') },
      decoys: ['K', 'S', 'a', 'r'],
      parentTip: 'Look at a pencil together. Ask what the black part is made of.',
    },
    {
      id: P,
      symbol: 'P',
      pictures: [
        { art: 'bones', label: 'Bones and teeth', fits: LIVING },
        // Neon signs and sodium street lights glow in the dark too.
        { art: 'glow', label: 'A glow in the dark', fits: [P, 'pt.Ne', 'pt.Na', 'pt.Zn'] },
      ],
      front: fact('Phosphorus is in your bones and teeth.', 'rsc-p'),
      clue: [line('[P] for pearly teeth.'), fact('Teeth have phosphorus in them.', 'rsc-p')],
      lesson: {
        meet: {
          art: 'bones',
          ask: 'What are bones and teeth made with?',
          tap: 'Tap the hand to see inside.',
          found: [fact('Bones and teeth are made with phosphorus.', 'rsc-p'), line('You have some in your smile.')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'glow', lines: [fact('On its own, phosphorus is a solid.', 'pubchem'), fact('One kind glows in the dark.', 'rsc-p')] },
            { label: 'In bones', art: 'bones', lines: [fact('In bones, it has joined with calcium.', 'rsc-p'), line('Bones do not glow at all.')] },
          ],
        },
        home: { shape: 'Just one big P.' },
      },
      more: [
        { label: 'On its own', lines: [fact('The kind that glows is poisonous.', 'rsc-p')] },
        { label: 'Family', lines: [fact('Phosphorus is a non-metal, like carbon.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, phosphorus is a solid.', 'pubchem')] },
        { label: 'Its name', lines: [fact('Phosphorus means bringer of light.', 'rsc-p')] },
        { label: 'Surprise', lines: [fact('Phosphorus was first found in urine!', 'rsc-p'), fact('That was in 1669.', 'rsc-p')] },
      ],
      match: { right: fact('Bones and teeth need phosphorus.', 'rsc-p'), wrong: fact('Phosphorus is in bones and teeth.', 'rsc-p') },
      decoys: ['F', 'h', 'o', 'S'],
      parentTip: 'Smile in a mirror together. Ask which element is in teeth and can glow.',
    },
    {
      id: S,
      symbol: 'S',
      pictures: [
        { art: 'hair', label: 'Hair and nails', fits: LIVING },
        { art: 'crystals', label: 'Yellow crystals near volcanoes', fits: [S] },
      ],
      front: fact('Sulfur is in your hair and nails.', 'wiki-keratin'),
      clue: [line('[S] curls like a hair.'), fact('Hair has sulfur in it.', 'wiki-keratin')],
      lesson: {
        meet: {
          art: 'hair',
          ask: 'What helps make hair strong?',
          tap: 'Tap the hair to look closer.',
          found: [fact('Hair and nails have sulfur in them.', 'wiki-keratin'), fact('It helps to make them strong.', 'wiki-keratin')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'crystals', lines: [fact('On its own, sulfur is a yellow solid.', 'rsc-s'), fact('People often find it near volcanoes.', 'rsc-s')] },
            { label: 'In hair', art: 'hair', lines: [fact('In hair, it has joined with other elements.', 'wiki-keratin'), line('You cannot see any yellow crystals there.')] },
          ],
        },
        home: { shape: 'Just one big S.' },
      },
      more: [
        { label: 'On its own', lines: [fact('It can be yellow crystals or yellow powder.', 'rsc-s')] },
        { label: 'Family', lines: [fact('Sulfur is a non-metal, like oxygen.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, sulfur is a solid.', 'pubchem')] },
        { label: 'Spelling', lines: [line('Some books spell it sulphur.'), line('It is the same element.')] },
        { label: 'Surprise', lines: [fact('Every living thing needs sulfur.', 'rsc-s')] },
      ],
      match: { right: fact('Hair and nails have sulfur.', 'wiki-keratin'), wrong: fact('Sulfur is in hair and nails.', 'wiki-keratin') },
      decoys: ['Z', 'u', 'C', 'f'],
      parentTip: 'Look at one hair in the light together. Ask which yellow element is in it.',
    },
    {
      id: K,
      symbol: 'K',
      pictures: [
        { art: 'banana', label: 'Bananas', fits: LIVING },
        { art: 'soft-metal', label: 'A soft, silvery metal', fits: [K, Ca, 'pt.Na', 'pt.Mg', 'pt.Al', 'pt.Fe', 'pt.Ti', 'pt.Cr', 'pt.Ni', 'pt.Ag', 'pt.Sn', 'pt.Pt', 'pt.Li', 'pt.Co', 'pt.Zn', 'pt.Pb'] },
      ],
      front: fact('Potassium is in bananas.', 'harvard-k'),
      clue: [fact("Potassium's old name was kalium.", 'wiki-k'), fact("That's why it's [K].", 'wiki-k')],
      lesson: {
        meet: {
          art: 'banana',
          ask: 'Which metal is hiding in a banana?',
          tap: 'Tap the banana to peel it.',
          found: [fact('Bananas have potassium in them.', 'harvard-k'), fact('Your muscles need it to work.', 'harvard-k')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'soft-metal', lines: [fact('On its own, potassium is a silvery metal.', 'rsc-k'), fact('It is so soft, a knife cuts it.', 'wiki-k')] },
            { label: 'In a banana', art: 'banana', lines: [line('In a banana, it has joined with other elements.'), line('You cannot see any metal there.')] },
          ],
        },
        home: { shape: 'Just one big K.' },
      },
      more: [
        { label: 'On its own', lines: [fact('Its shine fades in a few minutes.', 'rsc-k')] },
        { label: 'Family', lines: [fact('Potassium is one of the fizzers.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, potassium is a solid.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('Pure potassium can burn a hole through ice.', 'rsc-k')] },
      ],
      match: { right: fact('Bananas have potassium.', 'harvard-k'), wrong: fact('Potassium is in bananas.', 'harvard-k') },
      decoys: ['P', 'o', 't', 'C'],
      parentTip: 'Share a banana. Ask which metal is in it, and why its letter is K.',
    },
    {
      id: Ca,
      symbol: 'Ca',
      pictures: [{ art: 'milk', label: 'A glass of milk', fits: LIVING }],
      front: fact('Calcium is in milk, bones and teeth.', 'rsc-ca'),
      clue: [line('[Ca] for calf.'), line('A calf drinks milk.')],
      lesson: {
        meet: {
          art: 'milk',
          ask: 'What in milk helps your bones?',
          tap: 'Tap the glass to find out.',
          found: [fact('Milk has calcium in it.', 'rsc-ca'), fact('Calcium helps to build bones and teeth.', 'rsc-ca')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'calcium-metal', lines: [fact('On its own, calcium is a silvery metal.', 'rsc-ca'), fact('Its shine fades fast in air.', 'rsc-ca')] },
            { label: 'In milk', art: 'milk', lines: [line('In milk, it has joined with other elements.'), line('You cannot see any metal there.')] },
          ],
        },
        home: { shape: 'Big C, small a.' },
      },
      more: [
        { label: 'In shells', lines: [fact('Seashells are made with calcium too.', 'rsc-ca')] },
        { label: 'Family', lines: [fact('Calcium is one of the earth metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, calcium is a solid.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('Your body has a lot of calcium.', 'rsc-ca'), fact('Almost all of it is in your bones.', 'rsc-ca')] },
      ],
      match: { right: fact('Milk has calcium in it.', 'rsc-ca'), wrong: fact('Calcium is in milk.', 'rsc-ca') },
      decoys: ['l', 'K', 'o', 'S'],
      parentTip: 'Pour a glass of milk together. Ask which metal in it helps to build bones.',
    },
  ],

  ideas: [
    {
      id: metal,
      title: 'Metal or not a metal',
      screens: [
        { art: 'circuit-metal', lines: [fact('Metals are shiny.', 'openstax-metals'), fact('Electricity runs through them easily.', 'openstax-metals')] },
        { art: 'circuit-sulfur', lines: [fact('Most non-metals look dull.', 'openstax-metals'), fact('Electricity can hardly get through.', 'openstax-metals')] },
        { art: 'metal-map', lines: [fact('Most elements are metals.', 'pubchem'), fact('But not the eight you know so far!', 'pubchem')] },
      ],
      questions: [
        {
          prompt: 'Which one is made of metal?',
          options: [{ id: 'spoon', label: 'Shiny spoon', art: 'spoon' }, { id: 'milk', label: 'Milk', art: 'milk' }, { id: 'banana', label: 'Banana', art: 'banana' }],
          answer: 'spoon',
          explain: line('The spoon is metal. It is shiny.'),
        },
        {
          prompt: 'What runs easily through a metal?',
          options: [{ id: 'a', label: 'Electricity' }, { id: 'b', label: 'Milk' }, { id: 'c', label: 'Sunlight' }],
          answer: 'a',
          explain: line('Electricity runs easily through metals.'),
        },
      ],
      askAloud: { question: 'How can you tell that something is a metal?', listenFor: 'It is shiny, and electricity runs through it.' },
    },
  ],

  sorts: [
    {
      id: 'metals',
      needs: metal,
      prompt: 'Which ones are metals?',
      trays: ['Metal', 'Not a metal'],
      members: [K, Ca, 'pt.Na', 'pt.Mg', 'pt.Al', 'pt.Fe', 'pt.Ti', 'pt.Cr', 'pt.Ni', 'pt.Cu', 'pt.Ag', 'pt.Sn', 'pt.Pt', 'pt.Au', 'pt.Li', 'pt.Co', 'pt.Zn', 'pt.Pb'],
      neither: ['pt.Si'], // Almost a metal, so neither tray would be true.
      isYes: '{item} is a metal.',
      isNo: '{item} is not a metal.',
    },
  ],

  problems: [
    {
      id: 'draw',
      item: C,
      art: 'pencil',
      prompt: ['This pencil needs new black inside.', 'Pick the right element.'],
      right: line('Now it can draw again!'),
      wrong: fact('The black in a pencil is carbon.', 'rsc-c'),
      fits: [C, 'pt.Pb'],
    },
    {
      id: 'dark',
      item: P,
      art: 'glow',
      prompt: ['This jar must glow in the dark.', 'Pick the right element.'],
      right: line('Look at it glow!'),
      wrong: fact('One kind of phosphorus glows.', 'rsc-p'),
      fits: [P, 'pt.Ne', 'pt.Na', 'pt.Zn'],
    },
    {
      id: 'crystals',
      item: S,
      art: 'crystals',
      prompt: ['We need some bright yellow crystals.', 'Pick the right element.'],
      right: line('Bright yellow crystals!'),
      wrong: fact('Sulfur makes yellow crystals.', 'rsc-s'),
      fits: [S],
    },
    {
      id: 'banana',
      item: K,
      art: 'banana',
      prompt: ['Bananas are known for one metal.', 'Which metal is it?'],
      right: fact('Bananas have potassium.', 'harvard-k'),
      wrong: fact('Bananas are known for potassium.', 'harvard-k'),
      fits: [K, 'pt.Na', 'pt.Mg', 'pt.Fe', 'pt.Zn', 'pt.Cu'],
    },
    {
      id: 'skeleton',
      item: Ca,
      art: 'bones',
      prompt: ['A skeleton needs strong bones.', 'Which metal helps to build them?'],
      right: line('Now the bones are strong!'),
      wrong: fact('Calcium helps to build bones.', 'rsc-ca'),
      fits: [Ca, 'pt.Mg', 'pt.Fe', 'pt.Ti', 'pt.Zn', 'pt.Cu'],
    },
  ],

  story: {
    name: 'Body museum',
    art: 'museum',
    opening: ['The body museum opens soon.', "Let's get it ready!"],
    tasks: [
      { type: 'fix', problem: 'skeleton' },
      { type: 'spell', item: K, prompt: 'Spell the potassium label for the bananas.' },
      { type: 'build', item: C, prompt: 'The museum needs one atom of carbon.' },
      { type: 'fix', problem: 'crystals' },
      { type: 'place', item: P, prompt: 'Put phosphorus on the wall chart.' },
      { type: 'match', item: K, prompt: 'Drag [K] to the right shelf.' },
      { type: 'sort', sort: 'metals' },
      { type: 'listen', item: Ca },
    ],
    passed: 'The museum is open!',
    again: ["Nearly ready. Let's look at these again.", 'Try the museum again tomorrow.'],
  },
}

export default pack
