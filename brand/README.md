# Disc Pal — web app brand handoff

## Product
Disc Pal is a mobile-first disc golf caddie app. The intended experience is a pocket caddie: course and hole information, maps, distances, shot planning, disc selection and other relevant caddie information as features become available.

**Name:** Disc Pal (two words, title case).  
**Preferred tagline:** Your pocket caddie.  
**Personality:** friendly, practical, confident, outdoors-oriented, modern sports technology. Avoid cartoon characters and traditional ball-golf visuals.

## Logo concept
A tilted flying disc intersects a location pin, with one curved flight trail. The pin communicates course navigation, the disc establishes the sport and the flight trail suggests shot planning. Keep the mark flat, crisp and recognizable at small sizes. The SVGs below are hand-built web-ready interpretations of the original concept image, not an exact vector trace. The wordmark uses a bold Arial/Helvetica fallback rather than an exact custom typeface.

## Palette
| Role | Hex |
| --- | --- |
| Primary evergreen | #064B32 |
| Electric lime accent | #B5E600 |
| Warm ivory | #F8F4EA |
| Surface white | #FFFFFF |
| Body text | #122820 |
| Muted text | #587066 |
| Border | #DCE6DF |

Use evergreen for primary navigation and action buttons, ivory for warm branded backgrounds, lime sparingly for highlights, active states, map markers and progress. Use dark evergreen text on lime rather than white or lime text on white. The supporting neutral colors are recommended implementation choices, not part of the original three-color palette.

## Integration instructions for Claude
Inspect the existing web app and follow its stack and conventions; do not replace features or rewrite unrelated pages. Add the included SVGs to the normal public asset folder (e.g. public/brand/), integrate the horizontal logo into the desktop/mobile header, use the compact symbol where space is tight, and use the tile as the favicon/app icon. Use the reversed logo on sufficiently dark surfaces. Preserve aspect ratio and leave breathing room. Keep actual text readable, provide accessible branding labels on linked logos, and ensure active states also have non-color indicators. Use the design tokens below, adapting them to the existing theme system. Apply the brand consistently across screens without changing existing functionality. If the app is installable, export the app tile to the appropriate PNG manifest sizes (typically 192 and 512 px); keep SVG for scalable display. Test desktop and mobile layouts and contrast.

Example markup:
```html
<a href="/" aria-label="Disc Pal home">
  <img class="dp-logo" src="/brand/disc-pal-logo.svg" alt="Disc Pal" width="425" height="128">
</a>
<link rel="icon" type="image/svg+xml" href="/brand/disc-pal-app-icon.svg">
```

## Design tokens
```css
:root {
  --dp-evergreen: #064B32;
  --dp-lime: #B5E600;
  --dp-ivory: #F8F4EA;
  --dp-surface: #FFFFFF;
  --dp-text: #122820;
  --dp-muted: #587066;
  --dp-border: #DCE6DF;
  --dp-radius: 12px;
  --dp-font: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
}
[data-theme="dark"] {
  --dp-surface: #122820;
  --dp-text: #F8F4EA;
  --dp-muted: #A4BDB0;
  --dp-border: #355447;
}
.dp-logo { display: block; width: 168px; max-width: 100%; height: auto; }
.dp-primary-button { background: var(--dp-evergreen); color: var(--dp-ivory); border: 0; border-radius: var(--dp-radius); padding: .75rem 1rem; font: 600 1rem var(--dp-font); cursor: pointer; }
.dp-accent-button { background: var(--dp-lime); color: var(--dp-evergreen); }
.dp-primary-button:focus-visible { outline: 3px solid var(--dp-lime); outline-offset: 3px; }
```

## SVG assets (copy each block to its named file if only sharing this Markdown)
### disc-pal-logo.svg
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 425 128" role="img" aria-label="Disc Pal">
<defs><mask id="logoCut" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><rect width="128" height="128" fill="white"/><ellipse cx="70" cy="53" rx="43" ry="20" transform="rotate(-23 70 53)" fill="black"/></mask></defs>
<path d="M67 7C40 7 23 27 23 52c0 26 23 49 44 72 20-23 44-46 44-72C111 27 94 7 67 7Zm0 14a31 31 0 1 0 0 62 31 31 0 0 0 0-62Z" fill="#064B32" fill-rule="evenodd" mask="url(#logoCut)"/>
<path d="M37 56C16 66 6 76 8 83c3 12 42 11 69-4-30 10-57 10-57 2 0-6 7-15 17-25Z" fill="#B5E600"/>
<ellipse cx="70" cy="53" rx="40" ry="17" transform="rotate(-23 70 53)" fill="#064B32"/>
<ellipse cx="70" cy="50" rx="37" ry="13" transform="rotate(-23 70 50)" fill="#B5E600"/>
<text x="135" y="88" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="68" letter-spacing="-2.5" fill="#064B32">Disc Pal</text>
</svg>
```
### disc-pal-logo-dark.svg
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 425 128" role="img" aria-label="Disc Pal">
<defs><mask id="darkCut" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><rect width="128" height="128" fill="white"/><ellipse cx="70" cy="53" rx="43" ry="20" transform="rotate(-23 70 53)" fill="black"/></mask></defs>
<path d="M67 7C40 7 23 27 23 52c0 26 23 49 44 72 20-23 44-46 44-72C111 27 94 7 67 7Zm0 14a31 31 0 1 0 0 62 31 31 0 0 0 0-62Z" fill="#F8F4EA" fill-rule="evenodd" mask="url(#darkCut)"/>
<path d="M37 56C16 66 6 76 8 83c3 12 42 11 69-4-30 10-57 10-57 2 0-6 7-15 17-25Z" fill="#B5E600"/>
<ellipse cx="70" cy="53" rx="40" ry="17" transform="rotate(-23 70 53)" fill="#064B32"/>
<ellipse cx="70" cy="50" rx="37" ry="13" transform="rotate(-23 70 50)" fill="#B5E600"/>
<text x="135" y="88" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="68" letter-spacing="-2.5" fill="#F8F4EA">Disc Pal</text>
</svg>
```
### disc-pal-symbol.svg
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Disc Pal symbol">
<defs><mask id="discCut" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><rect width="128" height="128" fill="white"/><ellipse cx="70" cy="53" rx="43" ry="20" transform="rotate(-23 70 53)" fill="black"/></mask></defs>
<path d="M67 7C40 7 23 27 23 52c0 26 23 49 44 72 20-23 44-46 44-72C111 27 94 7 67 7Zm0 14a31 31 0 1 0 0 62 31 31 0 0 0 0-62Z" fill="#064B32" fill-rule="evenodd" mask="url(#discCut)"/>
<path d="M37 56C16 66 6 76 8 83c3 12 42 11 69-4-30 10-57 10-57 2 0-6 7-15 17-25Z" fill="#B5E600"/>
<ellipse cx="70" cy="53" rx="40" ry="17" transform="rotate(-23 70 53)" fill="#064B32"/>
<ellipse cx="70" cy="50" rx="37" ry="13" transform="rotate(-23 70 50)" fill="#B5E600"/>
</svg>
```
### disc-pal-app-icon.svg
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192" role="img" aria-label="Disc Pal app icon">
<rect width="192" height="192" rx="42" fill="#064B32"/><g transform="translate(32 32)">
<defs><mask id="tileCut" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><rect width="128" height="128" fill="white"/><ellipse cx="70" cy="53" rx="43" ry="20" transform="rotate(-23 70 53)" fill="black"/></mask></defs>
<path d="M67 7C40 7 23 27 23 52c0 26 23 49 44 72 20-23 44-46 44-72C111 27 94 7 67 7Zm0 14a31 31 0 1 0 0 62 31 31 0 0 0 0-62Z" fill="#F8F4EA" fill-rule="evenodd" mask="url(#tileCut)"/>
<path d="M37 56C16 66 6 76 8 83c3 12 42 11 69-4-30 10-57 10-57 2 0-6 7-15 17-25Z" fill="#B5E600"/>
<ellipse cx="70" cy="53" rx="40" ry="17" transform="rotate(-23 70 53)" fill="#064B32"/>
<ellipse cx="70" cy="50" rx="37" ry="13" transform="rotate(-23 70 50)" fill="#B5E600"/>
</g></svg>
```

