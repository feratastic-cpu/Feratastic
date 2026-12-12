export type MeetingCandidate = { sessionId: string; isAdmin: boolean };
export function chooseMeetingSeats(joinedInOrder: MeetingCandidate[], capacity: number): Set<string> {
  const admin = joinedInOrder.filter(p => p.isAdmin);
  const members = joinedInOrder.filter(p => !p.isAdmin);
  return new Set([...admin, ...members].slice(0, Math.max(0, capacity)).map(p => p.sessionId));
}
export function mayPublishVoice(player: { isAdmin: boolean; mutedByAdmin: boolean }, onlySpeak: boolean): boolean {
  return !player.mutedByAdmin && (!onlySpeak || player.isAdmin);
}
export function mayMove(_player: { isSeated: boolean }, meetingActive: boolean): boolean {
  return !meetingActive;
}
