import { useEffect, useRef, useState } from "react";
import {
  Plus,
  Play,
  Terminal,
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
} from "lucide-react";

type LogLevel = "info" | "success" | "warning" | "error" | "command";

type LogLine = {
  id: number;
  level: LogLevel;
  message: string;
  time: string;
};

type QuickAction = {
  id: number;
  name: string;
  command: string;
};

const INITIAL_QUICK_ACTIONS: QuickAction[] = [
  { id: 1, name: "Kill All", command: "@kill" },
  { id: 2, name: "Restart", command: "restart" },
  { id: 3, name: "Save World", command: "save-all" },
  { id: 4, name: "Whitelist ON", command: "whitelist on" },
];

export default function Console() {
  const [command, setCommand] = useState("");
  const [quickActions, setQuickActions] = useState<QuickAction[]>(
    INITIAL_QUICK_ACTIONS,
  );
  const [actionName, setActionName] = useState("");
  const [actionCommand, setActionCommand] = useState("");

  const commandInputRef = useRef<HTMLInputElement | null>(null);

  const handleAddQuickAction = () => {
    const name = actionName.trim();
    const cmd = actionCommand.trim();

    if (!name || !cmd) return;

    setQuickActions((prev) => [
      ...prev,
      {
        id: Date.now(),
        name,
        command: cmd,
      },
    ]);

    setActionName("");
    setActionCommand("");
  };

  return (
    <div className="flex h-full w-full flex-col gap-3">
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4 backdrop-blur-xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-violet-300" />
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">
                Quick Actions
              </p>
            </div>

            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => {
                    setCommand(action.command);
                    commandInputRef.current?.focus();
                  }}
                  className="shrink-0 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-300 transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-white"
                >
                  {action.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid w-full gap-2 xl:max-w-2xl xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto]">
            <input
              value={actionName}
              onChange={(e) => setActionName(e.target.value)}
              placeholder="Action name"
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-500/40"
            />

            <input
              value={actionCommand}
              onChange={(e) => setActionCommand(e.target.value)}
              placeholder="Command, e.g. @kill"
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-500/40"
            />

            <button
              type="button"
              onClick={handleAddQuickAction}
              className="mc-button flex items-center justify-center gap-2 px-4 py-2.5"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded border border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
        <div className="min-h-0 flex-1 overflow-y-auto p-4 font-mono text-sm" />
      </div>

      <div className="rounded border border-zinc-800 bg-zinc-950/80 p-4 backdrop-blur-xl">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-end">
          <div className="min-w-0 flex-1">
            <div className="relative">
              <Terminal className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                ref={commandInputRef}
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder="Type a command and press Enter..."
                className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-500/40"
              />
            </div>
          </div>

          <button
            type="button"
            className="mc-button flex items-center justify-center gap-2 px-5 py-3"
          >
            <Play className="h-4 w-4" />
            Run Command
          </button>
        </div>

      </div>
    </div>
  );
}
