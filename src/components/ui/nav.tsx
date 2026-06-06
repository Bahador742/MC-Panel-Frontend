import { AiFillDashboard } from "react-icons/ai";
import { FaCode, FaUsers } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFolderTree } from "react-icons/fa6";

const navItems = [
  { to: "/dashboard", icon: <AiFillDashboard />, label: "Dashboard" },
  { to: "/file-manager", icon: <FaFolderTree />, label: "Files" },
  { to: "/users-manager", icon: <FaUsers />, label: "Users" },
  { to: "/console", icon: <FaCode />, label: "Console" },
];

function Nav() {
  const { pathname } = useLocation();

  return (
    <motion.nav
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="h-screen flex  bg-gray-950/75 border-r border-gray-900"
    >
      <div className="flex flex-col gap-2 p-2 w-[65px]">
        {navItems.map(({ to, icon, label }) => {
          const isActive = pathname === to;
          return (
            <Link key={to} to={to} className="relative group">
              <div
                className={`px-3 py-2.25 rounded-md transition-colors text-gray-300 flex justify-center relative ${
                  isActive
                    ? "bg-blue-500/30 border-l-2  border-blue-400/30"
                    : "hover:bg-gray-900/40 hover:text-gray-100"
                }`}
              >
                <span className="text-3xl">{icon}</span>
              </div>
              <span className="absolute left-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-gray-800 text-gray-200 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}

export default Nav;
