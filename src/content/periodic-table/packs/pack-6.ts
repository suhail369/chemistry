import type { Line, PackContent } from '../../types'

const fact = (text: string, source: string): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const Li = 'pt.Li', Si = 'pt.Si', Co = 'pt.Co', Zn = 'pt.Zn', Pb = 'pt.Pb'

/** Every starter metal. Where a job suits many metals, none of them is offered as a wrong answer. */
const METALS = [Li, Co, Zn, Pb, 'pt.Na', 'pt.K', 'pt.Mg', 'pt.Ca', 'pt.Al', 'pt.Fe', 'pt.Ti', 'pt.Cr', 'pt.Ni', 'pt.Cu', 'pt.Ag', 'pt.Sn', 'pt.Pt', 'pt.Au']
/** Everything commonly found in a phone or electric car battery, not only the lithium. */
const PHONE_BATTERY = [Li, Co, Si, 'pt.Ni', 'pt.Fe', 'pt.Al', 'pt.Cu', 'pt.C', 'pt.O', 'pt.P', 'pt.F', 'pt.H']
/** "Car battery" could also mean the big one in an electric car, so its elements are never wrong either. */
const CAR_BATTERY = [Pb, ...PHONE_BATTERY, 'pt.S', 'pt.Ca', 'pt.Sn']

const pack: PackContent = {
  id: 'pt.pack-6',
  phase: 'periodic-table',
  order: 6,
  title: 'Power and gadgets',
  teach: [{ item: Li }, { item: Si }, { item: Co }, { item: Zn }, { item: Pb }],

  elements: [
    {
      id: Li,
      symbol: 'Li',
      pictures: [
        { art: 'phone', label: "A phone's battery", fits: PHONE_BATTERY },
        { art: 'lithium-metal', label: 'A metal that floats on oil', fits: [Li, 'pt.Na', 'pt.K'] },
      ],
      front: fact('Phone batteries have lithium inside.', 'rsc-li'),
      clue: [line('[Li] for light.'), fact('Lithium is the lightest metal of all.', 'rsc-li')],
      lesson: {
        meet: {
          art: 'phone',
          ask: 'What gives this phone its power?',
          tap: 'Tap the phone to look inside.',
          found: [fact('Its battery has lithium inside.', 'rsc-li'), fact('We can charge it again and again.', 'rsc-li')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'lithium-metal', lines: [fact('On its own, lithium is a soft, silvery metal.', 'rsc-li'), fact('It is so light that it floats on oil.', 'rsc-li')] },
            { label: 'In batteries', art: 'electric-car', lines: [fact('Electric cars use lithium batteries too.', 'wiki-li-ion'), fact('Inside, lithium has joined with other elements.', 'wiki-li-ion')] },
          ],
        },
        home: { shape: 'Big L, small i.' },
      },
      more: [
        { label: 'Stay safe', lines: [line('Never open a battery.'), line('Ask a grown-up to change batteries.')] },
        { label: 'Family', lines: [fact('Lithium is one of the fizzers.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, lithium is a solid.', 'pubchem')] },
        { label: 'Its name', lines: [fact('Its name comes from the Greek word for stone.', 'rsc-li')] },
        { label: 'Surprise', lines: [fact('Some red fireworks get their colour from lithium.', 'wiki-li')] },
      ],
      match: { right: fact('Phone batteries have lithium inside.', 'rsc-li'), wrong: fact('Lithium is inside phone batteries.', 'rsc-li') },
      decoys: ['T', 'e', 'a', 'H'],
      parentTip: 'When you charge a phone, ask which element is in its battery.',
    },
    {
      id: Si,
      symbol: 'Si',
      pictures: [
        { art: 'chip', label: 'Inside a computer', fits: [Si, ...METALS, 'pt.C', 'pt.H', 'pt.O', 'pt.N', 'pt.P', 'pt.F', 'pt.Cl'] },
        // Sand can also be broken shells, and most sand has bits of other rocks in it.
        { art: 'sand', label: 'Sand on a beach', fits: [Si, 'pt.O', 'pt.Ca', 'pt.C', 'pt.Fe', 'pt.Al', 'pt.Na', 'pt.K', 'pt.Mg', 'pt.Ti', 'pt.Cl', 'pt.H', 'pt.S'] },
      ],
      front: fact('Computer chips are made with silicon.', 'rsc-si'),
      clue: [line('[Si] for silicon inside.'), fact('Computers have silicon inside.', 'rsc-si')],
      lesson: {
        meet: {
          art: 'chip',
          ask: 'What does the work inside this computer?',
          tap: 'Tap the computer to look inside.',
          found: [line('Tiny parts called chips do the work.'), fact('Computer chips are made with silicon.', 'rsc-si')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'silicon-lump', lines: [fact('On its own, silicon is shiny and blue-grey.', 'rsc-si'), fact('It is almost a metal, but not quite.', 'rsc-si')] },
            { label: 'In sand', art: 'sand', lines: [fact('In most sand, silicon has joined with oxygen.', 'wiki-sand'), fact('We can make glass from sand.', 'rsc-si')] },
          ],
        },
        home: { shape: 'Big S, small i.' },
      },
      more: [
        { label: 'In solar panels', lines: [fact('Many solar panels are made with silicon.', 'wiki-si'), line('They turn sunlight into electricity.')] },
        { label: 'Family', lines: [fact('Silicon is one of the almost metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, silicon is a solid.', 'pubchem')] },
        { label: 'Surprise', lines: [fact("The Earth's rocks are full of silicon.", 'rsc-si'), fact('Only oxygen is more common in them.', 'rsc-si')] },
      ],
      match: { right: fact('Computer chips are made with silicon.', 'rsc-si'), wrong: fact('Silicon is inside computer chips.', 'rsc-si') },
      decoys: ['c', 'o', 'n', 'L'],
      parentTip: 'Look at a computer together. Ask which element its chips are made with.',
    },
    {
      id: Co,
      symbol: 'Co',
      pictures: [
        { art: 'blue-glass', label: 'Deep blue glass', fits: [Co, Si, Pb, 'pt.O', 'pt.Cu', 'pt.Fe', 'pt.Na', 'pt.Ca', 'pt.K', 'pt.Mg', 'pt.Al'] },
        { art: 'blue-plate', label: 'A blue and white plate', fits: [Co, Si, Pb, Zn, 'pt.O', 'pt.Cu', 'pt.Fe', 'pt.Na', 'pt.Ca', 'pt.K', 'pt.Mg', 'pt.Al', 'pt.Sn', 'pt.Ti'] },
      ],
      front: fact('Cobalt makes glass deep blue.', 'wiki-cobalt-glass'),
      clue: [line('[Co] for colour.'), fact('Cobalt makes a deep blue colour.', 'wiki-cobalt-glass')],
      lesson: {
        meet: {
          art: 'blue-glass',
          ask: 'What makes this glass so blue?',
          tap: 'Tap the glass to look closer.',
          found: [fact('The glass has a little cobalt in it.', 'wiki-cobalt-glass'), fact('Just a tiny bit makes it blue.', 'wiki-cobalt-glass')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'cobalt-metal', lines: [fact('On its own, cobalt is a silvery-blue metal.', 'rsc-co'), fact('A magnet can pull it.', 'rsc-co')] },
            { label: 'In blue paint', art: 'blue-plate', lines: [fact('In blue paint, cobalt has joined with other elements.', 'wiki-cobalt-glass'), fact('People have used it for hundreds of years.', 'rsc-co')] },
          ],
        },
        home: { shape: 'Big C, small o.' },
      },
      more: [
        { label: 'In magnets', lines: [fact('Some magnets are made with cobalt.', 'rsc-co')] },
        { label: 'Family', lines: [fact('Cobalt is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, cobalt is a solid.', 'pubchem')] },
        { label: 'In our bodies', lines: [fact('Our bodies need a very tiny bit of cobalt.', 'rsc-co')] },
        { label: 'Surprise', lines: [fact('Its name comes from a German word for goblin.', 'rsc-co')] },
      ],
      match: { right: fact('Cobalt makes glass deep blue.', 'wiki-cobalt-glass'), wrong: fact('Cobalt gives glass a deep blue colour.', 'wiki-cobalt-glass') },
      decoys: ['u', 'b', 'K', 'a'],
      parentTip: 'Look for something deep blue, such as a plate or a bottle. Ask which element can make that blue.',
    },
    {
      id: Zn,
      symbol: 'Zn',
      pictures: [
        { art: 'bucket', label: 'A steel bucket', fits: [...METALS, Si, 'pt.C', 'pt.O', 'pt.H', 'pt.N', 'pt.P', 'pt.S'] },
        { art: 'trumpet', label: 'A shiny trumpet', fits: [...METALS, Si, 'pt.P'] },
      ],
      front: fact('A coat of zinc stops steel from rusting.', 'rsc-zn'),
      clue: [line('Zinc says No to rust: [Zn]!'), fact('A coat of zinc stops steel from rusting.', 'rsc-zn')],
      lesson: {
        meet: {
          art: 'bucket',
          ask: 'Why is this wet steel bucket not rusty?',
          tap: 'Tap the bucket to look closer.',
          found: [fact('It has a thin coat of zinc.', 'rsc-zn'), fact('The zinc stops the steel from rusting.', 'rsc-zn')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'zinc-metal', lines: [fact('On its own, zinc is a silvery metal.', 'rsc-zn'), fact('It has a hint of blue.', 'rsc-zn')] },
            { label: 'In brass', art: 'trumpet', lines: [fact('Brass is copper and zinc, mixed together.', 'wiki-brass'), fact('Most trumpets are made of brass.', 'wiki-trumpet')] },
          ],
        },
        home: { shape: 'Big Z, small n.' },
      },
      more: [
        { label: 'In the street', lines: [fact('Many street lamp posts have a coat of zinc.', 'rsc-zn')] },
        { label: 'Family', lines: [fact('Zinc is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, zinc is a solid.', 'pubchem')] },
        { label: 'In sun cream', lines: [fact('Some sun creams have tiny bits of zinc.', 'rsc-zn'), fact('The zinc in them has joined with oxygen.', 'rsc-zn')] },
        { label: 'Surprise', lines: [fact('Every living thing needs a little zinc.', 'rsc-zn')] },
      ],
      match: { right: fact('A coat of zinc stops steel from rusting.', 'rsc-zn'), wrong: fact('Zinc can coat steel, so it does not rust.', 'rsc-zn') },
      decoys: ['c', 'S', 'i', 'e'],
      parentTip: 'Look at a lamp post or a steel bucket. Ask what can stop steel from rusting.',
    },
    {
      id: Pb,
      symbol: 'Pb',
      pictures: [
        { art: 'car-battery', label: 'A car battery', fits: CAR_BATTERY },
        { art: 'old-pipe', label: 'A very old water pipe', fits: [...METALS, 'pt.C', 'pt.O', 'pt.H', Si] },
      ],
      front: fact('Many car batteries have lead inside.', 'rsc-pb'),
      clue: [fact("Lead's old name was plumbum, so it's [Pb].", 'wiki-pb'), line('Think of a plumber fixing an old lead pipe.')],
      lesson: {
        meet: {
          art: 'car-battery',
          ask: 'What is inside this heavy car battery?',
          tap: 'Tap the battery to look inside.',
          found: [fact('Many car batteries have lead inside.', 'rsc-pb'), fact('The battery helps the car to start.', 'wiki-car-battery')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'lead-metal', lines: [fact('On its own, lead is a soft, grey metal.', 'rsc-pb'), fact('Lead is poisonous, so never touch it.', 'who-pb')] },
            { label: 'In old pipes', art: 'old-pipe', lines: [fact('Long ago, water pipes were made of lead.', 'wiki-plumbing'), fact('Copper pipes are safer.', 'wiki-plumbing')] },
          ],
        },
        home: { shape: 'Big P, small b.' },
      },
      more: [
        { label: 'Stay safe', lines: [fact('Lead can make people very ill.', 'who-pb'), line('Never touch lead or a car battery.')] },
        { label: 'Family', lines: [fact('On the table, it sits with other metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, lead is a solid.', 'pubchem')] },
        { label: 'In old paint', lines: [fact('Some old paint had lead in it.', 'rsc-pb'), fact('Many countries do not allow that now.', 'who-pb')] },
        { label: 'Surprise', lines: [fact('Lead is very heavy for its size.', 'wiki-pb')] },
      ],
      match: { right: fact('Many car batteries have lead inside.', 'rsc-pb'), wrong: fact('Lead is inside many car batteries.', 'rsc-pb') },
      decoys: ['L', 'e', 'd', 'a'],
      parentTip: 'When you get into a car, ask which metal is in its battery. Never let a child handle lead or a car battery.',
    },
  ],

  ideas: [],
  sorts: [],

  problems: [
    {
      id: 'phone',
      item: Li,
      art: 'phone',
      prompt: ['This phone has no power.', 'Which element goes in its battery?'],
      right: line('The phone wakes up!'),
      wrong: fact('Phone batteries have lithium inside.', 'rsc-li'),
      fits: PHONE_BATTERY,
    },
    {
      id: 'computer',
      item: Si,
      art: 'chip',
      prompt: ['This computer needs new chips.', 'Pick the right element.'],
      right: line('The computer works again!'),
      wrong: fact('Computer chips are made with silicon.', 'rsc-si'),
      fits: [Si, Co, Pb, 'pt.P', 'pt.Cu', 'pt.Al', 'pt.Au', 'pt.Ag', 'pt.Sn', 'pt.Pt', 'pt.Ni', 'pt.Ti', 'pt.Cr', 'pt.C', 'pt.O', 'pt.N'],
    },
    {
      id: 'window',
      item: Co,
      art: 'blue-window',
      prompt: ['This glass window must be deep blue.', 'Pick the right element.'],
      right: line('What a deep blue!'),
      wrong: fact('Cobalt makes glass deep blue.', 'wiki-cobalt-glass'),
      // Old windows are often held together with lead.
      fits: [Co, Si, Pb, 'pt.Cu', 'pt.Fe', 'pt.O'],
    },
    {
      id: 'rain',
      item: Zn,
      art: 'bucket',
      prompt: ['This steel bucket must not rust.', 'Which element can coat it?'],
      right: line('Now the rain cannot rust it!'),
      wrong: fact('A coat of zinc stops steel from rusting.', 'rsc-zn'),
      fits: METALS.filter((m) => m !== 'pt.Fe'),
    },
    {
      id: 'car-start',
      item: Pb,
      art: 'car-battery',
      prompt: ['This car will not start.', 'Which element goes in its battery?'],
      right: line('Now the car can start!'),
      wrong: fact('Many car batteries have lead inside.', 'rsc-pb'),
      fits: CAR_BATTERY,
    },
  ],

  joins: [
    {
      id: 'sand',
      parts: [Si, 'pt.O'],
      art: 'sand-bowl',
      prompt: ["Let's make pretend sand.", 'Which two elements join up?'],
      right: fact('Silicon and oxygen join up. Now they are sand!', 'wiki-sand'),
      wrong: fact('Most sand is silicon and oxygen, joined up.', 'wiki-sand'),
      // Other kinds of sand are made from these.
      fits: ['pt.Ca', 'pt.C', 'pt.Fe', 'pt.Al', 'pt.Na', 'pt.K', 'pt.Mg', 'pt.Ti', 'pt.H', 'pt.S', 'pt.Cl'],
    },
  ],

  story: {
    name: 'Night town',
    art: 'night-town',
    opening: ['The lights are out in this town.', "Let's bring them all back!"],
    tasks: [
      { type: 'fix', problem: 'phone' },
      { type: 'spell', item: Si, prompt: 'Spell the silicon label for the computer.' },
      { type: 'join', join: 'sand' },
      { type: 'match', item: Zn, prompt: 'Drag [Zn] to where we find it.' },
      { type: 'place', item: Co, prompt: "Put cobalt on the school's chart." },
      { type: 'fix', problem: 'window' },
      { type: 'build', item: Li, prompt: 'The bus battery needs one atom of lithium.' },
      { type: 'listen', item: Pb },
    ],
    passed: 'The whole town is bright again!',
    again: ["Nearly ready. Let's look at these again.", 'Try the town again tomorrow.'],
  },
}

export default pack
