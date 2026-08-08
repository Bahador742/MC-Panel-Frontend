import { useEffect } from "react";
import { useMinecraftStore } from "../store/minecraft";
import { minecraftSocket } from "../socket/minecarft";

export function useMinecraftSocket() {
  const { setStats, setPlayers, addLog } = useMinecraftStore();

  useEffect(() => {
    minecraftSocket.connect();

    minecraftSocket.on("logs", (data) => {
    
      addLog(data);
    });

    minecraftSocket.on("stats",(data)=>{
      setStats(data)
    })

    minecraftSocket.on("dashboard", (data) => {
      console.log(data);
    });

  
    return () => {
      minecraftSocket.off("minecraft.logs");

      minecraftSocket.disconnect();
    };
  }, []);
}
