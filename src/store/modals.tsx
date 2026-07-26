import { create } from "zustand";

type availableModals =
  | "addUser"
  | "change-pass"
  | "user-modal"
  | "create-file"
  | "wget"
  | "";

interface Modal {
  curModal: availableModals;
  temp?: any;
  openModal: (modal: availableModals, temp?: any) => void;
  closeModal: () => void;
}

const useModals = create<Modal>((set) => ({
  curModal: "",
  temp: null,
  openModal: (modal, temp) => set({ curModal: modal, temp }),
  closeModal: () => set({ curModal: "" }),
}));

export default useModals;
