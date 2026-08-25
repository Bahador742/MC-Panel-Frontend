import { Play, RotateCcw, Skull, Square } from "lucide-react";
import {
  useKillMut,
  useRestartMut,
  useStartMut,
  useStopMut,
} from "../../services/minecraft/mutations";
import { useMinecraftStore } from "../../store/minecraft";
import { ServerStatus } from "../../type & schema/types/minecraft";

export default function ServerActions() {
  const { stats } = useMinecraftStore();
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
    <div className="grid grid-cols-1 p-3 cardBg border border-zinc-900 rounded gap-3 sm:grid-cols-4">
      <button
        disabled={isPending || stats.status === ServerStatus.ONLINE}
        onClick={() => startMut.mutate()}
        className="mc-button-purple flex items-center justify-center gap-2 py-2 rounded"
      >
        <Play className="h-4 w-4" />
        {startMut.isPending ? "Starting..." : "Start"}
      </button>

      <button
        disabled={isPending || stats.status === ServerStatus.OFFLINE}
        onClick={() => stopMut.mutate()}
        className="mc-button flex items-center justify-center gap-2 py-2 rounded"
      >
        <Square className="h-4 w-4" />
        {stopMut.isPending ? "Stopping..." : "Stop"}
      </button>

      <button
        disabled={isPending || stats.status === ServerStatus.OFFLINE}
        onClick={() => restartMut.mutate()}
        className="mc-button flex items-center justify-center gap-2 py-2 rounded"
      >
        <RotateCcw className="h-4 w-4" />
        {restartMut.isPending ? "Restarting..." : "Restart"}
      </button>

      <button
        disabled={isPending || stats.status === ServerStatus.OFFLINE}
        onClick={() => killMut.mutate()}
        className="
          flex items-center justify-center gap-2 rounded
          border border-red-500/20 bg-red-500/10
          py-2 font-medium text-red-300
          shadow-[0_4px_0_rgb(127,29,29)]
          transition-all duration-75

        hover:bg-red-500/20
          active:translate-y-1 active:shadow-none

          disabled:cursor-not-allowed
          disabled:opacity-40
        disabled:hover:bg-red-500/10
          disabled:active:translate-y-0
          disabled:active:shadow-[0_4px_0_rgb(127,29,29)]
        "
      >
        <Skull className="h-4 w-4" />
        {killMut.isPending ? "Killing..." : "Kill"}
      </button>
    </div>
  );
}
