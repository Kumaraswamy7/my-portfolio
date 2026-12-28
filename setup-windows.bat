@echo off
title Portfolio setup (standalone)
echo === Portfolio standalone setup ===
echo.
echo Step 1: Checking Node.js...
node --version
if errorlevel 1 (
  echo Node.js not found. Install LTS from https://nodejs.org then run this again.
  pause
  exit /b 1
)
echo.
echo Step 2: Enabling pnpm (comes with Node via Corepack)...
corepack enable
corepack prepare pnpm@10.18.0 --activate
pnpm --version
echo.
echo Step 3: Installing project packages (first time takes a few minutes)...
call pnpm install
echo.
echo Step 4: Creating your .env file if needed...
if not exist .env (
  copy .env.example .env
  echo.
  echo Created .env from .env.example
  echo OPEN .env IN VS CODE AND SET BETTER_AUTH_SECRET NOW, then run start-windows.bat
) else (
  echo .env already exists - keeping it.
)
echo.
echo Done. Next steps are in RUN-LOCALLY.md
pause
