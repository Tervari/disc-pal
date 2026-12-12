# Disc Pal: Product

> Living document. Update it when a feature ships or a product decision changes.
> Last updated: December 12, 2026

## Vision
Disc Pal is **your pocket caddie** for disc golf: a phone app that remembers how *you* play each hole. It covers which disc you throw, the line, where OB is, where to land and what to avoid, so every round builds on the last one.

## Who it's for
- **First user:** a disc golf friend in the Tuscaloosa area who already uses voice-to-text (Gemini) on his Android phone and wants a caddie notebook he can talk to.
- **Next:** a small group of local players (around 5) who each keep their own notes.
- **Devices:** Android phones in Chrome first. Desktop should work, but it's secondary.

## Core principles
1. **Personal notes, not shared course data.** Every player's notes are tailored to their own game, like a personal caddie. Five users means five separate notebooks.
2. **Voice first and hands-free.** Talking a note should be faster than typing it, between throws.
3. **Works on the course.** Courses often have weak signal. Core note-taking works offline; only voice recognition needs signal.
4. **Players keep layouts current.** Courses change their active layouts often, so players add and update layouts themselves.
5. **Respect other services' data.** UDisc's terms forbid scraping and reuse of their course data, so Disc Pal never pulls from UDisc. Course data comes from players, owners, or openly licensed sources such as OpenStreetMap.

## Current features (v0.1)
- **Courses:** preloaded with Ol' Colony, Bowers Park, Robert Cardinal (The Hangar) and Palmore Park (Tuscaloosa County). Players can add, rename or delete courses. Directions link to Google Maps.
- **Layouts per course:** add, rename, change hole count (1–36), set active, copy (carries caddie notes into a new layout when a course changes), delete.
- **Hole caddie card:** par, distance, tee/pin, go-to disc, line/shot, OB, landing zones, trouble, notes. Saves as you type.
- **Talk to your caddie:** speech to text (Chrome's built-in speech recognition). The spoken note is sorted into disc, shot, score, par, distance, OB, landing zones, trouble and notes. The player reviews it before saving and can redirect it to another hole.
- **History per hole:** every saved voice note, with date, disc, shot and score.
- **My bag:** a player's discs. The voice parser listens for these names plus about 150 popular molds.
- **Settings:** player name, appearance (Auto / Light / Dark), backup to a file, restore from backup, erase all.
- **Installable app:** add to home screen, and it works offline after the first load.

## Requirements and constraints
- No account or sign-in needed to use it.
- Notes never leave the phone unless the player exports a backup.
- The player confirms every voice note before it's saved, so nothing is filed silently.
- Touch targets at least 44px, readable in sunlight, usable with one hand.

## Planned features (detail lives in ROADMAP.md)
From the brand brief: course maps, distances, shot planning and disc selection help. Also planned: more counties (Shelby, Fayette, Jefferson) and possibly opt-in sync between devices or friends.

## Non-goals (for now)
- Scorekeeping or leaderboards (UDisc already does this well).
- Scraping or mirroring any third-party course database.
- Cartoon mascots or ball-golf imagery (see BRAND.md).

## Open questions
- **Final web address:** stay at `tervari.github.io/disc-pal` or move to a custom domain? Decide **before** real use, because notes are stored per web address.
- **Sharing:** should players ever share course info (OB lines, layouts) while keeping their personal notes private?
- **Accounts and sync:** needed for multiple devices or phone replacement beyond manual backup?
