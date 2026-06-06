import type { ReactNode } from "react";
import Header from "./components/ui/header";
import MobileNav from "./components/ui/mobie-nav";
import Nav from "./components/ui/nav";
import useNotif from "./store/notif";
import Notif from "./components/ui/notif";
import ModalsManager from "./lib/modalsManager";

function Layout({ children }: { children: ReactNode }) {
  const { isOpen } = useNotif();
  return (
    <div className="flex justify-between">
      <ModalsManager/>
      {isOpen && <Notif />}
      {window.innerWidth >= 700 && <Nav />}
      <div className="h-screen flex-1 flex flex-col gap-1 py-2 [@media(min-width:1400px)]:pb-14! [@media(min-width:1400px)]:gap-5">
        <Header />
        {children}
        {window.innerWidth <= 700 && <MobileNav />}
      </div>
    </div>
  );
}

export default Layout;
