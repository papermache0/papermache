<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/readme/banner-dark.svg">
  <img src="brand/readme/banner-light.svg" alt="Papermache" width="100%">
</picture>

# Papermache webfront

The marketing site for [Papermache](https://papermache.co), where people read about the product and join the waitlist.

This repo is only the website. The Papermache app, which you'll be able to host yourself, has its own repo.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/readme/product-dark.png">
  <img src="brand/readme/product-light.png" alt="A paper open in Papermache, with its tabs across the top and a private scratchpad beside it" width="100%">
</picture>

## Run it locally

You need Node.js 20.9 or later.

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

The site runs without any keys. Only joining the waitlist needs one.

## Set up the waitlist

Each person who joins is saved as a contact in [Resend](https://resend.com), and gets one email to say they're on the list. Joining again with the same address doesn't send another.

1. In Resend, create an API key with **Full access**. A key with sending access can't save contacts.
2. Create two contact properties of type string: `role` and `current_tool`. Without them, sign-ups are still saved, but with only the email address.
3. Verify the domain that the email comes from, and turn on receiving for it, because the email invites people to reply. The address is set in `lib/waitlist-email.ts`.
4. Set `RESEND_API_KEY` in `.env.local`, and in your hosting provider's settings for the live site. Redeploy the live site after you change it.

If the key is missing, the form tells people that it couldn't add them, and the server logs `waitlist: RESEND_API_KEY is not set`. If only the email fails, the person still joins, and the server logs the reason.

Never commit a real key. `.env.example` is the only environment file in the repo.

## Commands

| Command         | What it does                   |
| --------------- | ------------------------------ |
| `npm run dev`   | Starts the development server  |
| `npm run build` | Builds the site for production |
| `npm run start` | Serves the production build    |
| `npm run lint`  | Checks the code with ESLint    |

## Find your way around

| Path                       | What's there                                                        |
| -------------------------- | ------------------------------------------------------------------- |
| `app/page.tsx`             | The landing page, section by section                                |
| `app/_components/landing`  | The page's sections                                                 |
| `app/_components/mock`     | The product illustrations and their animations                      |
| `app/_components/waitlist` | The waitlist button, dialog, and form                               |
| `app/_actions`, `lib`      | Waitlist validation, saving to Resend, and the email                |
| `app/_styles`              | Fonts and design tokens                                             |
| `app/preview`              | Full-size product screens at `/preview`, hidden from search engines |
| `brand`                    | The brand guide, design decisions, and logos                        |

The product illustrations are drawn in code, not screenshots. The people, papers, and data in them are made up.

## Before you change anything

- Read `brand/BRAND.md` for the voice, colours, and design rules.
- Read `AGENTS.md` if you're working with a coding agent. This version of Next.js differs from earlier ones.
- Don't add analytics, cookies, or tracking. The site has none.
- Check that new motion respects the reduced motion setting.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/readme/strip-dark.svg">
  <img src="brand/readme/strip-light.svg" alt="" width="100%">
</picture>
