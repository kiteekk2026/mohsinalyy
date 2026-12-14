# Deployment

## Production

- Live demo: https://mohsinalyy.vercel.app
- Demo login: user@nextmail.com / 123456
- Hosting: Vercel (Production environment).

Pushes to the `main` branch on GitHub auto-deploy to Vercel Production. Pull requests should pass CI before merging to `main`.

## Environment variables

For a real database-backed deployment, set these in Vercel (and locally in `.env.local`; see `.env.example`):

- `POSTGRES_URL`
- `POSTGRES_PRISMA_URL`
- `POSTGRES_URL_NON_POOLING`
- `POSTGRES_USER`
- `POSTGRES_HOST`
- `POSTGRES_PASSWORD`
- `POSTGRES_DATABASE`
- `AUTH_SECRET` (set a real secret in Vercel for production)
- `AUTH_URL`

Never commit `.env.local` or real secrets to GitHub.

## Demo fallback

When `POSTGRES_URL` is configured and reachable, the app uses PostgreSQL. Without a database (or if it is unreachable), the app falls back to placeholder demo data so the presentation demo stays online, and the public demo login above works. In demo mode invoice changes are not saved.

## Seed route

The project includes a database seed route under `app/seed/` that was used during development to populate a real PostgreSQL database with placeholder users, customers, invoices and revenue. Only use it against a database you own, and do not rely on it in production without reviewing what it writes.

## Troubleshooting

If a deployment fails:

1. Open the failed deployment in Vercel and read the build logs for the exact error.
2. Check that the required environment variables above are set in Vercel for the Production environment (names only; never paste secret values into issues or commits).
3. Check GitHub Actions CI on the commit/pull request: typecheck and production build must pass.
4. Confirm the Vercel project is connected to `kiteekk2026/mohsinalyy` and deploys from `main`.
5. Redeploy from Vercel or push a new commit to `main` after fixing the cause.
