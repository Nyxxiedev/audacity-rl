# Audacity — Rocket League

Single-page site for **Audacity**, a Rocket League collective. Node.js + TypeScript server,
server-rendered EJS page, and a real application endpoint.

## Stack

- **Node.js + TypeScript** (strict)
- **Express 5** server
- **EJS** server-rendered template
- Typed site content in `src/data/site.ts`
- Vanilla CSS/JS front end (same V1 visuals)
- Applications appended to `data/applications.ndjson`

## Run it

```bash
npm install
cp .env.example .env      # optional
npm run dev               # http://localhost:3000
```

Production:

```bash
npm run build
npm start                 # serves dist/server.js
```

Type check only:

```bash
npm run typecheck
```

## Environment

| Variable         | Default | Purpose                          |
| ---------------- | ------- | -------------------------------- |
| `PORT`           | `3000`  | HTTP port                        |
| `DISCORD_INVITE` | `https://discord.gg/uyapdfpjaH` | Discord invite used across CTAs |

Set your real invite in `.env`, or export `DISCORD_INVITE` in the host environment. `/join`
redirects straight to this URL.

## Project structure

```
src/
  server.ts        Express app, routes, validation, rate limit
  data/site.ts     Typed roster / stats / media / principles / socials
views/
  index.ejs        Home page
  roster.ejs       Roster page
  media.ejs        Media page
  partials/        Shared head/nav and footer
public/
  styles.css       Visual system
  script.js        Nav, reveals, form POST
  assets/          Emblem
data/              Created at boot; application submissions (gitignored)
```

## Routes

- `/` — hero, about, roster preview, stats, media preview, join + application form
- `/roster` — full roster
- `/media` — full media grid
- `/join` — 302 redirect to the Discord invite
- `GET /api/health` → `{ ok, uptime }`
- `POST /api/apply` → validates `handle`, `discord`, `rank`, `role`, `message`, stores an NDJSON
  record, returns `201 { ok: true }`
- Basic in-memory rate limit: 5 submissions per IP per 10 minutes.

## Editing content

Roster, stats, media cards, principles, and social links live in `src/data/site.ts`. Form rank/role
options are shared between the page and server validation, so adding an option in one place keeps
both in sync.

## Before going live

- Set `DISCORD_INVITE`.
- Replace placeholder roster, stats, media links, and social URLs.
- Decide where applications should go — the NDJSON file is fine for a small org; swap in
  Discord webhooks, email, or a database for production.
- Put the app behind HTTPS and a reverse proxy (Caddy/nginx) or deploy to a Node host.

## Design

Deep black (`#050506`), electric yellow (`#ffd400`), emblem cyan (`#21c9e8`). Anton display type,
Inter body, uppercase throughout. Pages: home, roster, media, Discord redirect.
