# Contributing

Thanks for helping with Mohsin Ali's Dashboard App.

## Workflow

1. Create a branch from `main` with a short, descriptive name (for example `fix/login-redirect` or `docs/update-readme`).
2. Make small, focused commits with clear messages (for example `fix: ...`, `docs: ...`, `feat: ...`).
3. Open a pull request from your branch to `main` and summarize what changed and how you checked it.
4. Request review from your review partner and address review comments.
5. Make sure CI passes (typecheck and production build) before merging.
6. Merge only after review and green CI; delete the branch after merging if GitHub offers it.

## Rules

- Never commit secrets: no real passwords, tokens, `AUTH_SECRET` values or database URLs in code, issues or pull requests. Use `.env.local` locally and Vercel environment variables in production (see `docs/deployment.md`).
- The only login credentials that may appear in docs are the public demo login (user@nextmail.com / 123456).
- Update `README.md` and the files in `docs/` when behaviour, setup or deployment changes.
- Keep issues tidy: assign an owner, use labels, and close duplicates with a link to the issue that stays open.
- Do not claim automated tests exist until they are added; follow the manual checklist in `docs/testing.md`.
