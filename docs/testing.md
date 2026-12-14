# Testing

## Current status

There is no automated test suite in this project yet. This document describes what is checked today and what is planned, without claiming tests exist.

## Continuous integration

GitHub Actions CI (`.github/workflows/ci.yml`) runs on pushes to `main` and on pull requests. It:

1. Installs dependencies with pnpm (`pnpm install --frozen-lockfile`).
2. Runs the TypeScript typecheck (`pnpm exec tsc --noEmit`).
3. Runs the production build (`pnpm build`).

CI must be green before a pull request is merged.

## Manual test checklist

Use the live demo at https://mohsinalyy.vercel.app or run the app locally, then check:

- [ ] Landing page loads and shows the Log in link.
- [ ] Demo login works with user@nextmail.com / 123456.
- [ ] Dashboard loads with summary cards, the revenue chart and latest invoices.
- [ ] Invoices page loads; search filters invoices and pagination works.
- [ ] Create invoice form validates input and returns to the invoices list (in demo mode without a database, changes are not saved).
- [ ] Edit invoice page loads for an existing invoice and returns to the invoices list after saving (demo mode: not persisted).
- [ ] Delete invoice action runs without an error page (demo mode: not persisted).
- [ ] Customers page loads with customer totals.
- [ ] Sign out works, and opening `/dashboard` while signed out redirects to `/login` (protected route).

## Future work

- Add Vitest unit tests for utilities (`app/lib/utils.ts`) and form validation schemas.
- Add Playwright end-to-end tests for the login flow and the invoice create/edit/delete flow.
- Run the new test suites in CI once they exist.
