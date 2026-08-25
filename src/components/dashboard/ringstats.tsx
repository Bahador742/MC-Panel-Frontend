import { Activity, Cpu, HardDrive, MemoryStick } from "lucide-react";
import { useMonitoringStore } from "../../store/monitoring";

function RingStat({
  title,
  value,
  subValue,
  percent,
  icon: Icon,
  accent = "#a78bfa",
}: {
  title: string;
  value: string;
  subValue: string;
  percent: number;
  icon: typeof Cpu;
  accent?: string;
}) {
  const size = 132;
  const stroke = 10;
  const radius = (size - stroke) / 2;

  const circumference = 2 * Math.PI * radius;

  const safePercent = Math.min(100, Math.max(0, Number(percent) || 0));

  const dashOffset = circumference - (safePercent / 100) * circumference;

  return (
    <div className="rounded-lg border border-zinc-900 cardBg p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
            {title}
          </p>

          <p className="mt-2 text-sm text-zinc-500">{subValue}</p>
        </div>

        <div
          className="relative shrink-0"
          style={{
            width: size,
            height: size,
          }}
        >
          <svg width={size} height={size} className="-rotate-90">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#27272a"
              strokeWidth={stroke}
            />

            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={accent}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{
                transition: "stroke-dashoffset 300ms ease",
              }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Icon className="h-4 w-4 text-zinc-400" />

            <p className="mt-2 text-2xl font-bold text-white">{value}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RingStats() {
  const cpuRaw = useMonitoringStore((state) => state.cpu);

  const ram = useMonitoringStore((state) => state.ram);

  const disk = useMonitoringStore((state) => state.disk);

  const cpu = Number(cpuRaw) || 0;

  const ramActive = Number(ram?.active?.split(" ")[0] ?? 0);

  const ramTotal = Number(ram?.total?.split(" ")[0] ?? 0);

  const swapUsed = Number(ram?.swapUsed?.split(" ")[0] ?? 0);

  const swapTotal = Number(ram?.swapTotal?.split(" ")[0] ?? 0);

  const ramPercent = ramTotal > 0 ? (ramActive / ramTotal) * 100 : 0;

  const swapPercent = swapTotal > 0 ? (swapUsed / swapTotal) * 100 : 0;

  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4">
      <RingStat
        title="RAM Usage"
        value={ram?.active ?? "0 GB"}
        subValue={`${ram?.active ?? "0 GB"} / ${ram?.total ?? "0 GB"}`}
        percent={ramPercent}
        icon={MemoryStick}
        accent="#a78bfa"
      />

      <RingStat
        title="CPU Usage"
        value={`${cpu.toFixed(1)}%`}
        subValue="Current load"
        percent={cpu}
        icon={Cpu}
        accent="#60a5fa"
      />

      <RingStat
        title="Swap Usage"
        value={ram?.swapUsed ?? "0 GB"}
        subValue={`${ram?.swapUsed ?? "0 GB"} / ${ram?.swapTotal ?? "0 GB"}`}
        percent={swapPercent}
        icon={Activity}
        accent="#f59e0b"
      />

      <RingStat
        title="Disk Usage"
        value={disk?.used ?? "0 GB"}
        subValue={`${disk?.used ?? "0 GB"} / ${disk?.total ?? "0 GB"}`}
        percent={disk?.percent ?? 0}
        icon={HardDrive}
        accent="#22c55e"
      />
    </div>
  );
}
