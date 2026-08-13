import { FolderOpen, LayoutDashboard, Terminal, Users } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Permission } from "../../../../type & schema/types/user";
import { useUserInfo } from "../../../../services/auth/queries";

const NAV_ITEMS = [
  {
    to: "/dashboard",
    label: "Dashboard",
    permission: Permission.DASHBOARD,
    Icon: LayoutDashboard,
  },
  {
    to: "/console",
    label: "Console",
    permission: Permission.CONSOLE,
    Icon: Terminal,
  },
  {
    to: "/file-manager",
    label: "Files",
    permission: Permission.FILEMANAGER,
    Icon: FolderOpen,
  },
  {
    to: "/users-manager",
    label: "Users",
    permission: Permission.USERSMANAGER,
    Icon: Users,
  },
];

function SidebarNavigation() {
  const { data } = useUserInfo();
  const loc = useLocation();

  const user = data?.data;
  const pathname = loc.pathname;
  return (
    <nav className="flex-1 px-4 py-5">
      <div className="space-y-1">
        {NAV_ITEMS.map((i) => {
          if (user?.permissions.includes(i.permission) || user?.isAdmin) {
            return (
              <Link
                to={i.to}
                key={i.label}
                className={`
                  relative
                  flex
                  h-11
                  w-full
                  items-center
                  gap-3
                  rounded
                  pl-5
                  pr-4
                  text-left
                  
                  hover:bg-zinc-800/15
                  ${
                    pathname === i.to
                      ? "bg-zinc-950 text-white before:absolute before:left-0 before:h-6 before:w-1 before:rounded-r-full before:bg-violet-400"
                      : "text-zinc-400"
                  }
                `}
              >
                <i.Icon className="h-5 w-5" />

                {i.label}
              </Link>
            );
          }

          return null;
        })}
      </div>
    </nav>
  );
}

export default SidebarNavigation;
