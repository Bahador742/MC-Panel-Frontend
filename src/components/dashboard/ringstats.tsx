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
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
            {title}
          </p>
          <p className="mt-2 text-sm text-zinc-500">{subValue}</p>
        </div>

        <div className="relative" style={{ width: size, height: size }}>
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
  const { cpu, ram, disk } = useMonitoringStore();
  
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <RingStat
        title="RAM Usage"
        value={ram?.active ?? ""}
        subValue={`${ram?.active} / ${ram?.total}`}
        percent={
          (Number(ram?.active.split(" ")[0]) /
            Number(ram?.total.split(" ")[0])) *
          100
        }
        icon={MemoryStick}
        accent="#a78bfa"
      />
      <RingStat
        title="CPU Usage"
        value={String(cpu)}
        subValue="Current load"
        percent={cpu}
        icon={Cpu}
        accent="#60a5fa"
      />
      <RingStat
        title="Swap Usage"
        value={ram?.swapUsed ?? ""}
        subValue={`${ram?.swapUsed} / ${ram?.swapTotal}`}
        percent={
          (Number(ram?.swapUsed.split(" ")[0]) /
            Number(ram?.swapTotal.split(" ")[0])) *
          100
        }
        icon={Activity}
        accent="#f59e0b"
      />
      <RingStat
        title="Disk Usage"
        value={disk?.used ?? ""}
        subValue={`${disk?.used} / ${disk?.total}`}
        percent={disk?.percent ?? 0}
        icon={HardDrive}
        accent="#22c55e"
      />
    </div>
  );
}
