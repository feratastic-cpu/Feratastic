# Architecture

## Runtime boundaries
- Browser: React owns lobby, settings, roster, chat and controls. Phaser owns only the game canvas. `GameCanvas` creates Phaser in an effect and destroys it in cleanup to avoid duplicate renderers under React Strict Mode.
- Realtime game state: Colyseus room is authoritative. Client sends input intent; server validates bounds and meeting lock and broadcasts schema deltas.
- Voice: LiveKit SFU transports audio. WebSocket carries game state and signaling/control only; audio media does not pass through Colyseus.
- Persistence: PostgreSQL stores world identity and membership metadata. Active room state is held in Colyseus. A multi-instance deployment needs a shared presence/driver and durable room lifecycle strategy before scaling horizontally.
- Auth: Supabase Auth JWT is verified by the API and Colyseus auth hook. Development bypass is strictly local-only.

## World lifecycle
1. Authenticated creator requests `POST /api/worlds`.
2. Server inserts unique six-character code and creates a Colyseus room; room creator becomes Admin.
3. Joiner requests `POST /api/worlds/join`, then joins the returned room ID using a verified token.
4. Room filters state by its own instance; a world code is never accepted as authority for another world.
5. Empty rooms dispose; the Admin's reconnect reservation keeps a dropped Admin's player slot for 300 seconds.

## Meeting policy
- Default seat capacity: 12, configurable up to 30.
- Seat ordering: Admin first, then join order.
- Overflow: spectator. Seated players cannot move while meeting is active.
- Only Admin can start/end meeting, kick, mute or enable Only Speak.
- Admin disconnect does not transfer privileges. A reconnect reservation is kept for five minutes. If that reservation expires during a meeting, the server ends the meeting to avoid permanently locking the world; no replacement Admin is appointed.

## Voice authorization
- Server issues LiveKit token with `canPublish` derived from authoritative mute and Only Speak state.
- Admin permission updates use LiveKit `updateParticipant` server API. Only Speak removes publish permission for non-admins; mute removes publish permission for a selected member.
- The client microphone toggle is UX only. Server-issued permissions are the security boundary.

## Scaling note
The current implementation targets one Node.js process/one room process. For multi-instance production, add Colyseus Redis presence/driver and durable world-to-room routing, and ensure the LiveKit room lifecycle is managed. Do not scale horizontally by simply adding replicas without shared matchmaking/presence.
