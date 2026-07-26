import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { FilePlus, FolderPlus, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import useModals from "../../../store/modals";
import {
  createDirSchema,
  createFileSchema,
  type createDirDTo,
  type createFileDTo,
} from "../../../type & schema/schema/filemanager";
import {
  useCreateDirMut,
  useCreateFileMut,
} from "../../../services/filemanager/mutations";

type Mode = "file" | "dir";

export default function CreateFileModal() {
  const { closeModal, temp } = useModals();
  const [mode, setMode] = useState<Mode>("file");

  const { mutate: createFile, isPending: isFilePending } = useCreateFileMut();
  const { mutate: createDir, isPending: isDirPending } = useCreateDirMut();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<createFileDTo | createDirDTo>({
    resolver: zodResolver(mode === "file" ? createFileSchema : createDirSchema),
    defaultValues: {
      path: temp,
    },
  });

  const inpRegister: "filename" | "dirname" =
    mode === "file" ? "filename" : "dirname";
  const isPending = mode === "file" ? isFilePending : isDirPending;

  const onSubmit = (data: createFileDTo | createDirDTo) => {
    if (mode === "file")
      createFile(data as createFileDTo, {
        onSuccess: closeModal,
      });
    else
      createDir(data as createDirDTo, {
        onSuccess: closeModal,
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
      onMouseDown={closeModal}
    >
      <motion.form
        initial={{ x: 420 }}
        animate={{ x: 0 }}
        exit={{ x: 420 }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 24,
        }}
        onMouseDown={(e) => e.stopPropagation()}
        onSubmit={handleSubmit(onSubmit)}
        className="absolute right-0 top-0 flex h-full w-full flex-col border-l border-zinc-800 bg-zinc-950 md:w-[480px]"
      >
        <div className="border-b border-zinc-800 px-8 py-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-300">
                FILE MANAGER
              </p>

              <h2 className="mt-2 text-3xl font-bold text-white">
                {mode === "file" ? "Create file" : "Create folder"}
              </h2>

              <p className="mt-2 text-sm leading-6 text-zinc-500">
                {mode === "file"
                  ? "Add a new file with a filename and content."
                  : "Add a new directory in the current path."}
              </p>
            </div>

            <button
              type="button"
              onClick={closeModal}
              className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-900 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded-lg border border-zinc-800 bg-zinc-900 p-1">
            <button
              type="button"
              onClick={() => setMode("file")}
              className={`rounded-md py-2 text-sm font-medium transition ${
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
              className={`rounded-md py-2 text-sm font-medium transition ${
                mode === "dir"
                  ? "bg-zinc-950 text-white shadow-sm"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              Directory
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-8">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
              {mode === "file" ? "Filename" : "Folder name"}
            </label>

            <input
              {...register(inpRegister)}
              placeholder={mode === "file" ? "example.txt" : "new-folder"}
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
            />

            {touchedFields.filename && errors.filename && (
              <p className="mt-2 text-xs text-red-400">
                {errors.filename.message as string}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
              Path*
            </label>

            <input
              {...register("path")}
              placeholder={temp}
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
            />

            {touchedFields.path && errors.path && (
              <p className="mt-2 text-xs text-red-400">
                {errors.path.message as string}
              </p>
            )}
          </div>

          {mode === "file" && (
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                Content
              </label>

              <textarea
                {...register("content")}
                placeholder="Write your file content here..."
                rows={16}
                className="min-h-[320px] w-full resize-none rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm leading-6 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
              />

              {touchedFields.content && errors.content && (
                <p className="mt-2 text-xs text-red-400">
                  {errors.content.message as string}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-zinc-800 p-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={closeModal}
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 py-3 font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="mc-button flex w-full items-center justify-center gap-2 py-3 disabled:opacity-60"
            >
              {mode === "file" ? (
                <FilePlus className="h-4 w-4" />
              ) : (
                <FolderPlus className="h-4 w-4" />
              )}

              {mode === "file" ? "Create File" : "Create Folder"}
            </button>
          </div>
        </div>
      </motion.form>
    </motion.div>
  );
}
