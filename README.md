# Mohsin Ali — Dashboard App

Course project for the Dashboard App programming course at Kiteen Evankelinen Kansanopisto.

## Overview

A dashboard web application built with Next.js and TypeScript. A signed-in user can view dashboard cards and revenue data, browse customers, and create, edit, search and delete invoices.

## Tech stack

- Next.js (App Router) and React
- TypeScript
- Tailwind CSS
- NextAuth (credentials login) with bcrypt password checks
- PostgreSQL (via the `postgres` package)
- Zod for form validation

## Features in the current code

- Credentials login with email and password (`auth.ts`, `auth.config.ts`)
- Protected dashboard layout with side navigation
- Dashboard overview: summary cards, revenue chart and latest invoices
- Invoices: list with search and pagination, create, edit and delete
- Customers list
- Loading skeletons and error / not-found pages for invoices
- Server Actions for invoice create, update and delete (`app/lib/actions.ts`)
- Data fetching helpers in `app/lib/data.ts`

## Project structure

```text
app/
  dashboard/        Dashboard, customers and invoices pages
  lib/              Data fetching, Server Actions, definitions, utilities
  login/            Login page
  ui/               Reusable UI components
  query/            Database query route used during development
  seed/             Database seed route used during development
auth.ts             NextAuth credentials provider
auth.config.ts      Auth configuration and route protection
public/             Images and customer avatars
```

## Getting started

```bash
git clone https://github.com/kiteekk2026/mohsinalyy.git
cd mohsinalyy
pnpm install
cp .env.example .env.local
pnpm dev
```

Fill in `.env.local` with your own PostgreSQL connection values and an `AUTH_SECRET` before starting. Never commit `.env.local` or real secrets.

Open http://localhost:3000 and sign in with a user that exists in your database.

## Scripts

```bash
pnpm dev     # start the development server
pnpm build   # build for production
pnpm start   # start the production server
```

## Environment variables

See `.env.example`: `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, `POSTGRES_URL_NON_POOLING`, `POSTGRES_USER`, `POSTGRES_HOST`, `POSTGRES_PASSWORD`, `POSTGRES_DATABASE`, `AUTH_SECRET` and `AUTH_URL`.

## Issues and roadmap

Open issues #4–#9 track the planned learning-app user stories: registration, login, choosing a course, completing a lesson, taking a quiz and editing account settings. These are tracked as future work and are not all implemented in the current dashboard code yet.

## Deployment

Live demo: https://mohsinalyy.vercel.app — demo login user@nextmail.com / 123456. The app uses PostgreSQL when POSTGRES_URL is configured and reachable; without a database it falls back to placeholder demo data so the presentation demo stays online. Set a real AUTH_SECRET and POSTGRES_URL in Vercel for production use.

## Author

Mohsin Ali ([@Mohsinalyy](https://github.com/Mohsinalyy))
