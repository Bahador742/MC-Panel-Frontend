import { FiCpu } from "react-icons/fi";

function SystemMetrics() {
  return (
    <div className="mb-3 p-3 rounded-tr-xl">
      <h3 className="DashboardH3">
        <FiCpu className="text-blue-400" /> System Metrics
      </h3>
      <div className="space-y-6">
        <div className="flex justify-between text-slate-300 mb-2">
          <span>CPU Usage</span>
          <span className="text-sky-300">{34}%</span>
        </div>
        <div className="DashboardPgbar">
          <div
            className="bg-gradient-to-r from-blue-500 to-sky-400 "
            style={{ width: `${64}%` }}
          />
        </div>

        <div className="flex justify-between text-slate-300 mb-2">
          <span>RAM Usage</span>
          <span className="text-teal-300">{43}%</span>
        </div>
        <div className="DashboardPgbar">
          <div
            className="bg-gradient-to-r from-green-500 to-teal-400"
            style={{ width: `${43}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default SystemMetrics;
