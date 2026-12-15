# papermache brand

The papermache brand: the brand book, logo files, and design tokens.

The guide is a living document. It hasn't been tested in real interfaces yet, so it changes as pages are designed. See `DECISIONS.md` for what changed and when.

The live sources were exported on 2026-11-29. This folder has moved on since then and is now the source of truth for the codebase:

- Design system: https://claude.ai/artifact/1rSe1tMpfqpLDYc4MhEme8
- Brand kit canvas: https://claude.ai/artifact/PRcuE8NBzMUr6EdB4dxHYA

## What's inside

| Folder or file | Contents |
| --- | --- |
| `BRAND.md` | The brand book: logo rules, colour, type, voice and language, the minimal interface rules, and iconography. Start here. |
| `DECISIONS.md` | The decisions, dated. |
| `tokens/tokens.css` | Every token as a CSS custom property, plus a class for each type style. The app imports it in `app/_styles/globals.css`. |
| `tokens/tokens.json` | The same tokens with a usage note for each. Change it together with `tokens.css`. |
| `logos/svg/` | Master logo files: lockup, mark, wordmark, reversed and one-colour versions. Letters are outlined, so they render without the font. |
| `logos/png/` | The mark at 256, 512, and 1024 px; lockups and the wordmark at 1200 and 2400 px wide. |
| `logos/favicon/` | The favicon (adaptive SVG, ICO, and PNGs) and home screen icons. |

Fonts aren't stored here. They load from Google Fonts: see `app/_styles/fonts.ts`.

## Licensing

Instrument Sans is under the SIL Open Font License 1.1. Menlo is an Apple system font and isn't shipped with the site. The papermache name, mark, and wordmark are brand assets. Decide how they're licensed separately from the code before the repository goes public, because a code license such as AGPL doesn't cover trademarks.
