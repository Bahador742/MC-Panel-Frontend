import { create } from "zustand";
import { ServerStatus } from "../type & schema/types/minecraft";

export type MinecraftStats = {
  status: ServerStatus;
  playersOnline: string[];
};

export type MinecraftProcessMetrics = {
  cpu: number;
  ram: string;
} | null;

interface MinecraftState {
  stats: MinecraftStats;

  processMetrics: MinecraftProcessMetrics;

  logs: string[];
  errors: string[];

  setStats: (stats: MinecraftStats) => void;

  setProcessMetrics: (metrics: MinecraftProcessMetrics) => void;

  setLogs: (logs: string[]) => void;
  addLog: (log: string) => void;

  setErrors: (errors: string[]) => void;
  addError: (error: string) => void;

  clearLogs: () => void;
  clearErrors: () => void;
}

export const useMinecraftStore =
  create<MinecraftState>((set) => ({
    stats: {
      status: ServerStatus.OFFLINE,
      playersOnline: [],
    },

    processMetrics: null,

    logs: [],
    errors: [],

    setStats: (stats) =>
      set({
        stats,
      }),

    setProcessMetrics: (metrics) =>
      set({
        processMetrics: metrics,
      }),

    setLogs: (logs) =>
      set({
        logs: logs.slice(-500),
      }),

    addLog: (log) =>
      set((state) => ({
        logs: [
          ...state.logs.slice(-499),
          log,
        ],
      })),

    setErrors: (errors) =>
      set({
        errors: errors.slice(-500),
      }),

    addError: (error) =>
      set((state) => ({
        errors: [
          ...state.errors.slice(-499),
          error,
        ],
      })),

    clearLogs: () =>
      set({
        logs: [],
      }),

    clearErrors: () =>
      set({
        errors: [],
      }),
  }));