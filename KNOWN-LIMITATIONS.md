# Known limitations in this delivery

This bundle is a structured MVP codebase, not a production-certified service. The following are deliberately visible rather than hidden behind fake controls:

- The exact Figma file URL/node was not available in the coding task. The lobby and office visuals are an original pixel-art implementation using shared visual tokens, not a verified pixel-perfect Figma port.
- The office map is drawn procedurally in Phaser. Final tilemap art, furniture collision polygons, avatar sprite sheets and animation sets are still required.
- Movement is server-simulated from validated directional intent and bounded to the office; detailed obstacle collision and anti-cheat speed anomaly detection remain to be added.
- The volume slider is not shown because output-volume behavior is not yet wired. Browser microphone mute and server permission enforcement are included.
- LiveKit permission changes are issued by the server. Validate revocation against the selected LiveKit deployment/version in integration tests before public use.
- If the Admin reconnect reservation expires during an active meeting, the server ends that meeting as a documented safety fallback; Admin privileges are not transferred.
- Database world/member metadata is minimal. Add world expiry, stale room reconciliation, member last-seen updates and audit records before production.
- Current Colyseus room registry and matchmaking target one server process. Redis-backed presence/driver and durable routing are mandatory before horizontal scaling.
- Automated integration tests for real WebSocket sessions, voice permissions, reconnects, 30-player load and mobile Safari/Chrome are not executed in this environment.
- Dependency ranges are declared, but a lockfile was not generated because package registry access was unavailable in the build environment. Run `pnpm install` in a network-enabled environment and commit `pnpm-lock.yaml`.
