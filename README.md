# Element Tray

A chemistry learning site for two children aged 9 to 13, used at home in sessions of about 10 minutes.

Phase 1 covers the periodic table. A child who finishes it should still know 30 starter elements weeks later, without hints.

## Status

| Checkpoint | What it delivers | Status |
|---|---|---|
| 1. Plan | Page map, data structure, wireframes, helium's exact words | Approved |
| 2. Pack 1 | Hydrogen, helium, nitrogen, oxygen and neon, working from start to finish | **Built, waiting for approval** |
| 3. All 30 starters | Packs 2 to 6, three table views, hot and cold slider | Not started |
| 4. Finish | Full parent section, sounds, full offline and accessibility checks | Not started |

The design is in [docs/checkpoint-1-plan.md](docs/checkpoint-1-plan.md).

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
6. To stop, press `Control` and `C` together in the Terminal.

This address works only on the computer that runs it. To use iPads, put the site online first.

## Put it online

Two free services share the work. **Firebase** keeps the PIN and the children's progress. **Netlify** serves the website. You set them up once, in about 40 minutes. Button names change now and then, so a label may differ slightly.

### Step 1. Create the project

1. Go to `console.firebase.google.com` and sign in with your Google account. A personal account is safer than a work one, which an employer can close.
2. Choose **Create a project**. Name it `element-tray`.
3. Look at the project ID under the name. If it is taken, pick another. You cannot change it later, and it is visible in the website's code, so never use a name.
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

### Step 8. Publish the security rules

These decide who can read and save your family's data. Run this again only if `firestore.rules` changes.

1. Sign in to Firebase from the Terminal. A browser window opens.

   ```bash
   npx firebase login
   ```

2. Connect this folder to your project. Pick it from the list, and type `default` when asked for a nickname.

   ```bash
   npx firebase use --add
   ```

3. Publish the rules.

   ```bash
   npm run deploy:rules
   ```

### Step 9. Put the website on Netlify

1. Go to `app.netlify.com`, sign in with GitHub, and choose to add a new project from an existing repository.
2. Pick this repository and the `main` branch. The build settings fill themselves in from [netlify.toml](netlify.toml).
3. Choose a project name. It becomes the web address, for example `element-tray.netlify.app`. Anyone can see it, so **never use a child's name**.
4. Add the environment variables. Choose **Import from a .env file** and paste the five lines that start with `VITE_` from `.env.local`. Do not mark them as secret: they are part of the website's code.
5. Deploy.

If the site opens but says "Firebase is not set up yet", the variables are missing. Add them in **Project configuration**, **Environment variables**, then deploy again.

From then on, every change merged into `main` goes online by itself. The free plan has 300 credits a month, and each of these uses 15.

### Step 10. Set up each device

1. Open the web address and enter the PIN. A device asks for it once.
2. On an iPad, tap **Share**, then **Add to Home Screen**. Open the site from that icon from then on. It works without internet, and the iPad is less likely to clear its saved data.
3. In **Parent**, tap each name under **Check the voice**, and listen for any that sound wrong.

## If you forget or change the PIN

No progress is lost.

1. In **Authentication**, **Users**, delete the family login.
2. Add a user again with the **same made-up address** and a **new PIN**. Copy its new User UID.
3. In **Firestore**, open `access` and note the `familyId` value.
4. Add a document whose ID is the new User UID, with the same `familyId`. Then delete the old document.

Every device asks for the new PIN within about an hour.

## Good to know

- **Metals.** Boron, silicon, germanium, arsenic, antimony, tellurium and polonium count as metalloids, following PubChem. The site says each is "almost a metal". Sources differ on this list.
- **Colours on the table.** Colour shows the family. Pale means not met yet. Bright with a mark means learned. Families follow PubChem's groups, with simpler names, and each card shows the scientists' name too. Lessons and tests keep every tile gold, because a family colour there would give answers away.
- **Unknown facts.** Elements 104 to 118, and a few very rare ones, have too little checked data. Their cards say so.
- **Spelling.** Names follow IUPAC: aluminium and caesium.
- **Sources.** Every checked fact in a lesson names its source in the content files. The full list is in [src/content/sources.ts](src/content/sources.ts).

## For whoever changes the code

| Folder | What is in it |
|---|---|
| `src/engine` | Dates, review schedule, session planning, reports |
| `src/content` | Elements, packs, lessons, facts and sources, as data |
| `src/tasks` | One folder per task type. New folders are found automatically |
| `src/data` | Firebase, saving, PIN |
| `src/text` | All interface wording |
| `src/pages`, `src/ui`, `src/art` | Screens, shared parts, illustrations |

To add a pack, add one file to `src/content/periodic-table/packs`. To add a phase, add its content beside `periodic-table` and reuse the tasks.

| Command | What it checks |
|---|---|
| `npm test` | Content, schedule, session planning, saving |
| `npm run test:rules` | Security rules, in a pretend database |
| `npm run test:e2e` | Whole sessions in a browser, two devices, offline, accessibility, screen sizes |

Stop `npm start` before running the last two, because they use the same pretend database.

## Privacy

This repository is public. Never add any of these to it:

- a child's name, photo or progress
- the family PIN, or anyone's email address
- a Firebase service account key, or any `.env` file except `.env.example`

Names and progress are stored only in the family's own database, which opens with a family PIN. The site has no ads, analytics or tracking.
