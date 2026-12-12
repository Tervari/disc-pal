# Disc Pal: Roadmap

> Living document. Move items to Completed when they ship, with the date.
> Last updated: December 12, 2026

## Completed
**v0.1, December 2026**
- Installable app at tervari.github.io/disc-pal
- Four Tuscaloosa County courses preloaded; players can add and edit courses
- Layouts: add, rename, hole count, active, copy-with-notes, delete
- Hole caddie card with autosave
- Voice notes with a sorting parser and a review step; history per hole
- My bag (feeds the voice parser)
- Backup, restore and erase
- Disc Pal brand kit applied: logos, app icons, light and dark modes, Appearance setting
- Project documents (this set)

**Protect the data, December 12, 2026**
- Asks Chrome to keep notes permanently (`navigator.storage.persist()`); Settings shows whether it did
- `migrate(db)` upgrades saved data and restored backups; data is now schema v2 (adds `backup`). A copy of the old data is kept, and unreadable data is set aside instead of wiped
- Backup reminder on the home screen after 5 rounds since the last backup (or since "Later"); Settings shows the last backup date
- Parser and storage unit tests with Node's built-in runner (`node --test`); phrases in `tests/parser-phrases.json`

## Now: before real use
1. **Choose the final web address** (stay on github.io, or move to a custom domain such as `discpal.tervari.com`) *before* the first friend starts logging real rounds. Notes are tied to the address.
2. **Field test** at Ol' Colony with the first player on Android: voice accuracy, sunlight readability, one-handed use. Collect what the parser files in the wrong box.
3. **Parser misfires:** add every misfire from the field to `tests/parser-phrases.json` (mark it `known_issue` until fixed). Four are already logged: number words over twenty ("three hundred twenty feet"), "the zone"/"the eagle" read as discs, and "landed" not counted as a landing word.

## Next
- Tune the parser from field results; let players add their own disc names straight from the review sheet.
- Add courses in Shelby, Fayette and Jefferson counties (by players, or imported from OpenStreetMap, which allows reuse).
- Quick "start round" flow: pick a course, jump to hole 1, swipe between holes.
- Search and filters in history ("what did I throw on 7 last time?").

## Later (needs design decisions first)
- **Distances and GPS:** measure throw distance, distance to the basket from a saved pin location.
- **Course maps:** OpenStreetMap tiles with tee and basket pins. Needs IndexedDB and attribution.
- **Shot planning:** suggest a disc and line from the player's history and bag.
- **Sync and accounts (optional):** back up to the cloud and use multiple devices; maybe share course info with friends while keeping personal notes private. Requires a backend decision and a security review.
- **Cactus Rock:** possibly work with the owners on official layouts and hole info.

## Technical debt
| Item | When to address |
| --- | --- |
| Whole app in one `index.html` | Before maps or sync |
| localStorage (about 5 MB, can be cleared) | Before maps, GPS tracks or photos, move to IndexedDB |
| Tests cover the parser and storage only, not the views | When views get more complex, or before sync |
| Manual service worker cache version bump | Every deploy; automate if a build step is ever added |
| Disc mold list hardcoded | When the bag-learning feature lands |
| Voice sheet buttons still use 🎤 / ■ characters | Next UI pass |

## Development milestones
- **Now to field test:** build in conversation with Claude (this setup), which pushes straight to `main`.
- **Before sharing beyond the first tester, or before sync (whichever comes first):** run an independent review in Claude Code with fresh context covering architecture, security, data safety and performance. Then add tests and a staging branch.
- **Ongoing:** product and feature design in conversation; larger refactors, test suites and maintenance in Claude Code. Every session reads CLAUDE.md and updates this roadmap.
