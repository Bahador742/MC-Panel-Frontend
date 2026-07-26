import { Loader2, Pencil, ShieldCheck, Trash2 } from "lucide-react";
import type { User } from "../../type & schema/types/user";
import PermissionBadge from "./permission-badge";
import { useDelUserMut } from "../../services/user/mutations";
import { useState } from "react";
import { useUserInfo } from "../../services/auth/queries";
import useModals from "../../store/modals";

export default function UserRow({ user }: { user: User }) {
  const [isSure, setIsSure] = useState(false);
  const { mutate, isPending } = useDelUserMut();
  const { openModal } = useModals();
  const { data } = useUserInfo();

  const curUser = data?.data;

  return (
    <tr className="border-b border-zinc-800 transition-colors hover:bg-zinc-900/60">
      <td className="px-6">
        <div className="flex items-center gap-4">
          <div
            className="
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-xl
              border
              border-zinc-700
              bg-violet-500/10
              text-sm
              font-bold
              text-white
            "
          >
            {user.username[0].toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="truncate font-semibold text-white">{user.username}</p>

            <p className="truncate text-sm text-zinc-500">{user.email}</p>
          </div>
        </div>
      </td>

      <td className="px-6 py-5">
        <div className="flex flex-wrap gap-2">
          {user.permissions.map((permission) => (
            <PermissionBadge key={permission} permission={permission} />
          ))}
        </div>
      </td>

      <td className="px-6 py-5">
        <div className="flex justify-center">
          {user.isAdmin ? (
            <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </div>
          ) : (
            <div className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
              User
            </div>
          )}
        </div>
      </td>

      <td className="px-6 py-5">
        <div className="flex justify-end gap-2">
          <button
            onClick={() =>
              openModal(
                "user-modal",
                user.username === curUser.username ? curUser : user,
              )
            }
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-md
              border
              border-zinc-700
              bg-zinc-900
              text-zinc-400
              transition
              hover:border-violet-500/30
              hover:bg-violet-500/10
              hover:text-violet-300
            "
          >
            <Pencil className="h-4 w-4" />
          </button>

          {curUser.id !== user.id && (
            <button
              onClick={() => {
                setIsSure(true);
                if (isSure) mutate(user.id);
              }}
              disabled={isPending}
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-md
                border
                border-zinc-700
                bg-zinc-900
                text-zinc-400
                transition
                hover:border-red-500/30
                hover:bg-red-500/10
                hover:text-red-400
                disabled:opacity-60
                disabled:cursor-not-allowed
              "
            >
              {!isSure ? (
                isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )
              ) : (
                "?"
              )}
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
