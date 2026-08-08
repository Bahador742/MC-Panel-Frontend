import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type DraggableValue = {
  path: string;
  newPath: string;
} | null;

type CutPath = {
  path: string;
  name: string;
} | null;

interface Filemanager {
  progress: number;
  draggableValue: DraggableValue;
  cutPath: CutPath;
  
  setCutPath: (p: CutPath) => void;
  setProgress: (p: number) => void;
  setDraggableValue: (d: DraggableValue) => void;
}

const useFilemanager = create<Filemanager>()(
  persist<Filemanager>(
    (set) => ({
      progress: 0,
      draggableValue: null,
      cutPath: null,
      setProgress: (p) => set({ progress: p }),
      setCutPath: (p) => set({ cutPath: p }),
      setDraggableValue: (d) => set({ draggableValue: d }),
    }),
    {
      name: "filemanager-store",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        progress: state.progress,
      }),
    },
  ),
);

export default useFilemanager;
