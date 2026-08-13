import { Plus } from "lucide-react";
import useModals from "../store/modals";
import UserRow from "../components/users-manager/user-row";
import { useUsersInfo } from "../services/user/queries";
import UsersTableSkeleton from "../components/ui/skeletons/users-manager";
import DataFetchError from "../components/ui/states/data-fetch-error";
import type { User } from "../type & schema/types/user";
import NoUsersState from "../components/users-manager/no-users-state";

export default function UsersManager() {
  const { openModal } = useModals();
  const { data, isPending, isError, refetch } = useUsersInfo();

  if (isPending) return <UsersTableSkeleton />;
  if (isError)
    return (
      <DataFetchError
        h2="Couldn't load users"
        p="Something went wrong while fetching the users list."
        retry={refetch}
      />
    );

  const users: User[] = [...(data?.data ?? [])].sort(
    (a, b) => Number(b.isAdmin) - Number(a.isAdmin),
  );

  return (
    <div className="flex h-full w-full flex-col">
      <div className="overflow-hidden h-full rounded-lg border border-zinc-900 bg-zinc-950/50">
        <div className="max-h-[520px] overflow-y-auto">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 z-10 border-b border-zinc-900 cardBg">
              <tr className="text-left text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                <th className="px-6 py-3">User</th>
                <th className="px-6 py-3">Permissions</th>
                <th className="w-28 px-6 py-3 text-center">Admin</th>
                <th className="w-36 px-6 py-3 text-right">
                  <button
                    onClick={() => openModal("add-user")}
                    className="mc-button-purple rounded w-full flex items-center gap-2 py-1.5 px-3"
                  >
                    <Plus className="h-4 w-4" />
                    Make
                  </button>
                </th>
              </tr>
            </thead>

            <tbody>
              {users.length > 1 ? (
                users.map((user) => <UserRow key={user.id} user={user} />)
              ) : (
                <NoUsersState />
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
