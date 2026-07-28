import { useUsersInfo } from "../../services/user/queries";
import type { User } from "../../type & schema/types/user";
import UsersTableSkeleton from "../ui/skeletons/users-manager";
import DataFetchError from "../ui/states/data-fetch-error";
import UserRow from "./user-row";

export default function UsersTable() {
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

  const users: User[] = data?.data;

  return (
    <div className="overflow-hidden rounded-md border border-zinc-800 bg-zinc-950">
      <div className="max-h-[520px] overflow-y-auto">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950">
            <tr className="text-left text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Permissions</th>
              <th className="w-28 px-6 py-4 text-center">Admin</th>
              <th className="w-36 px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <UserRow key={user.id} user={user} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
