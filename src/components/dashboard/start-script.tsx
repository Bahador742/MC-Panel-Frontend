import { useEffect, useState } from "react";
import { Loader2, Save, Terminal } from "lucide-react";
import { useStartScript } from "../../services/minecraft/queries";
import { useChangeStartScriptMut } from "../../services/minecraft/mutations";


export default function StartScriptCard() {
  const { data, isPending } = useStartScript();
  const changeStartScriptMut = useChangeStartScriptMut();

  const script = data?.data.startScript ?? "";

  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(script);
  }, [script]);

  const hasChanges = value.trim() !== script.trim();

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-violet-300" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-violet-300">
            Server Start Script
          </p>
        </div>

        <button
          disabled={
            isPending ||
            !hasChanges ||
            changeStartScriptMut.isPending
          }
          onClick={() => changeStartScriptMut.mutate(value)}
          className="mc-button flex items-center gap-2 px-3 py-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {changeStartScriptMut.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}

          {changeStartScriptMut.isPending ? "Saving..." : "Save"}
        </button>
      </div>

      <input
        spellCheck={false}
        value={value}
        disabled={isPending}
        onChange={(e) => setValue(e.target.value)}
        placeholder={isPending ? "Loading..." : "Enter start script..."}
        className="mt-4 w-full resize-none rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 font-mono text-sm text-zinc-200 outline-none transition focus:border-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </div>
  );
}