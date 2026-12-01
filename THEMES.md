# Themes

The visual themes proposed for Weather Starter, their build status, and the design decisions made while building them. For how to add a theme in code, see [docs/frontend.md](docs/frontend.md#themes-frontendsrctheme).

## Status

| # | Theme | Group | Status | Theme id |
|---|---|---|---|---|
| 1 | Overcast Glass | Dark | Covered by **Apple** (the original design, saved unchanged) | `apple` |
| 2 | Monsoon Night | Dark | Built | `monsoon` |
| 3 | Condition-Reactive Sky | Dark | Built as **Reactive Sky** | `sky` |
| 4 | Mission Control | Dark | Built | `mission` |
| 5 | Neon Storm | Dark | Not built | |
| 6 | Tropical Daybreak | Light | Not built | |
| 7 | Swiss Meteorology | Light | Not built | |
| 8 | Editorial Almanac | Light | Not built | |
| 9 | Nautical Chart | Light | Not built | |
| 10 | Garden City | Light | Not built | |
| 11 | Soft Clay | Light | Not built | |
| 12 | Minimal Mono | Light | Not built | |
| 13 | Heat Index | Purpose-led | Not built | |
| 14 | Brutalist Bulletin | Purpose-led | Not built | |
| 15 | Clear View (accessible) | Purpose-led | Not built | |
| 16 | Kid's Weather Book | Purpose-led | Not built | |

"Next theme" means the first row marked *Not built*. #1 wasn't built separately: it would have been a near-duplicate of Apple, so Monsoon Night became the first new theme.

Each theme names a OneMap basemap. OneMap offers four styles (Default, Night, Grey and Original), so the map can match a theme without changing provider.

---

## Dark

### 1. Overcast Glass (today's look, refined)
The current frosted look on a slate-blue sky, tightened up.
- **Color:** slate-blue gradient (#6f8aa8 → #3c5066), white text at 55–95% opacity, amber for "fair".
- **Type:** system sans (SF/Inter), light weight for large numbers.
- **Cards:** frosted panels (`bg-white/8`, backdrop blur), 16px corners, faint white borders.
- **Density:** medium. **Map:** Night.

### 2. Monsoon Night
Deep, moody blues for a city after the rain, built for evening use.
- **Color:** ink navy #0b1622 to teal #0f3a46, cyan accent #5ee1f0, coral warnings.
- **Type:** Inter; tabular numbers for all readings.
- **Cards:** near-opaque navy panels, cyan top border on the selected card, soft inner glow.
- **Density:** medium. **Map:** Night.

### 3. Condition-Reactive Sky
The whole background changes with the selected location's weather and time of day, like Apple Weather.
- **Color:** five gradients: Fair-day blue, Cloudy grey, Thundery deep violet, Showers blue-grey, Night indigo. Accents follow each one.
- **Type:** SF/Inter; a very thin, very large temperature in the main view.
- **Cards:** glass whose tint shifts with the background; a 500ms cross-fade between gradients.
- **Density:** medium. **Map:** Night after dark, Default by day.

### 4. Mission Control
A dense, monospaced operations-console view of live station data.
- **Color:** near-black #07090b, green #39ff88 for live values, amber for warnings, red for alerts.
- **Type:** JetBrains Mono or IBM Plex Mono, all-caps labels, tabular numbers.
- **Cards:** hairline 1px borders, square corners, a corner "timestamp" chip; no blur.
- **Density:** high. Many small tiles and sparkline-ready rows. **Map:** Night with a faint grid overlay.

### 5. Neon Storm
Synthwave thunderstorm: dark purple skies with electric accents.
- **Color:** #120b24 → #2a0f45, magenta #ff3ea5 and cyan #22d3ee glows, a lightning-yellow highlight.
- **Type:** Space Grotesk for headings, Inter for body.
- **Cards:** dark glass with a 1px gradient border and a glow on hover and selection.
- **Density:** medium-low. **Map:** Night, hue-shifted toward purple with a CSS filter.

## Light

### 6. Tropical Daybreak
Warm, optimistic sunrise colours suited to a Singapore morning.
- **Color:** peach #ffd9b8 → coral #ff9a8b → soft sky #a8d8ff, dark slate text, mango accent.
- **Type:** DM Sans; rounded, friendly numbers.
- **Cards:** white at 70% opacity, 20px corners, warm soft shadows.
- **Density:** low. **Map:** Default.

### 7. Swiss Meteorology
A strict grid and type-led design, like a printed met-office chart.
- **Color:** white #fafafa, black text, a single red accent #e30613; greys for secondary text.
- **Type:** Helvetica Neue or Inter Tight, a large bold temperature, small all-caps labels.
- **Cards:** no backgrounds, just 1px rules; square corners; aligned to a 12-column grid.
- **Density:** medium-high. **Map:** Grey.

### 8. Editorial Almanac
The newspaper weather page: serif headlines, columns and a little old-world charm.
- **Color:** newsprint #f4efe6, ink #1d1b18, muted red and indigo accents.
- **Type:** Fraunces or Source Serif for headings and large numbers, Inter for data.
- **Cards:** column dividers instead of boxes, a drop-cap on the forecast summary.
- **Density:** medium. **Map:** Grey with a sepia tint.

### 9. Nautical Chart
A sea-chart look that nods to Singapore's port and islands.
- **Color:** chart cream #f3ecd9, navy ink #1c2e4a, depth blues, signal-orange markers.
- **Type:** IBM Plex Serif headings, Plex Sans data; coordinates in Plex Mono.
- **Cards:** thin double-rule borders, square corners, small compass-rose details; wind becomes the hero tile.
- **Density:** medium. **Map:** Original or Grey.

### 10. Garden City
Lush, calm greens inspired by Singapore's parks.
- **Color:** deep leaf #1f3d2b, moss #4f7a4a, cream #f5f1e6 surfaces, hibiscus pink accent.
- **Type:** Nunito Sans; soft, rounded numbers.
- **Cards:** cream cards on a green background, 24px corners, gentle shadows.
- **Density:** low-medium. **Map:** Default.

### 11. Soft Clay
Pastel, raised "clay" surfaces for a calm, tactile feel.
- **Color:** lilac-grey #e9e7f2 base, pastel accents (sky, mint, butter) per metric.
- **Type:** Poppins or Nunito, medium weight.
- **Cards:** a double light/dark shadow for a raised look, 28px corners, pressed-in look when selected.
- **Density:** low. Larger tiles, fewer per row. **Map:** Grey, lightened.

### 12. Minimal Mono
Greyscale only, lots of whitespace; the data is the decoration.
- **Color:** white and black with five greys; colour only for alerts (PSI or UV high).
- **Type:** Inter with an ultra-light temperature and medium labels.
- **Cards:** no borders, separated by spacing; flat, square corners.
- **Density:** low. **Map:** Grey.

## Purpose-led

### 13. Heat Index
Colour shows the reading: every value is tinted along a cool-to-hot scale.
- **Color:** neutral charcoal #16181c base. A blue → teal → yellow → orange → red scale applied to temperature, UV and PSI values and pin labels.
- **Type:** Inter with heavy tabular numbers.
- **Cards:** dark solid tiles with a 4px left bar in the reading's colour.
- **Density:** medium-high. **Map:** Night, with pin bubbles filled by temperature.

### 14. Brutalist Bulletin
Loud, raw and high-contrast, with huge numbers and no polish.
- **Color:** hazard yellow #ffe600 and black, plus pure white panels.
- **Type:** Archivo Black or Space Grotesk Bold, oversized temperature, uppercase everything.
- **Cards:** 3px black borders, hard offset shadows (6px 6px 0 black), square corners.
- **Density:** medium. **Map:** Grey with high contrast.

### 15. Clear View (accessible)
Built to WCAG AAA: large type and solid surfaces for low vision and bright sunlight.
- **Color:** solid navy #0a1f44 on white, or the reverse; text contrast ≥7:1; colour never the only cue.
- **Type:** Atkinson Hyperlegible, 18px base, bold labels.
- **Cards:** opaque, 2px borders, thick focus rings, extra-large tap targets.
- **Density:** low. **Map:** Default, with bigger pin labels.

### 16. Kid's Weather Book
Playful and illustrated, with chunky shapes and bright primaries.
- **Color:** sky blue #4cc9f0, sunshine #ffd60a, grass #80ed99, tomato #ef476f on a cream background.
- **Type:** Baloo 2 or Fredoka, rounded and bold.
- **Cards:** thick rounded borders (24px+), sticker-style shadows, slight tilt when selected.
- **Density:** low. **Map:** Default, with emoji-style pin glyphs.

---

## Design considerations

### Constraints for every theme
- A theme changes only how the app looks. The data, map behaviour, add-location flow, refresh behaviour and backend API stay the same.
- **Apple must keep looking exactly like the original design.** After Monsoon Night was added, a full-page screenshot of Apple still differed from the original by 0 pixels. New hooks must carry no styles under Apple.

### How theming is wired
- **CSS variables per theme:** each theme is a `[data-theme='<id>']` block in `frontend/src/index.css`. The registry in `frontend/src/theme/themes.ts` holds each theme's label, description, swatch and basemap.
- **Tokens without rewriting components:** the original plan was to replace hard-coded classes like `bg-white/[0.08]` with tokens. Instead, Tailwind's `white` and `black` were remapped to `rgb(var(--color-ink) / <alpha>)` and `rgb(var(--color-shade) / <alpha>)`, and `font-sans` to `var(--font-sans)`. Existing classes such as `text-white/70` now mean "ink at 70%" and stay correct for every theme.
- **Hook classes for surfaces that need more than colour:**
  - The hooks are `theme-card`, `theme-card--selected`, `theme-sidebar`, `theme-alert`, `theme-hero-title`, `theme-hero-temp` and `theme-reading` (a live value on a tile or sidebar card).
  - Tiles also carry `data-stamp` (the observation time), which a theme can show with `content: attr(data-stamp)`.
  - They're plain markers on components. Themes style them with two-part selectors such as `[data-theme='monsoon'] .theme-card`, which outrank the single Tailwind utility on the same element.
- **No flash of the wrong theme:** an inline script in `index.html` applies the saved theme (localStorage key `weather-starter:theme`) before first paint. `:root` carries Apple's values as the fallback.
- **The map follows the theme:** pin colours (`--pin-*`) and controls (`--map-*`) are theme variables, and each theme names its OneMap basemap. The tile layer is keyed by URL, so switching basemaps swaps the tiles and attribution cleanly. OneMap was chosen because it needs no key and covers Singapore; CARTO now requires a key.

### Fonts
- Themes 4 and 7–16 need web fonts (Google Fonts or self-hosted). Themes 1–3, 5 and 6 can run on system fonts.
- Built themes so far use system fonts only. Monsoon Night lists Inter first but downloads nothing. Mission Control lists JetBrains Mono and IBM Plex Mono first, then falls back to the system monospace font (SF Mono or Menlo on macOS).

### Notes per built theme
- **Monsoon Night:** near-opaque panels replace frosted glass. The selected card's cyan top edge is drawn with an inset shadow so the border width (and layout) doesn't change. The add-location error box is coral and focus rings are cyan. Readings use fixed-width numbers.
- **Reactive Sky:**
  - **Picking a sky:** `skyMood.ts` maps the condition text to a sky. Thunder, then showers or rain, win at any hour. Night (Singapore time before 07:00 or from 19:00, or a "(Night)" condition) wins over cloudy and fair. Anything else is cloudy or fair.
  - **Cross-fade:** CSS can't animate between gradients, so `SkyBackdrop` stacks one layer per sky and fades opacity over 500ms. Card tints use the same 500ms. Both switch instantly when reduced motion is on.
  - **Map:** `daytimeMap` gives OneMap Default from 07:00 to 19:00 and Night otherwise. The clock re-checks every minute.
  - **Readability:** the fair-day and cloudy gradients were darkened after review, so small white text near the bottom stays readable.

- **Mission Control:**
  - **Console look without layout changes:** under this theme, Tailwind's `rounded-*` corners become square (except round non-button shapes such as the compass) and all `backdrop-blur-*` is turned off. Cards are opaque with 1px hairlines.
  - **Live values:** the hero temperature and every `theme-reading` are green #39ff88. The selected sidebar card gets a green border and a 2px inset left bar. The fair glyph on pins is amber, and the add-location error is red.
  - **Timestamp chip:** each weather tile shows `T <observed time>` in its top-right corner via `data-stamp`. The map tile has no chip.
  - **Density:** tile padding drops from 16px to 12px; the hero title is uppercase and smaller.
  - **Map:** OneMap Night with square pins and a faint 48px green grid. The grid is a `::after` on `.leaflet-tile-pane`, above the tiles (`z-index` over Leaflet's 1) and under the pins. It is 6000px square because the pane has no size. Leaflet resets the pane offset on every zoom, so that covers it. It's drawn with a tiled `linear-gradient` plus `background-size`, because Chrome blurred 1px stops in a large `repeating-linear-gradient` to nothing.
  - **Apple check:** Apple screenshots taken with and without the new hooks were byte-identical.

### Suggested priorities (from the original proposal)
- **#3 Condition-Reactive Sky** gives the most Apple-Weather feel for the effort (now built).
- **#13 Heat Index** is the most useful for reading the data.
- **#15 Clear View** works well as an extra accessible option alongside either.

### Known issues found while theming
- In the add-location form, the Longitude field sticks out 17px past the right edge in every theme. The bug is in `AddLocationForm.tsx` and is still unfixed.
- The map can be panned slightly past OneMap's coverage area.
