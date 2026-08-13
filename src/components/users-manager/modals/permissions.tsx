import type { UseFormSetValue } from "react-hook-form";
import { Permission } from "../../../type & schema/types/user";
import type {
  AddUserDTo,
  EditUserDTo,
} from "../../../type & schema/schema/user";

const PERMISSIONS = Object.values(Permission);

interface Props {
  permissions: string[];
  setValue: UseFormSetValue<AddUserDTo | EditUserDTo>;
}

function UserModalsPermissions({ permissions, setValue }: Props) {
  const togglePermission = (permission: Permission) => {
    setValue(
      "permissions",
      permissions.includes(permission)
        ? permissions.filter((p) => p !== permission)
        : [...permissions, permission],
      { shouldValidate: true },
    );
  };
  return (
    <div>
      <label className="mb-3 mc-label text-zinc-500">Permissions</label>
      <div className="grid grid-cols-2 gap-3">
        {PERMISSIONS.map((permission) => {
          const active = permissions.includes(permission);

          return (
            <button
              key={permission}
              type="button"
              onClick={() => togglePermission(permission)}
              className={`group flex items-center gap-3 rounded-lg border p-1 text-left transition-all ${
                active
                  ? "border-violet-500/40 bg-violet-500/10"
                  : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold transition ${
                  active
                    ? "bg-violet-500 text-white"
                    : "bg-zinc-800 text-zinc-400 group-hover:bg-zinc-700"
                }`}
              >
                {permission.charAt(0)}
              </div>

              <p className="font-medium text-sm text-white">{permission}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default UserModalsPermissions;
