import { create } from "zustand";
import { persist } from "zustand/middleware";
type DraggableValue = {
  path: string;
  newPath: string;
} | null;
interface Filemanager {
  progress: number;
  draggableValue: DraggableValue;
  setProgress: (p: number) => void;
  setDraggableValue: (d: DraggableValue) => void;
}

const useFilemanager = create<Filemanager>()(
  persist(
    (set) => ({
      progress: 0,
      draggableValue: null,
      setProgress: (p) => set({ progress: p }),
      setDraggableValue: (d) => set({ draggableValue: d }),
    }),
    {
      name: "filemanager-store",
      partialize: (state) => ({
        progress: state.progress,
      }),
    },
  ),
);

export default useFilemanager;
