import { useEffect } from "react";
import { monitoringSocket } from "../socket/monitoring";
import { useMonitoringStore } from "../store/monitoring";

export function useMonitoringSocket() {
  const setMetrics = useMonitoringStore((state) => state.setMetrics);

  useEffect(() => {
    monitoringSocket.connect();

    monitoringSocket.on("stats", setMetrics);

    return () => {
      monitoringSocket.off("stats", setMetrics);

      monitoringSocket.disconnect();
    };
  }, []);
}
