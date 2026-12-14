# Architecture

## Overview

Mohsin Ali's Dashboard App is a Next.js App Router invoice dashboard built with TypeScript and Tailwind CSS. A signed-in user can view dashboard cards and revenue data, browse customers, and create, edit, search and delete invoices.

## Frontend

- Pages live under `app/`, including the landing page, `app/login/` and `app/dashboard/` (dashboard overview, customers and invoices).
- Reusable UI components live in `app/ui/`, including the side navigation, dashboard cards, revenue chart, latest invoices, tables, forms, buttons, search and pagination.
- Loading skeletons and error / not-found pages are used for the invoices area.

## Server Actions

Invoice create, update and delete, plus the login `authenticate` action, are implemented as Server Actions in `app/lib/actions.ts`. Form input is validated with Zod before any database write is attempted.

## Data layer

Data fetching helpers live in `app/lib/data.ts` (revenue, latest invoices, card data, filtered invoices, invoice pages, invoice by id, customers and user lookup).

- When `POSTGRES_URL` is configured and reachable, the app uses PostgreSQL via the `postgres` package.
- When the database is missing or unreachable, the app falls back to placeholder demo data from `app/lib/placeholder-data.ts`, so the presentation demo still builds and runs online. In demo mode invoice changes are not saved.

## Authentication

- NextAuth credentials login is configured in `auth.ts` and `auth.config.ts`.
- Passwords for real database users are checked with bcrypt.
- Credentials and form data are validated with Zod.
- Dashboard routes are protected: signed-out users are sent to `/login`, and signed-in users are redirected from the landing/login pages to `/dashboard`.
- A public demo login is available for the presentation demo (see below).

## Environments

- Local: run with pnpm (`pnpm install`, copy `.env.example` to `.env.local`, then `pnpm dev`) and open http://localhost:3000.
- Vercel: pushes to `main` on GitHub deploy to Vercel Production.

## Live demo

- Live demo: https://mohsinalyy.vercel.app
- Demo login: user@nextmail.com / 123456

## Known limits

- Learning-app user stories are planned in open issues #4-#9 (registration, choosing a course, completing a lesson, taking a quiz and editing account settings); they are not all implemented in the current dashboard code yet.
- There is no automated test suite yet; CI currently runs typecheck and the production build (see `docs/testing.md`).
- Without a configured database the app runs on placeholder demo data and invoice changes are not persisted.
