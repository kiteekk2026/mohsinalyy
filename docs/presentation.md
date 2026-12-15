# Presentation Guide — Mohsin Ali, Dashboard App

Final presentation for Matti, Wed 16 Dec 2026.

- Live demo: https://mohsinalyy.vercel.app
- Demo login: user@nextmail.com / 123456
- Repository: https://github.com/kiteekk2026/mohsinalyy

## Demo steps

1. Open the live demo landing page and click **Log in**.
2. Sign in with the demo login above (shown on the login page).
3. Dashboard: show summary cards (Collected, Pending, Total Invoices, Total Customers), Recent Revenue chart and Latest Invoices.
4. Invoices: search (try `amy`), use pagination, open **Create Invoice** and submit, open an invoice **Edit** page and submit, and show the delete button. In demo mode without a database these actions return to the list without saving real data.
5. Customers: show the customers table and search (try `amy`).
6. Sign out, then try opening `/dashboard` to show it redirects back to login (protected route).

## Mapping Matti's topics to repository evidence

| Topic | Evidence in this repo |
|---|---|
| Project overview / README | `README.md` — overview, tech stack, features, structure, getting started, scripts, env vars, roadmap, deployment with live demo link |
| Architecture / design | `docs/architecture.md` — App Router pages/components, Server Actions, data layer, NextAuth |
| Source code | `app/` (pages and UI components), `auth.ts`, `auth.config.ts`, `app/lib/actions.ts`, `app/lib/data.ts` |
| Database / data handling | `app/lib/data.ts` uses PostgreSQL when `POSTGRES_URL` works and falls back to placeholder demo data otherwise; `docs/deployment.md` lists env vars |
| Authentication / security | NextAuth credentials in `auth.ts`, bcrypt password checks, Zod validation, protected dashboard routes; no `.env.local` or real secrets in the repo |
| Issues / project management | Open issues #4–#9 (learning-app roadmap, assigned to Mohsinalyy, labeled `enhancement`); duplicates #1–#3 closed with comments |
| Pull requests / code review | PR #10 merged (CI + docs, review requested); newer PRs left open for review |
| CI / automation | `.github/workflows/ci.yml` and the Actions tab: install, typecheck and production build on push/PR, green runs |
| Testing | `docs/testing.md` — honest status, manual checklist, future Vitest/Playwright plans |
| Deployment / live demo | Vercel Production from `main`, `docs/deployment.md`, live demo link in README and About website |

## Honest limits

- No automated unit or end-to-end test suite yet. CI is typecheck + production build (plus any smoke tests added in open PRs).
- Learning-app features in issues #4–#9 (registration, choosing a course, completing a lesson, quiz, edit profile) are planned roadmap items, not all implemented in the current dashboard code.
- Without a configured database the live demo uses placeholder demo data, so invoice create/edit/delete are not persisted. Set a real `AUTH_SECRET` and `POSTGRES_URL` in Vercel for production use.
- `/query` and `/seed` are development database routes and return database errors in demo mode.

## Likely questions and short honest answers

- **Where is the code?** On GitHub in `kiteekk2026/mohsinalyy`, mainly under `app/`.
- **How do I run it?** `pnpm install`, copy `.env.example` to `.env.local`, `pnpm dev`, open http://localhost:3000 — or use the live demo.
- **Is there a database?** The code supports PostgreSQL via `POSTGRES_URL`; the public demo falls back to placeholder data so it stays online without one.
- **How is login secured?** NextAuth credentials, bcrypt checks for real users, Zod validation, protected dashboard routes. The demo login is public on purpose for presentation.
- **What tests exist?** CI typecheck + build today; manual checklist in `docs/testing.md`; unit/e2e tests are future work, not claimed as done.
- **What would you do next?** Connect a real PostgreSQL database in Vercel, set a real `AUTH_SECRET`, add Vitest/Playwright tests, and implement the learning features in issues #4–#9.
