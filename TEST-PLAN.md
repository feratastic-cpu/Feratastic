# Test plan

## Automated
- Shared Zod contract tests: valid/invalid world codes, player names and chat length.
- World code tests: six safe uppercase characters (DB primary key remains the uniqueness authority).
- Build/typecheck every workspace package.
- Playwright smoke test for lobby rendering and responsive viewport.

## Required integration tests before release
1. Two browser contexts create/join same world and see synchronized movement/chat.
2. Two different world codes never see each other's state or chat.
3. 30-player capacity accepted; 31st rejected, including simultaneous join race.
4. Non-admin cannot start/end meeting, kick, mute or enable Only Speak by crafting messages.
5. Meeting assigns Admin first, then join order; overflow becomes spectator; seated players cannot move until End Meeting.
6. Admin drop/reconnect inside 300 seconds retains Admin; after timeout the room lifecycle is deterministic and no privilege transfer occurs.
7. Individual mute and Only Speak revoke LiveKit publish permission for already-connected participants.
8. Reconnect after transient network loss restores the same player identity and position.
9. Mobile touch controls, safe areas, orientation changes, low-end Android performance and iOS Safari audio permission flow.
10. Load test multiple worlds and verify no cross-world broadcast, memory leak or room starvation.
