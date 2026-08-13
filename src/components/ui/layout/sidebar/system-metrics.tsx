import { useMonitoringStore } from "../../../../store/monitoring";

function SidebarSystemMetrics() {
  const { cpu, ram } = useMonitoringStore();
  
  return (
    <div className="border-t border-zinc-900 p-5">
      <div className="space-y-4 text-xs text-zinc-500">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span>CPU</span>

            <span className="text-[#60a5fa]">{cpu}%</span>
          </div>

          <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-900">
            <div
              className="h-full rounded-full bg-[#60a5fa] transition-all duration-500"
              style={{
                width: `${Math.min(cpu, 100)}%`,
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span>RAM</span>

            <span className="text-[#a78bfa]">{ram?.active}</span>
          </div>

          <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-900">
            <div
              className="h-full rounded-full bg-[#a78bfa] transition-all duration-500"
              style={{
                width: `${
                  (Number(ram?.active.split(" ")[0]) /
                    Number(ram?.total.split(" ")[0])) *
                  100
                }%`,
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span>SWAP</span>

            <span
              className={
                Number(ram?.swapUsed.split(" ")[0]) > 0
                  ? "text-[#f59e0b]"
                  : "text-zinc-500"
              }
            >
              {ram?.swapUsed}
            </span>
          </div>

          <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-900">
            <div
              className="h-full rounded-full bg-[#f59e0b] transition-all duration-500"
              style={{
                width: `${
                  (Number(ram?.swapUsed.split(" ")[0]) /
                    Number(ram?.swapTotal.split(" ")[0])) *
                  100
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SidebarSystemMetrics;
