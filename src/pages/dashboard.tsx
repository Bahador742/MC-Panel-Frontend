import { Server, Users } from "lucide-react";
import RingStats from "../components/dashboard/ringstats";
import StatCard from "../components/dashboard/stat-card";
import StartScriptCard from "../components/dashboard/start-script";
import ServerInfo from "../components/dashboard/server-info";
import ServerActions from "../components/dashboard/server-actions";
import ConsoleLogs from "../components/console/logs";
import { useMinecraftStore } from "../store/minecraft";

export default function Dashboard() {
  const stats = useMinecraftStore(
    (state) => state.stats,
  );

  const processMetrics = useMinecraftStore(
    (state) => state.processMetrics,
  );

  const playersOnline =
    stats.playersOnline.length;

  const ramValue =
    processMetrics?.ram ?? "0 GB";

  const cpuValue =
    processMetrics?.cpu != null
      ? `${processMetrics.cpu.toFixed(1)}% CPU`
      : "Minecraft offline";

  return (
    <div className="flex h-full min-h-0 gap-4">
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
        <RingStats />

        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <StatCard
            title="Minecraft Process RAM"
            value={ramValue}
            subtitle={cpuValue}
            icon={Server}
            iconColor="text-violet-300"
          />

          <StatCard
            title="Players Online"
            value={playersOnline}
            subtitle={
              playersOnline === 1
                ? "Active player"
                : "Active players"
            }
            icon={Users}
          />
        </div>

        <ServerInfo />
        <StartScriptCard />
        <ServerActions />
      </div>

      <div className="flex h-full w-xl">
        <ConsoleLogs />
      </div>
    </div>
  );
}