import { useLocation } from "react-router-dom";
import Notif from "./components/ui/notif";
import type { ReactNode } from "react";
import ModalsManager from "./lib/modals-manager";
import Particles from "@tsparticles/react";
import Sidebar from "./components/ui/layout/sidebar";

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
    <main className="h-screen w-full bg-[#09090b]">
      <Particles
        className="absolute inset-0 pointer-events-none"
        options={{
          particles: {
            number: {
              value: 85,
            },
            color: {
              value: ["#8b5cf6", "#f59e0b", "#ffffff"],
            },
            opacity: {
              value: {
                min: 0.05,
                max: 0.25,
              },
            },
            size: {
              value: {
                min: 1,
                max: 3,
              },
            },
            move: {
              enable: true,
              speed: 0.2,
            },
          },
        }}
      />

      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(124,58,237,.08),transparent_40%)]" />
      <div className="flex w-full h-full">
        <Sidebar />
        <div className="w-full p-8 lg:p-10">{children}</div>
      </div>
      <Notif />
      <ModalsManager />
    </main>
  );
}
