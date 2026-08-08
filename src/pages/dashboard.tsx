import { Server, Users } from "lucide-react";
import RingStats from "../components/dashboard/ringstats";
import StatCard from "../components/dashboard/stat-card";
import StartScriptCard from "../components/dashboard/start-script";
import ServerInfo from "../components/dashboard/server-info";
import ServerActions from "../components/dashboard/server-actions";
import LiveLogs from "../components/dashboard/logs";

export default function Dashboard() {
  
  return (
    <div className="flex h-full min-h-0 gap-6 p-6">
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">

        <RingStats />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <StatCard
            title="Minecraft Process RAM"
            value="3.2 GB"
            subtitle="53% of allocated memory"
            icon={Server}
            iconColor="text-violet-300"
          />

          <StatCard
            title="Players Online"
            value={12}
            subtitle="Active on the server right now"
            icon={Users}
          />
        </div>

        <StartScriptCard />

        <ServerInfo />

        <ServerActions />

      </div>

      <div className="hidden min-h-0 w-[420px] xl:flex">
        <LiveLogs />
      </div>
    </div>
  );
}