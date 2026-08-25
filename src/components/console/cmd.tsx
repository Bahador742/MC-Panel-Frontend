import { Play, Terminal } from "lucide-react";
import { useRef } from "react";

import { useCommandMut } from "../../services/minecraft/mutations";
import { SkewLoader } from "react-spinners";

function ConsoleCMD() {
  const cmdRef =
    useRef<HTMLInputElement | null>(null);

  const { mutate, isPending } =
    useCommandMut();

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    const command =
      cmdRef.current?.value.trim();

    if (!command) {
      return;
    }

    mutate(command, {
      onSuccess: () => {
        if (cmdRef.current) {
          cmdRef.current.value = "";
        }
      },
    });
  };

  return (
    <div className="rounded border border-zinc-900 cardBg p-2">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 xl:flex-row xl:items-center"
      >
        <div className="min-w-0 flex-1">
          <div className="relative">
            <Terminal className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

            <input
              ref={cmdRef}
              placeholder="Type a command and press Enter..."
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-500/40"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="mc-button-purple flex items-center justify-center gap-2 rounded px-5 py-2"
        >
          {isPending ? (
            <SkewLoader
              color="white"
              size={17}
            />
          ) : (
            <>
              <Play className="h-4 w-4" />
              Run Command
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default ConsoleCMD;