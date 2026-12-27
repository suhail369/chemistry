# Behance case study: design and plan

**Goal:** A Behance-ready case study of Element Tray on a new page of the default Figma file, then a public demo without a PIN for its link.

**Approved on:** 27 December 2026, one cover and 34 boards.

## Approaches considered

| Way | Trade-off |
|---|---|
| **Real variables, styles and components, with final screens captured from the running site as editable layers (chosen)** | Editable and true to the site. More work than pictures. |
| Flat screenshots | Quick, but nothing can be edited in Figma. |
| Every screen redrawn by hand | Fully componentised, but slow and likely to drift from the site. |

## Rules for every board

- 1400 px wide. Cover is 808 x 632. No board taller than about 2,400 px.
- Element Tray's look: felt `#0e4a42`, felt deep `#0a3832`, paper `#fdf8ec`, ink `#17261f`, gold `#ffb92e`. Solway for headlines, Atkinson Hyperlegible Next for text.
- Main thread: fun while learning, and staying engaged.
- Boards about people carry one line saying they are assumptions, not a study. No invented numbers, quotes from real people or test results.
- Say "two children at home". No real names, photos, PIN, login address, live address or family relation.
- Sample children in screens have invented names.
- Credits: "Product design and direction: Suhail Khan. Code written with Claude Code."
- Body text on boards is at least 20 px. Text contrast is at least 4.5 to 1.
- Never change the pages already in the Figma file.

## Reference, changed on 27 December 2026

The look now follows the kind of presentation used by "Syncora" on Behance: a huge wordmark, numbered chapters, hairline grids, tables, dark and light panels, device scenes and mosaics. Its author asks others not to copy layouts, so the composition is our own. Each chapter carries the element tile of its number: 1 H, 2 He, 3 Li. Boards sit edge to edge. The first list of 34 boards was regrouped into ten chapters. Small labels may go down to 15 px.

## Page sections

1. Design system: variables, text styles, components
2. Research
3. Wireframes
4. Final screens
5. Behance boards: 00 cover, then 01 to 38

## Boards

Final list: a cover and 38 boards, in ten chapters.

00 Cover · 01 Hero · 02 Overview · 03 Problem and goal · 04 Tile wall · 05 Process · 06 Empathy map · 07 Pain points · 08 Personas · 09 User stories · 10 Journey map · 11 Information architecture · 12 Session flow · 13 Three steps · 14 Memory boxes · 15 Ways to play · 16 Ten stories · 17 Fun that lasts · 18 Facts · 19 Wireframes · 20 Wireframe to final · 21 Colour · 22 Typefaces · 23 The tile · 24 Components · 25 Icons and sounds · 26 Drawings · 27 Pick and go · 28 First lesson · 29 Periodic table · 30 Three views · 31 Element card · 32 Inside the atom · 33 Pack Challenge · 34 Parent area · 35 On a phone · 36 All screens · 37 Care · 38 Thank you

## Demo

The demo is a second build of the same site, made with `npm run demo:build` into `dist-demo`.

- Vite swaps two files, `src/data/store.ts` and `src/data/pin.ts`, for the ones in `src/demo`. The code that talks to Firebase is then not in the demo at all, and `.env.local` is never read.
- It opens on "Who's playing?" with two invented children. Ravi starts the first lesson. Asha has the fifth Pack Challenge waiting and the atom workshop open.
- Progress stays in the visitor's own browser. Clearing the browser's data brings the sample back.
- There is no PIN. The parent area opens at once and says that this is a demo. Changing the PIN and locking the device are left out.
- `npm run demo` runs it on this computer at `http://localhost:5190`.

Published on 27 December 2026 at `https://element-tray-demo.web.app`, a second Firebase site with its own settings file, `firebase.demo.json`. `npm run demo:deploy` publishes it again. The address is on board 38.

## Tasks

- [x] **Capture.** Run the site against the pretend database with invented children. Save each screen as a picture and as self-contained HTML, outside the repository. Passes when every final design board has its screens and none shows a real name.
- [x] **Design system.** Variables, text styles, and components (tile, button, speaker, option card, avatar, tray label). Passes when a screenshot of each matches the site.
- [x] **Final screens.** Import the HTML into section 4. Passes when each frame matches its picture.
- [x] **Wireframes.** Grey, editable, drawn from the plan's wireframes.
- [x] **Boards.** Build 01 to 38 and the cover from the parts above.
- [x] **Check.** Screenshot every board. Look for clipped text, overlaps, missing fonts, broken pictures, and any private word.
- [x] **Demo.** Built, tested and published. A separate build with no PIN and a sample child, saving only in the visitor's browser and never contacting the family's database. Publishing waits for a yes.
