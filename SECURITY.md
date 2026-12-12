# Security and launch gates

- Disable `DEV_AUTH_BYPASS`; use Supabase JWT verification with correct issuer/audience.
- Enforce HTTPS/WSS and strict CORS. Add edge/API rate limits for world creation, join attempts and chat; six-character codes still need brute-force throttling.
- Store secrets only in server environment. Never expose LiveKit API secret or Supabase service role key.
- Add abuse controls: name filtering, chat flood limits, kick audit events and world code brute-force protection.
- Persist membership and world lifecycle transitions transactionally. Review race conditions around capacity and room creation under concurrent requests.
- The in-memory Colyseus registry is single-process. Add shared presence/driver and durable orchestration before replicas.
- Review LiveKit token expiry/refresh and participant identity lifecycle. Test permission revocation while a client is already publishing.
- Configure database backups, TLS, logs, metrics, error tracking and incident response.
- Do not record audio by default. Publish clear voice/chat privacy notices and retention rules.
- Complete security review and load tests at 30 clients per world, then multiple concurrent worlds.
