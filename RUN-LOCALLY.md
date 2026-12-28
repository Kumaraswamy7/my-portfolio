# Run your portfolio on your own laptop (no Manus connection)

This copy runs **completely independently of Manus**: your own Node.js, your own
MySQL database, your own files. Nothing phones home to Manus. The Manus project
is untouched — this folder is a separate, portable copy.

## What you need on your laptop

| Tool | Why | Get it |
|---|---|---|
| **Node.js LTS** (v20 or v22) | Runs the website + gives you `pnpm` via Corepack | https://nodejs.org — download the LTS `.msi`, install with defaults |
| **Docker Desktop** (recommended) | Runs the MySQL database with one command, no separate MySQL install | https://www.docker.com/products/docker-desktop |
| **VS Code** | Editor + terminal | https://code.visualstudio.com |

> You do **not** need to install pnpm separately. Node ships with Corepack,
> which activates the exact pnpm version this project pins (`pnpm@10.18.0`).

## Step 1 — Unzip and open in VS Code

1. Download the ZIP from Manus and extract it somewhere simple, e.g. `C:\dev\kumaraswamy`.
2. Open VS Code → **File → Open Folder** → pick that folder.
3. Open a terminal: **Terminal → New Terminal** (or `Ctrl+`` `).

## Step 2 — Install Node tools (fixes “pnpm is not recognized”)

In the VS Code terminal, inside the project folder:

```powershell
node --version        # should print v20.x or v22.x — if not, install Node LTS and reopen VS Code
corepack enable
corepack prepare pnpm@10.18.0 --activate
pnpm --version        # should print 10.18.0
pnpm install          # first time takes a few minutes; creates node_modules\
```

Or simply double-click **`setup-windows.bat`** in the folder — it does the same steps.

> “‘pnpm’ is not recognized…” means Node is missing or VS Code was opened before
> Node was installed. Install Node LTS, then close and reopen VS Code.

## Step 3 — Create your `.env` file

```powershell
copy .env.example .env
```

Open `.env` in VS Code and set:

- `BETTER_AUTH_SECRET` — a long random secret, at least 32 characters. Generate one:
  ```powershell
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
  Paste the result. Keep this secret private and never change it casually
  (changing it signs everyone out).
- `DATABASE_URL` — leave as-is if you use Docker (Step 4):
  `mysql://portfolio:portfolio123@127.0.0.1:3306/portfolio`
- `MAIL_USER` / `MAIL_APP_PASSWORD` — optional, only for “Forgot your password?”
  emails. `MAIL_APP_PASSWORD` is a 16-character **Google App Password**
  (myaccount.google.com/apppasswords, needs 2-Step Verification on that Gmail),
  not your normal Gmail password. Leave blank to skip for now.

## Step 4 — Start the database

Recommended (Docker Desktop must be running):

```powershell
docker compose up -d db
```

No Docker? Install MySQL 8 yourself, create a database named `portfolio` and a
user `portfolio` / `portfolio123`, then set `DATABASE_URL` in `.env` to match.

## Step 5 — Create tables, then run

```powershell
pnpm db:migrate     # creates all tables in your database (first time only; safe to re-run)
pnpm dev            # starts the website
```

Open **http://localhost:3000** in your browser.

- First visit to **http://localhost:3000/owner-access** asks you to create your owner
  account (your own email + password, min 10 characters). That account exists
  only in *your* database. After that, sign-up closes forever.
- “Forgot your password?” on the sign-in page emails you a reset link
  (needs the `MAIL_*` values in `.env`).

Stop the site with `Ctrl+C`. Stop the database with `docker compose down`
(data stays in the `portfolio_db_data` volume).

You can also double-click **`start-windows.bat`** to start database + website.

## Production build (what your domain will run)

```powershell
pnpm build          # builds client + server into dist\
pnpm start          # serves the production build on PORT (default 3000)
```

Set `NODE_ENV=production` in `.env` on your server.

## Host it on your own domain

The app is a normal Node server (`dist/index.js`) listening on `PORT`.
You need **any** Linux server (VPS) or container host that runs Node 22 + MySQL 8.
Two simple paths:

### Option A — Docker on a VPS (recommended)

1. On the VPS, install Docker + Docker Compose.
2. Copy this project folder to the VPS (e.g. `/opt/kumaraswamy`).
3. Create `.env` on the VPS with a strong `BETTER_AUTH_SECRET`, your Gmail
   `MAIL_*` values, and `NODE_ENV=production`.
4. Start the database: `docker compose up -d db`
5. Build + run the app container (the included `Dockerfile` already does this):
   ```bash
   docker build -t kumaraswamy-portfolio .
   docker run -d --name portfolio --restart unless-stopped \
     --env-file .env -e PORT=3000 -p 127.0.0.1:3000:3000 \
     -v /opt/kumaraswamy/uploads:/app/uploads kumaraswamy-portfolio
   ```
   Note: the app container must reach MySQL. Easiest: run the app on the same
   Docker network as the `db` service and set
   `DATABASE_URL=mysql://portfolio:portfolio123@db:3306/portfolio`, or expose
   MySQL only to localhost and use the host address. Test `/api/health` returns `{"status":"ok"}`.
6. Put **Nginx** (or Caddy) in front for HTTPS + your domain:
   - DNS: point your domain’s `A` record to the VPS IP.
   - Nginx reverse proxy `https://yourdomain.com` → `http://127.0.0.1:3000`
     (include `/api/` and `/uploads/` — proxy everything to the app).
   - Get a free certificate with Certbot (`sudo certbot --nginx -d yourdomain.com`).
   Caddy is even simpler: one `yourdomain.com { reverse_proxy 127.0.0.1:3000 }`
   block gives automatic HTTPS.

### Option B — Platform hosting (Render / Railway / Fly.io style)

- Build command: `pnpm install && pnpm build`
- Start command: `pnpm start`
- Environment variables: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `MAIL_*`, `NODE_ENV=production`
- You still need a MySQL 8 database (the platform’s MySQL add-on or an external
  MySQL such as PlanetScale/Aiven free tier — must support standard MySQL URLs).
- Uploaded images go to `./uploads` on disk — on ephemeral hosts, attach a
  persistent disk mounted at the project’s `uploads` folder, or images vanish on redeploy.

### After going live — important

- Visit `https://yourdomain.com/owner-access` once and create your owner account
  **before sharing the URL**. Whoever creates the first account owns the panel.
- Back up regularly: the MySQL database **and** the `uploads\` folder.
- Keep `.env` private. Never commit it to GitHub.

## Everyday commands

| Command | What it does |
|---|---|
| `pnpm dev` | Run locally at http://localhost:3000 (auto-reloads) |
| `pnpm build` + `pnpm start` | Production build + run |
| `pnpm db:migrate` | Apply database table changes |
| `pnpm check` | TypeScript check |
| `pnpm test` | Run tests |

## Troubleshooting

- **pnpm not recognized** → install Node.js LTS, reopen VS Code, run Step 2.
- **Server starts but “Database is not available” / sign-in fails** → Docker DB
  not running, or `DATABASE_URL` in `.env` doesn’t match. Run `docker compose ps`.
- **`BETTER_AUTH_SECRET` error on start** → `.env` missing/short secret. See Step 3.
- **Port 3000 already in use** → close the other program or set `PORT=3001` in `.env`.
- **Reset emails don’t arrive** → check `MAIL_USER` + 16-char App Password in `.env`;
  the App Password must belong to that exact Gmail with 2-Step Verification on.

## What changed vs. the Manus version

- Admin login secret is now yours: `BETTER_AUTH_SECRET` (was Manus-injected).
- Image uploads from the admin panel now save to local `./uploads` and are
  served at `/uploads/...` (was Manus cloud storage).
- Manus OAuth login, debug collector, and platform config are disabled/removed.
- Everything else — pages, admin panel, password reset, database tables — is identical.
