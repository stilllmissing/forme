# FORME

**Personal style, digitized.** A digital wardrobe with an AI stylist: catalog your clothes, build outfits on a mix-and-match canvas, recreate looks from inspiration photos using what you already own, plan the week and keep an outfit diary.

## Features

- **Accounts.** Sign up with email, password and a unique @username. Sessions use httpOnly cookies.
- **Closet.** Photograph a piece and FORME cuts it out from a plain background. The AI stylist fills in the details and marks anything it isn't sure about. Brand autocomplete works offline.
- **Atelier.**
  - Canvas: build looks by swiping slots and locking pieces.
  - AI stylist: generates looks from a request, keeps locked pieces and says honestly when the closet can't do it.
  - Inspo: upload a photo and it's rebuilt from your closet.
  - Lookbook: your saved looks.
- **Diary and plans.** Log outfits of the day, plan the week and see wear counts and cost per wear.
- **Private photos.** Photos are stored in the database and only served to the account that uploaded them.
- **Explore first.** Without an account the app runs in the browser alone. Anything you added moves into your account when you sign up.

## Stack

- Node.js 22+ and Express 5 (`src/routes.js`), deployed on Vercel with its Express support (`server.js` is the entry).
- Postgres via `DATABASE_URL`. Locally it falls back to [PGlite](https://pglite.dev), an embedded Postgres, with no setup.
- The Claude API through the official Anthropic SDK (`src/ai.js`), for photo tagging, outfit generation and inspo recreation.
- A framework-free frontend in `public/`, served as static files.

## Run locally

```bash
npm install
```

```bash
cp .env.example .env.local   # optional: add ANTHROPIC_API_KEY to turn on the AI stylist
```

```bash
node --env-file-if-exists=.env.local server.js
```

Open http://localhost:3000. Data is stored in `./.data`.

To run the tests:

```bash
npm test
```

## Deploy to Vercel

1. Import this repository in Vercel. No build settings are needed.
2. Add a Postgres database: Storage → Create → Neon. This sets `DATABASE_URL`. Without it, data lives in memory and is lost.
3. Add the environment variable `ANTHROPIC_API_KEY` to turn on the AI stylist.
4. Redeploy.

## Security notes

- Passwords are hashed with scrypt. Session tokens are random and stored only as hashes.
- Logins, sign-ups, uploads and AI calls are rate limited per account or IP address. The limits are kept in the database.
- State-changing requests must carry an `x-forme` header, and cookies are `SameSite=Lax`.
- A strict Content Security Policy is set, with no inline scripts.
- Uploads are checked by their file signature (JPEG, PNG or WebP only).
