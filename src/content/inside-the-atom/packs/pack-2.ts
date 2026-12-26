import type { AtomAsk, Choice, Line, PackContent } from '../../types'

const OS = 'openstax-atom', PULL = 'openstax-pull'
const fact = (text: string, source = OS): Line => ({ text, source })
const line = (text: string): Line => ({ text })

const electrons = 'in.electrons', pull = 'in.pull', balance = 'in.balance', size = 'in.size'

const plus = { label: 'Plus', art: 'part:p', item: 'in.protons' }, plain = { label: 'Plain', art: 'part:n', item: 'in.neutrons' }, minus = { label: 'Minus', art: 'part:e', item: electrons }
const middle = { label: 'The middle', art: 'core:middle' }
const opposite = { label: 'Plus and minus', art: 'pair:pe' }, twoPlus = { label: 'Plus and plus', art: 'pair:pp' }, twoMinus = { label: 'Minus and minus', art: 'pair:ee' }, noSign = { label: 'Two with no sign', art: 'pair:nn' }
const berry = { label: 'A blueberry', art: 'size:berry' }, ball = { label: 'A football', art: 'size:ball' }, bus = { label: 'A bus', art: 'size:bus' }, stadium = { label: 'A stadium', art: 'size:stadium' }, cup = { label: 'A cup', art: 'size:cup' }

const choose = (prompt: string, choices: (string | Choice)[], explain: Line, show?: string): AtomAsk =>
  ({ type: 'choose', prompt, choices: choices.map((c) => (typeof c === 'string' ? { label: c } : c)), explain, show })
const scale = (p: number, e: number): Choice => ({ label: `${p} plus, ${e} minus`, art: `scale:${p},${e}` })

const pack: PackContent = {
  id: 'in.pack-2',
  phase: 'inside-the-atom',
  order: 8,
  title: 'The outside',
  perDay: 2,
  teach: [{ item: electrons }, { item: pull }, { item: balance }, { item: size }],
  elements: [],
  sorts: [],
  problems: [],

  ideas: [
    {
      id: electrons,
      title: 'electrons',
      screens: [],
      questions: [],
      clue: [line('Electron has no P. It is not plus.')],
      parentTip: 'Draw a nucleus together. Ask where the electrons go, and what sign they have.',
      askAloud: { question: 'Where are the electrons, and what sign do they have?', listenFor: 'Outside the nucleus. Each one is minus.' },
      atom: {
        lesson: {
          look: [
            { art: 'atom:2,2,-', lines: [line('What is in the cloud around the nucleus?')], tap: 'Tap the cloud to find out.' },
            { art: 'atom:2,2,2', lines: [fact('Electrons are outside the nucleus.'), fact('Each one is minus.')] },
          ],
          try: { kind: 'build', ask: 'Add 3 electrons to this lithium.', atom: 'Li', shows: 'pne', change: ['e'], done: [line('3 electrons, all outside the nucleus.')] },
          rule: { art: 'part:e', lines: [fact('Electrons are outside the nucleus.'), fact('Each one is minus.')] },
        },
        more: [fact('Electrons do not circle like planets.', 'rsc-edu-atom')],
        review: [
          [
            choose('What is this part called?', ['An electron', 'A proton', 'A neutron'], fact('An electron is minus.'), 'part:e'),
            choose('This part is minus. What is its name?', ['Electron', 'Neutron', 'Proton'], fact('An electron is minus.'), 'part:e'),
          ],
          [
            choose('Which one is an electron?', [minus, plus, plain, middle], fact('An electron is minus.')),
            choose('Pick the electron.', [minus, plain, middle, plus], fact('An electron is minus.')),
          ],
          [
            { type: 'order', prompt: 'Beryllium needs 4 electrons. Add them.', atom: 'Be', shows: 'pne', change: ['e'] },
            { type: 'order', prompt: 'Boron needs 5 electrons. Add them.', atom: 'B', shows: 'pne', change: ['e'] },
          ],
          [
            choose('Where are the electrons of a sulfur atom?', ['Outside the nucleus', 'In the nucleus', 'Beside the atom'], fact('Electrons are outside the nucleus.')),
            choose('Where are the electrons of a copper atom?', ['Outside the nucleus', 'In the nucleus', 'Beside the atom'], fact('Electrons are outside the nucleus.')),
          ],
          [
            { type: 'mistake', atom: 'O', shows: 'pne', part: 'e', by: -1 },
            { type: 'mistake', atom: 'F', shows: 'pne', part: 'e', by: 1 },
          ],
        ],
        show: [
          { type: 'order', prompt: 'Helium needs 2 electrons. Add them.', atom: 'He', shows: 'pne', change: ['e'] },
          {
            type: 'sort', prompt: 'Where does each part go?', trays: ['In the nucleus', 'Outside it'],
            tiles: [
              { label: 'Proton', art: 'part:p', tray: 0, reason: 'Protons sit in the nucleus.' },
              { label: 'Neutron', art: 'part:n', tray: 0, reason: 'Neutrons sit in the nucleus.' },
              { label: 'Electron', art: 'part:e', tray: 1, reason: 'Electrons are outside the nucleus.' },
            ],
          },
          { type: 'listen', say: 'Find the electron.', choices: [minus, plus, plain], explain: fact('An electron is minus.') },
          choose('What sign does an electron have?', ['Minus', 'Plus', 'No sign'], fact('Each electron is minus.')),
          choose('Which part is outside the nucleus?', ['Electron', 'Proton', 'Neutron'], fact('Electrons are outside the nucleus.')),
        ],
      },
    },
    {
      id: pull,
      title: 'plus and minus',
      screens: [],
      questions: [],
      parentTip: 'Say plus or minus for each hand. Bring your hands together when the signs are different.',
      askAloud: { question: 'What keeps the electrons near the nucleus?', listenFor: 'Plus and minus pull together.' },
      atom: {
        lesson: {
          look: [
            { art: 'pull:apart', lines: [line('Here is a plus and a minus.')], tap: 'Tap to let go of them.' },
            { art: 'pull:together', lines: [fact('Plus and minus pull together.', PULL)], tap: 'Tap to see it in an atom.' },
            { art: 'atom:2,2,2', lines: [line('The nucleus is plus. Electrons are minus.'), fact('The pull keeps the electrons close.', PULL)] },
          ],
          try: { kind: 'pick', ask: 'Which two pull together?', choices: [opposite, twoPlus, twoMinus], right: [line('Yes! Different signs pull together.')], wrong: line('Not those. They have the same sign.') },
          rule: { art: 'pull:together', lines: [fact('Plus and minus pull together.', PULL), fact('That keeps the electrons close.', PULL)] },
        },
        more: [fact('Two of the same sign push apart.', PULL), line('Scientists call plus and minus charge.')],
        review: [
          [
            choose('What do these two do?', ['Pull together', 'Push apart', 'Nothing'], fact('Plus and minus pull together.', PULL), 'pair:pe'),
            choose('A proton and an electron are close. What happens?', ['They pull together', 'They push apart', 'Nothing'], fact('Plus and minus pull together.', PULL)),
          ],
          [
            choose('Which pair pulls together?', [opposite, twoPlus, twoMinus, noSign], fact('Plus and minus pull together.', PULL)),
            choose('Pick the pair that pulls together.', [opposite, twoMinus, noSign, twoPlus], fact('Plus and minus pull together.', PULL)),
          ],
          [
            pairs('Do they pull together?', ['Yes', 'No']),
            pairs('Which pairs pull together?', ['They pull', 'They do not']),
          ],
          [
            choose("What keeps sodium's electrons close?", ['The pull of its protons', 'The pull of its neutrons', 'A thin skin'], fact('Plus protons pull minus electrons.', PULL)),
            choose("What keeps gold's electrons close?", ['The pull of its protons', 'The pull of its neutrons', 'A thin skin'], fact('Plus protons pull minus electrons.', PULL)),
          ],
          [
            choose('Which one is not true?', ['Neutrons pull the electrons', 'Protons pull the electrons', 'Plus and minus pull together'], fact('Neutrons have no sign, so they do not pull.')),
            choose('One of these is wrong. Which one?', ['Plus and plus pull together', 'Plus and minus pull together', 'Protons pull electrons'], fact('Two of the same sign push apart.', PULL)),
          ],
        ],
        show: [
          pairs('Sort the pairs. Do they pull together?', ['They pull', 'They do not']),
          choose('Which part pulls the electrons in?', ['Protons', 'Neutrons'], fact('Plus protons pull minus electrons.', PULL)),
          { type: 'listen', say: 'Find the pair that pulls together.', choices: [opposite, twoPlus, twoMinus], explain: fact('Plus and minus pull together.', PULL) },
          { type: 'order', prompt: 'These protons pull in 3 electrons. Add them.', atom: 'Li', shows: 'pne', change: ['e'] },
          choose('Why do electrons stay near the nucleus?', ['Plus and minus pull', 'They are glued on', 'They are heavy'], fact('Plus and minus pull together.', PULL)),
        ],
      },
    },
    {
      id: balance,
      title: 'balance',
      screens: [],
      questions: [],
      clue: [line('Every plus needs a minus.')],
      parentTip: 'Put out 6 coins and 6 buttons. Pair them up. Ask what happens if one button is missing.',
      askAloud: { question: 'How many electrons does an atom have?', listenFor: 'As many as it has protons.' },
      atom: {
        lesson: {
          look: [
            { art: 'scale:2,0', lines: [line('This atom has 2 plus.')], tap: 'Tap to add an electron.' },
            { art: 'scale:2,1', lines: [line('2 plus and 1 minus. Not even yet.')], tap: 'Tap to add an electron.' },
            { art: 'scale:2,2', lines: [line('2 plus and 2 minus. Now it is even!')] },
          ],
          try: { kind: 'build', ask: 'Make this atom even.', atom: 'Li', shows: 'pne', change: ['e'], scale: true, done: [line('3 protons and 3 electrons.')] },
          rule: { art: 'scale:3,3', lines: [fact('An atom has as many electrons as protons.')] },
        },
        more: [fact('An atom can lose or gain an electron.'), line('Then it is not even any more.')],
        review: [
          [
            choose('Which atom is even?', [scale(3, 3), scale(3, 2)], line('3 plus needs 3 minus.')),
            choose('Which of these atoms is even?', [scale(4, 4), scale(4, 5)], line('4 plus needs 4 minus.')),
          ],
          [
            choose('What does an atom need to be even?', ['As many minus as plus', 'More plus than minus', 'More minus than plus', 'No minus at all'], line('Every plus needs a minus.')),
            choose('An atom is even. What do you know?', ['Plus and minus are the same number', 'It has no plus', 'It has no minus', 'It has more plus'], line('Every plus needs a minus.')),
          ],
          [
            { type: 'order', prompt: 'Add electrons to make boron even.', atom: 'B', shows: 'pne', change: ['e'] },
            { type: 'order', prompt: 'Add electrons to make beryllium even.', atom: 'Be', shows: 'pne', change: ['e'] },
          ],
          [
            choose('Neon has 10 protons. How many electrons?', ['10', '9', '20'], line('10 plus needs 10 minus.')),
            choose('Magnesium has 12 protons. How many electrons?', ['12', '11', '24'], line('12 plus needs 12 minus.')),
          ],
          [
            { type: 'mistake', atom: 'Na', shows: 'pne', part: 'e', by: -1 },
            { type: 'mistake', atom: 'P', shows: 'pne', part: 'e', by: 1 },
          ],
        ],
        show: [
          { type: 'order', prompt: 'Build carbon, with 6 neutrons.', atom: 'C', shows: 'pne', change: ['p', 'n', 'e'] },
          choose('Oxygen has 8 protons. How many electrons?', ['8', '7', '16'], line('8 plus needs 8 minus.')),
          { type: 'mistake', atom: 'N', shows: 'pne', part: 'e', by: -1 },
          choose('6 plus and 5 minus. Is this atom even?', ['No, it needs one more minus', 'Yes, it is even', 'No, it needs one more plus'], line('6 plus needs 6 minus.')),
          { type: 'order', prompt: 'Build helium, with 2 neutrons.', atom: 'He', shows: 'pne', change: ['p', 'n', 'e'] },
        ],
      },
    },
    {
      id: size,
      title: 'atom sizes',
      screens: [],
      questions: [],
      parentTip: 'Pass a big sports ground together. Ask what a nucleus would be if it were an atom.',
      askAloud: { question: 'How big is the nucleus next to its atom?', listenFor: 'Like a blueberry in a huge stadium.' },
      atom: {
        lesson: {
          look: [
            { art: 'size:stadium', lines: [line('Pretend an atom is this big.')], tap: 'Tap to find the nucleus.' },
            { art: 'size:both', lines: [fact('Picture a blueberry in a huge stadium.'), fact('That is the nucleus in its atom.')] },
          ],
          try: { kind: 'pick', ask: 'The atom is a stadium. What is its nucleus?', choices: [berry, ball, bus], right: [line('Yes! It is that small.')], wrong: line('Too big! Think much smaller.') },
          rule: { art: 'size:both', lines: [fact('The nucleus is tiny.'), fact('It is a blueberry in a huge stadium.')] },
        },
        more: [fact('An atom is 100,000 times wider than its nucleus.'), line('Our drawings make the nucleus much too big.')],
        review: [
          [
            choose('In a stadium-sized atom, how big is the nucleus?', [berry, bus, ball], fact('It is like a blueberry in a stadium.')),
            choose('An atom is as big as a stadium. Find its nucleus.', [berry, ball, bus], fact('It is like a blueberry in a stadium.')),
          ],
          [
            choose('The nucleus is a blueberry. How big is the atom?', [stadium, bus, ball, cup], fact('It is like a blueberry in a stadium.')),
            choose('A nucleus grows to a blueberry. Now find its atom.', [stadium, cup, bus, ball], fact('It is like a blueberry in a stadium.')),
          ],
          [
            sizes('Which one is like each part?'),
            sizes('Match each one to its part.'),
          ],
          [
            choose("Is gold's nucleus big next to its atom?", ['No, it is tiny', 'It is half as big', 'It is nearly as big'], fact('Every nucleus is tiny next to its atom.')),
            choose("Is iron's nucleus big next to its atom?", ['No, it is tiny', 'It is half as big', 'It is nearly as big'], fact('Every nucleus is tiny next to its atom.')),
          ],
          [
            choose('Which one is not true?', ['The nucleus fills the atom', 'The nucleus is tiny', 'Electrons are outside the nucleus'], fact('The nucleus is tiny.')),
            choose('One of these is wrong. Which one?', ['The nucleus is wider than the atom', 'The nucleus is in the middle', 'The atom is much wider'], fact('The nucleus is tiny.')),
          ],
        ],
        show: [
          sizes('Put each one with its part.'),
          choose('An atom fills a stadium. What is its nucleus like?', [berry, bus, ball], fact('It is like a blueberry in a stadium.')),
          { type: 'listen', say: 'Find the one like a nucleus.', choices: [berry, stadium, bus], explain: fact('It is like a blueberry in a stadium.') },
          choose('Which is much wider?', ['The atom', 'The nucleus'], fact('The nucleus is tiny next to its atom.')),
          choose('Our drawings show a big nucleus. Is that real?', ['No, it is much smaller', 'Yes, it is that big', 'No, it is much bigger'], fact('The real nucleus is tiny.')),
        ],
      },
    },
  ],

  story: {
    name: 'First deliveries',
    art: 'atom-delivery',
    opening: ['People are waiting for their atoms.', "Let's finish the first deliveries!"],
    tasks: [
      { item: electrons, ask: { type: 'order', prompt: 'This oxygen has 5 electrons. It needs 8.', atom: 'O', shows: 'pne', change: ['e'], from: { e: 5 } } },
      { item: pull, ask: choose('Which pair stays together on a bumpy road?', [opposite, twoPlus, twoMinus], fact('Plus and minus pull together.', PULL)) },
      { item: balance, ask: { type: 'mistake', atom: 'B', shows: 'pne', part: 'e', by: 1 } },
      { item: electrons, ask: { type: 'listen', say: 'Find the electron for the van.', choices: [minus, plus, plain], explain: fact('An electron is minus.') } },
      { item: size, ask: choose('Pack a model atom. Which is its nucleus?', [berry, ball, bus], fact('It is like a blueberry in a stadium.')) },
      { item: electrons, ask: {
        type: 'sort', prompt: 'Pack the parts. Where does each one go?', trays: ['In the nucleus', 'Outside it'],
        tiles: [
          { label: 'Electron', art: 'part:e', tray: 1, reason: 'Electrons are outside the nucleus.' },
          { label: 'Neutron', art: 'part:n', tray: 0, reason: 'Neutrons sit in the nucleus.' },
          { label: 'Proton', art: 'part:p', tray: 0, reason: 'Protons sit in the nucleus.' },
        ],
      } },
      { item: balance, ask: choose('Fluorine has 9 protons. How many electrons?', ['9', '8', '18'], line('9 plus needs 9 minus.')) },
      { item: balance, ask: { type: 'order', prompt: 'The last order: beryllium, with 5 neutrons.', atom: 'Be', shows: 'pne', change: ['p', 'n', 'e'] } },
    ],
    passed: 'Every atom is delivered!',
    again: ["Nearly there. Let's look at these again.", 'Try the deliveries again tomorrow.'],
  },
}

function pairs(prompt: string, trays: [string, string]): AtomAsk {
  return {
    type: 'sort', prompt, trays,
    tiles: [
      { ...opposite, tray: 0, reason: 'Plus and minus pull together.' },
      { label: 'Minus and plus', art: 'pair:ep', tray: 0, reason: 'Minus and plus pull together.' },
      { ...twoPlus, tray: 1, reason: 'Plus and plus push apart.' },
      { ...twoMinus, tray: 1, reason: 'Minus and minus push apart.' },
    ],
  }
}
function sizes(prompt: string): AtomAsk {
  return {
    type: 'sort', prompt, trays: ['The nucleus', 'The whole atom'],
    tiles: [
      { ...berry, tray: 0, reason: 'The nucleus is like a blueberry.' },
      { ...stadium, tray: 1, reason: 'The atom is like a stadium.' },
    ],
  }
}

export default pack
