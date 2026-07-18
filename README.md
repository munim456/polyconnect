# PolyMatch Connect

A real-time B2B marketplace connecting Bangladesh's spinning mills and packaging manufacturers with RMG garment exporters — instantly, digitally, and without phone calls.

Originally scaffolded from a [Figma design](https://www.figma.com/design/BiAu41SyDvxWe3kgpF6Mjs/Decentralized-Textile-Matching-Platform).

## Tech stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — dev server & build
- [React Router](https://reactrouter.com/) — routing
- [Tailwind CSS](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/) — styling & primitives (shadcn-style components)

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (bundled with Node)

## Setup

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev
```

## Other scripts

```bash
npm run build       # Production build to dist/
npm run typecheck   # Type-check with tsc, no output
```

## Project structure

```
src/
  app/
    components/    Shared UI components (shadcn/Radix wrappers in ui/)
    context/        App-wide state (AppContext — auth, listings, etc.)
    layout/         Page layout (top nav)
    lib/            Types and mock data
    pages/          Route-level pages
  main.tsx          App entry point
```

## Roles & sign-in

This is a demo build backed by `localStorage` — any name/email/password will sign you in, no real accounts.

- **Buyers** and **Suppliers** sign in from the public [`/login`](http://localhost:5173/login) page.
- **Admins** are not part of the public site. Go directly to [`/admin`](http://localhost:5173/admin), which presents its own login gate separate from the buyer/supplier flow.
