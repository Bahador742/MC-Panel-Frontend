import { create } from "zustand";

type Disk = {
  type: string;
  model: string;
  total: string;
  used: string;
  available: string;
  percent: number;
} | null;

type Ram = {
  total: string;
  active: string;
  available: string;
  swapTotal: string;
  swapUsed: string;
  swapFree: string;
} | null;

interface MonitoringState {
  cpu: number;
  ram: Ram;
  disk: Disk;

  setMetrics: (data: { cpu: number; ram: Ram; disk: Disk }) => void;
}

export const useMonitoringStore = create<MonitoringState>((set) => ({
  cpu: 0,
  ram: null,
  disk: null,

  setMetrics: (data) => set(data),
}));
