# papermache

papermache is an open-source research bench where individuals and teams write papers together, keep their data beside the paper, and publish with every contribution on the record. This design system is its brand book: the logo, colour, type, voice, and the core interface components.

The mark is a comb of seven paper cells. Paper wasps chew wood into pulp and build their nests from it together, so they were making papier-mâché long before people were. papermache does the same with research.

## Brand at a glance

- **Name:** always lowercase, papermache, even at the start of a sentence. Use Papermache only where a platform forces a capital.
- **Primary tagline:** Open research, built together.
- **Alternate:** Every contributor, on the record.
- **Colours:** five brand colours from the Laminate direction (`gesso`, `ink-navy`, `tissue-blue`, `tissue-teal`, `glue-gloss`) plus text-safe and status extensions.
- **Type:** Instrument Sans for everything people read, Menlo for code blocks only. Instrument Sans loads from Google Fonts; Menlo is a system font, with Consolas or DejaVu Sans Mono where it isn't installed.
- **Interface:** minimal. True white or true black pages, hairline borders, generous whitespace, and the brand colours used only as small accents.

## Logo

Files are in the **Logos** asset group.

- **Construction:** seven pointy-top hexagons of radius r, one centre cell and six around it, with transparent gaps of 0.2r, so whatever the mark sits on shows between the cells. The gaps are real gaps, not white strokes. The centre cell is `ink-navy`. `tissue-blue`, `tissue-teal`, and `glue-gloss` alternate around it. The bottom-left cell is capped with a circle of 0.44r at 75% white.
- **Wordmark:** Instrument Sans Semibold, lowercase, -3.5% tracking. Never capitalised, never set in another face. The SVG files use outlined letters, so they render without the font.
- **Spacing:** keep one cell width of clear space on every side. The gap between mark and wordmark is 18% of the mark's height.
- **Small sizes:** use the full comb at every size, including the favicon. The favicon (`favicon/favicon.svg`) is the comb cropped tight, and its navy centre turns Gesso in dark mode so it stays visible on dark browser tabs. `papermache-favicon.svg`, the single capped navy cell, remains for avatars.
- **On dark:** use the reversed files. The centre cell turns `gesso`, and the navy ground shows through the gaps.
- **Don't:** rotate the comb (cells always point up), stretch it, recolour cells outside the palette, or add or remove cells.

## Colour

The site has light and dark themes and follows the system setting. The table below is the light theme; see `DECISIONS.md` (2026-12-14) and the roles in `tokens/tokens.css` for dark.

The layout is neutral: white or black pages, near-black or near-white text, and grey hairlines (revised 2026-12-14; see DECISIONS.md). The three tissue colours are accents. They appear as small, deliberate marks, never as backgrounds.

| Token | Hex | Role | Share of a screen |
| --- | --- | --- | --- |
| `gesso` | #F6F5F0 | Page background | about 80% |
| `white` | #FFFFFF | Cards, inputs, modals | about 12% |
| `ink-navy` | #14213D | Text, primary actions | about 6% |
| `tissue-blue` | #8FB3D9 | Accent: Writing dot, active tab, chart series 1 | under 1% |
| `tissue-teal` | #7FC4B8 | Accent: Data dot, success, chart series 2 | under 1% |
| `tissue-pink` | #E3A9C4 | Accent: a third collaborator colour (caret and name flag) | under 1% |
| `tissue-orange` | #EDB48C | Accent: a fourth collaborator colour (caret and name flag) | under 1% |
| `online` | #3DBE7A | Presence dot: in the draft now | dots only |
| `away` | #E8B84A | Presence dot: on the draft but idle | dots only |
| `glue-gloss` | #E9E4D0 | Accent: Review dot, selected row | under 1% |

Rules:

- **Accents are marks, not fills.** A tissue colour appears as a dot, a 2 px line, a chart series, or a selected-row tint. Never as a card, banner, or button background.
- **One accent per component.** A screen can show all three, but no single component uses more than one, except charts.
- `tissue-blue` and `tissue-teal` fail as text on light grounds (2.0:1 to 2.2:1). Never use them for text. For coloured text, use `blue-deep` and `teal-deep`.
- The primary button is the only large block of colour on a screen, and it's navy.
- `error` and `warning` are for status only.
- No gradients. No shadows except on overlays.

## Typography

| Style | Size / line height | Use |
| --- | --- | --- |
| `display` | 72 / 1.02, Medium | Marketing heroes. One per page. |
| `heading-1` | 44 / 1.1, Medium | Page and paper titles. |
| `heading-2` | 32 / 1.15, Medium | Section titles. |
| `heading-3` | 24 / 1.25, Medium | Card titles. |
| `body-large` | 18 / 1.6 | Intros. |
| `body` | 16 / 1.55 | Default reading text. |
| `small` | 14 / 1.5 | Metadata and help text. |
| `ui-label` | 14 / 1.2, Medium | Buttons and form labels. |
| `label` | 12 / 1.2 mono, uppercase | Overlines. The only all-caps text. |
| `mono` | 14 / 1.5 mono | DOIs, versions, file names, table numbers. |

- Headings are Medium, not Semibold. Size and space create hierarchy, not weight. Semibold is reserved for the wordmark.
- Sentence case for every heading, button, and menu item.
- Tighten tracking as size grows: -4% at display, 0 at body.
- Body text never goes below 16 px. Keep line length between 60 and 75 characters.

## Voice and language

papermache sounds like a careful co-author: precise, generous with credit, and calm. It talks to researchers as experts in their field and explains only the tool.

| Principle | Write | Not |
| --- | --- | --- |
| Credit people by name | Amara added 3 figures to Methods. | 3 figures were added. |
| Say exactly what happened | Published version 4. Drafts 1 to 3 stay private. | Your paper is live! |
| Talk to researchers as peers | Attach the dataset or archive it to Zenodo. | Data is super important for research! |
| Stay calm | Your compute credit runs out in 3 days. | Hurry! You're almost out of credit! |

**Vocabulary.** Say paper (not document or project), draft (not WIP), publish (not go live or ship), contributor (not user, in credits), milestone (not snapshot), data room (not drive or bucket), compute credit (not tokens or points). The tiers are Open, Lab, and Institution, never Free, Pro, and Enterprise.

**Writing rules.**

- Digits for every number: 3 contributors, not three.
- Second person and active voice: "You published version 4."
- No exclamation marks and no emoji in product copy.
- Buttons start with a verb and name the object: Publish paper, Start a paper.
- Errors say what happened and what to do next: "We couldn't upload results.csv. The data room is full: 10 GB of 10 GB. Archive a dataset or upgrade to Lab."

## Minimal by default

papermache should feel quiet enough to think in. Every screen starts empty and earns each element it adds.

- **Whitespace is the main material.** Use more than feels necessary: `space-8` (64 px) page padding, `space-9` (96 px) between sections, `space-10` (128 px) above a page title. When a layout feels crowded, remove something before you shrink anything.
- **Separate with space first, hairlines second, surfaces last.** Most content sits directly on the page. Use a 1 px `line` divider when space alone isn't enough, and a White card only for things people act on.
- **Flat.** Nothing has a shadow or lifts, except overlays. On hover, a surface's border darkens to `border-hover`.
- **Overlays only get depth.** Toasts, modals, popovers, and menus get a translucent `glass-fill-strong` surface, `blur-lg`, and the `overlay` shadow.
- **Restraint in colour.** Black, white, and grey do the work. A tissue accent marks the one thing on screen that's selected, active, or attributed.
- **Motion is quiet.** Colour and border changes ease over 180 ms. Nothing bounces or slides unless it enters or leaves the screen.

## Shape, space, and imagery

- Hexagons belong to the brand: the logo, the pattern, avatars, and empty states. Keep them pointy-top, and keep the pattern to brand moments, not product screens.
- Product shapes are soft rectangles: `radius-sm` (10 px) on buttons and inputs, `radius-md` (14 px) on cards, `radius-lg` (20 px) on modals.
- Spacing runs on a 4 px base from `space-1` (4) to `space-10` (128).
- Every interactive element is at least 44 px tall and shows the soft `focus-ring` halo on keyboard focus.
- Photography shows real research: benches, field sites, figures, notebooks, in natural light. Use it rarely and large, with plenty of space around it. No stock photos of people pointing at screens, and no illustrated people.

## Iconography

Outline icons on a 24 px grid, 1.5 px stroke, round caps and joins. Icons rest in `ink-muted` and turn `ink-navy` when active or hovered. Icons always sit next to a text label, except in toolbars where the button has an `aria-label`. Core set: paper, data room, contributors, publish, history, compute.

## Components

Components and page layouts are defined in the app, not in this brand set. They're built on these tokens, through the Tailwind theme in `app/_styles/globals.css`. The first ones live in `app/_components/ui/`.

## A living guide

This guide started as theory. It hasn't been tested in real interfaces yet, so expect it to change as pages are designed. When a design decision changes a colour, size, weight, or rule, update `tokens/tokens.css`, `tokens/tokens.json`, this file, and `DECISIONS.md` together.
