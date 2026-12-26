import type { Line, PackContent } from '../../types'

const fact = (text: string, source: string): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const Al = 'pt.Al', Fe = 'pt.Fe', Ti = 'pt.Ti', Cr = 'pt.Cr', Ni = 'pt.Ni'

/** Metals a child could fairly name for something silvery and made of metal. */
const SILVERY = [Al, Fe, Ti, Cr, Ni, 'pt.Mg', 'pt.Cu', 'pt.Ag', 'pt.Sn', 'pt.Pt', 'pt.Au', 'pt.Zn', 'pt.Co', 'pt.Pb', 'pt.Li']

const pack: PackContent = {
  id: 'pt.pack-4',
  phase: 'periodic-table',
  order: 4,
  title: 'Builders',
  teach: [{ item: Al }, { item: Fe }, { item: Ti }, { item: Cr }, { item: Ni }],

  elements: [
    {
      id: Al,
      symbol: 'Al',
      pictures: [
        { art: 'foil', label: 'Kitchen foil', fits: [Al, 'pt.Sn'] },
        // Some cans are steel, and the drink inside holds many elements of its own.
        { art: 'can', label: 'Drink can', fits: [...SILVERY, 'pt.Si', 'pt.H', 'pt.C', 'pt.O', 'pt.P', 'pt.Na', 'pt.K', 'pt.Ca', 'pt.Cl'] },
      ],
      front: fact('Aluminium makes kitchen foil and drink cans.', 'rsc-al'),
      clue: [line('[Al] for all wrapped up.'), fact('Aluminium foil wraps food.', 'wiki-foil')],
      lesson: {
        meet: {
          art: 'foil',
          ask: 'What is this shiny wrap made of?',
          tap: 'Tap the foil to find out.',
          found: [fact('Kitchen foil is made of aluminium.', 'rsc-al'), fact('It is a metal, made very thin.', 'wiki-foil')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'can', lines: [fact('On its own, aluminium is a silvery metal.', 'rsc-al'), fact('It is light and easy to shape.', 'rsc-al')] },
            { label: 'In rocks', art: 'red-rock', lines: [fact('In rocks, it has joined with other elements.', 'rsc-al'), fact('This red-brown rock has aluminium in it.', 'wiki-bauxite')] },
          ],
        },
        home: { shape: 'Big A, small l.' },
      },
      more: [
        { label: 'On its own', lines: [fact('Aluminium does not go rusty.', 'wiki-rust')] },
        { label: 'Family', lines: [fact('On the table, it sits with other metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, aluminium is a solid.', 'pubchem')] },
        { label: 'Up high', lines: [fact('Aluminium helps to build planes.', 'rsc-al')] },
        { label: 'Surprise', lines: [fact('The ground has more of it than any other metal.', 'rsc-al')] },
      ],
      match: { right: fact('Kitchen foil is made of aluminium.', 'rsc-al'), wrong: fact('Aluminium makes kitchen foil.', 'rsc-al') },
      decoys: ['u', 'm', 'n', 'E'],
      parentTip: 'Look at kitchen foil together. Ask which light metal it is made of.',
    },
    {
      id: Fe,
      symbol: 'Fe',
      pictures: [
        { art: 'bridge', label: 'A steel bridge', fits: [...SILVERY, 'pt.C', 'pt.O', 'pt.Si'] },
        { art: 'rust', label: 'A rusty nail', fits: [Fe, 'pt.O', 'pt.H', 'pt.C', 'pt.Zn'] },
      ],
      front: fact('Iron makes strong steel. It can go rusty.', 'rsc-fe'),
      clue: [fact("Iron's old name was ferrum.", 'wiki-names'), fact("That's why it's [Fe].", 'wiki-names')],
      lesson: {
        meet: {
          art: 'bridge',
          ask: 'What is this strong bridge made of?',
          tap: 'Tap the bridge to look closer.',
          found: [fact('The bridge is made of steel.', 'rsc-fe'), fact('Steel is iron with a little carbon added.', 'wiki-steel')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'magnet-iron', lines: [fact('On its own, iron is a grey metal.', 'rsc-fe'), fact('A magnet pulls it.', 'wiki-magnets')] },
            { label: 'In rust', art: 'rust', lines: [fact('Iron goes rusty in damp air.', 'rsc-fe'), fact('In rust, it has joined with oxygen.', 'wiki-rust')] },
          ],
        },
        home: { shape: 'Big F, small e.' },
      },
      more: [
        { label: 'Rust', lines: [fact('Rust can be orange or brown.', 'wiki-rust'), fact('It is flaky and crumbly.', 'wiki-rust')] },
        { label: 'Family', lines: [fact('Iron is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, iron is a solid.', 'pubchem')] },
        { label: 'Your body', lines: [fact('Iron in your blood helps to carry oxygen.', 'rsc-fe')] },
        { label: 'Surprise', lines: [fact('The middle of the Earth is mostly iron.', 'rsc-fe')] },
      ],
      match: { right: fact('Steel bridges are mostly iron.', 'wiki-steel'), wrong: fact('Iron makes the steel in bridges.', 'rsc-fe') },
      decoys: ['I', 'r', 'n', 'o'],
      parentTip: 'Look for three things made of steel at home. Ask which metal steel is made from.',
    },
    {
      id: Ti,
      symbol: 'Ti',
      pictures: [
        { art: 'bike', label: 'A strong, light bike', fits: [...SILVERY, 'pt.C'] },
        // Paint holds many elements, so most of them are left out beside this picture.
        { art: 'white-paint', label: 'Bright white paint', fits: [Ti, 'pt.H', 'pt.C', 'pt.N', 'pt.O', 'pt.Na', 'pt.Mg', Al, 'pt.Si', 'pt.S', 'pt.Cl', 'pt.K', 'pt.Ca', 'pt.Zn', 'pt.Pb', 'pt.Sn', Fe] },
      ],
      front: fact('Titanium makes some strong, light bikes.', 'rsc-ti'),
      clue: [fact('[Ti] is for the Titans.', 'rsc-ti'), fact('They were giant gods in old Greek stories.', 'wiktionary-titan')],
      lesson: {
        meet: {
          art: 'bike',
          ask: 'What makes this bike strong but light?',
          tap: 'Tap the bike to find out.',
          found: [fact('Its frame is made of titanium.', 'rsc-ti'), fact('Titanium is as strong as steel, but lighter.', 'rsc-ti')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'balance', lines: [fact('On its own, titanium is a shiny metal.', 'rsc-ti'), fact('It weighs much less than steel.', 'rsc-ti')] },
            { label: 'In paint', art: 'white-paint', lines: [fact('In paint, it has joined with oxygen.', 'rsc-ti'), fact('Together they are bright white.', 'rsc-ti')] },
          ],
        },
        home: { shape: 'Big T, small i.' },
      },
      more: [
        { label: 'In hospitals', lines: [fact('New hip joints can be made of titanium.', 'rsc-ti')] },
        { label: 'Family', lines: [fact('Titanium is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, titanium is a solid.', 'pubchem')] },
        { label: 'Up high', lines: [fact('Titanium helps to build planes and spacecraft.', 'rsc-ti')] },
        { label: 'Surprise', lines: [fact('Even salty sea water hardly harms it.', 'rsc-ti')] },
      ],
      match: { right: fact('Titanium makes this bike strong and light.', 'rsc-ti'), wrong: fact('Titanium makes strong, light bikes.', 'rsc-ti') },
      decoys: ['t', 'n', 'a', 'F'],
      parentTip: 'When you see a bike, ask which strong, light metal some frames are made of.',
    },
    {
      id: Cr,
      symbol: 'Cr',
      pictures: [
        { art: 'tap', label: 'The shine on a tap', fits: [...SILVERY, 'pt.H', 'pt.O', 'pt.Cl', 'pt.Ca'] },
        // The rest of a ruby is aluminium joined with oxygen.
        { art: 'ruby', label: 'The red in a ruby', fits: [Cr, Al, 'pt.O', Fe, Ti] },
      ],
      front: fact('Chromium makes many taps shiny.', 'wiki-cr'),
      clue: [line('[Cr] for crazy shiny.'), fact('Chromium can shine like a mirror.', 'rsc-cr')],
      lesson: {
        meet: {
          art: 'tap',
          ask: 'What could make this dull tap shine?',
          tap: 'Tap here to find out.',
          found: [fact('Now it has a thin coat of chromium.', 'wiki-plating'), fact('Chromium can shine like a mirror.', 'rsc-cr')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'chromium-metal', lines: [fact('On its own, chromium is a silvery metal.', 'rsc-cr'), fact('It is very hard.', 'rsc-cr')] },
            { label: 'In a ruby', art: 'ruby', lines: [fact('Rubies have a tiny bit of chromium.', 'wiki-ruby'), fact('That is what makes them red!', 'rsc-cr')] },
          ],
        },
        home: { shape: 'Big C, small r.' },
      },
      more: [
        { label: 'In steel', lines: [fact('Chromium helps to stop steel from rusting.', 'wiki-stainless')] },
        { label: 'Family', lines: [fact('Chromium is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, chromium is a solid.', 'pubchem')] },
        { label: 'Its name', lines: [fact('It comes from a Greek word.', 'rsc-cr'), fact('That word means colour.', 'rsc-cr')] },
        { label: 'Surprise', lines: [fact('It makes emeralds green too.', 'rsc-cr')] },
      ],
      match: { right: fact('Chromium makes this tap shine.', 'wiki-cr'), wrong: fact('Chromium makes many taps shiny.', 'wiki-cr') },
      decoys: ['K', 'h', 'o', 'l'],
      parentTip: 'Look at a shiny tap together. Ask which metal makes it shine like a mirror.',
    },
    {
      id: Ni,
      symbol: 'Ni',
      pictures: [
        { art: 'coins', label: 'Silvery coins', fits: SILVERY },
        { art: 'steel-pot', label: 'A stainless steel pot', fits: [...SILVERY, 'pt.C', 'pt.Si'] },
      ],
      front: fact('Nickel is in many silvery coins.', 'wiki-cupronickel'),
      clue: [line('[Ni] for nice new coins.'), fact('Many coins have nickel in them.', 'rsc-ni')],
      lesson: {
        meet: {
          art: 'coins',
          ask: 'What is hiding in these silvery coins?',
          tap: 'Tap the coins to look closer.',
          found: [fact('Many silvery coins have nickel in them.', 'wiki-cupronickel'), fact('It is mixed with copper, another metal.', 'wiki-cupronickel')],
        },
        like: {
          sides: [
            { label: 'On its own', art: 'magnet-nickel', lines: [fact('On its own, nickel is a silvery metal.', 'rsc-ni'), fact('A magnet pulls it, just like iron.', 'wiki-magnets')] },
            { label: 'In steel', art: 'steel-pot', lines: [fact('Many shiny steel pots have nickel and chromium.', 'wiki-stainless'), fact('They help to stop the steel from rusting.', 'wiki-stainless')] },
          ],
        },
        home: { shape: 'Big N, small i.' },
      },
      more: [
        { label: 'On its own', lines: [fact('Nickel does not go rusty like iron.', 'rsc-ni')] },
        { label: 'Family', lines: [fact('Nickel is one of the middle metals.', 'pubchem')] },
        { label: 'Solid, liquid or gas', lines: [fact('In a normal room, nickel is a solid.', 'pubchem')] },
        { label: 'In the kitchen', lines: [fact('The hot wires in toasters have nickel.', 'rsc-ni')] },
        { label: 'Surprise', lines: [fact('In America, one coin is called a nickel.', 'wiki-us-nickel')] },
      ],
      match: { right: fact('Many silvery coins have nickel.', 'wiki-cupronickel'), wrong: fact('Nickel is in many silvery coins.', 'wiki-cupronickel') },
      decoys: ['a', 'c', 'k', 'H'],
      parentTip: 'Look at some silvery coins together. Ask which element many coins have inside.',
    },
  ],

  ideas: [],
  sorts: [],

  problems: [
    {
      id: 'lunch',
      item: Al,
      art: 'foil',
      prompt: ['This sandwich needs some kitchen foil.', 'Which metal is foil made of?'],
      right: line('Lunch is all wrapped up!'),
      wrong: fact('Kitchen foil is made of aluminium.', 'rsc-al'),
      fits: [Al, 'pt.Sn', 'pt.Au', 'pt.Ag', 'pt.Cu', 'pt.Pb'],
    },
    {
      id: 'bridge',
      item: Fe,
      art: 'bridge',
      prompt: ['This bridge needs strong steel.', 'Which metal is steel made from?'],
      right: line('Now the bridge is strong!'),
      wrong: fact('Steel is made from iron.', 'rsc-fe'),
      // Many kinds of steel hold these too.
      fits: [Fe, Cr, Ni, 'pt.C', 'pt.Co'],
    },
    {
      id: 'bike',
      item: Ti,
      art: 'bike',
      prompt: ['This bike must be strong and light.', 'Pick the right element.'],
      right: line('Strong, light and ready to ride!'),
      wrong: fact('Titanium is strong and light.', 'rsc-ti'),
      fits: [...SILVERY, 'pt.C'],
    },
    {
      id: 'tap',
      item: Cr,
      art: 'tap',
      prompt: ['This dull tap must shine again.', 'Pick the right element.'],
      right: line('It shines like a mirror!'),
      wrong: fact('Chromium makes many taps shiny.', 'wiki-cr'),
      fits: SILVERY,
    },
    {
      id: 'coins',
      item: Ni,
      art: 'coins',
      prompt: ['We need metal for silvery coins.', 'Pick the right element.'],
      right: line('Shiny new coins!'),
      wrong: fact('Many silvery coins have nickel.', 'wiki-cupronickel'),
      fits: SILVERY,
    },
  ],

  joins: [
    {
      id: 'rust',
      parts: [Fe, 'pt.O'],
      art: 'rust-bowl',
      prompt: ["Let's make pretend rust.", 'Which two elements join up?'],
      right: fact('Iron and oxygen join up. Now they are rust!', 'wiki-rust'),
      wrong: fact('Rust is iron and oxygen, joined up.', 'wiki-rust'),
      // Real rust also holds some water, so hydrogen would not be a fair wrong answer.
      fits: ['pt.H'],
    },
  ],

  story: {
    name: 'New bridge',
    art: 'new-bridge',
    opening: ['A new bridge opens today.', "Let's help the builders!"],
    tasks: [
      { type: 'fix', problem: 'bridge' },
      { type: 'spell', item: Cr, prompt: 'Spell the chromium label for the shiny tap.' },
      { type: 'build', item: Ti, prompt: 'The bike needs one atom of titanium.' },
      { type: 'fix', problem: 'lunch' },
      { type: 'place', item: Fe, prompt: "Put iron on the builders' chart." },
      { type: 'match', item: Ni, prompt: 'Drag [Ni] to where we find it.' },
      { type: 'sort', sort: 'metals' },
      { type: 'listen', item: Al },
    ],
    passed: 'The new bridge is open!',
    again: ["Nearly ready. Let's look at these again.", 'Try the bridge again tomorrow.'],
  },
}

export default pack
