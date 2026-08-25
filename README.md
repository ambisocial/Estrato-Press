# Estrato-Press

A modern, layered publishing platform built with [Next.js](https://nextjs.org/) (App Router), TypeScript, Tailwind CSS, and a local SQLite datastore.

## Features

- Server-rendered home page listing published posts.
- `POST /api/posts` and `GET /api/posts` JSON API backed by SQLite.
- Interactive composer to publish a new post and see it appear instantly.

## Requirements

- Node.js 22.x
- npm 10.x

## Getting started

```bash
npm ci        # install dependencies (use `npm install` if there is no lockfile)
npm run dev   # start the dev server on http://localhost:3000
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server on port 3000. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint (`next lint`). |
| `npm run typecheck` | Type-check with `tsc --noEmit`. |

## Data

Posts are persisted to a local SQLite database at `data/estrato.db` (created on first run and git-ignored). The table is seeded with two sample posts when empty.

## Project structure

```
app/
  api/posts/route.ts   # GET/POST posts JSON API
  layout.tsx           # root layout
  page.tsx             # server-rendered home page
components/
  Composer.tsx         # client-side post composer + list
lib/
  db.ts                # SQLite access layer
```
