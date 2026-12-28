# Adepu Kumaraswamy — Portfolio

A locally runnable portfolio with a React/Vite frontend, an Express/tRPC server, a MySQL database, and a single-owner admin panel.

## Requirements

- Node.js 22 LTS
- pnpm 10.18.0 (via Corepack)
- Docker Desktop for the included MySQL service, or another MySQL 8 server

## Start locally

1. Copy `.env.example` to `.env` and set a private `BETTER_AUTH_SECRET` with at least 32 characters.
2. Start MySQL: `docker compose up -d db`.
3. Install packages: `pnpm install`.
4. Apply database migrations: `pnpm db:migrate`.
5. Start the app: `pnpm dev`.
6. Open `http://localhost:3000`. Owner account setup and sign-in are at `/owner-access`.

Password reset email is optional. Configure `MAIL_USER`, `MAIL_APP_PASSWORD`, and `MAIL_FROM` in `.env` to enable Gmail delivery.

## Production build

```powershell
pnpm check
pnpm build
pnpm start
```

The production server uses `PORT` (default `3000`) and serves the built client from `dist/public`. Keep `.env` private. Back up both the MySQL database and `uploads/`, which stores images uploaded through the admin panel.

See [RUN-LOCALLY.md](RUN-LOCALLY.md) for Windows setup and troubleshooting.