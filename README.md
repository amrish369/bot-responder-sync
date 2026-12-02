# CineRadar Media Engine

> Telegram-first media catalog and automation backend for indexing, searching, organizing, and delivering movie and TV-series files.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB)](https://react.dev/)
[![Telegram](https://img.shields.io/badge/Telegram-grammY-26A5E4)](https://grammy.dev/)
[![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E)](https://supabase.com/)
[![TMDB](https://img.shields.io/badge/Metadata-TMDB-01B4E4)](https://www.themoviedb.org/)

---

## Overview

CineRadar Media Engine powers a Telegram-based media catalog with a web catalog interface. It combines Telegram Bot API workflows, Supabase-backed metadata and user data, and TMDB metadata lookup.

The codebase uses TypeScript, grammY, React 19, TanStack Start/Router, Vite, and the Cloudflare Vite integration.

## Current capabilities

### Telegram bot
- Search indexed catalog entries using the bot's search utilities.
- Deliver selected files to Telegram chats using stored Telegram file references or storage-channel message references.
- Handle user requests and automatically match newly added media against pending requests.
- Track users, user requests, chat activity, and banned users.
- Support admin workflows for media management, user management, broadcasts, and migration operations.
- Enforce configured group/channel membership before bot use, with membership status cached in Supabase.
- Apply temporary-message cleanup to bot replies.

### Media parsing and catalog organization
- Parse movie and series captions/file names into structured metadata.
- Recognize common season and episode formats, including `S01E01`, `S01 EP 01-08`, `Season 2 Episode 4`, and combined/complete-season labels.
- Extract title, year, language, quality, season, episode range, and combined-file metadata.
- Group detected series catalog rows by normalized title and year.
- Sort season/episode entries naturally and prioritize combined files.
- Calculate covered and missing episode ranges from indexed series entries.

> **Series feature status:** Parsing, catalog grouping, sorting, and episode-coverage helpers are present in the backend. A complete interactive Telegram flow for series overview → season buttons → episode/quality selection, plus one-click bulk season delivery, should be treated as pending until implemented and tested end to end.

### TMDB metadata
- Search movie and TV titles.
- Fetch movie and TV details by TMDB ID.
- Retrieve TV season metadata and episode information.
- Resolve metadata such as title, poster/backdrop, overview, release/air dates, and external IDs where returned by TMDB.

### Web catalog / Telegram Mini App
- Browse catalog posters and media entries through the `/app` route.
- Filter catalog results by quality.
- Open the catalog experience from Telegram when a public HTTPS site URL is configured.
- Provide movie-specific web pages through the movie route utilities.

### Storage and maintenance
- Archive media to a configured Telegram storage channel.
- Resume and monitor legacy-file migration progress.
- Fall back to a stored Telegram file ID if copying a storage-channel message fails.
- Store short-lived callback/search payloads in Supabase and clean up expired payloads.

## Technology stack

| Area | Technology |
|---|---|
| Language | TypeScript |
| Telegram bot | [grammY](https://grammy.dev/) |
| Web application | React 19, TanStack Start, TanStack Router |
| Build tooling | Vite |
| Database / backend | Supabase |
| Media metadata | TMDB API |
| Deployment integration | Cloudflare Vite plugin |

## Repository layout

```text
src/
├── integrations/
│   └── supabase/       # Supabase clients and generated database types
├── lib/
│   └── telegram/       # Bot, search, parsing, TMDB, storage, membership and DB logic
└── routes/             # TanStack Start application routes
```

## Getting started

### Requirements
- Node.js compatible with the installed Vite toolchain
- npm
- A Telegram bot token
- A Supabase project with the database schema expected by the application
- A TMDB API key

### Install

```bash
git clone https://github.com/amrish369/cineradar-media-engine.git
cd cineradar-media-engine
npm install
```

### Environment variables

Configure these in your local environment or deployment platform. Never commit real credentials.

| Variable | Required | Purpose |
|---|---:|---|
| `BOT_TOKEN` | Yes | Telegram bot token |
| `SUPABASE_URL` | Yes | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-side Supabase access; keep secret |
| `TMDB_API_KEY` | Yes | TMDB API access |
| `ADMIN_ID` or `ADMIN_IDS` | No | Admin Telegram user ID(s) |
| `CHANNEL` | No | Primary channel/group configuration |
| `BACKUP_CHANNEL` | No | Backup channel configuration |
| `BOT_USERNAME` | No | Bot username override |
| `VITE_SUPABASE_URL` | Build-dependent | Public Supabase URL for client-side integration |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Build-dependent | Public Supabase publishable/anon key |

Optional channel and bot settings have code defaults. Review `src/lib/telegram/config.server.ts` before changing deployment configuration.

### Run locally

```bash
npm run dev
```

### Validate and build

```bash
npm run lint
npm run build
```

Other available scripts:

```bash
npm run build:dev
npm run preview
```

## Security notes

- Keep `BOT_TOKEN`, `SUPABASE_SERVICE_ROLE_KEY`, and `TMDB_API_KEY` in server-side environment variables or deployment secrets.
- Never expose the Supabase service-role key through client-side code.
- Do not commit `.env` files, tokens, webhook secrets, or private channel credentials.
- Use least-privilege access for deployment and database credentials.

## Roadmap

- Complete interactive series navigation: series overview, season selection, episode list, and quality selection.
- Add reliable one-click season delivery with sequential sending, Telegram FloodWait handling, retry, progress, and cancellation.
- Surface season completeness and missing-episode reports to users and admins.
- Complete the user-facing TMDB TV search and request experience for titles not yet in the catalog.
- Expand automated tests for parser edge cases, catalog grouping, callback flows, and delivery failure handling.

## Contributing

1. Create a feature branch.
2. Keep changes focused and preserve existing movie workflows.
3. Run `npm run lint` and `npm run build`.
4. Include tests for new parsing, search, or delivery behavior.
5. Open a pull request with a concise description and test results.

## Maintainer

**Amrish Yadav**  
GitHub: [@amrish369](https://github.com/amrish369)

---

CineRadar Media Engine — a modular foundation for a smarter Telegram media catalog.
