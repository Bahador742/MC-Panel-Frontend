import { motion } from "framer-motion";
import { Download} from "lucide-react";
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

  const urlError = errors.url && touchedFields.url;
  const filenameError = errors.filename && touchedFields.filename;
  const pathError = errors.path && touchedFields.path;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modalOverlay"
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
        className="absolute right-0 top-0 flex h-full w-full flex-col border-l border-zinc-900 bg-zinc-950 md:w-[400px]"
      >
        <div className="border-b border-zinc-900 px-8 py-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mc-form-tag">FILE MANAGER</p>

              <h2 className="mc-form-title">Wget download</h2>

              <p className="mc-form-description">
                Download a file from a URL directly to a server path.
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-8">
          <div>
            <label className={`mb-2 mc-label ${urlError && "mc-label-error"}`}>
              {urlError ? errors.url?.message : "URL"}
            </label>

            <input
              placeholder="https://example.com/file.zip"
              {...register("url")}
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
            />
          </div>
          <div>
            <label
              className={`mb-2 mc-label ${filenameError && "mc-label-error"}`}
            >
              {filenameError ? errors.filename?.message : "Filename"}
            </label>

            <input
              placeholder="server.jar"
              {...register("filename")}
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
            />
          </div>

          <div>
            <label className={`mb-2 mc-label ${pathError && "mc-label-error"}`}>
              {pathError ? errors.path?.message : "Path"}
            </label>

            <input
              {...register("path")}
              placeholder={temp}
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
            />
          </div>
        </div>

        <div className="border-t border-zinc-900 px-8 py-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={closeModal}
              className="w-full rounded mc-button p-1.5"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="
                mc-button-purple
                rounded
                flex
                w-full
                items-center
                justify-center
                gap-2
                p-1.5
              "
            >
              <Download className="h-4 w-4" />
              Start
            </button>
          </div>
        </div>
      </motion.form>
    </motion.div>
  );
}
