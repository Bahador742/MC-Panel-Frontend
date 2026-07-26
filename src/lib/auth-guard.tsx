import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useUserInfo } from "../services/auth/queries";
import { Permission } from "../type & schema/types/user";

import MainLoading from "../components/ui/main-loading";

const AuthGuard = () => {
  const { isPending, isError, data } = useUserInfo();
  const { pathname } = useLocation();

  if (isPending) return <MainLoading />;

  // Guest
  if (isError || !data?.data) {
    if (pathname === "/") return <Outlet />;

    return <Navigate to="/" replace />;
  }

  const user = data.data;
  if (user.isAdmin) return <Outlet />;

  // Logged in user visiting login page
  if (pathname === "/") {
    if (user.permissions.includes(Permission.DASHBOARD))
      return <Navigate to="/dashboard" replace />;

    if (user.permissions.includes(Permission.CONSOLE))
      return <Navigate to="/console" replace />;

    if (user.permissions.includes(Permission.FILEMANAGER))
      return <Navigate to="/file-manager" replace />;

    if (user.permissions.includes(Permission.USERSMANAGER))
      return <Navigate to="/users-manager" replace />;

    return <Outlet />;
  }

  // Authorization
  if (
    pathname === "/dashboard" &&
    !user.permissions.includes(Permission.DASHBOARD)
  )
    return <Navigate to="/" replace />;

  if (pathname === "/console" && !user.permissions.includes(Permission.CONSOLE))
    return <Navigate to="/" replace />;

  if (
    pathname === "/file-manager" &&
    !user.permissions.includes(Permission.FILEMANAGER)
  )
    return <Navigate to="/" replace />;

  if (
    pathname === "/users-manager" &&
    !user.permissions.includes(Permission.USERSMANAGER)
  )
    return <Navigate to="/" replace />;

  return <Outlet />;
};

export default AuthGuard;
