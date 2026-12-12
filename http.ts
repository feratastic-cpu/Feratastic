import express from "express";
import cors from "cors";
import { matchMaker } from "colyseus";
import { CreateWorldSchema, JoinWorldSchema } from "@pixel-office/shared";
import { env } from "./config.js";
import { bearer, verifyAccessToken } from "./auth.js";
import { pool } from "./db/pool.js";
import { makeWorldCode } from "./world-code.js";
import { findOfficeRoom } from "./office-room.js";

export const app = express();
app.disable("x-powered-by");
app.use(cors({ origin: env.WEB_ORIGIN, credentials: false }));
app.use(express.json({ limit: "16kb" }));
app.get("/health", (_req,res) => res.json({ ok: true, service: "pixel-office-api" }));
app.use(async (req,res,next) => {
  if (req.path === "/health") return next();
  try { req.authUser = await verifyAccessToken(bearer(req.headers.authorization)); next(); }
  catch { res.status(401).json({ error: "UNAUTHORIZED", message: "Sesi tidak valid." }); }
});

declare global { namespace Express { interface Request { authUser?: { id: string; email?: string } } } }
const CreateSchema = CreateWorldSchema;
const JoinSchema = JoinWorldSchema;

app.post("/api/worlds", async (req,res) => {
  const parsed = CreateSchema.safeParse(req.body); if (!parsed.success) { res.status(400).json({ error: "INVALID_INPUT", details: parsed.error.flatten() }); return; }
  const user = req.authUser!; const profile = parsed.data.profile;
  for (let attempt=0; attempt<8; attempt++) {
    const code = makeWorldCode();
    const db = await pool.connect();
    try {
      await db.query("BEGIN");
      await db.query("INSERT INTO worlds (code, admin_user_id, status) VALUES ($1,$2,'active')", [code,user.id]);
      const room = await matchMaker.createRoom("office", { worldCode: code, adminUserId: user.id, ownerDisplayName: profile.displayName });
      await db.query("UPDATE worlds SET colyseus_room_id=$2 WHERE code=$1", [code,room]);
      await db.query("INSERT INTO world_members (world_code,user_id,display_name,avatar,role) VALUES ($1,$2,$3,$4,'admin') ON CONFLICT (world_code,user_id) DO NOTHING", [code,user.id,profile.displayName,profile.avatar]);
      await db.query("COMMIT"); res.status(201).json({ code, roomId: room }); return;
    } catch (error) {
      await db.query("ROLLBACK");
      if ((error as { code?: string }).code === "23505") continue;
      console.error(error); res.status(500).json({ error: "WORLD_CREATE_FAILED", message: "World gagal dibuat." }); return;
    } finally { db.release(); }
  }
  res.status(503).json({ error: "CODE_EXHAUSTED", message: "Tidak berhasil membuat kode unik. Coba lagi." });
});

app.post("/api/worlds/join", async (req,res) => {
  const parsed = JoinSchema.safeParse(req.body); if (!parsed.success) { res.status(400).json({ error: "INVALID_INPUT", details: parsed.error.flatten() }); return; }
  const { code, profile } = parsed.data;
  const result = await pool.query("SELECT code,colyseus_room_id,status FROM worlds WHERE code=$1", [code]);
  const world = result.rows[0]; if (!world || world.status !== "active" || !world.colyseus_room_id) { res.status(404).json({ error: "WORLD_NOT_FOUND", message: "World tidak ditemukan atau sudah ditutup." }); return; }
  const current = findOfficeRoom(code);
  if (current && current.state.players.size >= env.WORLD_MAX_PLAYERS) { res.status(409).json({ error: "WORLD_FULL", message: "World sudah mencapai 30 pemain." }); return; }
  await pool.query("INSERT INTO world_members (world_code,user_id,display_name,avatar,role,last_seen_at) VALUES ($1,$2,$3,$4,'member',NOW()) ON CONFLICT (world_code,user_id) DO UPDATE SET display_name=EXCLUDED.display_name, avatar=EXCLUDED.avatar, last_seen_at=NOW()", [code,req.authUser!.id,profile.displayName,profile.avatar]);
  res.json({ code, roomId: world.colyseus_room_id, profile });
});

app.post("/api/worlds/:code/voice-token", async (req,res) => {
  const code = String(req.params.code).toUpperCase();
  const room = findOfficeRoom(code); if (!room) { res.status(404).json({ error: "WORLD_OFFLINE" }); return; }
  try { const voice = await room.issueVoiceToken(req.authUser!.id); res.json(voice); }
  catch (error) { res.status(503).json({ error: "VOICE_UNAVAILABLE", message: error instanceof Error ? error.message : "Voice unavailable" }); }
});

app.use((error: unknown,_req: express.Request,res: express.Response,_next: express.NextFunction) => {
  console.error(error); res.status(500).json({ error: "INTERNAL_ERROR" });
});
