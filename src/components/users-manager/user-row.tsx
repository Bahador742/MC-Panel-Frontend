import { Pencil, Shield, ShieldCheck } from "lucide-react";
import type { User } from "../../type & schema/types/user";
import PermissionBadge from "./permission-badge";
import { useDelUserMut } from "../../services/user/mutations";
import { useUserInfo } from "../../services/auth/queries";
import useModals from "../../store/modals";
import DeleteBtn from "../ui/delete-btn";

export default function UserRow({ user }: { user: User }) {
  const { openModal } = useModals();

  const { mutate, isPending } = useDelUserMut();
  const { data } = useUserInfo();

  const curUser = data?.data;

  if (curUser.id === user.id) return null;

  return (
    <tr className="border-b border-zinc-900 transition-colors hover:bg-zinc-950">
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
              rounded-lg
              border border-zinc-800 bg-violet-500/10
              text-sm
              font-bold
              text-white
            "
          >
            {user.username.slice(0, 2)}
          </div>

          <div className="min-w-0">
            <p className="truncate font-semibold text-white">{user.username}</p>
            
            <p className="truncate text-sm text-zinc-500">{user.email}</p>
          </div>
        </div>
      </td>

      <td className="px-6 py-4.5">
        <div className="flex flex-wrap gap-2">
          {user.permissions.map((permission) => (
            <PermissionBadge key={permission} permission={permission} />
          ))}
        </div>
      </td>

      <td className="px-6 py-4.5">
        <div className="flex justify-center">
          {user.isAdmin ? (
            <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
              <Shield className="h-3.5 w-3.5" />
              PB
            </div>
          )}
        </div>
      </td>

      <td className="px-6 py-4.5">
        {!(!curUser.isAdmin && user.isAdmin) && (
          <div className="flex justify-end gap-2">
            <button
              onClick={() => openModal("edit-user", user)}
              className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-md
              border
              border-zinc-800
              bg-zinc-900
              text-zinc-400
              transition
              hover:border-blue-500/30
              hover:bg-blue-500/10
              hover:text-blue-300
            "
            >
              <Pencil className="h-4 w-4" />
            </button>

            <DeleteBtn isPending={isPending} onClick={() => mutate(user.id)} />
          </div>
        )}
      </td>
    </tr>
  );
}
