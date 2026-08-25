import { useEffect, useRef } from "react";
import { useMinecraftStore } from "../../store/minecraft";

function ConsoleLogs() {
  const logs = useMinecraftStore((state) => state.logs);

  const consoleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = consoleRef.current;

    if (!element) {
      return;
    }

    element.scrollTop = element.scrollHeight;
  }, [logs]);

  const getLogColor = (line: string) => {
    if (line.includes("[WARN]") || line.includes("WARN")) {
      return "text-orange-400";
    }

    if (line.includes("[ERROR]") || line.includes("ERROR")) {
      return "text-red-400";
    }

    if (line.includes("[DEBUG]") || line.includes("DEBUG")) {
      return "text-blue-400";
    }

    return "text-zinc-400";
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded border border-zinc-900 cardBg backdrop-blur-xl">
      <div
        ref={consoleRef}
        className="min-h-0 flex-1 overflow-y-auto p-4 font-mono text-sm leading-6"
      >
        {logs.length > 0 ? (
          logs.map((line, index) => (
            <div
              key={`${index}-${line}`}
              className={`${getLogColor(line)} whitespace-pre-wrap break-words`}
            >
              {line || "\u00A0"}
            </div>
          ))
        ) : (
          <p className="text-zinc-700">no logs yet...</p>
        )}
      </div>
    </div>
  );
}

export default ConsoleLogs;
