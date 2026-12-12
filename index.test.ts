import { describe, expect, it } from "vitest";
import { PlayerProfileSchema, WorldCodeSchema, ChatMessageSchema, WORLD_MAX_PLAYERS } from "./index";

describe("shared validation contracts", () => {
  it("accepts six-character world codes and normalizes case", () => expect(WorldCodeSchema.parse("ab12cd")).toBe("AB12CD"));
  it("rejects malformed world codes", () => expect(() => WorldCodeSchema.parse("TOO-LONG")).toThrow());
  it("limits chat messages", () => expect(() => ChatMessageSchema.parse("x".repeat(241))).toThrow());
  it("validates display names", () => expect(() => PlayerProfileSchema.parse({ displayName: "x" })).toThrow());
  it("keeps the approved world cap", () => expect(WORLD_MAX_PLAYERS).toBe(30));
});
