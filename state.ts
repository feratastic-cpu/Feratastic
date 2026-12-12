import { create } from "zustand";
export type Screen = "lobby" | "office";
type State = { screen: Screen; displayName: string; avatar: string; worldCode: string; userId: string; accessToken: string; set: (v: Partial<State>) => void };
export const useAppState = create<State>((set) => ({ screen: "lobby", displayName: localStorage.getItem("pixel-name") ?? "Pixel Guest", avatar: localStorage.getItem("pixel-avatar") ?? "sage", worldCode: "", userId: "", accessToken: "", set: (v) => set(v) }));
