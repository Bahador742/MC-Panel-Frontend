import { Plus } from "lucide-react";
import useModals from "../store/modals";
import UsersTable from "../components/users-manager/users-table";

export default function UsersManager() {
  const { openModal } = useModals();

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">
            Users Manager
          </h1>

          <p className="mt-3 max-w-2xl text-zinc-500">
            Manage administrator accounts, permissions and access to your
            Minecraft control panel.
          </p>
        </div>

        <button
          onClick={() => openModal("user-modal")}
          className="
            mc-button flex items-center gap-2 py-1.5 px-3
          "
        >
          <Plus className="h-4 w-4" />
          New User
        </button>
      </div>

      <div className="mt-8 flex-1">
        <UsersTable />
      </div>
    </div>
  );
}
