# Brand decisions

Decided 2026-11-28, updated 2026-11-29 and 2026-12-13.

- **Name:** always lowercase, `papermache`. *Superseded: see The name has a capital below.*
- **Mark:** the Comb. Seven pointy-top hexagon cells with transparent gaps: a navy centre cell, Tissue Blue, Tissue Teal, and Glue Gloss cells around it, and one capped cell bottom left. Paper wasps chew wood into pulp and build their nests together, so they made papier-mâché first. Below 24 px, use the single capped navy cell.
- **Colours (Laminate):** Gesso `#F6F5F0`, Ink Navy `#14213D`, Tissue Blue `#8FB3D9`, Tissue Teal `#7FC4B8`, Glue Gloss `#E9E4D0`. Text-safe extensions: Blue Deep `#2F6A9A`, Teal Deep `#2B6C61`. Status only: Error `#A8322A`, Warning `#7A5300`.
- **Type:** Instrument Sans for all text (headings Medium; the wordmark Semibold at -3.5% tracking). JetBrains Mono for DOIs, versions, and data. *Mono superseded: see Mono is Menlo below.*
- **Primary tagline:** Open research, built together. **Alternate:** Every contributor, on the record. **Short form:** Built together.
- **Interface:** minimal. Gesso and White, hairline borders, generous whitespace. Tissue colours only as small accents: dots, 2 px lines, chart series. Flat, with no shadows except on overlays (toasts, modals, menus). Hover darkens the border.
- **Hex pattern:** brand moments only (social, marketing, empty states), never product screens.

## 2026-12-13

- **Fonts:** load Instrument Sans and JetBrains Mono from Google Fonts (through `next/font/google`, which serves them from the site itself), not from files in this folder. Swapping a font, especially the mono, is now a one-line change. The tokens read `--font-brand-sans` and `--font-brand-mono`.
- **Mono is Menlo, for code only:** JetBrains Mono is replaced by Menlo, which reads cleaner. Menlo is an Apple system font and can't be served from the site, so nothing loads for it: Macs and iPhones show Menlo, Windows shows Consolas, and Linux DejaVu Sans Mono. The mono is used only for code blocks; names, IDs and data in the product use the sans.
- **Favicon:** the full comb, cropped tight, replaces the single capped cell. Its navy centre turns Gesso in dark mode.
- **Components:** dropped from the brand set. Components and layouts are defined in the app.
- **Tokens:** added `ink-navy-hover` (#22325A, the primary button's hover), `duration` (180 ms), and `ease`. They were hard-coded in the old component CSS.
- **The guide is a living document.** It hasn't been tested in real interfaces; update the tokens and docs as page design decides.

## 2026-12-14

- **Light and dark themes:** the site follows the system setting. Components use theme roles (`bg`, `surface`, `fg`, `fg-muted`, `border`, `primary`, and so on) defined in `tokens/tokens.css`, never palette colours directly. The tissue accents are the same in both themes.
- **Black and white backgrounds (revised the same day):** the page is true white (#FFFFFF) in light and true black (#000000) in dark, with neutral greys for text and hairlines. Gesso, Ink Navy, and Night no longer set the page. The tissue accents, Glue Gloss, and navy appear only inside the product illustrations and the logo. Buttons are black or white, with soft corners rather than pill shapes.
- **Larger type scale:** display 88 px, heading-1 64 px, heading-2 48 px, with tighter tracking. Body stays 16 px.
- **Whitespace and illustrations:** sections get 160 px of vertical room on desktop. Product illustrations keep desktop proportions (16:10) at every width.
- **Waitlist in a dialog:** every call to action opens one modal dialog with the full form.
- **Adaptive logos:** `papermache-lockup-adaptive.svg` and `papermache-wordmark-adaptive.svg` turn their navy parts Gesso in dark mode. The site uses these.
- **Still no gradients.** Considered for the hero and declined. *Superseded: see the hero glow below.*
- **Hero glow and glass:** the hero product window sits in a frosted glass frame, with a soft blurred glow of Tissue Blue and Tissue Teal behind it that spills onto the page. The same glow, softer, sits behind the feature cards, the open source section, and the closing section.
- **Tissue Pink:** added `tissue-pink` (#E3A9C4), a pastel in the same family as Tissue Blue and Tissue Teal, so a third collaborator's caret and name flag can be told apart. Like the other tissue colours it's never used for text or large fills.
- **Tissue Orange:** added `tissue-orange` (#EDB48C), a fourth pastel in the same family, so a fourth collaborator can be told apart. Glue Gloss had been standing in, but it reads as grey next to ink.
- **Collaborator colours as text:** in a discussion, each sender's name and each mention of them is set in their collaborator colour, bold. The tissue colours are too pale for text on white, so light mode deepens them by mixing in black (about 30%); dark mode uses them as they are. This is the one place tissue colours are used for text.
- **Collaborator name flags:** a large, fully rounded pill of frosted glass, like the window frame, tinted with the collaborator's tissue colour. The viewer's pointer label ("You") and co-authors' caret flags share this style. A caret's flag hangs below it, so it never covers the line above.
- **Presence dots:** `online` (#3DBE7A) and `away` (#E8B84A), a small dot on an author's avatar for in the draft now or on it but idle. Used only for these dots.
- **The name has a capital:** Papermache in all text, including at the start of a sentence, in titles and in alt text. Lowercase is for the wordmark only.
