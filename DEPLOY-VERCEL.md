# Deploy to Vercel with TiDB

The repository is prepared for a Vite static build plus a Vercel Node function for `/api/*`. The API and local development use the same Express app.

## Before importing to Vercel

1. Keep the project `.env` out of Git. Confirm `git status --short` does not list `.env`.
2. Rotate any database or mail credentials that were shared in chat, then use the new values below.
3. Push the project to a private or public GitHub repository. Vercel deploys from a connected Git repository.
4. Import that GitHub repository in Vercel. Keep the project root as the repository root and use the default Node.js framework detection.

## Vercel environment variables

Add these in Vercel Project Settings → Environment Variables for **Production** and **Preview** as needed:

| Name | Value |
| --- | --- |
| `DATABASE_URL` | TiDB connection string including the `portfolio` database name |
| `DATABASE_SSL` | `true` |
| `BETTER_AUTH_SECRET` | A fresh random string, at least 32 characters |
| `BETTER_AUTH_URL` | The deployed site origin, for example `https://your-project.vercel.app` |
| `APP_URL` | Same deployed site origin |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` |
| `SMTP_SECURE` | `false` |
| `SMTP_USER` | Gmail address used to send reset links |
| `SMTP_PASS` | A newly generated Gmail App Password |
| `SMTP_FROM` | Same Gmail address as `SMTP_USER` |

The SMTP values can be left out if password-reset email is not needed yet. Do not put credentials in `vercel.json`, source files, or GitHub.

The TiDB database must be migrated before the first deployment. From the project root, with `DATABASE_URL` pointing at the intended TiDB database, run:

```powershell
pnpm db:migrate
```

Do not point deployment at TiDB's `sys` database. Keep using the dedicated `portfolio` database.

## Deploy and verify

1. Deploy from Vercel after setting the environment variables.
2. Open `https://your-project.vercel.app/api/health`; it should return `{"status":"ok"}`.
3. Open the portfolio home page and confirm the project images load.
4. Open `/owner-access`, sign in with the existing owner account, edit one harmless text field, save, refresh, and confirm it persisted.
5. Test the password-reset link once on the deployed domain. Vercel's `BETTER_AUTH_URL` must match that domain.

The owner account already stored in TiDB should continue to work after deployment because authentication data is in TiDB. Do not create a second owner account.

## Local pre-deploy commands

```powershell
pnpm check
pnpm build:vercel
```
