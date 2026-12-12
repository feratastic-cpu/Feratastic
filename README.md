# Pixel Office — Multiplayer Virtual Office

A TypeScript monorepo foundation for a server-authoritative, 2D pixel-art virtual office. The source is structured for manual upload to `feratastic-cpu/Feratastic`.

## Included
- React + Vite + TypeScript lobby and responsive office shell.
- Phaser 3 office scene with generated pixel-art tiles, keyboard and touch movement.
- Colyseus authoritative rooms, isolated by World Code, 30-player limit, six-character codes, meeting seats and spectators, admin moderation, chat and reconnect policy.
- LiveKit SFU token endpoint and server-enforced publish permissions for Only Speak / Mute.
- PostgreSQL schema and Supabase Auth JWT verification for production.
- Zod validation, Vitest tests, Playwright smoke test, Docker Compose for local PostgreSQL.

## Important implementation boundary
This is a runnable **MVP foundation**, not a claim of production readiness. Before public launch you must configure Supabase, PostgreSQL, LiveKit, TLS/WSS, secrets, deployment, monitoring, load testing and complete browser/device QA. The exact Figma artifact was not accessible in this task, so the UI uses an original documented pixel-office direction and tokens; it is not represented as pixel-perfect Figma conversion.

## Requirements
- Node.js 22 LTS (or newer compatible LTS)
- pnpm 9+
- PostgreSQL 16+
- LiveKit Cloud or self-hosted LiveKit for voice

## Quick start
1. Copy `.env.example` to `.env` and fill values.
2. `corepack enable && pnpm install`
3. Start PostgreSQL: `docker compose up -d postgres`
4. Apply schema: `pnpm db:migrate`
5. Run all apps: `pnpm dev`
6. Open `http://localhost:5173`.

For local-only development, set `DEV_AUTH_BYPASS=true` and `NODE_ENV=development`. The app then creates a local demo identity. **Never enable this in production.** Voice requires valid LiveKit credentials; without them the voice panel reports unavailable rather than pretending to connect.

## Monorepo
- `apps/web` — React UI, Phaser rendering, Colyseus client and LiveKit client.
- `apps/server` — Express API, Colyseus room, auth and LiveKit server SDK.
- `packages/shared` — shared Zod contracts and constants.
- `database` — PostgreSQL schema.
- `docs` — architecture, API, deployment and test plan.

## Product rules implemented
- A World uses the same office scene and is isolated by its own Colyseus room.
- World Code is six uppercase alphanumeric characters; DB uniqueness is authoritative.
- Maximum 30 connected/reserved participants per world.
- Only creator/admin can moderate or control meetings.
- Meeting has 12 seats by default: admin first, then join order; remaining players spectate.
- Meeting locks seated players in place until admin ends it.
- Admin disconnect does not destroy the world; admin has a 5-minute reconnect reservation and is not automatically replaced.
- Unexpected participant disconnect has a 45-second reconnect reservation.
- Chat and movement are broadcast only inside the same room.

## Upload instructions
Upload the **contents** of this folder to the repository root, preserving paths. Do not upload the parent folder as an extra nested directory. Commit to a feature branch first if possible.

## Security checklist before production
See `docs/SECURITY.md`. In particular, configure Supabase JWT issuer/audience and LiveKit API credentials, use HTTPS/WSS, restrict CORS, set rate limits at the edge, and run the full test/load suite. Never expose `LIVEKIT_API_SECRET` or Supabase service-role credentials to the browser.
