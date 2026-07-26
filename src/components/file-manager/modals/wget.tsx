import { motion } from "framer-motion";
import { Download, X } from "lucide-react";
import useModals from "../../../store/modals";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  wgetSchema,
  type wgetDTo,
} from "../../../type & schema/schema/filemanager";
import { useWgetMut } from "../../../services/filemanager/mutations";

export default function WgetModal() {
  const { closeModal, temp } = useModals();
  const { mutate, isPending } = useWgetMut();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<wgetDTo>({
    resolver: zodResolver(wgetSchema),
    defaultValues: { path: temp },
  });

  const onSubmit = (data: wgetDTo) => mutate(data);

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
        onSubmit={handleSubmit(onSubmit)}
        onMouseDown={(e) => e.stopPropagation()}
        className="absolute right-0 top-0 flex h-full w-full flex-col border-l border-zinc-800 bg-zinc-950 md:w-[480px]"
      >
        <div className="border-b border-zinc-800 px-8 py-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-300">
                FILE MANAGER
              </p>

              <h2 className="mt-2 text-3xl font-bold text-white">
                Wget download
              </h2>

              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Download a file from a URL directly to a server path.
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
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-8">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
              URL
            </label>

            <input
              placeholder="https://example.com/file.zip"
              {...register("url")}
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
              Filename
            </label>

            <input
              placeholder="server.jar"
              {...register("filename")}
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
              Path
            </label>

            <input
              {...register("path")}
              placeholder={temp}
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
            />
          </div>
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
              className="
                mc-button
                flex
                w-full
                items-center
                justify-center
                gap-2
                py-3
              "
            >
              <Download className="h-4 w-4" />
              Start Download
            </button>
          </div>
        </div>
      </motion.form>
    </motion.div>
  );
}
