import { useMinecraftStore } from "../../store/minecraft";

function ConsoleLogs() {
  const { logs } = useMinecraftStore();
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded border border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
      <textarea
        readOnly
        value={logs}
        className="min-h-0 flex-1 overflow-y-auto p-4 text-emerald-700 font-mono text-sm"
      />
    </div>
  );
}

export default ConsoleLogs;
