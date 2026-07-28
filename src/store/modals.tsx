import { create } from "zustand";

export type AvailableModals =
  | "addUser"
  | "change-pass"
  | "user-modal"
  | "create-file"
  | "wget"
  | "";

interface Modal {
  curModal: AvailableModals;
  temp?: any;
  openModal: (modal: AvailableModals, temp?: any) => void;
  closeModal: () => void;
}

const useModals = create<Modal>((set) => ({
  curModal: "",
  temp: null,
  openModal: (modal, temp) => set({ curModal: modal, temp }),
  closeModal: () => set({ curModal: "" }),
}));

export default useModals;
