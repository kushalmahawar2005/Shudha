# Shudha

A server-rendered (SSR) Next.js application built with the App Router, TypeScript, and Tailwind CSS.

- **Next.js** 16.5 (App Router, Turbopack, Cache Components + Partial Prefetching)
- **React** 19
- **Tailwind CSS** v4
- **TypeScript**, ESLint

## Getting started

Requires Node.js 22 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | What it does                        |
| --------------- | ----------------------------------- |
| `npm run dev`   | Start the dev server                |
| `npm run build` | Build for production                |
| `npm start`     | Serve the production build          |
| `npm run lint`  | Run ESLint                          |

## Project structure

```
.
├── public/                       Static assets served from /
├── src/
│   ├── app/                      Routes (App Router)
│   │   ├── layout.tsx            Root layout: fonts, metadata, header/footer
│   │   ├── page.tsx              Home: static shell + per-request server content
│   │   ├── error.tsx             Error boundary (Client Component)
│   │   ├── not-found.tsx         404 page
│   │   ├── globals.css           Tailwind + theme tokens
│   │   ├── about/page.tsx        Fully static page
│   │   ├── products/
│   │   │   ├── page.tsx          List, filtered by ?q= on the server
│   │   │   └── [id]/page.tsx     Detail page, rendered per request
│   │   └── api/health/route.ts   GET /api/health route handler
│   ├── components/
│   │   ├── layout/               Site header and footer
│   │   ├── products/             Product feature components
│   │   ├── ui/                   Shared UI primitives
│   │   └── request-info.tsx      Example per-request Server Component
│   ├── config/site.ts            Site name, description, navigation
│   ├── lib/
│   │   ├── data/                 Server-only data access (DB/API calls go here)
│   │   └── utils.ts              Shared helpers
│   └── types/                    Shared TypeScript types
├── .env.example                  Environment variable template
├── next.config.ts
└── tsconfig.json                 `@/*` maps to `src/*`
```

## How server rendering works here

This app uses **Cache Components** (`cacheComponents: true`). Every route is rendered on the server. Each page gets:

1. **A static shell**: markup that does not depend on the request (headings, nav, forms). It is prerendered at build time and sent immediately.
2. **Request-time content**: anything that reads request data (`cookies()`, `headers()`, `searchParams`, `params`) or calls `connection()`. It is rendered on the server for each request and streamed into the shell. It must sit inside a `<Suspense>` boundary.

Patterns used in this codebase:

- **Per-request data**: functions in `src/lib/data/` call `await connection()` so they run on every request. Replace the in-memory data with real database or API calls.
- **Cached data**: to cache a data function instead, replace `await connection()` with `"use cache"` plus `cacheLife(...)` from `next/cache`.
- **Request data in pages**: `searchParams` and `params` are read inside `<Suspense>` (see `src/app/products/`), so the rest of the page stays in the static shell.
- **Server-only code**: files that touch secrets or the database start with `import "server-only"` so they can never be bundled into client code.
- **Client Components**: add `"use client"` only to components that need state, effects, or browser APIs (see `src/app/error.tsx`).

`npm run build` prints each route's mode: `○` static, `◐` partial prerender (static shell plus streamed server content), `ƒ` dynamic.

Next.js docs that match the installed version are in `node_modules/next/dist/docs/`.
