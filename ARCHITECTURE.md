# Disc Pal: Architecture

> Living document. Add to the decision log whenever a significant technical choice is made or reversed.
> Last updated: December 12, 2026

## Summary
A static, installable web app (PWA) with no backend and no build step. Hosted on GitHub Pages from `Tervari/disc-pal`, branch `main`, at https://tervari.github.io/disc-pal/. Pushing to `main` deploys live within about a minute.

## Stack
| Layer | Choice |
| --- | --- |
| UI | Vanilla HTML, CSS and JavaScript in one file (`index.html`) |
| Routing | Hash routes: `#/`, `#/c/:course`, `#/l/:course/:layout`, `#/h/:course/:layout/:hole`, `#/bag`, `#/settings` |
| State | One in-memory object `db`, saved to `localStorage` |
| Offline | `sw.js` service worker, network-first with cache fallback |
| Voice | Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`), `en-US` |
| Install | `manifest.json` plus PNG icons from the brand app tile |
| Hosting | GitHub Pages (HTTPS, which the microphone and service worker require) |
| Font | Inter from Google Fonts, with system font fallback |

## File map
```
index.html              Entire app: styles, markup shell, script
sw.js                   Offline cache (bump CACHE on every deploy)
manifest.json           Install metadata and icons
icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png
brand/                  Logos, symbol, app tile SVGs, theme tokens, original brand handoff
PRODUCT.md  ARCHITECTURE.md  BRAND.md  ROADMAP.md  CLAUDE.md  README.md
```

## Inside index.html
- **Storage:** `KEY = 'discpal.v1'`. `load()` and `save()` wrap localStorage in try/catch. Edits save after a 400 ms pause, and everything saves when the app goes to the background.
- **Rendering:** each view function (`viewHome`, `viewCourse`, `viewLayout`, `viewHole`, `viewBag`, `viewSettings`) builds HTML strings. Every user-supplied value passes through `esc()`.
- **Actions:** one click listener sends `[data-act]` elements to the `ACT` map. Bottom sheets come from `openSheet()` and `form()`.
- **Voice pipeline:** `startListening()` (one utterance per tap; "Add more" appends) → `review()` → `parse()` → editable review sheet → save appends to hole fields and adds a history entry.
- **Parser (`parse`)** is rule-based, with no AI and no network:
  - **Numbers:** number words become digits (`digitize`), then the hole, par and feet are read out.
  - **Disc:** `findDisc` matches the first disc mentioned from the bag plus the `MOLDS` list. Repeated letters are collapsed, so "buzz" finds Buzzz. Discs named after common words (Zone, Eagle, Truth…) only match after a cue word such as "threw" or "my".
  - **Shot and score:** `findShot` and `findResult` match keyword lists.
  - **Sorting into fields:** `splitClauses` breaks the note before cue words, because Android transcripts often have no punctuation. Each piece then goes to OB, landing zones, trouble or notes by keyword.
- **Theme:** CSS custom properties. Light is the default; dark comes from `prefers-color-scheme` or `data-theme` on `<html>` (`db.theme`).

## Data schema (`discpal.v1`)
```js
{
  v: 1,
  player: "",                      // display name
  theme: "auto" | "light" | "dark",
  bag: [{ name, note }],
  courses: [{
    id, name, area, q,             // q = Google Maps search text
    layouts: [{
      id, name, active, updated,   // updated = ms timestamp
      holes: [{
        n, par, dist, pos, disc, line, ob, landing, hazards, notes,  // strings
        log: [{ t, text, disc, shot, result }]                        // t = ms timestamp
      }]
    }]
  }]
}
```

## Decision log
| Date | Decision | Why |
| --- | --- | --- |
| Dec 2026 | Don't use UDisc data | UDisc's terms forbid scraping, automated access and reuse of their content, and they offer no public API. |
| Dec 2026 | Players manage layouts in the app | Layouts change often; players at the course know the current one. "Copy layout" keeps notes when a course changes. |
| Dec 2026 | Per-device personal notes, no backend | Each player's notes are personal. No accounts means nothing to secure, no costs and works offline. |
| Dec 2026 | Static PWA on GitHub Pages | Same setup as crew-hub: free, HTTPS and simple deploys by pushing. |
| Dec 2026 | Vanilla JS, single file, no build | Small app, fast to change from any environment, no dependency upkeep. |
| Dec 2026 | Web Speech API for voice | Built into Chrome on Android, which both target users use. Free. Needs signal. |
| Dec 2026 | Rule-based parser, review before save | Predictable and offline. The player always confirms, so parser mistakes are cheap. |
| Dec 2026 | Network-first service worker | Updates show up right away when online; the cached copy is the offline fallback. |
| Dec 2026 | Light/dark from brand tokens, auto by default | Brand kit defines both; outdoor use favors light, night or wooded use favors dark. |

## Known limits and review items
1. **Notes are tied to the web address.** localStorage belongs to one exact address. Moving to a custom domain later strands existing notes unless players export and import. **Decide the final address before real use.**
2. **No schema migration yet.** `v: 1` is stored but nothing upgrades it. Add `migrate(db)` before the first schema change.
3. **localStorage limits.** About 5 MB, synchronous, and the browser can clear it. Fine for text. Move to IndexedDB before adding maps, GPS tracks or photos. Call `navigator.storage.persist()`.
4. **Single-file growth.** About 480 lines now. Split into ES modules (still no build step) when adding maps or sync.
5. **Voice needs signal.** Chrome's recognition runs online. The fallback is typing or the keyboard mic.
6. **Inter isn't cached offline.** The service worker skips other sites' files, so offline use falls back to the system font. That's acceptable.
7. **No automated tests.** The parser should get unit tests first (Node's built-in test runner, no dependencies).

## Security notes
- No backend, no accounts, no secrets in the repo (the repo is public).
- All user text reaches the page through `esc()`. Keep it that way, and never insert user text into HTML without it.
- Imported backups are checked for a `courses` array, and the player confirms before replacing data.
- Adding sync means adding sign-in and per-user access rules (for example Supabase row-level security). Review that before building it.
