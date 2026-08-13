import { useLocation } from "react-router-dom";
import Notif from "./components/ui/notif";
import type { ReactNode } from "react";
import ModalsManager from "./lib/modals-manager";
import Sidebar from "./components/ui/layout/sidebar/sidebar";
import BackgroundScene from "./components/ui/layout/background-scene";

export default function Layout({ children }: { children: ReactNode }) {
  const loc = useLocation();
  if (loc.pathname === "/")
    return (
      <>
        <Notif />
        {children}
      </>
    );

  return (
    <main className="h-screen w-full primaryBg">
      <BackgroundScene />

      <div className="flex w-full h-full">
        <Sidebar />
        <div className="w-full p-8 lg:p-10">{children}</div>
      </div>
      <Notif />
      <ModalsManager />
    </main>
  );
}
