# Element Tray

A chemistry learning site for two children aged 9 to 13, used at home in sessions of about 10 minutes.

Phase 1 covers the periodic table. A child who finishes it should still know 30 starter elements weeks later, without hints.

## Status

| Checkpoint | What it delivers | Status |
|---|---|---|
| 1. Plan | Page map, data structure, wireframes, helium's exact words | Approved |
| 2. Pack 1 | Hydrogen, helium, nitrogen, oxygen and neon, working from start to finish | Built and live |
| 3. All 30 starters | Packs 2 to 6, three table views, hot and cold slider | Built and live |
| 4. Finish | Full parent section, sounds, full offline and accessibility checks | Built and live |

**Phase 1 is complete.** Its design is in [docs/checkpoint-1-plan.md](docs/checkpoint-1-plan.md).

**Phase 2, "Inside the atom", is built.** The approved plan is in [docs/phase-2-plan.md](docs/phase-2-plan.md). Its four packs cover what is in the nucleus, what is outside it, how electrons sit in shells, and why the families act as they do. They bring three new tasks (building an atom to order, finding the mistake in one, and filling the shells), and an atom workshop to explore. All four are live. A child sees none of it until a parent opens Phase 2 for them, under Parent, Children, Edit. Its lessons begin after the last pack of Phase 1.

**Phase 3, "Particles and states", is planned and not built.** The plan is in [docs/phase-3-plan.md](docs/phase-3-plan.md). Building waits until both children have tried the first two packs of Phase 2.

## Try it on this computer

This uses a pretend database. It needs no Firebase account and never touches real data.

**You need** Node 22.12 or newer, and Java 21 or newer (the pretend database runs on Java).

1. Install the parts. Once is enough.

   ```bash
   npm install
   ```

2. Start the site.

   ```bash
   npm start
   ```

3. Open `http://localhost:5180`. The test PIN is in [scripts/local-family.json](scripts/local-family.json). It works only here.
4. Add two children. Any names will do. Practice progress stays on this computer, in a folder called `emulator-data` that is never uploaded. Delete that folder to start again.
5. To see what comes back on later days, open **Parent**, enter the test PIN, and press **Next day** in the yellow box. That box exists only in this test version.
6. Deleting, resetting and changing the PIN are safe to try here. Each start sets the PIN back to the test PIN.
7. To stop, press `Control` and `C` together in the Terminal.

This address works only on the computer that runs it. To use iPads, put the site online first.

## The public demo

A second build of the site for showing it to other people. It has no PIN, two invented children, and no connection to the family's database. Progress stays in the visitor's own browser.

```bash
npm run demo
```

That opens it at `http://localhost:5190`. The published demo is at `https://element-tray-demo.web.app`. It is a second site in the same Firebase project, with its own settings in `firebase.demo.json`. `npm run demo:deploy` publishes it again, and never touches the family's site.

## Put it online with Firebase

You do this once. It takes about 30 minutes and stays on the free plan, so no card is needed. Button names in the Firebase console change now and then, so a label may differ slightly.

### Step 1. Create the project

1. Go to `console.firebase.google.com` and sign in with your Google account. A personal account is safer than a work one, which an employer can close.
2. Choose **Create a project**. Name it `element-tray`.
3. Look at the project ID under the name. It becomes the web address, for example `element-tray.web.app`. If it is taken, pick another. You cannot change it later, and anyone can see it, so never use a child's name.
4. Turn **Google Analytics** and **Gemini** off if you are asked, then create the project.

### Step 2. Create the database

1. In the left menu, open **Databases & Storage**, then **Firestore**. Choose **Create database**.
2. If asked, choose the **Standard** edition and leave the database ID as `(default)`.
3. For the location, choose **asia-south1 (Mumbai)**. This cannot be changed later.
4. Choose **production mode**, then create it.

### Step 3. Turn on PIN sign-in

1. In the left menu, open **Security**, then **Authentication**. Choose **Get started**.
2. Under **Sign-in method**, choose **Email/Password**. Turn on the first switch only, then save.
3. Open the **Settings** tab, then **User actions**. If you see **Enable create (sign-up)**, untick it and save. If you do not see it, or it asks you to upgrade, skip this. A stranger's login would still open nothing, because only logins on the list from step 6 can.

### Step 4. Copy the project's details

1. Click the gear beside **Project Overview**, then **Project settings**.
2. Under **Your apps**, click the web icon `</>`. Name the app `Element Tray` and register it.
3. You will see a block of code with four values you need: `apiKey`, `authDomain`, `projectId` and `appId`.
4. In this project's folder, make a copy of `.env.example` and name the copy `.env.local`.
5. Paste each value after its matching `=` sign. Leave the last line for step 5.

These four values are not secret. The PIN and the security rules protect the data.

### Step 5. Create the family login

1. In **Authentication**, open the **Users** tab and choose **Add user**.
2. For the email, make up an address that does not exist, such as `tray-` and some random letters, then `@example.com`. Nothing is ever sent to it. **Never use a name.** This address is part of the website's code, where anyone can read it.
3. For the password, type your **8-digit PIN**. Avoid birthdays, phone numbers and patterns such as 12345678.
4. Copy the made-up address into the last line of `.env.local`.
5. In the list of users, copy the **User UID** of the new user. You need it next.

### Step 6. Say which family the login opens

1. Go back to **Databases & Storage**, then **Firestore**. Choose **Start collection**. Name it `access`.
2. For the document ID, paste the **User UID** from step 5.
3. Add one field. Name: `familyId`. Type: string. Value: `family-` and some random letters.
4. Save.

### Step 7. Slow down PIN guessing

The site makes a device wait for 60 seconds after 5 wrong PINs, and Google blocks unusual activity. This step adds a stricter limit.

1. Go to `console.cloud.google.com` and choose the same project at the top.
2. Search for **Identity Toolkit API**, open it, then open **Quotas**.
3. Find the limit for signing in with a password, per minute. Lower it to 60.

If the page will not let you change it, skip this step.

### Step 8. Publish

1. Sign in to Firebase from the Terminal. A browser window opens.

   ```bash
   npx firebase login
   ```

2. Connect this folder to your project. Pick it from the list, and type `default` when asked for a nickname.

   ```bash
   npx firebase use --add
   ```

3. Publish the site and its security rules.

   ```bash
   npm run deploy
   ```

The Terminal shows the web address when it finishes. Run the last command again whenever the site changes. Merging into `main` does not publish anything by itself.

### Step 9. Set up each device

1. Open the web address and enter the PIN. A device asks for it once.
2. On an iPad, tap **Share**, then **Add to Home Screen**. Open the site from that icon from then on. It works without internet, and the iPad is less likely to clear its saved data.
3. In **Parent**, open **Data**. Under **Voice on this device**, tap a voice to hear it, and choose a speed. The choice stays on this device, because every device has different voices.
4. Tap each name under **Check the voice**, and listen for any that sound wrong.

## The parent section

It asks for the PIN every time, and locks after 5 minutes without a touch.

| Page | What it is for |
|---|---|
| Overview | One card per child, with one sentence on what to do next |
| A child's page | Whether it is sticking, progress, what needs help, questions to ask out loud, and every session |
| Children | Add, edit, hide or delete a child. Set sounds, reading aloud, new elements a day, and the starting point |
| Data | Download, restore or reset one child. Change the PIN, lock the device, choose and check its voice |

- **Is it sticking?** counts only first answers about elements not seen for 16 days or more. It shows a number after 20 of them, so expect to wait some weeks.
- **Starting point.** "Try each pack first" is for a child who already knows some elements. What they get right skips the lesson. All five right opens the next pack. At the first pack with a miss, lessons start.
- **Deleting, resetting, restoring and changing the PIN** need the internet and the PIN again. The security rules check this too, so the site alone cannot skip it.
- **A copy** is a file with one child's name and progress. Keep it private, and never add it to this repository.

## If you change the PIN

Open **Parent**, **Data**, then **Change the PIN**. Every device asks for the new PIN within about an hour.

## If you forget the PIN

No progress is lost.

1. In **Authentication**, **Users**, delete the family login.
2. Add a user again with the **same made-up address** and a **new PIN**. Copy its new User UID.
3. In **Firestore**, open `access` and note the `familyId` value.
4. Add a document whose ID is the new User UID, with the same `familyId`. Then delete the old document.

Every device asks for the new PIN within about an hour.

## Good to know

- **Metals.** Boron, silicon, germanium, arsenic, antimony, tellurium and polonium count as metalloids, following PubChem. The site says each is "almost a metal". Sources differ on this list.
- **Colours on the table.** Colour shows the family. Pale means not met yet. Bright with a mark means learned. Families follow PubChem's groups, with simpler names, and each card shows the scientists' name too. Lessons and tests keep every tile gold, because a family colour there would give answers away.
- **Hot and cold slider.** Melting and boiling points come from PubChem, at normal pressure. The slider moves evenly between familiar places, so the degrees do not: otherwise freezer, room and oven would sit on one spot.
- **Odd ones on the slider.** Helium never freezes, and carbon and arsenic go straight from solid to gas. PubChem lists melting points for these three, but at normal pressure none of them melts from a solid, so the site leaves those numbers out.
- **Where the temperature sources differ.** Sources put the boiling points of radium and americium more than 300 °C apart, so the site says "Nobody knows yet" above their melting points. PubChem has no boiling point for protactinium, berkelium, californium or einsteinium, and those are treated the same way. Smaller differences follow PubChem: lithium, gallium, tungsten and neptunium (boiling), and selenium, thorium and berkelium (melting). No sentence on the slider depends on any of these numbers.
- **Unknown facts.** Elements 104 to 118, and a few very rare ones, have too little checked data. Their cards say so.
- **Spelling.** Names follow IUPAC: aluminium, caesium and sulfur.
- **Memory clues.** Every element has one short trick for its symbol. It shows with the symbol, on the element's card, and after a missed symbol. It is never tested. To change one, edit `clue` in the pack file.
- **Sources.** Every checked fact in a lesson names its source in the content files. The full list is in [src/content/sources.ts](src/content/sources.ts).

## For whoever changes the code

| Folder | What is in it |
|---|---|
| `src/engine` | Dates, review schedule, session planning, reports |
| `src/content` | Elements, packs, lessons, facts and sources, as data |
| `src/tasks` | One folder per task type. New folders are found automatically |
| `src/data` | Firebase, saving, PIN, deleting, copies |
| `src/text` | All interface wording |
| `src/pages`, `src/ui`, `src/art` | Screens, shared parts, illustrations |

To add a pack, add one file to `src/content/periodic-table/packs`, and its drawings and Pack Challenge picture to `src/art`. The tests name anything that is missing. To add a phase, add its content beside `periodic-table` and reuse the tasks. Add its name to `LATER_PHASES` in `src/data/records.ts` and to `firestore.rules`, and the start of its item names to `PHASE_OF` in `src/engine/schedule.ts`. The session, Home and parent pages then use the packs of every phase that is open for that child. Phase 2 is the example to follow: its packs are in `src/content/inside-the-atom/packs`, its lesson is `src/ui/AtomLesson.tsx`, and its questions are made in `src/tasks/atom.ts`. A phase that teaches in a new way needs its own lesson and pages.

| Command | What it checks |
|---|---|
| `npm test` | Content, schedule, session planning, saving, reports, copies |
| `npm run test:rules` | Security rules, in a pretend database |
| `npm run test:e2e` | Whole sessions and the parent section in a browser, two devices, offline, accessibility, screen sizes |

Stop `npm start` before running the last two, because they use the same pretend database.

## Privacy

This repository is public. Never add any of these to it:

- a child's name, photo or progress, or a downloaded copy of a child's data
- the family PIN, or anyone's email address
- a Firebase service account key, or any `.env` file except `.env.example`

Names and progress are stored only in the family's own database, which opens with a family PIN. The site has no ads, analytics or tracking.
