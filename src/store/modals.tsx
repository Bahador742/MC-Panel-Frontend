import { create } from "zustand";

export type AvailableModals =
  | "account"
  | "add-user"
  | "edit-user"
  | "filemanager-add"
  | "wget"
  | "add-quick-action"
  | "exit-editor"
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
