import { describe, expect, it } from "vitest";
import { chooseMeetingSeats, mayMove, mayPublishVoice } from "./policy.js";

describe("authoritative office policies", () => {
  it("always gives the first seat to the Admin and preserves join order", () => {
    const seats = chooseMeetingSeats([{sessionId:"m1",isAdmin:false},{sessionId:"host",isAdmin:true},{sessionId:"m2",isAdmin:false}],2);
    expect([...seats]).toEqual(["host","m1"]);
  });
  it("marks overflow players as spectators by excluding them from seats", () => {
    const seats = chooseMeetingSeats([{sessionId:"host",isAdmin:true},{sessionId:"a",isAdmin:false},{sessionId:"b",isAdmin:false}],2);
    expect(seats.has("b")).toBe(false);
  });
  it("denies voice publishing to muted members and non-admins under Only Speak", () => {
    expect(mayPublishVoice({isAdmin:false,mutedByAdmin:true},false)).toBe(false);
    expect(mayPublishVoice({isAdmin:false,mutedByAdmin:false},true)).toBe(false);
    expect(mayPublishVoice({isAdmin:true,mutedByAdmin:false},true)).toBe(true);
  });
  it("locks seated players and spectators during meetings", () => {
    expect(mayMove({isSeated:true},true)).toBe(false);
    expect(mayMove({isSeated:false},true)).toBe(false);
    expect(mayMove({isSeated:true},false)).toBe(true);
  });
});
