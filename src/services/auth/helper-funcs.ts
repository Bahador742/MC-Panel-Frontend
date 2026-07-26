import type { NavigateFunction } from "react-router-dom";
import { Permission } from "../../type & schema/types/user";

export function checkPermission({
  permissions,
  isAdmin,
  navigate,
}: {
  permissions: Permission[];
  isAdmin: boolean;
  navigate: NavigateFunction;
}) {
  if (isAdmin) return navigate("/dashboard", { replace: true });

  if (permissions.includes(Permission.DASHBOARD))
    navigate("/dashboard", { replace: true });
  else if (permissions.includes(Permission.CONSOLE))
    navigate("/console", { replace: true });
  else if (permissions.includes(Permission.FILEMANAGER))
    navigate("/file-manager", { replace: true });
  else if (permissions.includes(Permission.USERSMANAGER))
    navigate("/users-manager", { replace: true });
}
