import { randomInt } from "node:crypto";
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function makeWorldCode(): string { let out = ""; for (let i = 0; i < 6; i++) out += ALPHABET[randomInt(ALPHABET.length)]; return out; }
