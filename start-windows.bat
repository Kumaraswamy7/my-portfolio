@echo off
title Portfolio (standalone)
echo Starting database (Docker, if installed)...
docker compose up -d db
echo.
echo Starting website on http://localhost:3000  (Ctrl+C to stop)
call pnpm dev
pause
