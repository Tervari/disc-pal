# CLAUDE.md: Disc Pal

Disc Pal ("Your pocket caddie.") is a static, installable disc golf note-taking web app. Read these before changing anything significant:
- `PRODUCT.md`: what we're building and why, plus non-goals
- `ARCHITECTURE.md`: stack, data schema, decision log, known limits
- `BRAND.md`: tokens, logo use, UI standards and checklist
- `ROADMAP.md`: priorities and technical debt

## Ground rules
- **Pushing to `main` deploys live** to https://tervari.github.io/disc-pal/ through GitHub Pages. Test before pushing.
- **Never break saved data.** The storage key is `discpal.v1`. Don't rename it. To change the shape of saved data, bump `SCHEMA` and add a step to `STEPS` so `migrate(db)` upgrades old data (and old backups). Real players' notes live only on their phones.
- **No UDisc data.** Their terms forbid scraping and reuse. Course data comes from players, owners or openly licensed sources (OpenStreetMap, with attribution).
- **No build step and no dependencies** without discussing it first. Plain HTML, CSS and JavaScript.
- **Keep features working.** Brand or UI work must not change behavior unless asked.

## Code conventions
- **The app is all in `index.html`** for now. Keep the sections in order: storage → disc names → voice parsing → speech → sheets/forms → views → voice sheet → actions → router. Keep the `/* ---------- name ---------- */` markers: the tests load code by them.
- **Views** return HTML strings. **Every user-supplied value goes through `esc()`.**
- **Clicks** use `data-act="name"` plus an entry in the `ACT` map. Don't add per-element listeners except for inputs.
- **After changing data:** call `touch(layout)` for hole/layout edits (saves after a pause), `touch(layout, true)` or `save()` for immediate saves.
- **Styling:** use the CSS custom properties (`--bg`, `--card`, `--primary`, `--dp-lime`, `--ob`, …). Add new colors to both light and dark blocks and to BRAND.md. Lime always carries evergreen text.
- **Accessibility:** touch targets 44px or larger, inputs 16px, state shown by more than color, `aria-label` on icon buttons.
- **Interface wording:** always "caddie", never "caddy". Short, plain, friendly copy.

## Every deploy
1. Bump `CACHE` in `sw.js` (`disc-pal-vN`) and add any new files to `FILES`.
2. Check the JavaScript parses: `node -e "new Function(require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0])"`
3. Check at 390×844 and at desktop width, in light and dark. Walk through: add layout → open hole → voice note (typed) → review → save.
4. Run the tests: `node --test` (no install needed). If the parser changed, add phrases to `tests/parser-phrases.json`. If the saved data shape changed, bump `SCHEMA`, add a `STEPS` entry and a test in `tests/storage.test.js`.
5. Commit with a clear message as `Tervari <Tervari@users.noreply.github.com>`, then push `main`.
6. Update `ROADMAP.md` (and the other documents if a decision changed).

## Target environment
Android phones in Chrome (primary), on courses with weak signal. Voice uses Chrome's speech recognition, which needs signal and HTTPS. Everything else must work offline.
