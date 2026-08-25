import { motion } from "framer-motion";
import { useState } from "react";
import useModals from "../../../../store/modals";
import AddDirectoryModal from "./add-directory";
import AddFileModal from "./add-file";

type Mode = "file" | "dir";

export default function FilemanagerAddModal() {
  const [mode, setMode] = useState<Mode>("file");

  const { closeModal } = useModals();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modalOverlay"
      onMouseDown={closeModal}
    >
      <motion.div
        initial={{ x: 420 }}
        animate={{ x: 0 }}
        exit={{ x: 420 }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 24,
        }}
        onMouseDown={(e) => e.stopPropagation()}
        className="absolute right-0 top-0 flex h-full w-full flex-col border-l border-zinc-900 bg-zinc-950 md:w-[420px]"
      >
        <div className="shrink-0 border-b border-zinc-900 px-8 py-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mc-form-tag">FILE MANAGER</p>

              <h2 className="mc-form-title">
                {mode === "file" ? "Create file" : "Create folder"}
              </h2>

              <p className="mc-form-description">
                {mode === "file"
                  ? "Add a new file with a filename and content."
                  : "Add a new directory in the current path."}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded border border-zinc-900 bg-zinc-900">
            <button
              type="button"
              onClick={() => setMode("file")}
              className={`rounded py-2 text-sm font-medium transition ${
                mode === "file"
                  ? "bg-zinc-950 text-white shadow-sm"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              File
            </button>

            <button
              type="button"
              onClick={() => setMode("dir")}
              className={`rounded py-2 text-sm font-medium transition ${
                mode === "dir"
                  ? "bg-zinc-950 text-white shadow-sm"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              Directory
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1">
          {mode === "dir" ? <AddDirectoryModal /> : <AddFileModal />}
        </div>
      </motion.div>
    </motion.div>
  );
}
