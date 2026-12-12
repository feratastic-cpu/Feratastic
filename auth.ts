import { createRemoteJWKSet, jwtVerify } from "jose";
import { env } from "./config.js";
export type AuthUser = { id: string; email?: string };
let jwks: ReturnType<typeof createRemoteJWKSet> | undefined;
export async function verifyAccessToken(token: string): Promise<AuthUser> {
  if (env.NODE_ENV === "development" && env.DEV_AUTH_BYPASS === "true" && /^local-dev-token:[0-9a-f-]{36}$/i.test(token)) return { id: token.slice("local-dev-token:".length) };
  if (!env.SUPABASE_URL) throw new Error("Supabase Auth is not configured.");
  jwks ??= createRemoteJWKSet(new URL(`${env.SUPABASE_URL}/auth/v1/.well-known/jwks.json`));
  const { payload } = await jwtVerify(token, jwks, { issuer: `${env.SUPABASE_URL}/auth/v1`, audience: env.SUPABASE_JWT_AUD });
  if (typeof payload.sub !== "string") throw new Error("Token subject missing.");
  return { id: payload.sub, ...(typeof payload.email === "string" ? { email: payload.email } : {}) };
}
export function bearer(header: string | undefined): string {
  const match = header?.match(/^Bearer\s+(.+)$/i); if (!match) throw new Error("Authorization bearer token required."); return match[1]!;
}
