import { Client, Room } from "colyseus";
import { MapSchema, Schema, type } from "@colyseus/schema";
import { randomUUID } from "node:crypto";
import { ChatMessageSchema, KickSchema, MuteSchema, MoveSchema, OnlySpeakSchema, WORLD_MAX_PLAYERS, type Direction } from "@pixel-office/shared";
import { env, voiceEnabled } from "./config.js";
import { chooseMeetingSeats, mayMove, mayPublishVoice } from "./policy.js";
import { AccessToken, RoomServiceClient } from "livekit-server-sdk";

class PlayerState extends Schema {
  @type("string") userId = "";
  @type("string") displayName = "";
  @type("string") avatar = "sage";
  @type("number") x = 480;
  @type("number") y = 330;
  @type("string") direction: Direction = "down";
  @type("boolean") moving = false;
  @type("boolean") connected = true;
  @type("boolean") isAdmin = false;
  @type("boolean") isSeated = false;
  @type("boolean") isSpectator = false;
  @type("boolean") mutedByAdmin = false;
  @type("number") inputX = 0;
  @type("number") inputY = 0;
  @type("number") joinedAt = Date.now();
}
class OfficeState extends Schema {
  @type({ map: PlayerState }) players = new MapSchema<PlayerState>();
  @type("boolean") meetingActive = false;
  @type("boolean") onlySpeak = false;
  @type("number") meetingStartedAt = 0;
  @type("number") seatCapacity = env.MEETING_SEAT_COUNT;
  @type("string") worldCode = "";
}
type RoomOptions = { worldCode: string; adminUserId: string; ownerDisplayName: string };
type AuthPayload = { userId: string; displayName: string; avatar: string };

const liveKitApi = voiceEnabled ? new RoomServiceClient(env.LIVEKIT_URL!.replace(/^wss:/, "https:").replace(/^ws:/, "http:"), env.LIVEKIT_API_KEY!, env.LIVEKIT_API_SECRET!) : null;
const roomRegistry = new Map<string, OfficeRoom>();
export function findOfficeRoom(code: string): OfficeRoom | undefined { return roomRegistry.get(code); }

export class OfficeRoom extends Room<{ state: OfficeState }> {
  declare state: OfficeState;
  private adminUserId = "";
  private liveKitRoom = "";
  private readonly joinedOrder: string[] = [];

  onCreate(options: RoomOptions) {
    this.maxClients = WORLD_MAX_PLAYERS;
    this.autoDispose = false;
    this.state = new OfficeState();
    this.state.worldCode = options.worldCode;
    this.adminUserId = options.adminUserId;
    this.setSimulationInterval((deltaTime) => this.updateMovement(deltaTime));
    this.liveKitRoom = `office-${options.worldCode.toLowerCase()}`;
    roomRegistry.set(options.worldCode, this);
    this.onMessage("move", (client, raw) => this.handleMove(client, raw));
    this.onMessage("chat", (client, raw) => this.handleChat(client, raw));
    this.onMessage("meeting:start", (client) => this.startMeeting(client));
    this.onMessage("meeting:end", (client) => this.endMeeting(client));
    this.onMessage("admin:kick", (client, raw) => this.kickPlayer(client, raw));
    this.onMessage("admin:mute", (client, raw) => void this.setMute(client, raw));
    this.onMessage("admin:only-speak", (client, raw) => void this.setOnlySpeak(client, raw));
  }

  async onAuth(_client: Client, options: { accessToken?: string; displayName?: string; avatar?: string; worldCode?: string }): Promise<AuthPayload> {
    if (String(options.worldCode ?? "").toUpperCase() !== this.state.worldCode) throw new Error("Kode world tidak cocok.");
    const { verifyAccessToken } = await import("./auth.js");
    const user = await verifyAccessToken(options.accessToken ?? "");
    const displayName = String(options.displayName ?? "Guest").trim().slice(0, 20);
    if (displayName.length < 2) throw new Error("Nama pemain minimal 2 karakter.");
    const avatar = ["sage", "coral", "sky", "violet", "amber"].includes(String(options.avatar)) ? String(options.avatar) : "sage";
    return { userId: user.id, displayName, avatar };
  }

  onJoin(client: Client, _options: unknown, auth: AuthPayload) {
    if ([...this.state.players.values()].some(p => p.userId === auth.userId && p.connected)) throw new Error("Akun ini sudah berada di world.");
    const player = new PlayerState();
    player.userId = auth.userId; player.displayName = auth.displayName; player.avatar = auth.avatar;
    player.isAdmin = auth.userId === this.adminUserId;
    player.x = player.isAdmin ? 480 : 120 + Math.random() * 720;
    player.y = player.isAdmin ? 440 : 110 + Math.random() * 380;
    player.joinedAt = Date.now();
    this.state.players.set(client.sessionId, player);
    this.joinedOrder.push(client.sessionId);
    this.broadcast("system", { text: `${auth.displayName} bergabung.` });
  }

  async onDrop(client: Client) {
    const player = this.state.players.get(client.sessionId); if (!player) return;
    player.connected = false; player.moving = false;
    const seconds = player.isAdmin ? env.ADMIN_RECONNECT_SECONDS : env.PLAYER_RECONNECT_SECONDS;
    try { await this.allowReconnection(client, seconds); }
    catch { this.removePlayer(client.sessionId); }
  }
  onReconnect(client: Client) {
    const player = this.state.players.get(client.sessionId); if (player) player.connected = true;
  }
  onLeave(client: Client) { this.removePlayer(client.sessionId); }
  onDispose() { roomRegistry.delete(this.state.worldCode); }

  private removePlayer(sessionId: string) {
    const player = this.state.players.get(sessionId);
    const adminExpired = Boolean(player?.isAdmin);
    if (player) { this.state.players.delete(sessionId); this.broadcast("system", { text: `${player.displayName} keluar.` }); }
    const i = this.joinedOrder.indexOf(sessionId); if (i >= 0) this.joinedOrder.splice(i, 1);
    // No admin succession: if the Admin's reconnect reservation expires during a meeting,
    // release the seats so the remaining world is not permanently soft-locked.
    if (adminExpired && this.state.meetingActive) {
      this.state.meetingActive = false; this.state.meetingStartedAt = 0; this.state.onlySpeak = false;
      for (const p of this.state.players.values()) { p.isSeated = false; p.isSpectator = false; p.inputX = 0; p.inputY = 0; }
      void this.applyVoicePermissions();
      this.broadcast("meeting", { active: false, seatsUsed: 0, seatCapacity: this.state.seatCapacity, reason: "admin_reconnect_expired" });
    }
    if (this.state.players.size === 0) this.disconnect();
  }
  private playerFor(client: Client) { return this.state.players.get(client.sessionId); }
  private requireAdmin(client: Client) { const p = this.playerFor(client); if (!p?.isAdmin) throw new Error("Aksi hanya untuk Admin."); return p; }
  private handleMove(client: Client, raw: unknown) {
    const player = this.playerFor(client); if (!player || !mayMove(player, this.state.meetingActive)) return;
    const parsed = MoveSchema.safeParse(raw); if (!parsed.success) return;
    const { dx, dy, direction, moving } = parsed.data;
    player.inputX = moving ? dx : 0; player.inputY = moving ? dy : 0; player.direction = direction; player.moving = moving;
  }

  private updateMovement(deltaTime: number) {
    const step = Math.min(deltaTime, 100) / 1000 * 150;
    for (const player of this.state.players.values()) {
      if (!player.connected || !player.moving || (this.state.meetingActive && player.isSeated)) continue;
      const magnitude = Math.hypot(player.inputX, player.inputY) || 1;
      player.x = Math.max(36, Math.min(924, player.x + (player.inputX / magnitude) * step));
      player.y = Math.max(36, Math.min(604, player.y + (player.inputY / magnitude) * step));
    }
  }

  private handleChat(client: Client, raw: unknown) {
    const player = this.playerFor(client); const parsed = ChatMessageSchema.safeParse(raw);
    if (!player || !parsed.success) return;
    this.broadcast("chat", { id: randomUUID(), userId: player.userId, displayName: player.displayName, text: parsed.data.text, createdAt: Date.now() });
  }
  private startMeeting(client: Client) {
    this.requireAdmin(client); if (this.state.meetingActive) return;
    this.state.meetingActive = true; this.state.meetingStartedAt = Date.now();
    const ordered = this.joinedOrder.map(id => [id, this.state.players.get(id)] as const).filter((entry): entry is readonly [string, PlayerState] => Boolean(entry[1]));
    const seatIds = chooseMeetingSeats(ordered.map(([sessionId,p]) => ({ sessionId, isAdmin: p.isAdmin })), this.state.seatCapacity);
    const seated = ordered.filter(([id]) => seatIds.has(id));
    const seats = [[390,235],[480,235],[570,235],[390,330],[480,330],[570,330],[390,425],[480,425],[570,425],[300,330],[660,330],[480,145]];
    for (const [id,p] of ordered) {
      p.isSeated = seatIds.has(id); p.isSpectator = !p.isSeated; p.moving = false; p.inputX = 0; p.inputY = 0;
      if (p.isSeated) { const index = seated.findIndex(([sid]) => sid === id); const pos = seats[index] ?? [480, 330]; p.x = pos[0]!; p.y = pos[1]! + 24; }
    }
    this.broadcast("meeting", { active: true, seatsUsed: seated.length, seatCapacity: this.state.seatCapacity });
  }
  private endMeeting(client: Client) {
    this.requireAdmin(client); if (!this.state.meetingActive) return;
    this.state.meetingActive = false; this.state.meetingStartedAt = 0; this.state.onlySpeak = false;
    for (const p of this.state.players.values()) { p.isSeated = false; p.isSpectator = false; p.inputX = 0; p.inputY = 0; p.x = 480 + (Math.random() * 80 - 40); p.y = 480 + (Math.random() * 30); }
    void this.applyVoicePermissions();
    this.broadcast("meeting", { active: false, seatsUsed: 0, seatCapacity: this.state.seatCapacity });
  }
  private kickPlayer(client: Client, raw: unknown) {
    this.requireAdmin(client); const parsed = KickSchema.safeParse(raw);
    if (!parsed.success) return;
    const target = parsed.data.targetUserId;
    const entry = [...this.state.players.entries()].find(([,p]) => p.userId === target && !p.isAdmin);
    if (!entry) return;
    const [sessionId] = entry; const targetClient = this.clients.find(c => c.sessionId === sessionId);
    targetClient?.leave(4003, "Removed by admin"); this.removePlayer(sessionId);
  }
  private async setMute(client: Client, raw: unknown) {
    this.requireAdmin(client); const parsed = MuteSchema.safeParse(raw);
    if (!parsed.success) return;
    const player = [...this.state.players.values()].find(p => p.userId === parsed.data.targetUserId && !p.isAdmin); if (!player) return;
    player.mutedByAdmin = parsed.data.muted; await this.applyVoicePermissions();
  }
  private async setOnlySpeak(client: Client, raw: unknown) {
    this.requireAdmin(client); const parsed = OnlySpeakSchema.safeParse(raw);
    if (!parsed.success) return;
    this.state.onlySpeak = parsed.data.enabled; await this.applyVoicePermissions();
    this.broadcast("voice-policy", { onlySpeak: parsed.data.enabled });
  }
  private async applyVoicePermissions() {
    if (!liveKitApi) return;
    for (const p of this.state.players.values()) {
      const canPublish = mayPublishVoice(p, this.state.onlySpeak);
      try { await liveKitApi.updateParticipant(this.liveKitRoom, p.userId, { permission: { canSubscribe: true, canPublish, canPublishData: false } }); }
      catch (error) { console.warn("LiveKit permission update failed", error); }
    }
  }
  async issueVoiceToken(userId: string) {
    if (!voiceEnabled || !env.LIVEKIT_API_KEY || !env.LIVEKIT_API_SECRET || !env.LIVEKIT_URL) throw new Error("Voice belum dikonfigurasi oleh server.");
    const player = [...this.state.players.values()].find(p => p.userId === userId && p.connected);
    if (!player) throw new Error("Pemain tidak ditemukan di world.");
    const canPublish = mayPublishVoice(player, this.state.onlySpeak);
    const token = new AccessToken(env.LIVEKIT_API_KEY, env.LIVEKIT_API_SECRET, { identity: userId, ttl: "1h" });
    token.addGrant({ roomJoin: true, room: this.liveKitRoom, canSubscribe: true, canPublish, canPublishData: false });
    return { serverUrl: env.LIVEKIT_URL, token: await token.toJwt(), canPublish };
  }
}
