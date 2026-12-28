# Run locally

## Requirements

- Node.js 22 or newer
- pnpm 10
- A MySQL-compatible database (the app is configured for TiDB Cloud)

## Start the app

1. Copy `.env.example` to `.env` and set `DATABASE_URL`, `DATABASE_SSL=true`, and a private `BETTER_AUTH_SECRET` with at least 32 characters.
2. Run `pnpm install`.
3. Run `pnpm db:migrate` once for the selected database.
4. Run `pnpm dev` and open `http://localhost:3000`.
5. Open `/owner-access` to create the first owner account. After it exists, account creation is closed and the page shows sign-in.

The portfolio uses built-in starter content until the owner saves changes. Saved text is stored in MySQL/TiDB. Project images should be committed under `client/public/images/projects/` or referenced by HTTPS URL; the admin panel does not upload files.

## Build and run the production server locally

```powershell
pnpm check
pnpm build
pnpm start
```

## Deployment notes

The app includes a Vercel Node function for `/api/*` and a Vite static build for the portfolio pages. Follow [DEPLOY-VERCEL.md](DEPLOY-VERCEL.md) for the Vercel and TiDB setup.
