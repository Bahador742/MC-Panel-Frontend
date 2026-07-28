import {
  Activity,
  Cpu,
  HardDrive,
  MemoryStick,
  Play,
  RotateCcw,
  Server,
  Skull,
  Square,
  Terminal,
  Users,
  Clock3,
} from "lucide-react";

type LogLine = {
  time: string;
  level: "info" | "success" | "warning" | "error";
  message: string;
};

const LOGS: LogLine[] = [
  { time: "12:41:02", level: "info", message: "Starting Minecraft server..." },
  {
    time: "12:41:04",
    level: "success",
    message: "Paper 1.21.4 loaded successfully.",
  },
  { time: "12:41:06", level: "info", message: "Loading world: world" },
  {
    time: "12:41:11",
    level: "warning",
    message: "Chunk save took longer than expected.",
  },
  {
    time: "12:42:00",
    level: "success",
    message: "Player Bahador joined the game.",
  },
  {
    time: "12:42:13",
    level: "error",
    message: "Plugin CoreProtect failed to load one optional hook.",
  },
  { time: "12:42:18", level: "info", message: "Autosave completed." },
  {
    time: "12:42:22",
    level: "success",
    message: "World state synced to disk.",
  },
];

function LogPill({ level }: { level: LogLine["level"] }) {
  const map = {
    info: "border-zinc-700 bg-zinc-900 text-zinc-400",
    success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
    warning: "border-amber-500/20 bg-amber-500/10 text-amber-300",
    error: "border-red-500/20 bg-red-500/10 text-red-300",
  } as const;

  return (
    <span
      className={`rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] ${map[level]}`}
    >
      {level}
    </span>
  );
}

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

export default function Dashboard() {
  const serverStatus = "online";
  const playersOnline = 12;
  const serverIp = "play.qbitcraft.ir";
  const startScript = "java -Xms2G -Xmx6G -jar paper.jar nogui";

  return (
    <div className="flex h-full w-full flex-col gap-5">
      <div className="grid flex-1 min-h-0 grid-cols-1 gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="flex min-h-0 flex-col gap-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <RingStat
              title="RAM Usage"
              value="68%"
              subValue="4.1 GB / 6.0 GB"
              percent={68}
              icon={MemoryStick}
              accent="#a78bfa"
            />
            <RingStat
              title="CPU Usage"
              value="21%"
              subValue="Current load"
              percent={21}
              icon={Cpu}
              accent="#60a5fa"
            />
            <RingStat
              title="Swap Usage"
              value="12%"
              subValue="512 MB / 4.0 GB"
              percent={12}
              icon={Activity}
              accent="#f59e0b"
            />
            <RingStat
              title="Disk Usage"
              value="74%"
              subValue="286 GB / 386 GB"
              percent={74}
              icon={HardDrive}
              accent="#22c55e"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                    Minecraft Process RAM
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-white">3.2 GB</h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    53% of allocated memory
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900">
                  <Server className="h-5 w-5 text-violet-300" />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                    Players Online
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-white">
                    {playersOnline}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    Active on the server right now
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900">
                  <Users className="h-5 w-5 text-zinc-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-violet-300" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-violet-300">
                Server Start Script
              </p>
            </div>

            <input
              value={startScript}
              readOnly
              className="mt-4 w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 font-mono text-sm text-zinc-200 outline-none"
            />
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 backdrop-blur-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
              Server IP
            </p>
            <p className="mt-2 text-2xl font-bold text-white">{serverIp}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <button className="mc-button flex items-center justify-center gap-2 py-3">
              <Play className="h-4 w-4" />
              Start
            </button>

            <button className="mc-button flex items-center justify-center gap-2 py-3">
              <Square className="h-4 w-4" />
              Stop
            </button>

            <button className="mc-button flex items-center justify-center gap-2 py-3">
              <RotateCcw className="h-4 w-4" />
              Restart
            </button>

            <button className="flex items-center justify-center gap-2 rounded-md border border-red-500/20 bg-red-500/10 py-3 font-medium text-red-300 shadow-[0_4px_0_rgb(127,29,29)] transition-all duration-75 hover:bg-red-500/20 active:translate-y-1 active:shadow-none">
              <Skull className="h-4 w-4" />
              Kill
            </button>
          </div>
        </div>

        <section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
          <div className="border-b border-zinc-800 px-5 py-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-300">
                  Live Logs
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  Same style as the console, without the command line
                </p>
              </div>

              <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-500">
                {LOGS.length} entries
              </span>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4 font-mono text-sm">
            <div className="space-y-2">
              {LOGS.map((log) => (
                <div
                  key={`${log.time}-${log.message}`}
                  className="flex items-start gap-3 rounded-lg border border-zinc-800 bg-zinc-900/40 px-4 py-3"
                >
                  <div className="mt-0.5">
                    <LogPill level={log.level} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                      <Clock3 className="h-3.5 w-3.5" />
                      <span>{log.time}</span>
                    </div>

                    <p className="break-words leading-6 text-zinc-200">
                      {log.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
