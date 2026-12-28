# Kumaraswamy Portfolio

A React portfolio with an Express/tRPC API, Better Auth owner access, and editable content stored in MySQL/TiDB. The app has no runtime integration with Manus.

## Quick start

```powershell
Copy-Item .env.example .env
pnpm install
pnpm db:migrate
pnpm dev
```

Set your database connection and auth secret in `.env` before migrating. Open `http://localhost:3000`; create the one owner account at `/owner-access`.

Project images are kept in the repository under `client/public/images/projects/` or referenced by HTTPS URL. The admin editor does not upload files.

## Deploy

See [DEPLOY-VERCEL.md](DEPLOY-VERCEL.md) for the Vercel + TiDB steps and environment variables.
