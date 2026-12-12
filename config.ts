import "dotenv/config";
import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(2567),
  WEB_ORIGIN: z.string().url().default("http://localhost:5173"),
  DATABASE_URL: z.string().min(1),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_JWT_AUD: z.string().default("authenticated"),
  DEV_AUTH_BYPASS: z.enum(["true", "false"]).default("false"),
  LIVEKIT_URL: z.string().optional(), LIVEKIT_API_KEY: z.string().optional(), LIVEKIT_API_SECRET: z.string().optional(),
  WORLD_MAX_PLAYERS: z.coerce.number().int().min(1).max(30).default(30),
  MEETING_SEAT_COUNT: z.coerce.number().int().min(1).max(30).default(12),
  ADMIN_RECONNECT_SECONDS: z.coerce.number().int().positive().default(300),
  PLAYER_RECONNECT_SECONDS: z.coerce.number().int().positive().default(45),
});
export const env = EnvSchema.parse(process.env);
export const voiceEnabled = Boolean(env.LIVEKIT_URL && env.LIVEKIT_API_KEY && env.LIVEKIT_API_SECRET);
if (env.NODE_ENV === "production" && env.DEV_AUTH_BYPASS === "true") throw new Error("DEV_AUTH_BYPASS must be disabled in production.");
