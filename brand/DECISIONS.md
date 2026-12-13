# Brand decisions

Decided 2026-11-28, updated 2026-11-29 and 2026-12-13.

- **Name:** always lowercase, `papermache`.
- **Mark:** the Comb. Seven pointy-top hexagon cells with transparent gaps: a navy centre cell, Tissue Blue, Tissue Teal, and Glue Gloss cells around it, and one capped cell bottom left. Paper wasps chew wood into pulp and build their nests together, so they made papier-mâché first. Below 24 px, use the single capped navy cell.
- **Colours (Laminate):** Gesso `#F6F5F0`, Ink Navy `#14213D`, Tissue Blue `#8FB3D9`, Tissue Teal `#7FC4B8`, Glue Gloss `#E9E4D0`. Text-safe extensions: Blue Deep `#2F6A9A`, Teal Deep `#2B6C61`. Status only: Error `#A8322A`, Warning `#7A5300`.
- **Type:** Instrument Sans for all text (headings Medium; the wordmark Semibold at -3.5% tracking). JetBrains Mono for DOIs, versions, and data.
- **Primary tagline:** Open research, built together. **Alternate:** Every contributor, on the record. **Short form:** Built together.
- **Interface:** minimal. Gesso and White, hairline borders, generous whitespace. Tissue colours only as small accents: dots, 2 px lines, chart series. Flat, with no shadows except on overlays (toasts, modals, menus). Hover darkens the border.
- **Hex pattern:** brand moments only (social, marketing, empty states), never product screens.

## 2026-12-13

- **Fonts:** load Instrument Sans and JetBrains Mono from Google Fonts (through `next/font/google`, which serves them from the site itself), not from files in this folder. Swapping a font, especially the mono, is now a one-line change. The tokens read `--font-brand-sans` and `--font-brand-mono`.
- **Favicon:** the full comb, cropped tight, replaces the single capped cell. Its navy centre turns Gesso in dark mode.
- **Components:** dropped from the brand set. Components and layouts are defined in the app.
- **Tokens:** added `ink-navy-hover` (#22325A, the primary button's hover), `duration` (180 ms), and `ease`. They were hard-coded in the old component CSS.
- **The guide is a living document.** It hasn't been tested in real interfaces; update the tokens and docs as page design decides.
