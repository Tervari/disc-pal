# Disc Pal

A personal disc golf caddy notebook by Tervari. Each player keeps their own notes on their own phone: go-to disc, line, OB, landing zones and trouble for every hole, plus a history of what they threw.

## Features
- **Talk to your caddy:** tap the mic and say something like "Hole 4, threw my Buzzz on a hyzer, OB left past the creek, land short right of the basket." The app sorts it into disc, shot, OB, landing zones, trouble, score, par and distance. You check it, then save.
- **Courses preloaded:** Ol' Colony, Bowers Park, Robert Cardinal (The Hangar), Palmore Park. You can add more.
- **Layouts:** add the layout that's in now. When the course changes it, use Copy to carry your notes into a new layout and fix only the holes that changed.
- **My bag:** the discs you add are the names the caddy listens for, along with a list of popular molds.
- **Works offline:** you can install it to your home screen. Notes stay on the phone. Use Settings → Save backup file to back them up or move them.

## Deploy on GitHub Pages
1. Create a new repo under the Tervari account (for example `disc-pal`) and upload all the files in this folder.
2. Go to Settings → Pages → Source: Deploy from a branch → `main` / root → Save.
3. Open `https://tervari.github.io/disc-pal/` in Chrome on Android. Tap ⋮ → Add to Home screen (or Install app).

Voice needs HTTPS (GitHub Pages provides it) and cell signal, because Chrome's speech recognition runs online. With no signal, type the note or use the keyboard's mic.

## Files
- `index.html`: the whole app (no build step)
- `manifest.json`, `icon*.png`, `icon.svg`: lets you install it to the home screen
- `sw.js`: offline cache
