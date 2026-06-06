import { create } from "zustand";

type msgTypes = "suc" | "err" | "warn" | "info" | "";

interface Notif {
  isOpen: boolean;
  msgType: msgTypes;
  msg: string;
  openNotif: (msg: string, msgType: msgTypes) => void;
  closeNotif: () => void;
  timeoutId: undefined | number;
}

const useNotif = create<Notif>((set, get) => ({
  isOpen: false,
  msgType: "",
  msg: "",
  timeoutId: undefined,
  closeNotif: () => {
    const { timeoutId } = get();
    if (timeoutId) clearTimeout(timeoutId);

    set({
      isOpen: false,
      msg: "",
      msgType: "",
    });
  },
  openNotif: ( msg, msgType ) => {
    const { timeoutId } = get();
    if (timeoutId) clearTimeout(timeoutId);

    const id = setTimeout(() => {
      get().closeNotif();
    }, 5000);

    set({
      isOpen: true,
      msg,
      msgType,
      timeoutId: id
    });
  },
}));

export default useNotif;
