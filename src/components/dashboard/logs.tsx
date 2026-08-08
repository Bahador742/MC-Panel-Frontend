import { Terminal } from "lucide-react";
import { useMinecraftStore } from "../../store/minecraft";


export default function LiveLogs() {
  const {logs} = useMinecraftStore()
  
  return (
    <section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
      <div className="border-b border-zinc-800 px-5 py-4">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-violet-300" />

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-300">
              Live Logs
            </p>

            <p className="mt-1 text-sm text-zinc-500">
              Real-time server console output
            </p>
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4 font-mono text-sm">
        {logs.length === 0 ? (
          <p className="text-zinc-600">
            Waiting for logs...
          </p>
        ) : (
          <div className="space-y-1">
            {logs.map((log,i) => (
              <p
                key={i}
                className="text-zinc-300"
              >
                {log}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}