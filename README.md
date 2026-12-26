# Chemistry

A chemistry learning site for two children aged 9 to 13, used at home in sessions of about 10 minutes.

Phase 1 covers the periodic table. A child who finishes it should still know 30 starter elements weeks later, without hints.

## Status

**Checkpoint 1 of 4: the plan is written and waiting for approval.** There is no website to run yet.

| Checkpoint | What it delivers | Status |
|---|---|---|
| 1. Plan | Page map, data structure, wireframes, helium's exact words | Waiting for approval |
| 2. Pack 1 | Hydrogen, helium, nitrogen, oxygen and neon, working from start to finish | Not started |
| 3. All 30 starters | Packs 2 to 6, three table views, hot and cold slider | Not started |
| 4. Finish | Full parent section, sounds, offline use, accessibility check | Not started |

## Read the plan

[docs/checkpoint-1-plan.md](docs/checkpoint-1-plan.md)

Start with section 1, which lists the decisions needed before building starts.

## How it will work

Each session has three steps:

1. **Remember:** up to 6 quick questions about elements from earlier days.
2. **Learn:** up to 3 new elements, four short screens each.
3. **Show what you know:** 5 hands-on tasks.

Elements come back after 1, 3, 7, 16 and 35 days. A parent section shows what each child has learned and what needs help.

## Built with

React, TypeScript and Vite. Firebase provides PIN sign-in, data and hosting on its free plan.

Setup steps for running the site and connecting Firebase will be added here at Checkpoint 2, once there is something to run.

## Privacy

This repository is public. Never add any of these to it:

- a child's name, photo or progress
- the family PIN, or anyone's email address
- a Firebase service account key, or any `.env` file

Names and progress are stored only in the family's own database, which opens with a family PIN. The site has no ads, analytics or tracking.
