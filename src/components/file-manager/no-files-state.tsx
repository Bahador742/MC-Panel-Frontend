import { Plus, Users } from "lucide-react";
import useModals from "../../store/modals";

function NoFilesState() {
  const { openModal } = useModals();
  return (
    <tr className="w-full flex items-center justify-center">
      <td colSpan={4}>
        <div className="flex min-h-[420px] flex-col items-center justify-center px-6">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-600">
            <Users className="h-5 w-5" />
          </div>

          <h3 className="text-sm font-medium text-zinc-300">No files yet</h3>

          <p className="mt-1.5 max-w-xs text-center text-xs leading-5 text-zinc-600">
            Create a file to give them access to the Minecraft panel.
          </p>

          <button
            onClick={() => openModal("create-file")}
            className="
          mt-5
          flex items-center gap-2
          py-1
          px-4
          rounded
          mc-button
        "
          >
            <Plus className="h-3.5 w-3.5" />
            Make One
          </button>
        </div>
      </td>
    </tr>
  );
}

export default NoFilesState;
