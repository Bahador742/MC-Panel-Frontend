import { Play, RotateCcw, Skull, Square } from "lucide-react";
import { useKillMut, useRestartMut, useStartMut, useStopMut } from "../../services/minecraft/mutations";


export default function ServerActions() {
  const startMut = useStartMut();
  const stopMut = useStopMut();
  const restartMut = useRestartMut();
  const killMut = useKillMut();

  const isPending =
    startMut.isPending ||
    stopMut.isPending ||
    restartMut.isPending ||
    killMut.isPending;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
      <button
        disabled={isPending}
        onClick={() => startMut.mutate()}
        className="mc-button flex items-center justify-center gap-2 py-3 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Play className="h-4 w-4" />
        {startMut.isPending ? "Starting..." : "Start"}
      </button>

      <button
        disabled={isPending}
        onClick={() => stopMut.mutate()}
        className="mc-button flex items-center justify-center gap-2 py-3 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Square className="h-4 w-4" />
        {stopMut.isPending ? "Stopping..." : "Stop"}
      </button>

      <button
        disabled={isPending}
        onClick={() => restartMut.mutate()}
        className="mc-button flex items-center justify-center gap-2 py-3 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <RotateCcw className="h-4 w-4" />
        {restartMut.isPending ? "Restarting..." : "Restart"}
      </button>

      <button
        disabled={isPending}
        onClick={() => killMut.mutate()}
        className="flex items-center justify-center gap-2 rounded-md border border-red-500/20 bg-red-500/10 py-3 font-medium text-red-300 shadow-[0_4px_0_rgb(127,29,29)] transition-all duration-75 hover:bg-red-500/20 active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Skull className="h-4 w-4" />
        {killMut.isPending ? "Killing..." : "Kill"}
      </button>
    </div>
  );
}