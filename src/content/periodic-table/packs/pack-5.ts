import type { Line, PackContent } from '../../types'

const fact = (text: string, source: string): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const Cu = 'pt.Cu', Ag = 'pt.Ag', Sn = 'pt.Sn', Pt = 'pt.Pt', Au = 'pt.Au'

/** Every starter metal. Where a job suits many metals, none of them is offered as a wrong answer. */
const METALS = [Cu, Ag, Sn, Pt, Au, 'pt.Na', 'pt.K', 'pt.Li', 'pt.Mg', 'pt.Ca', 'pt.Al', 'pt.Fe', 'pt.Ti', 'pt.Cr', 'pt.Ni', 'pt.Co', 'pt.Zn', 'pt.Pb']

const pack: PackContent = {
  id: 'pt.pack-5',
  phase: 'periodic-table',
  order: 5,
  title: 'Treasure',
  teach: [{ item: Cu }, { item: Ag }, { item: Sn }, { item: Pt }, { item: Au }],

  elements: [
    {
      id: Cu,
      symbol: 'Cu',
      pictures: [
        // The coat on a wire is plastic, which holds more elements.
        { art: 'wire', label: 'An electric wire', fits: [...METALS, 'pt.Si', 'pt.C', 'pt.H', 'pt.O', 'pt.Cl', 'pt.F'] },
        { art: 'green-roof', label: 'An old green roof', fits: [Cu, 'pt.O', 'pt.C', 'pt.H', 'pt.S', 'pt.Cl'] },
      ],
      front: fact('Many electric wires are made of copper.', 'rsc-cu'),
      clue: [fact("Copper's old name was cuprum, so it's [Cu].", 'wiki-names'), line('Think of a shiny copper cup.')],
      lesson: {
        meet: {
          art: 'wire',
          ask: 'What is inside this electric wire?',
          tap: 'Tap the picture to look inside.',
          found: [fact('The metal inside is copper.', 'rsc-cu'), fact('Electricity moves through it easily.', 'rsc-cu')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'copper-metal', lines: [fact('On its own, copper is a red-gold metal.', 'rsc-cu'), fact('It is easy to pull into long wires.', 'rsc-cu')] },
            { label: 'On old roofs', art: 'green-roof', lines: [fact('Out in the air, copper slowly goes green.', 'wiki-patina'), fact('It has joined with oxygen and other elements.', 'wiki-patina')] },
          ],
        },
        home: { shape: 'Big C, small u.' },
      },
      more: [
        { label: 'In coins', lines: [fact('People have used copper in coins for ages.', 'rsc-cu')] },
        { label: 'Family', lines: [fact('Copper is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, copper is a solid.', 'pubchem')] },
        { label: 'Its name', lines: [fact('Its old name comes from the island of Cyprus.', 'rsc-cu')] },
        { label: 'Surprise', lines: [fact('The Statue of Liberty is green because of its copper.', 'wiki-liberty')] },
      ],
      match: { right: fact('Many electric wires are made of copper.', 'rsc-cu'), wrong: fact('Copper is inside many electric wires.', 'rsc-cu') },
      decoys: ['o', 'p', 'K', 'r'],
      parentTip: 'Look for a copper pot, cup or coin at home. Ask what symbol copper has.',
    },
    {
      id: Ag,
      symbol: 'Ag',
      pictures: [
        { art: 'bangles', label: 'Shiny bangles', fits: [...METALS, 'pt.C', 'pt.Si', 'pt.O', 'pt.H'] },
        // Glass is mostly silicon and oxygen.
        { art: 'mirror', label: 'A mirror', fits: [...METALS, 'pt.Si', 'pt.O', 'pt.C', 'pt.H'] },
      ],
      front: fact('Silver makes shiny jewellery and mirrors.', 'rsc-ag'),
      clue: [fact("Silver's old name was argentum, so it's [Ag].", 'wiki-names'), line('Think of all that glittery silver!')],
      lesson: {
        meet: {
          art: 'bangles',
          ask: 'What are these shiny bangles made of?',
          tap: 'Tap the bangles to find out.',
          found: [fact('These bangles are made of silver.', 'rsc-ag'), fact('Silver is a soft, shiny metal.', 'rsc-ag')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'mirror', lines: [fact('On its own, silver is very shiny.', 'rsc-ag'), fact('It is used to make mirrors.', 'rsc-ag')] },
            { label: 'On old spoons', art: 'black-spoon', lines: [fact('In the air, silver slowly turns black.', 'rsc-ag'), fact('It has joined with sulfur.', 'rsc-ag')] },
          ],
        },
        home: { shape: 'Big A, small g.' },
      },
      more: [
        { label: 'In wires', lines: [fact('Of all metals, electricity moves through silver best.', 'wiki-ag')] },
        { label: 'Family', lines: [fact('Silver is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, silver is a solid.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('A whole country is named after silver.', 'wiki-argentina'), fact('It is Argentina!', 'wiki-argentina')] },
      ],
      match: { right: fact('Silver makes shiny jewellery.', 'rsc-ag'), wrong: fact('Silver is used to make jewellery.', 'rsc-ag') },
      decoys: ['u', 'S', 'r', 'e'],
      parentTip: 'Look at some silver jewellery together. Ask what silver joins with when it turns black.',
    },
    {
      id: Sn,
      symbol: 'Sn',
      pictures: [
        { art: 'food-can', label: 'A steel food can', fits: [...METALS, 'pt.Si', 'pt.H', 'pt.C', 'pt.N', 'pt.O', 'pt.P', 'pt.S', 'pt.Cl', 'pt.I', 'pt.F'] },
        // Many kinds of bronze have a little of another element too.
        { art: 'bell', label: 'A bronze bell', fits: [Sn, Cu, 'pt.Al', 'pt.Ni', 'pt.Zn', 'pt.Pb', 'pt.P', 'pt.Si', 'pt.Fe', Ag] },
      ],
      front: fact('Tin coats some steel food cans.', 'rsc-sn'),
      clue: [fact("Tin's old name was stannum, so it's [Sn].", 'wiki-names'), line('Think of snacks in a tin.')],
      lesson: {
        meet: {
          art: 'food-can',
          ask: 'What stops this steel can from rusting?',
          tap: 'Tap the can to look closer.',
          found: [fact('It has a thin coat of tin.', 'rsc-sn'), fact('The tin stops the steel from rusting.', 'wiki-tinplate')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'tin-metal', lines: [fact('On its own, tin is a silvery metal.', 'rsc-sn'), fact('It is soft and bends easily.', 'rsc-sn')] },
            { label: 'In bronze', art: 'bell', lines: [fact('Bronze is copper and tin, mixed together.', 'wiki-bronze'), fact('It is much harder than copper.', 'rsc-sn')] },
          ],
        },
        home: { shape: 'Big S, small n.' },
      },
      more: [
        { label: 'Tin foil', lines: [fact('Kitchen foil was once made of tin.', 'wiki-tinfoil'), fact('Now it is made of aluminium.', 'wiki-tinfoil')] },
        { label: 'Family', lines: [fact('On the table, it sits with other metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, tin is a solid.', 'pubchem')] },
        { label: 'Surprise', lines: [fact('Most window glass is made on melted tin.', 'rsc-sn')] },
      ],
      match: { right: fact('Tin coats some steel food cans.', 'rsc-sn'), wrong: fact('Tin can coat steel food cans.', 'rsc-sn') },
      decoys: ['T', 't', 'i', 'm'],
      parentTip: 'Look at a food can together. Ask why some steel cans have a thin coat of tin.',
    },
    {
      id: Pt,
      symbol: 'Pt',
      pictures: [
        { art: 'exhaust', label: 'A part under a car', fits: [...METALS, 'pt.H', 'pt.C', 'pt.N', 'pt.O', 'pt.S', 'pt.P', 'pt.Si'] },
        { art: 'pt-ring', label: 'A sparkling ring', fits: [...METALS, 'pt.C', 'pt.O', 'pt.Si'] },
      ],
      front: fact('Platinum helps to clean the gases from cars.', 'rsc-pt'),
      clue: [line('[Pt] for pretty treasure.'), fact('Platinum makes beautiful jewellery.', 'rsc-pt')],
      lesson: {
        meet: {
          art: 'exhaust',
          ask: 'What helps to clean the gases from this car?',
          tap: 'Tap the car to look closer.',
          found: [fact('A part under the car has platinum in it.', 'wiki-converter'), fact('It turns harmful gases into safer ones.', 'wiki-converter')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'platinum-metal', lines: [fact('On its own, platinum is a silvery metal.', 'rsc-pt'), fact('It does not rust, even in the rain.', 'rsc-pt')] },
            { label: 'In jewellery', art: 'pt-ring', lines: [fact('Platinum makes beautiful jewellery.', 'rsc-pt'), fact('It looks a lot like silver.', 'wiki-names')] },
          ],
        },
        home: { shape: 'Big P, small t.' },
      },
      more: [
        { label: 'In hospitals', lines: [fact('Some pacemakers have platinum in them.', 'rsc-pt'), line('A pacemaker helps a heart to beat.')] },
        { label: 'Family', lines: [fact('Platinum is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, platinum is a solid.', 'pubchem')] },
        { label: 'Its name', lines: [fact('Its name means little silver.', 'rsc-pt')] },
        { label: 'Surprise', lines: [fact('Platinum is very rare in the ground.', 'wiki-pt')] },
      ],
      match: { right: fact('Platinum helps to clean the gases from cars.', 'rsc-pt'), wrong: fact('Platinum helps to clean gases from cars.', 'rsc-pt') },
      decoys: ['l', 'a', 'T', 'm'],
      parentTip: 'When you see a car, ask which metal helps to clean its gases.',
    },
    {
      id: Au,
      symbol: 'Au',
      pictures: [{ art: 'treasure', label: 'Shiny yellow treasure', fits: [Au, Cu, Ag, Sn, 'pt.Ni', 'pt.Zn', 'pt.S'] }],
      front: fact('Gold stays shiny because it does not rust.', 'rsc-au'),
      clue: [fact("Gold's old name was aurum, so it's [Au].", 'wiki-names'), line("Say A, U. Hey you, that's gold!")],
      lesson: {
        meet: {
          art: 'treasure',
          ask: 'What is inside this old treasure chest?',
          tap: 'Tap the chest to open it.',
          found: [line('It is gold, and it still shines!'), fact('Gold stays shiny because it does not rust.', 'rsc-au')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'nugget', lines: [fact('On its own, gold is a soft, yellow metal.', 'rsc-au'), fact('Some gold sits in streams as shiny lumps.', 'wiki-nugget')] },
            { label: 'In rings', art: 'gold-ring', lines: [fact('Pure gold is very soft.', 'rsc-au'), fact('So rings often mix it with other metals.', 'rsc-au')] },
          ],
        },
        home: { shape: 'Big A, small u.' },
      },
      more: [
        { label: 'On its own', lines: [fact('Gold hardly ever joins with other elements.', 'rsc-au')] },
        { label: 'Family', lines: [fact('Gold is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, gold is a solid.', 'pubchem')] },
        { label: 'In computers', lines: [fact('Some computer chips have tiny gold wires.', 'rsc-au')] },
        { label: 'Surprise', lines: [fact('Gold can be thin enough for light to pass through.', 'wiki-au')] },
      ],
      match: { right: fact('This treasure is made of gold.', 'rsc-au'), wrong: fact('Gold is a shiny, yellow metal.', 'rsc-au') },
      decoys: ['g', 'o', 'G', 'D'],
      parentTip: 'Look at something gold together. Ask why old gold can still shine.',
    },
  ],

  ideas: [],
  sorts: [],

  problems: [
    {
      id: 'lamp',
      item: Cu,
      art: 'wire',
      prompt: ['This lamp needs a new wire.', 'Pick the right element.'],
      right: line('The lamp lights up!'),
      wrong: fact('Many electric wires are made of copper.', 'rsc-cu'),
      fits: [...METALS, 'pt.C'],
    },
    {
      id: 'mirror',
      item: Ag,
      art: 'mirror',
      prompt: ['This old mirror has lost its shine.', 'Pick the right element.'],
      right: line('Now the flower can see itself!'),
      wrong: fact('Silver is used to make mirrors.', 'rsc-ag'),
      // The glass in a mirror has silicon in it.
      fits: [...METALS, 'pt.Si'],
    },
    {
      id: 'can',
      item: Sn,
      art: 'food-can',
      prompt: ['This steel can must not rust.', 'Which element can coat it?'],
      right: line('Now it has a thin, shiny coat!'),
      wrong: fact('A thin coat of tin stops steel from rusting.', 'wiki-tinplate'),
      fits: METALS.filter((m) => m !== 'pt.Fe'),
    },
    {
      id: 'car',
      item: Pt,
      art: 'exhaust',
      prompt: ['This car makes harmful gases.', 'Which element helps to clean them?'],
      right: line('Now the gases are safer!'),
      wrong: fact('Platinum helps to clean the gases from cars.', 'rsc-pt'),
      fits: METALS,
    },
    {
      id: 'crown',
      item: Au,
      art: 'crown',
      prompt: ['This crown must be yellow and always shiny.', 'Pick the right element.'],
      right: line('A crown fit for a queen!'),
      wrong: fact('Gold is yellow and stays shiny.', 'rsc-au'),
      fits: [Au, Cu, 'pt.S'],
    },
  ],

  joins: [
    {
      id: 'bronze',
      parts: [Cu, Sn],
      art: 'bronze-bowl',
      prompt: ["Let's make a pretend bronze bell.", 'Which two metals make bronze?'],
      right: fact('Copper and tin mix together. Now they are bronze!', 'wiki-bronze'),
      wrong: fact('Bronze is copper and tin, mixed together.', 'wiki-bronze'),
      // Some kinds of bronze are made with these as well.
      fits: ['pt.Al', 'pt.Ni', 'pt.Zn', 'pt.Pb', 'pt.P', 'pt.Si', 'pt.Fe', Ag],
    },
  ],

  story: {
    name: 'Treasure ship',
    art: 'treasure-ship',
    opening: ['Here is an old treasure ship.', "Let's make it shine again!"],
    tasks: [
      { type: 'fix', problem: 'lamp' },
      { type: 'spell', item: Ag, prompt: 'Spell the silver label for the bangles.' },
      { type: 'join', join: 'bronze' },
      { type: 'match', item: Sn, prompt: 'Drag [Sn] to where we find it.' },
      { type: 'place', item: Au, prompt: "Put gold on the captain's chart." },
      { type: 'fix', problem: 'crown' },
      { type: 'build', item: Cu, prompt: 'The pot needs one atom of copper.' },
      { type: 'listen', item: Pt },
    ],
    passed: 'The treasure ship shines again!',
    again: ["Nearly ready. Let's look at these again.", 'Try the ship again tomorrow.'],
  },
}

export default pack
