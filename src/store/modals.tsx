import { create } from "zustand";

type availableModals = "addUser" | "delAgree" | "";

interface Modal {
  curModal: availableModals;
  openModal: (modal: availableModals) => void;
  closeModal: () => void;
}

const useModals = create<Modal>((set) => ({
  curModal: "",
  openModal: (modal: availableModals) => set({ curModal: modal }),
  closeModal: () => set({ curModal: "" }),
}));

export default useModals;
