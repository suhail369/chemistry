# Checkpoint 1: the plan

Phase 1 of a chemistry learning site for two children. This phase covers the periodic table only. The plan was approved with every recommendation, and section 5 now matches what was built for Checkpoint 2.

This repository is public, so the children appear here as Child 1 and Child 2. No names, email addresses or PINs are stored in it.

**How to read the wording:** text in “curly quotes” is what a child sees and hears. Everything else is for adults.

Contents:

1. [Decisions I need from you](#1-decisions-i-need-from-you)
2. [Where the brief and the facts pull apart](#2-where-the-brief-and-the-facts-pull-apart)
3. [Choices I made](#3-choices-i-made)
4. [Page map](#4-page-map)
5. [Data structure](#5-data-structure)
6. [Wireframes: one full session](#6-wireframes-one-full-session)
7. [Wireframes: parent section](#7-wireframes-parent-section)
8. [Helium, word for word](#8-helium-word-for-word)
9. [Risks](#9-risks)
10. [What Checkpoint 2 will contain](#10-what-checkpoint-2-will-contain)
11. [Sources](#11-sources)

---

## 1. Decisions I need from you

### Decision 1: add short "big idea" lessons?

The success list says a child can explain atoms, protons and families, and can tell metals from non-metals and solids from liquids and gases. The four lesson screens teach none of these except protons. As written, the site would test things it never taught.

**I recommend** six big ideas, each one or two screens long, placed where they first make sense:

| Big idea | Appears |
|---|---|
| Everything is made of atoms, and each kind is an element | Before hydrogen, on day 1 |
| The number counts the protons | Inside the first "Its number" screen |
| Solid, liquid, gas | Pack 1, after nitrogen |
| A column is a family | Pack 1, once helium and neon are both met |
| Metal or not a metal | Pack 2, the first pack with both kinds |
| New family names | Fizzers with sodium, grabbers with chlorine |

Each idea gets its own memory record and comes back in Remember, like an element. Ideas do not count towards the 30, or towards the 80% measure.

"Explain in their own words" cannot be checked without typing. The parent page would therefore offer three questions to ask aloud, such as "What does the number on a tile count?"

### Decision 2: change the box 4 question?

Box 4 is the first review after a 16-day gap, so it supplies the first answers for your success measure. The brief's box 4 question is "put the tile back in its place". That tests position on the table, which is not on your success list. You could reach 80% without knowing whether they remember names and symbols.

**I recommend** a two-part question in box 4:

1. Match the symbol to the name and picture, or the other way round. This part counts.
2. Put the tile back in one of 6 highlighted cells. This is practice and does not count.

### Decision 3: is Mumbai right for the database?

**I recommend** Mumbai (`asia-south1`). Firestore supports it, and it can never be changed after the database is created. If the children mostly use the site outside India, tell me now.

### Decision 4: how long should the PIN be?

**Decided:** entry is by PIN for now, with no Google sign-in and no email check. Everything else is saved in Firebase.

The PIN is now the only lock on the children's data, so its length matters. Google allows 30,000 sign-in tries a minute unless that limit is lowered.

| PIN | Time to try every PIN at Google's normal limit | With the limit lowered to 60 a minute |
|---|---|---|
| 6 digits | About 33 minutes | About 12 days |
| 8 digits | About 2 days | About 3 years |

**I recommend** 8 digits and the lowered limit. Avoid birthdays and phone numbers. I also suggest nicknames instead of the children's full names.

You choose the PIN yourself in the Firebase console. Do not send it to me or put it in this repository.

### Decision 5: what should the web address be?

The Firebase project name becomes the address, for example `element-tray.web.app`. Anyone can see it, so it should not contain a child's name. **I recommend** `element-tray` if it is free.

**Changed later:** the website is on Netlify, so its address ends in `netlify.app`. Firebase keeps only the PIN and the data. The same rule applies: no child's name in the address.

### Decision 6: may I install Java 25 on this Mac?

The Firebase emulator lets me test against a pretend database instead of real data. Its documentation now asks for Java 25 or newer, and this Mac has Java 8. I would install it with Homebrew, beside the old one. Node 22, which the project also needs, is already installed.

---

## 2. Where the brief and the facts pull apart

| Found | What I will do |
|---|---|
| **None of the 30 starters is a liquid at 25 °C.** Only bromine and mercury are, by PubChem's data. | Teach "liquid" with ice, water and air. Element sorting uses solid and gas only. |
| **Neon is lighter than air too**, not only hydrogen and helium. | A floating-balloon task never offers hydrogen or neon beside helium. |
| **The Sun contains a lot of helium**, although hydrogen is its main fuel. | The Sun is never a wrong answer in a helium task. |
| **Water contains both hydrogen and oxygen.** | Water is never an answer when both are choices. |
| **Air contains nitrogen, oxygen, neon and helium.** | Air pictures always carry a label: “Most of the air” or “The part our bodies use”. |
| **PubChem lists a melting point for carbon**, which would show liquid carbon on the slider. The Royal Society of Chemistry says it turns straight to gas at 3,825 °C. | Follow the Royal Society of Chemistry, as your brief asks, and record the difference. |
| **PubChem lists a melting point for helium** without saying it needs high pressure. | Show helium as never freezing at normal pressure. |
| **PubChem does not mark predicted numbers.** 15 elements have no melting point and 25 have no boiling point. Others, such as francium and lawrencium, have figures I could not confirm were measured. | Show “Nobody knows yet” unless a second source confirms a measurement. |
| **Gold needs 79 protons.** Tapping 79 times teaches nothing. | Above 10, add protons in tens and ones: seven tens and nine ones. |

### Your success measure needs patience

I ran the review schedule through a simulation of 200 days, assuming every Pack Challenge is passed first time. The earliest possible answer after a 16-day gap comes on **day 28**. "Is it sticking?" needs 20 such answers.

| Child gets 85% right and plays | 20 answers reached, at 3 new a day | At 1 new a day |
|---|---|---|
| Every day | About day 40 | About day 50 |
| Every second day | About day 59 | About day 77 |
| Every third day | About day 79 | About day 94 |

With Pack 1 alone it would take about six months, even with every answer right. Checkpoint 2 can therefore show whether the children understand and enjoy the site. It cannot show whether they remember for weeks. Their real progress will be kept as later packs arrive, so the clock starts at Checkpoint 2.

---

## 3. Choices I made

Tell me if any of these is wrong. Otherwise I will build them this way.

**Learning**

- **Two short sentences at most** per screen, and only when the second completes the first. Your own examples do this.
- **New elements are limited per day**, not per session. Otherwise a keen child could rush through a whole pack in one afternoon and remember little.
- **When nothing is left today**, the child sees “All done for today. See you tomorrow!” and can still explore.
- **If no new element is available**, for example while waiting for a Pack Challenge, "Show what you know" uses elements already reviewed that day.
- **Long waits are protected.** A task never uses an element that is waiting out a 16-day or 35-day gap. That would reset the wait and spoil the measure.
- **Opening an element's card counts as seeing it.** An answer the next day then does not count as a 16-day answer.
- **Wrong options come only from elements already taught.** Early on, this can mean three options instead of four.
- **Starting point:** five elements answered correctly open the next pack. If any is missed, that element is taught and the normal Pack Challenge follows.

**Safety and privacy**

- **You type the children's names** on the setup screen. The brief asks me to offer both names and also to keep them out of the public code. Both cannot be true.
- **One family PIN, entered once per device.** After that the device stays open, so the children can play without an adult.
- **The parent section asks for the same PIN every time.** So do deleting a child, resetting data and changing the PIN.
- **Google's servers check the PIN, not the web page.** A check inside the page could be skipped by anyone who can read its code. Behind the scenes, Firebase treats the PIN as the password of one family login. You never see or type an email address.
- **Five wrong tries** means a one-minute wait on that device. This slows down a curious child. The lowered Google limit is what slows down a stranger.
- **The parent section also opens offline**, using a scrambled copy of the PIN kept on that device. The PIN is never stored in the database.
- **Easy to change later.** Progress belongs to the family, not to the login. Google or email sign-in can be added without moving any data.

**Content**

- **Spelling follows IUPAC:** aluminium, sulfur, caesium. PubChem uses "aluminum".
- **Metalloids follow PubChem:** boron, silicon, germanium, arsenic, antimony, tellurium and polonium. Children see them as “in between”. Silicon is the only starter among them, so it never appears in metal sorting.
- **Family colours came forward from Checkpoint 3.** The table now shows families by colour from the first day, with pale tiles for elements not met yet. “Metal or not” and “Solid, liquid or gas” stay in Checkpoint 3.
- **Voice:** Indian English if the device has it, otherwise British English. Only voices stored on the device are used, so reading aloud works offline.

**How it is built**

| Way to store progress | Trade-off |
|---|---|
| **Sessions are the diary, progress is a summary of it (chosen)** | Two devices can never destroy each other's work, because the summary can always be rebuilt. It needs slightly more code. |
| Progress only | Simpler, but if two devices disagree, the last one to save wins and the other's work is lost. |

This is what your brief describes, and I agree with it.

Other tools: React, TypeScript, Vite, plain CSS with shared design values, and no ready-made component kit, since the look is custom. Vitest runs the logic tests. Playwright runs the offline, two-device and accessibility tests in a real browser.

---

## 4. Page map

```
New device
└── /enter                   Number pad for the family PIN. Nothing else is visible.

First time only
└── /setup                   Type each child's name, pick colour and picture.

Children
├── /                        “Who's playing?”  One large tile per child.
├── /home                    “Let's go”  and  “Explore the table”
├── /session                 Remember → Learn → Show what you know
├── /challenge/:pack         Pack Challenge, opened from Let's go when ready
└── /periodic-table          118 elements, three views, find
    └── /periodic-table/:symbol    Element card, opens over the table

Parent (PIN every time)
├── /parent                  Overview, one card per child
├── /parent/child/:id        Activity, progress, is it sticking, needs help
├── /parent/children         Add, edit, hide, delete, settings per child
└── /parent/data             Download, restore, reset, change PIN, lock device
```

- The child's name and colour, “Not you?” and the sound button stay visible on every child's page.
- Switching child in the middle of a session closes that session safely and marks it unfinished.
- The parent section locks again when you leave it, or after 5 minutes without a touch.

---

## 5. Data structure

```
access/{loginId}                       Which family this login opens. Edited only in the
  familyId                             Firebase console.

families/{familyId}
  schemaVersion, createdAt

  children/{childId}
    schemaVersion, name, colour, picture, hidden, createdAt
    settings: { autoRead, newPerDay }  Checkpoint 4 adds sound and startingPoint
    tricks:   { "pt.He": ["kite", "star"] }          "My trick" pictures

    progress/{itemId}                  For example "pt.He" or "pt.idea.atoms"
      schemaVersion, phase, item, box, longTerm, nextReview,
      lastAnswered, lastSeen, missedOn, timesMissed, answersApplied

    sessions/{sessionId}
      schemaVersion, id, phase, kind, deviceId, localDay,
      start, end, activeSeconds, completed,
      learned[], seen[]: { item, day, at }
      answers[]: { item, task, step, box, right, chose, daysSinceSeen, day, at }
      challenge: { pack, right, total, passed, at } or null
```

**What I changed from the brief, and why**

| Change | Why |
|---|---|
| `access/{loginId}` added | Only a login on this list can open anything. It also lets you replace a forgotten PIN, or add Google sign-in later, without moving data. |
| `{familyId}` instead of `{parentUid}` | Progress no longer depends on one login. |
| PIN hash removed | Firebase keeps the PIN in its own sign-in system, so the database never holds it. |
| `challenge` on the session | Records each Pack Challenge. Which packs are open is worked out from it, so it can never disagree with the sessions. |
| `chose` on each answer | Shows which two elements a child keeps mixing up. |
| `missedOn` added | Lets the elements missed yesterday come first today. |
| `lastSeen` beside `lastAnswered` | Your measure depends on when a child last *saw* an element, not only when they last answered. |
| `answersApplied` added | If this count differs from the sessions, the app knows to rebuild the progress record. |
| `tricks` stored on the child | Trick pictures are chosen, not earned. A rebuild from sessions would otherwise erase them. |
| `localDay` on each session | Review days follow the child's own calendar, not UTC. |
| `kind` on each session | Separates playing from exploring the table. |

**Two devices, same child, same day.** Each device writes its own session. When both are online, answers are replayed in time order. If an element was already reviewed that day, a second correct answer does not move it up again. A wrong answer still returns it to box 1.

**What the security rules check**

- The visitor entered the PIN, and that login is on the access list.
- The visitor is opening only their own family.
- Every record has the expected fields, types and sizes.
- A saved answer cannot be changed later. A session can only grow.
- Progress cannot be saved for a child who has been deleted.
- Nothing can be deleted yet. Checkpoint 4 adds deleting a child, which will need the PIN again within the last 5 minutes.
- Everything else is refused.

**Deleting a child** (Checkpoint 4) needs the internet. The child is first marked as "being deleted", then sessions and progress go, then the child. If the connection drops halfway, the app finishes the job next time.

**Free plan limits.** An answer uses two writes. A session of about 15 answers uses roughly 30, and the free plan allows 20,000 a day.

---

## 6. Wireframes: one full session

This is Child 1 on day 2. Hydrogen, helium and nitrogen were learned yesterday. Oxygen and neon are new today.

The top bar is the same on every screen. The three pictures show the steps, and the current one is filled in.

### Start

```
┌──────────────────────────────────────────────────────────────┐
│ ● Child 1  “Not you?”                               [ sound ]│
│                                                              │
│       ┌─────────────────────┐   ┌─────────────────────┐      │
│       │                     │   │                     │      │
│       │    (open drawer)    │   │    (whole table)    │      │
│       │                     │   │                     │      │
│       │     “Let's go”      │   │ “Explore the table” │      │
│       └─────────────────────┘   └─────────────────────┘      │
│                                                       Parent │
└──────────────────────────────────────────────────────────────┘
```

### Step 1: Remember, 3 questions

```
┌──────────────────────────────────────────────────────────────┐
│ ● Child 1  “Not you?”     [◆ remember]─[◇ learn]─[◇ show]  ♪ │
│                                                              │
│                        ┌────────┐                            │
│                        │ 2      │                            │
│                        │   He   │                            │
│                        └────────┘                            │
│                 “Which one is He?”   (speaker)               │
│                                                              │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│   │  (glass of   │  │  (balloon)   │  │  (air, most  │       │
│   │   water)     │  │              │  │   coloured)  │       │
│   │  “Hydrogen”  │  │  “Helium”    │  │  “Nitrogen”  │       │
│   └──────────────┘  └──────────────┘  └──────────────┘       │
└──────────────────────────────────────────────────────────────┘
```

Hydrogen is shown as water here, not as the Sun, because the Sun also contains helium (section 2).

**Right:** the balloon rises. “Yes! He is helium.” Then the next question.

**Wrong:** no sound. The right card lifts forward.

```
│          “Not this time. He is helium.”   (speaker)          │
│                        ( balloon )                           │
│                        [ “Next” ]                            │
```

The same question returns at the end of this step.

### Step 2: Learn, oxygen

**Screen 1 of 4: meet it**

```
┌──────────────────────────────────────────────────────────────┐
│ ● Child 1  “Not you?”     [◆ remember]─[◆ learn]─[◇ show]  ♪ │
│                                                              │
│               ( a swimmer coming up for air )                │
│                                                              │
│        “Why does this swimmer need air?”   (speaker)         │
│                                                              │
│                  [ “Tap the swimmer” ]                       │
└──────────────────────────────────────────────────────────────┘
After the tap, the swimmer breathes in and bubbles of air glow.
        “Our bodies use one part of air. It is oxygen.”
                          [ “Next” ]
```

**Screen 2 of 4: what it is like**

```
│    ( glass jar, nothing to see )  ⇄  ( swimmer breathing )   │
│    [ “On its own” ]                  [ “In the air” ]        │
│                                                              │
│    “On its own, oxygen is a gas.”                            │
│    “You cannot see it or smell it.”                          │
```

The child taps each side to compare them.

**Screen 3 of 4: its number**

```
│              ( one atom, soft cloud, centre )                │
│                       ● ● ● ● ●                              │
│               “5 protons. That is boron.”                    │
│                                                              │
│           “Add protons until you make oxygen.”               │
│              [ take one away ]   [ add one ]                 │
At 8 the atom glows: “Oxygen atoms have 8 protons.”
                     “So oxygen is number 8.”
```

**Screen 4 of 4: its symbol and home**

```
│   (table, quiet, with one glowing empty space)               │
│   ┌──┐                                           ┌──┐        │
│   │H │                                           │He│        │
│   ├──┼──┐                         ┌──┬──┬──┬──┬──┼──┤        │
│   │  │  │                         │  │  │N │░░│  │  │        │
│   └──┴──┘                         └──┴──┴──┴──┴──┴──┘        │
│                                                              │
│   ┌──────┐   “The short way to write oxygen is O.”           │
│   │ 8  O │   “Drag O to its empty space.”                    │
│   └──────┘   “Or tap the tile, then the space.”              │
```

The tile drops in with a soft click.

### Step 2: Learn, neon, then a big idea

Neon uses the same four screens. Its scene is a dark shop window: “What makes this sign glow?” The child taps the switch and the sign lights up red-orange.

Helium and neon are now both met, so the family idea fits here:

```
│   (table fades, one column stays bright: He above Ne)        │
│                                                              │
│          “Helium and neon share one column.”                 │
│          “A column is a family. Families act alike.”         │
│                        [ “Next” ]                            │
├──────────────────────────────────────────────────────────────┤
│          “This family is called the loners.”                 │
│                    noble gases                               │
│          “They almost never join with anything.”             │
│                        [ “Next” ]                            │
```

### Step 3: Show what you know, 5 tasks

| # | Task | The child does this | Right answer shows |
|---|---|---|---|
| 1 | Match | Drags O to the swimmer, a glowing sign or a floating balloon | The swimmer breathes in |
| 2 | Build an atom | Adds protons until it is neon, then taps “Check” | The atom glows red-orange |
| 3 | Sort | Drops He, Ne, O, N into “Loner” and “Not a loner” | Each tray lights up |
| 4 | Build a symbol | Spells neon from the tiles N, e, O, H | The sign spells itself |
| 5 | Go home | Puts oxygen in one of 6 highlighted cells | The tile clicks in |

That is five task types. The atom's name stays hidden in task 2 until the child taps “Check”.

```
┌──────────────────────────────────────────────────────────────┐
│ ● Child 1  “Not you?”     [◆ remember]─[◆ learn]─[◆ show]  ♪ │
│                                                              │
│             “Which ones are loners?”   (speaker)             │
│                                                              │
│            [ He ]    [ O ]    [ Ne ]    [ N ]                │
│                                                              │
│      ┌──────────────────┐      ┌──────────────────┐          │
│      │     “Loner”      │      │  “Not a loner”   │          │
│      │                  │      │                  │          │
│      └──────────────────┘      └──────────────────┘          │
│           “Drag a tile, or tap it and tap a tray.”           │
└──────────────────────────────────────────────────────────────┘
```

### Finish

```
│   “You know these”                                           │
│   [ O ]  [ He ]  [ H ]  [ N ]                                │
│                                                              │
│   “Let's see these again tomorrow”                           │
│   [ Ne ]                                                     │
│                                                              │
│              [ “Done” ]      [ “Explore the table” ]         │
```

In this example the child missed neon once. There is no score and no percentage. Oxygen and neon both start in box 1, whatever happened in the test. Neon is asked first tomorrow because it was missed.

---

## 7. Wireframes: parent section

Plain, calm and designed for a phone first. On a laptop, the cards sit side by side.

### PIN

The left screen appears once on each new device. The right one appears each time someone opens the parent section.

```
┌────────────────────────────┐  ┌────────────────────────────┐
│ Welcome                    │  │ Parent section             │
│ Enter your family PIN      │  │ Enter your family PIN      │
│   ●  ●  ●  ○  ○  ○  ○  ○   │  │   ●  ●  ●  ○  ○  ○  ○  ○   │
│      1     2     3         │  │      1     2     3         │
│      4     5     6         │  │      4     5     6         │
│      7     8     9         │  │      7     8     9         │
│            0     ⌫         │  │            0     ⌫         │
│                            │  │ ← Back to playing          │
└────────────────────────────┘  └────────────────────────────┘
```

**Forgotten PIN:** you replace the family login in the Firebase console. The README will list the steps. No progress is lost.

### Overview

```
┌────────────────────────────┐
│ Overview       All saved ✓ │
│ ┌────────────────────────┐ │
│ │ ● Child 1              │ │
│ │ Last played: today     │ │
│ │ This week: 4 sessions  │ │
│ │                        │ │
│ │ Learning     3         │ │
│ │ Strong       2         │ │
│ │ Long-term    0         │ │
│ │                        │ │
│ │ Next: Pack 1 challenge │ │
│ │ is ready to try.       │ │
│ │ See details →          │ │
│ └────────────────────────┘ │
│ ┌────────────────────────┐ │
│ │ ● Child 2              │ │
│ │ Last played: 3 days ago│ │
│ │ This week: 1 session   │ │
│ │ ...                    │ │
│ │ Next: Child 2 keeps    │ │
│ │ mixing up nitrogen and │ │
│ │ neon. Look at both     │ │
│ │ cards together.        │ │
│ └────────────────────────┘ │
│ Overview  Children   Data  │
└────────────────────────────┘
```

Children appear in the order they were added, never by result. The "Next" sentence uses the first rule that fits:

1. The same two elements are mixed up twice or more.
2. An element has been missed three times or more.
3. A Pack Challenge is ready.
4. No session for five days: "A short session would help. Nothing is lost."
5. Otherwise: "Going well. Nothing to do."

### One child's page

```
┌────────────────────────────┐
│ ← Child 2                  │
│                            │
│ IS IT STICKING?            │
│ Not enough answers yet     │
│ 6 of 20 answers so far.    │
│ These come from elements   │
│ not seen for 16 days.      │
│                            │
│ PROGRESS                   │
│ [ small table, own tray ]  │
│ Pack 1   ■ ■ ▣ ▣ □         │
│ ■ Strong ▣ Learning □ New  │
│                            │
│ NEEDS HELP                 │
│ Neon · missed 3 times      │
│ Look for a glowing         │
│ red-orange shop sign.      │
│                            │
│ ASK OUT LOUD               │
│ "What does the number on   │
│ a tile count?"             │
│ Listen for: protons in     │
│ one atom.                  │
│                            │
│ ACTIVITY                   │
│ 26 Dec · 9 min             │
│ Learned O, Ne              │
│ First try: 6 of 8          │
│ 23 Dec · 4 min             │
│ Not finished               │
└────────────────────────────┘
```

First-try results sit under Activity, well away from "Is it sticking?". A note there says that same-day results always look better.

### Children

```
┌────────────────────────────┐
│ Children         + Add     │
│ ● Child 1            Edit  │
│   Sounds              on   │
│   Read aloud          off  │
│   New elements a day   3   │
│   Starting point  Pack 1   │
│   Try a pack first     →   │
│   Hide child               │
│   Delete child             │
└────────────────────────────┘
```

### Data

```
┌────────────────────────────┐
│ Data                       │
│ Saving        All saved ✓  │
│ Child 1                    │
│   Download    Restore      │
│   Reset progress           │
│                            │
│ Change PIN                 │
│ Add to Home Screen: how    │
│ Lock this device           │
└────────────────────────────┘
```

Delete, reset and change PIN each say exactly what will be lost, then ask for the PIN again. All three need the internet.

---

## 8. Helium, word for word

Every sentence below has a speaker button. When the voice must say something different from the text, the difference is shown. "He" would otherwise be read as the word "he".

### Before any lesson: the first big idea (day 1, before hydrogen)

| The child sees and does | Words |
|---|---|
| A balloon. Tapping zooms in until dots appear. | “Everything is made of tiny bits called atoms.” |
| Many different dots sort into kinds. | “We know 118 kinds of atom.” “Each kind is called an element.” |

### Lesson

| Screen | The child sees and does | Words |
|---|---|---|
| 1. Meet it | A balloon tied to a chair. | “What makes this balloon float?” “Tap the balloon to find out.” |
| | The knot slips and the balloon rises. | “There is helium inside.” “Helium is lighter than air.” |
| 2. What it is like | A clear jar with nothing to see. | “On its own, helium is a gas.” “You cannot see it or smell it.” |
| | The word *gas* has a small moving picture. | “A gas spreads out to fill its space.” |
| | Tapping switches to the balloon. | “Inside the balloon, it is still just helium.” “It almost never joins with anything.” |
| 3. Its number | An empty atom with a soft cloud. | “Protons are tiny bits inside an atom.” “Add protons until you make helium.” |
| | 1 proton | “1 proton. That is hydrogen.” |
| | 2 protons. The atom glows. | “2 protons. Now it is helium!” |
| | 3 protons, if the child goes too far | “3 protons make lithium. Take one away.” |
| | Finished | “Helium atoms have 2 protons. So helium is number 2.” |
| 4. Its symbol and home | A tile: 2, He, helium. | “The short way to write helium is He.” Voice: "H, e" |
| | The H and the e light up in turn. | “Big H, small e.” |
| | One glowing empty space on the table. | “Drag He to its empty space.” |
| | Under it, smaller | “Or tap the tile, then the space.” |
| | The tile clicks in. | “Number 2 lives here.” |

### Show what you know: every helium task

| Task | Question | Choices | Right | Wrong |
|---|---|---|---|---|
| Match | “Drag He to where we find it.” | Floating balloon, glass of water, most of the air | The balloon rises. “Yes! Helium lifts the balloon.” | “Not this time. Helium is in floating balloons.” |
| Build a symbol | “Spell the short way to write helium.” | Tiles H, e, N, o | “Yes! Big H, small e.” | “Not this time. Helium is big H, small e.” |
| Build an atom | “Build one atom of helium.” Then “Check”. | Add or take away protons | The atom glows. “Yes! 2 protons make helium.” | “Not this time. Helium has 2 protons.” |
| Go home | “Put helium in its place.” | 6 highlighted cells | The tile clicks in. “Helium is home.” | “Not this time. Helium lives here.” |
| Listen and find | Voice: “Find helium.” | Tiles He, H, N | The tile lifts. “Yes! This is helium.” | “Not this time. This one is helium.” |
| Sort, once families are taught | “Which ones are loners?” | “Loner” and “Not a loner” | The tray lights up. “Yes! Helium is a loner.” | “Not this time. Helium is a loner.” |

When a missed task returns: “Let's try helium again.”

### Coming back on later days

| Box | Gap | Question | Choices |
|---|---|---|---|
| 1 | 1 day | “Which one is He?” Voice: "Which one is H, e?" | 3 names with pictures |
| 2 | 3 days | Balloon and name. “Which symbol is helium?” | He, H, Ne, N |
| 3 | 7 days | Balloon and name. “Spell the short way to write helium.” | Tiles H, e, N, l, i |
| 4 | 16 days | “Which one is He?” Then “Now put helium in its place.” | 4 names with pictures, then 6 cells. See Decision 2. |
| 5 | 35 days | “Spell the short way to write helium.” or “Which family is helium in?” | 8 letter tiles, or the families already taught |

- **Right:** “Yes! He is helium.”
- **Wrong:** “Not this time. He is helium.” The balloon floats past as a reminder.
- **Long-term reached:** the finished specimen settles into the tray. “You remembered helium for a long time!”

### Pack Challenge: the balloon shop

| Moment | Words |
|---|---|
| Opening | “The balloon shop opens soon.” “Let's get it ready!” |
| Helium's task, with a choice of helium, oxygen and nitrogen | “These balloons must float. Pick the right gas.” |
| Right: every balloon in the shop rises | “Up they go!” |
| Wrong | “Not this time. Helium makes balloons float.” |
| Six or more right first time | “The shop is open!” “A new pack is ready.” |
| Fewer than six | “Nearly ready. Let's look at these again.” “Try the shop again tomorrow.” |

### Helium's card on the table

**Front:** balloon, helium, speaker, He, 2. “Helium makes party balloons float.”

**“Tell me more”:**

| Part | Words |
|---|---|
| On its own | “You cannot see it or smell it.” |
| Family | “The loners” with *noble gases* beside it. “They almost never join with anything.” |
| State | “In a normal room, helium is a gas.” |
| Surprising fact | “People found helium in the Sun first.” “They found it on Earth 27 years later.” |
| Very cold | “Cold alone cannot freeze helium.” “You have to squeeze it hard too.” |
| Stay safe | “Never breathe in balloon gas. You need air.” |
| My trick | “Pick pictures to help you remember.” |

**Tray label:** “Not met yet”, “Learning”, “Strong” or “Long-term”.

### For the parent

If helium is missed three times: "Look for a floating balloon at a shop or party. Ask what is inside."

### Where helium's facts come from

| Fact | Source |
|---|---|
| Number 2, symbol He, gas at room temperature | PubChem, Royal Society of Chemistry |
| Used in floating balloons because of its low density | Royal Society of Chemistry |
| Colourless, no smell, does not react | Royal Society of Chemistry |
| Seen in the Sun in 1868, found on Earth in 1895 | American Physical Society, University of Sheffield |
| Stays liquid at normal pressure however cold it gets | Aalto University |

I have not yet checked IUPAC's own table. That happens for all 118 elements before Checkpoint 2.

---

## 9. Risks

**One PIN protects everything.** Anyone who has it can see and change both children's progress. It is weaker than a Google account, which can also ask for a second check. That is reasonable for nicknames and learning progress. Do not store anything more sensitive.

**The lower sign-in limit is a manual step.** Google recommends it, and you would set it once in the Google Cloud console. I have not confirmed that a free-plan project can change it. If it cannot, I will tell you at Checkpoint 2 and suggest a longer PIN.

**Someone could block new sign-ins for a while** by guessing over and over. Devices that are already open would keep working.

**A child who sees the PIN can use it.** Cover the screen when you type it. You can change it at any time in the parent section.

**Anyone can download the website's code.** That is true of every website. They would find the element facts, never the children's data. Without the PIN, a visitor sees only the number pad.

**The built-in voice may mispronounce names.** I will listen to all 30 on a Mac and in the iPad simulator. A real iPad may still sound different, so I will give you a page to check in two minutes.

---

## 10. What Checkpoint 2 will contain

Pack 1 only: hydrogen, helium, nitrogen, oxygen and neon.

1. PIN entry, tested first in the browser and inside the installed app on the iPad simulator.
2. Data for all 118 elements, checked against PubChem and IUPAC, each fact with its source.
3. The full session, the Pack Challenge and the table with cards.
4. Two children with separate progress, and a basic parent overview behind the PIN.
5. Saving after every answer, and security rules tested in the emulator.
6. A README with numbered Firebase steps written for a designer.

Left for later checkpoints: packs 2 to 6, the three views, the hot and cold slider, the full parent section, sound effects, and the full offline and accessibility checks.

---

## 11. Sources

- PubChem periodic table: https://pubchem.ncbi.nlm.nih.gov/periodic-table/
- Royal Society of Chemistry: [helium](https://periodic-table.rsc.org/element/2/helium), [carbon](https://periodic-table.rsc.org/element/6/carbon), [neon](https://periodic-table.rsc.org/element/10/neon), [arsenic](https://periodic-table.rsc.org/element/33/arsenic)
- Helium's discovery: [American Physical Society](https://www.aps.org/apsnews/2014/08/discovery-of-helium-1868), [University of Sheffield](https://winter.group.shef.ac.uk/webelements/helium/history.html)
- Helium and freezing: [Aalto University](https://users.aalto.fi/~thunebe1/theory/helium.html)
- Firebase: [database locations](https://firebase.google.com/docs/firestore/locations), [free plan limits](https://firebase.google.com/docs/firestore/pricing), [offline data](https://firebase.google.com/docs/firestore/manage-data/enable-offline), [emulator requirements](https://firebase.google.com/docs/emulator-suite/install_and_configure), [password sign-in](https://firebase.google.com/docs/auth/web/password-auth), [security checklist](https://firebase.google.com/support/guides/security-checklist)
- Google's sign-in limits: [Identity Platform quotas](https://docs.cloud.google.com/identity-platform/quotas)
- Safari's 7-day storage limit: [WebKit tracking prevention](https://webkit.org/tracking-prevention/)
