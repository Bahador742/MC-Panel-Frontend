import ScriptControl from "../components/dashboard/script-control";
import ServerControl from "../components/dashboard/server-control";
import ServerInfo from "../components/dashboard/server-info";
import SystemMetrics from "../components/dashboard/system-metrics";
import DashboardLogs from "../components/dashboard/logs";
import { motion } from "framer-motion";

function Dashboard() {
  return (
    <div className="paper bg-gray-950 flex p-2">
      <DashboardLogs />
      <motion.div
        initial={{ scale: 0.9, opacity: 0.5, x: 10 }}
        animate={{ scale: 1, opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
        className="h-full px-1 w-[20%] border border-gray-900/40 rounded-xl flex flex-col text-white"
      >
        <SystemMetrics />
        <ServerInfo />
        <ServerControl />
        <ScriptControl />
      </motion.div>
    </div>
  );
}

export default Dashboard;
