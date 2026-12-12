# Disc Pal: Brand and UI standards

> How the brand is applied in the app. The original brand handoff is kept unchanged in `brand/README.md`.
> Last updated: December 12, 2026

## Identity
- **Name:** Disc Pal (two words, title case)
- **Tagline:** Your pocket caddie.
- **Spelling:** always "caddie" in the interface (not "caddy").
- **Personality:** friendly, practical, confident, outdoors-oriented, modern sports tech.
- **Avoid:** cartoon characters, mascots and ball-golf imagery.

## Logo assets (`brand/`)
| File | Use |
| --- | --- |
| `disc-pal-logo.svg` | Horizontal logo, home header on light surfaces |
| `disc-pal-logo-dark.svg` | Reversed horizontal logo, home header on dark surfaces |
| `disc-pal-symbol.svg` | Compact mark next to page titles (light mode) |
| `disc-pal-app-icon.svg` | App tile: favicon, and the compact mark in dark mode (the symbol's evergreen pin disappears on dark backgrounds) |
| `disc-pal-app-icon-maskable.svg` | Square-cornered tile for Android adaptive icons |

Rules: use the supplied files, never redraw them. Keep the aspect ratio and leave breathing room. Logos that link home get `aria-label="Disc Pal home"`.

## Palette
| Token | Hex | Role |
| --- | --- | --- |
| `--dp-evergreen` | #064B32 | Primary buttons, course rows, toasts |
| `--dp-lime` | #B5E600 | Highlights only: mic button, counts, scores, active and noted markers, focus ring |
| `--dp-ivory` | #F8F4EA | Light background; text on evergreen |
| Surface | #FFFFFF / dark #122820 | Header, cards |
| Body text | #122820 / dark #F8F4EA | |
| Muted text | #587066 / dark #A4BDB0 | |
| Border | #DCE6DF / dark #355447 | |

Rules: lime always carries **dark evergreen text**, never white. Never put lime text on white. In dark mode lime may be used as text on #122820 (contrast 10.6:1).

### Field colors (hole card)
| Field | Light | Dark |
| --- | --- | --- |
| OB | #B3261E | #FF8A7E |
| Landing zones | #7A5C00 | #F2D16B |
| Trouble | #1D5C93 | #86C5F0 |

Each field also has a text label, so color is never the only signal.

## Themes
- **Light (default):** ivory background, white cards, evergreen actions.
- **Dark:** background #0B1D16, surfaces #122820, ivory text.
- **Mode:** follows the phone (`prefers-color-scheme`) unless the player picks Light or Dark in Settings.
- **Pine tree line:** a decorative pine silhouette along the bottom of the screen, subtle in both themes, for the wooded-course feel.

## Typography
- **Font:** Inter (400–800), with the system UI font as fallback.
- **Home tagline:** 26px (32px on desktop), weight 800, tight tracking.
- **Page titles:** 19px, weight 700. Body: 16px. Labels: 13px, weight 600. Never smaller than 12px.
- **Inputs:** always 16px, so Android doesn't zoom in on focus.

## UI standards
- **Touch:** targets at least 44px. Main actions are 50–64px tall.
- **Focus:** 3px lime ring with a thin evergreen outline, visible on both themes.
- **Not color alone:** active layout shows an "Active" pill; holes with notes show a ✓ badge plus a lime edge; selected appearance shows a ✓.
- **Contrast:** all text pairs meet WCAG AA (4.5:1) or better. Lowest is muted text on ivory at 4.87:1. Recheck when adding colors.
- **Icons:** simple line icons drawn in the code (back, bag, gear, mic). No emoji in the main navigation.
- **Layout:** one column, max 680px wide, centered on desktop. Bottom sheets for forms and confirmations.
- **Tone of copy:** short, plain and friendly. Talk like a caddie ("Talk to your caddie", "Here's what I heard").

## Checklist for new screens
- [ ] Uses the color tokens (no new hex values without adding them here)
- [ ] Looks right at 390px and desktop width, in light and dark
- [ ] Touch targets 44px or larger; inputs 16px
- [ ] State shown by more than color
- [ ] User text passes through `esc()`
