import { useEffect } from "react";
import { minecraftSocket } from "../socket/minecarft";
import { useMinecraftStore } from "../store/minecraft";

export function useMinecraftSocket() {
  const setStats = useMinecraftStore((state) => state.setStats);
  const setLogs = useMinecraftStore((state) => state.setLogs);
  const addLog = useMinecraftStore((state) => state.addLog);

  const setErrors = useMinecraftStore((state) => state.setErrors);
  const addError = useMinecraftStore((state) => state.addError);

  const setProcessMetrics = useMinecraftStore(
    (state) => state.setProcessMetrics,
  );

  useEffect(() => {
    const handleStats = (stats: {
      status: string;
      playersOnline: string[];
    }) => {
      setStats({
        status: stats.status as any,
        playersOnline: stats.playersOnline ?? [],
      });
    };

    const handleInitialLogs = (logs: string[]) => {
      setLogs(logs ?? []);
    };

    const handleLog = (log: string) => {
      addLog(log);
    };

    const handleInitialErrors = (errors: string[]) => {
      setErrors(errors ?? []);
    };

    const handleError = (error: string) => {
      addError(error);
    };

    const handleMetrics = (data: { cpu: number | string; ram: string }) => {
      setProcessMetrics({
        cpu: Number(data.cpu) || 0,
        ram: data.ram,
      });
    };

    minecraftSocket.on("stats", handleStats);
    minecraftSocket.on("logs:init", handleInitialLogs);
    minecraftSocket.on("logs", handleLog);
    minecraftSocket.on("errors:init", handleInitialErrors);
    minecraftSocket.on("errors", handleError);
    minecraftSocket.on("metrics", handleMetrics);

    if (!minecraftSocket.connected) {
      minecraftSocket.connect();
    }

    return () => {
      minecraftSocket.off("stats", handleStats);
      minecraftSocket.off("logs:init", handleInitialLogs);
      minecraftSocket.off("logs", handleLog);
      minecraftSocket.off("errors:init", handleInitialErrors);
      minecraftSocket.off("errors", handleError);
      minecraftSocket.off("metrics", handleMetrics);

      if (minecraftSocket.connected) {
        minecraftSocket.disconnect();
      }
    };
  }, [setStats, setLogs, addLog, setErrors, addError, setProcessMetrics]);
}
