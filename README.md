# Disc Pal

**Your pocket caddie.**

A personal disc golf caddie notebook by Tervari. Each player keeps their own notes on their own phone: go-to disc, line, OB, landing zones and trouble for every hole, plus a history of what they threw.

## Features
- **Talk to your caddie:** tap the mic and say something like "Hole 4, threw my Buzzz on a hyzer, OB left past the creek, land short right of the basket." The app sorts it into disc, shot, OB, landing zones, trouble, score, par and distance. You check it, then save.
- **Courses preloaded:** Ol' Colony, Bowers Park, Robert Cardinal (The Hangar), Palmore Park. You can add more.
- **Layouts:** add the layout that's in now. When the course changes it, use Copy to carry your notes into a new layout and fix only the holes that changed.
- **My bag:** the discs you add are the names Disc Pal listens for, along with a list of popular molds.
- **Works offline:** you can install it to your home screen. Notes stay on the phone. Use Settings → Save backup file to back them up or move them.

## Deploy on GitHub Pages
1. Create a new repo under the Tervari account (for example `disc-pal`) and upload all the files in this folder.
2. Go to Settings → Pages → Source: Deploy from a branch → `main` / root → Save.
3. Open `https://tervari.github.io/disc-pal/` in Chrome on Android. Tap ⋮ → Add to Home screen (or Install app).

Voice needs HTTPS (GitHub Pages provides it) and cell signal, because Chrome's speech recognition runs online. With no signal, type the note or use the keyboard's mic.

## Brand
Logos, app icon and design tokens live in `brand/` (see `brand/README.md` for the brand guide). The app follows the phone's light or dark mode, or the Appearance setting in Settings.

## Files
- `index.html`: the whole app (no build step)
- `brand/`: Disc Pal logos, symbol, app tile and theme tokens
- `manifest.json`, `icon-*.png`, `apple-touch-icon.png`: lets you install it to the home screen
- `sw.js`: offline cache

## Project documents
- [PRODUCT.md](PRODUCT.md): vision, users, features, open questions
- [ARCHITECTURE.md](ARCHITECTURE.md): stack, data schema, decision log, known limits
- [BRAND.md](BRAND.md): logos, colors, type, UI standards
- [ROADMAP.md](ROADMAP.md): done, now, next, technical debt
- [CLAUDE.md](CLAUDE.md): working rules for Claude and Claude Code
