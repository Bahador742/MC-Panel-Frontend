import { create } from "zustand";
import { ServerStatus } from "../type & schema/types/minecraft";

type Stats = {
  status: ServerStatus;
  playersOnline: any;
};

interface MinecraftState {
  stats: Stats;
  players: number;
  logs: string[];

  setStats: (status: Stats) => void;
  setPlayers: (players: number) => void;
  addLog: (log: string) => void;
}

export const useMinecraftStore = create<MinecraftState>((set) => ({
  stats: {
    status: ServerStatus.OFFLINE,
    playersOnline: 0
  },
  players: 0,
  logs: [],

  setStats: (stats) => set({ stats }),

  setPlayers: (players) => set({ players }),

  addLog: (log) =>
    set((state) => ({
      logs: [...state.logs.slice(-100), log],
    })),
}));
