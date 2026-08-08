import { useState } from "react";
import { Plus, Trash2, Zap } from "lucide-react";
import { useUserInfo } from "../../services/auth/queries";
import { useQuickActions } from "../../services/minecraft/queries";
import {
  useAddQuickActionMut,
  useDelQuickActionMut,
} from "../../services/minecraft/mutations";
import { minecraftSocket } from "../../socket/minecarft";

function ConsoleQuickActions() {
  const { data: userData } = useUserInfo();

  const userId = userData?.data?.id;

  const { data: qData, isLoading } = useQuickActions(userId);

  const addQuickAction = useAddQuickActionMut();
  const delQuickAction = useDelQuickActionMut();

  const [name, setName] = useState("");
  const [command, setCommand] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!userId || !name.trim() || !command.trim()) return;

    addQuickAction.mutate({
      name: name.trim(),
      command: command.trim(),
      userId,
    });

    setName("");
    setCommand("");
  };

  const handleDelete = (id: number) => {
    delQuickAction.mutate(id);
  };

  const handleExecute = (command: string) => {
    minecraftSocket.emit("command", {
      command,
    });
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
      <div className="flex items-center gap-2">
        <Zap className="h-4 w-4 text-violet-400" />

        <h3 className="text-sm font-medium text-zinc-200">Quick Actions</h3>
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {isLoading ? (
          <span className="text-sm text-zinc-600">Loading...</span>
        ) : (
          qData?.data?.map((action: any) => (
            <div
              key={action.id}
              className="group flex shrink-0 items-center overflow-hidden rounded-full border border-zinc-700 bg-zinc-900"
            >
              <button
                type="button"
                onClick={() => handleExecute(action.command)}
                className="px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-violet-500/10 hover:text-white"
              >
                {action.name}
              </button>

              <button
                type="button"
                onClick={() => handleDelete(action.id)}
                disabled={delQuickAction.isPending}
                className="border-l border-zinc-800 px-2 py-1.5 text-zinc-600 transition hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                title="Delete quick action"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-4 grid w-full gap-2 xl:max-w-2xl xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto]"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Action name"
          className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-500/40"
        />

        <input
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder="Command, e.g. @kill"
          className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-500/40"
        />

        <button
          type="submit"
          disabled={
            !userId ||
            !name.trim() ||
            !command.trim() ||
            addQuickAction.isPending
          }
          className="mc-button flex items-center justify-center gap-2 px-4 py-2.5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />

          {addQuickAction.isPending ? "Adding..." : "Add"}
        </button>
      </form>
    </div>
  );
}

export default ConsoleQuickActions;
