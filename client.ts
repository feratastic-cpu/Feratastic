import { Client, Room } from "@colyseus/sdk";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { PlayerSnapshot } from "@pixel-office/shared";

const serverUrl = import.meta.env.VITE_SERVER_URL || "http://localhost:2567";
const colyseusUrl = serverUrl.replace(/^http/, "ws");
let supabase: SupabaseClient | null = null;
if (import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY) supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY);
export async function getSession() {
  if (supabase) {
    const { data, error } = await supabase.auth.getSession(); if (error) throw error;
    if (data.session) return { userId: data.session.user.id, accessToken: data.session.access_token };
    const { data: anon, error: signInError } = await supabase.auth.signInAnonymously(); if (signInError || !anon.session) throw signInError ?? new Error("Gagal membuat sesi.");
    return { userId: anon.session.user.id, accessToken: anon.session.access_token };
  }
  if (import.meta.env.VITE_DEV_AUTH_BYPASS === "true") { let userId = localStorage.getItem("pixel-dev-user-id"); if (!userId) { userId = crypto.randomUUID(); localStorage.setItem("pixel-dev-user-id", userId); } return { userId, accessToken: `local-dev-token:${userId}` }; }
  throw new Error("Auth belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.");
}
export async function api<T>(path: string, body?: unknown): Promise<T> {
  const session = await getSession();
  const response = await fetch(`${serverUrl}${path}`, { method: body ? "POST" : "GET", headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.accessToken}` }, ...(body ? { body: JSON.stringify(body) } : {}) });
  const data = await response.json(); if (!response.ok) throw new Error(data.message ?? data.error ?? "Permintaan gagal."); return data as T;
}
export async function createWorld(profile: { displayName: string; avatar: string }) { return api<{ code: string; roomId: string }>("/api/worlds", { profile }); }
export async function joinWorld(code: string, profile: { displayName: string; avatar: string }) { return api<{ code: string; roomId: string; profile: typeof profile }>("/api/worlds/join", { code, profile }); }
export async function connectRoom(roomId: string, worldCode: string, profile: { displayName: string; avatar: string }): Promise<Room> {
  const session = await getSession(); const client = new Client(colyseusUrl);
  return client.joinById(roomId, { accessToken: session.accessToken, worldCode, ...profile });
}
export async function getVoiceToken(code: string) { return api<{ serverUrl: string; token: string; canPublish: boolean }>(`/api/worlds/${code}/voice-token`, {}); }
