import { Plus, Trash2 } from "lucide-react";
import { useUserInfo } from "../../services/auth/queries";
import {
  useQuickActions,
} from "../../services/minecraft/queries";

import {
  useCommandMut,
} from "../../services/minecraft/mutations";
import {
  useDelQuickActionMut,
} from "../../services/minecraft/mutations";
import useModals from "../../store/modals";
import { BarLoader } from "react-spinners";

function ConsoleQuickActions() {
  const { openModal } = useModals();

  const { data: userData } =
    useUserInfo();

  const userId =
    userData?.data?.id;

  const {
    data: qData,
    isLoading,
  } = useQuickActions(userId);

  const delQuickAction =
    useDelQuickActionMut();

  const commandMut =
    useCommandMut();

  const handleDelete = (id: number) => {
    delQuickAction.mutate(id);
  };

  const handleExecute = (
    command: string,
  ) => {
    if (commandMut.isPending) {
      return;
    }

    commandMut.mutate(command);
  };

  return (
    <div className="rounded-lg border border-zinc-900 cardBg">
      <div className="flex items-center gap-3 px-3 py-2">
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Quick Actions
          </span>
        </div>

        <div className="hidden h-5 w-px bg-zinc-800 sm:block" />

        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-zinc-800">
          {isLoading ? (
            <BarLoader color="white" />
          ) : (
            qData?.data.map(
              (action: {
                id: number;
                name: string;
                command: string;
              }) => (
                <div
                  key={action.id}
                  className="group flex shrink-0 items-center overflow-hidden rounded-md border border-zinc-900 bg-zinc-900/70 transition-all duration-200 hover:bg-zinc-900"
                >
                  <button
                    type="button"
                    onClick={() =>
                      handleExecute(
                        action.command,
                      )
                    }
                    disabled={
                      commandMut.isPending
                    }
                    className="px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-violet-500/10 hover:text-violet-200 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {action.name}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleDelete(
                        action.id,
                      )
                    }
                    disabled={
                      delQuickAction.isPending
                    }
                    className="flex h-full items-center border-l border-zinc-800 px-2 text-zinc-700 transition-all hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ),
            )
          )}

          <button
            type="button"
            onClick={() =>
              openModal(
                "add-quick-action",
              )
            }
            className="mc-button-purple flex shrink-0 items-center justify-between gap-3 rounded-t px-3 py-1.5"
          >
            <Plus className="h-4 w-4" />

            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConsoleQuickActions;