import {
  LayoutDashboard,
  FolderOpen,
  Users,
  LogOut,
  ChevronRight,
  Terminal,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Permission } from "../../../type & schema/types/user";
import useModals from "../../../store/modals";
import { useUserInfo } from "../../../services/auth/queries";
import { useSignOutMut } from "../../../services/auth/mutations";
import { useMinecraftStore } from "../../../store/minecraft";
import { useMonitoringStore } from "../../../store/monitoring";
import { ServerStatus } from "../../../type & schema/types/minecraft";

const NAV_ITEMS = [
  {
    to: "/dashboard",
    label: "Dashboard",
    p: Permission.DASHBOARD,
    Icon: LayoutDashboard,
  },
  { to: "/console", label: "Console", p: Permission.CONSOLE, Icon: Terminal },
  {
    to: "/file-manager",
    label: "Files",
    p: Permission.FILEMANAGER,
    Icon: FolderOpen,
  },
  {
    to: "/users-manager",
    label: "Users",
    p: Permission.USERSMANAGER,
    Icon: Users,
  },
];

export default function Sidebar() {
  const { openModal } = useModals();
  const { stats } = useMinecraftStore();
  const [isSure, setIsSure] = useState(false);
  const { cpu, ram } = useMonitoringStore();
  const { data } = useUserInfo();
  const { mutate, isPending } = useSignOutMut();
  const loc = useLocation();
  const pathname = loc.pathname;
  const user = data?.data;

  const serverStatusPill = () => {
    switch (stats.status) {
      case ServerStatus.OFFLINE:
        return {
          pill: "border-rose-500/20 bg-rose-500/10 text-rose-300",
          circle: "bg-rose-400",
        };
      case ServerStatus.CRASHED:
        return {
          pill: "border-orange-500/20 bg-orange-500/10 text-orange-300",
          circle: "bg-emerald-400",
        };
      case ServerStatus.ONLINE:
        return {
          pill: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
          circle: "bg-emerald-400",
        };
      default:
        return {
          pill: "border-gray-500/20 bg-gray-500/10 text-gray-300",
          circle: "bg-gray-400",
        };
    }
  };

  return (
    <aside className="hidden md:flex h-full w-72 shrink-0 flex-col border-r border-zinc-900 cardBg">
      <div className="border-b border-zinc-900 px-7 py-5">
        <p className="mc-form-tag">MC PANEL</p>
        <h1 className="mc-form-title">QBitCraft</h1>
        <p className="mc-form-description">Minecraft Server Network</p>

        <div
          className={`mt-3 inline-flex items-center gap-2 rounded border px-3 py-1.5 text-xs font-medium ${serverStatusPill()?.pill}`}
        >
          <span
            className={`h-2 w-2 rounded-full animate-pulse ${serverStatusPill()?.circle}`}
          />
          {stats.status}
        </div>
      </div>

      <div className="border-b border-zinc-900 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-zinc-800 bg-violet-500/10 text-xl font-bold text-white">
            {user?.username.slice(0, 2) ?? "-"}
          </div>

          <div className="min-w-0">
            <p className="truncate font-semibold text-white">
              {user?.username ?? "---"}
            </p>

            <p className="text-sm text-zinc-500">
              {user?.isAdmin ? "Administor" : "Permission Based"}
            </p>
          </div>
        </div>

        <button
          onClick={() => openModal("account")}
          className="
          mt-5
          flex
          w-full
          items-center
          justify-between
          rounded-lg
          px-3
          py-2.5
          text-sm
          text-zinc-400
          transition

          hover:bg-zinc-900
          hover:text-white
        "
        >
          <span>Account</span>

          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 px-4 py-5">
        <div className="space-y-1">
          {NAV_ITEMS.map((i) => {
            if (user?.permissions.includes(i.p) || user?.isAdmin)
              return (
                <Link
                  to={i.to}
                  key={i.label}
                  className={`relative flex h-11 w-full items-center gap-3 rounded-lg ${pathname === i.to && "bg-zinc-900 before:absolute before:left-0 before:h-6 before:w-1 before:rounded-r-full before:bg-violet-400"} pl-5 pr-4 text-left text-white hover:bg-zinc-800/15`}
                >
                  <i.Icon className="h-5 w-5" />
                  {i.label}
                </Link>
              );
          })}
        </div>
      </nav>

      <div className="border-t border-zinc-800 p-5">
        <div className="mb-5 space-y-2 text-xs text-zinc-500">
          <div className="flex justify-between ">
            <span>CPU</span>
            <span className="text-[#60a5fa]">{cpu}%</span>
          </div>

          <div className="flex justify-between ">
            <span>RAM</span>
            <span className="text-[#a78bfa]">{ram?.active}</span>
          </div>

          <div className="flex justify-between text-zinc-500">
            <span>SWAP</span>
            <span
              className={`${Number(ram?.swapUsed.split(" ")[0]) > 0 && "text-[#f59e0b]"}`}
            >
              {ram?.swapUsed}
            </span>
          </div>
        </div>

        <button
          disabled={isPending}
          onClick={() => {
            !isSure ? setIsSure(true) : mutate();
          }}
          className="flex h-11 w-full items-center gap-3 rounded-lg px-4 text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut className="h-5 w-5" />
          {isSure ? "Are you sure?" : "Sign out"}
        </button>
      </div>
    </aside>
  );
}
