import { create } from "zustand";

type Stats = {
  status: string;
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
    status: "Offline",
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
