# Build plan: Pack 1

What gets built for Checkpoint 2, in order. The design is in [checkpoint-1-plan.md](checkpoint-1-plan.md).

**Goal:** a child can learn hydrogen, helium, nitrogen, oxygen and neon from start to finish, with progress saved in Firebase behind one family PIN.

**Shape of the code**

| Folder | Job | Knows about |
|---|---|---|
| `src/engine` | Dates, review schedule, session planning, reports. No screen code. | Nothing else |
| `src/content` | Elements, packs, lessons, facts and sources, as data | Nothing else |
| `src/tasks/<type>` | One folder per task type: how to make it, how it looks | Generic items, not elements |
| `src/data` | Firebase, saving, PIN | Engine types |
| `src/text` | All interface wording | Nothing else |
| `src/pages`, `src/ui`, `src/art` | Screens, shared parts, illustrations | Everything above |

**Rules that apply everywhere**

- No child-facing sentence is longer than 10 words.
- Sessions are the diary. Progress is always worked out from sessions.
- No names, emails or real PINs in the repository.
- Lesson and task targets are at least 64 px. Table tiles are at least 44 px.
- Nothing from later packs or phases is shown or stubbed.

**Order**

1. Element data for all 118, checked against PubChem and IUPAC. Tests: count, unique, complete.
2. Engine: calendar, schedule, planner, report. Tests use a fake clock.
3. Pack 1 content and task makers. Tests: one right answer, taught elements only, word count.
4. Firebase: PIN entry, saving after every answer, security rules. Tests run in the emulator.
5. Look and feel, illustrations, table.
6. Children's screens: who's playing, session, challenge, cards.
7. Parent overview behind the PIN.
8. Browser tests: whole session, switching child, two devices, offline finish, accessibility scan.

**Situations most likely to go wrong, each with its own test**

- The tab closes halfway through a lesson.
- A child is switched in the middle of a session.
- The same element is reviewed on two devices on one day.
- A session runs past midnight.
- Only one or two elements have been taught, so few wrong options exist.
