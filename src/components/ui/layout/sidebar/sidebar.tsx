import { useMinecraftStore } from "../../../../store/minecraft";
import { ServerStatus } from "../../../../type & schema/types/minecraft";
import SidebarAccountSection from "./account";
import SidebarNavigation from "./navigation";
import SidebarSystemMetrics from "./system-metrics";

const SERVER_STATUS_STYLES = {
  [ServerStatus.OFFLINE]: {
    pill: "border-rose-500/20 bg-rose-500/10 text-rose-300",
    circle: "bg-rose-400",
  },
  [ServerStatus.CRASHED]: {
    pill: "border-orange-500/20 bg-orange-500/10 text-orange-300",
    circle: "bg-orange-400",
  },
  [ServerStatus.ONLINE]: {
    pill: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
    circle: "bg-emerald-400",
  },
} as Record<ServerStatus, { pill: string; circle: string }>;

export default function Sidebar() {
  const { stats } = useMinecraftStore();

  const statusStyle = SERVER_STATUS_STYLES[stats.status] ?? {
    pill: "border-gray-500/20 bg-gray-500/10 text-gray-300",
    circle: "bg-gray-400",
  };

  return (
    <aside className="hidden h-full w-72 shrink-0 flex-col border-r border-zinc-900 cardBg md:flex">
      <div className="border-b border-zinc-900 px-7 py-5">
        <p className="mc-form-tag">MC PANEL</p>

        <h1 className="mc-form-title">QBitCraft</h1>

        <p className="mc-form-description">Minecraft Server Network</p>

        <div
          className={`mt-3 inline-flex items-center gap-2 rounded border px-3 py-1.5 text-xs font-medium ${statusStyle.pill}`}
        >
          <span
            className={`h-2 w-2 animate-pulse rounded-full ${statusStyle.circle}`}
          />

          {stats.status}
        </div>
      </div>

      <SidebarAccountSection/>
      <SidebarNavigation/>
      <SidebarSystemMetrics/>
    </aside>
  );
}
