import { useState } from "react";
import { useSignOutMut } from "../../../../services/auth/mutations";
import { useUserInfo } from "../../../../services/auth/queries";
import useModals from "../../../../store/modals";
import { ChevronRight, LogOut } from "lucide-react";

function SidebarAccountSection() {
  const [isSure, setIsSure] = useState(false);

  const { data } = useUserInfo();
  const { openModal } = useModals();

  const { mutate, isPending } = useSignOutMut();

  const user = data?.data;

  return (
    <div className="border-b border-zinc-900 p-6">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-zinc-800 bg-violet-500/10 text-xl font-bold text-white">
          {user?.username.slice(0, 2) ?? "-"}
        </div>

        <div className="min-w-0">
          <p className="truncate font-semibold text-white">
            {user?.username ?? "---"}
          </p>

          <p className="text-sm text-zinc-500">
            {user?.isAdmin ? "Administrator" : "Permission Based"}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-1">
        <button
          onClick={() => openModal("account")}
          className="
            flex
            h-10
            w-full
            items-center
            justify-between
            rounded
            px-3
            text-sm
            text-zinc-400
            transition
            hover:bg-zinc-900
            hover:text-white
          "
        >
          <span>Account</span>

          <ChevronRight className="h-4 w-4" />
        </button>

        <button
          disabled={isPending}
          onClick={() => {
            !isSure ? setIsSure(true) : mutate();
          }}
          className="
            flex
            h-10
            w-full
            items-center
            justify-between
            rounded
            px-3
            text-sm
            text-red-400
            transition
            hover:bg-red-500/10
            hover:text-red-300
          "
        >
          <div className="flex items-center gap-3">
            <LogOut className="h-4 w-4" />

            <span>{isSure ? "Are you sure?" : "Sign out"}</span>
          </div>
        </button>
      </div>
    </div>
  );
}

export default SidebarAccountSection;
