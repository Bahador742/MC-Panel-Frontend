import { useEffect, useState } from "react";
import { Globe, Loader2, Pencil, Save } from "lucide-react";
import { useServerIP } from "../../services/minecraft/queries";
import { useChangeServerIpMut } from "../../services/minecraft/mutations";

export default function ServerInfo() {
  const { data, isPending } = useServerIP();
  const changeIpMut = useChangeServerIpMut();

  const serverIp = data?.data.serverIP ?? "";

  const [value, setValue] = useState("");

  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setValue(serverIp);
  }, [serverIp]);

  const hasChanges = value.trim() !== serverIp.trim();

  function save() {
    changeIpMut.mutate(value, {
      onSuccess: () => {
        setEditing(false);
      },
    });
  }

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-violet-300" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-violet-300">
            Server IP
          </p>
        </div>

        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300 transition hover:bg-zinc-800"
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>
        )}

        {editing && (
          <button
            disabled={
              changeIpMut.isPending || !hasChanges || value.trim().length === 0
            }
            onClick={save}
            className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300 transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {changeIpMut.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}

            {changeIpMut.isPending ? "Saving..." : "Save"}
          </button>
        )}
      </div>

      {isPending ? (
        <div className="mt-4 flex items-center gap-2 text-zinc-500">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading...
        </div>
      ) : editing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-4 w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 font-mono text-sm text-zinc-200 outline-none transition focus:border-violet-500"
          placeholder="play.example.com"
        />
      ) : (
        <p className="mt-4 text-2xl font-bold text-white">
          {serverIp || "Not configured"}
        </p>
      )}
    </div>
  );
}
