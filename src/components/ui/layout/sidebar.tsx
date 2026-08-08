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

  return (
    <aside className="hidden md:flex h-full w-72 shrink-0 flex-col border-r border-zinc-800 bg-zinc-950">
      <div className="border-b border-zinc-800 px-7 py-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-violet-300">
          MC PANEL
        </p>

        <h1 className="mt-2 text-2xl font-bold text-white">QBitCraft</h1>

        <p className="mt-1 text-sm text-zinc-500">Minecraft Server Network</p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          {stats.status}
        </div>
      </div>

      <div className="border-b border-zinc-800 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-zinc-700 bg-gradient-to-br from-violet-500/20 to-zinc-900 text-xl font-bold text-white">
            {user?.username[0] ?? "-"}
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
          onClick={() => openModal("change-pass")}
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
          <span>Change Password</span>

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
                  className={`relative  flex h-11 w-full items-center gap-3 rounded-lg ${pathname === i.to && "bg-zinc-900 before:absolute before:left-0 before:h-6 before:w-1 before:rounded-r-full before:bg-violet-400"} pl-5 pr-4 text-left text-white hover:bg-zinc-800/15`}
                >
                  <i.Icon className="h-5 w-5" />
                  {i.label}
                </Link>
              );
          })}
        </div>
      </nav>

      <div className="border-t border-zinc-800 p-5">
        <div className="mb-5 space-y-2 text-xs">
          <div className="flex justify-between text-zinc-500">
            <span>CPU</span>
            <span>{cpu}%</span>
          </div>

          <div className="flex justify-between text-zinc-500">
            <span>RAM</span>
            <span>{ram?.active}</span>
          </div>

          <div className="flex justify-between text-zinc-500">
            <span>SWAP</span>
            <span className="text-orange-400">{ram?.swapUsed}</span>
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
