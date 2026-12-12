# HTTP and realtime contract

All `/api/*` endpoints require `Authorization: Bearer <Supabase access token>`.

- `GET /health` — process liveness.
- `POST /api/worlds` — `{ profile: { displayName, avatar } }` returns `{ code, roomId }`.
- `POST /api/worlds/join` — `{ code, profile }` returns `{ code, roomId, profile }`.
- `POST /api/worlds/:code/voice-token` — returns LiveKit URL, short-lived token and server-computed publish capability.

Colyseus room name: `office`.

Client messages:
- `move`: `{dx,dy,direction,moving}` — validated input intent; server advances positions in its simulation loop.
- `chat`: `{text}` — 1–240 chars, broadcast within the room only.
- `meeting:start`, `meeting:end` — Admin only.
- `admin:kick`: `{targetUserId}` — Admin only.
- `admin:mute`: `{targetUserId,muted}` — Admin only.
- `admin:only-speak`: `{enabled}` — Admin only.

Server messages: `chat`, `system`, `meeting`, `voice-policy`.
