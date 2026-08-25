import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FilePlus } from "lucide-react";
import {
  createFileSchema,
  type createFileDTo,
} from "../../../../type & schema/schema/filemanager";
import useModals from "../../../../store/modals";
import { useCreateFileMut } from "../../../../services/filemanager/mutations";

function AddFileModal() {
  const { closeModal, temp } = useModals();
  const { mutate, isPending } = useCreateFileMut();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<createFileDTo>({
    resolver: zodResolver(createFileSchema),
    defaultValues: {
      path: temp,
    },
  });

  const onSubmit = (data: createFileDTo) => {
    mutate(data);
  };

  const filenameError = touchedFields.filename && errors.filename;
  const pathError = touchedFields.path && errors.path;
  const contentError = touchedFields.content && errors.content;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex h-full flex-col">
      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-8">
        <div>
          <label
            className={`mb-2 block mc-label ${
              filenameError ? "mc-label-error" : ""
            }`}
          >
            {filenameError ? errors.filename?.message : "Filename"}
          </label>

          <input
            {...register("filename")}
            placeholder="example.txt"
            className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
          />
        </div>

        <div>
          <label
            className={`mb-2 block mc-label ${
              pathError ? "mc-label-error" : ""
            }`}
          >
            {pathError ? errors.path?.message : "Path*"}
          </label>

          <input
            {...register("path")}
            placeholder={temp}
            className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
          />
        </div>

        <div>
          <label
            className={`mb-2 block mc-label ${
              contentError ? "mc-label-error" : ""
            }`}
          >
            {contentError ? errors.content?.message : "Content"}
          </label>

          <textarea
            {...register("content")}
            placeholder="Write your file content here..."
            rows={16}
            className="min-h-[320px] w-full resize-none rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm leading-6 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
          />
        </div>
      </div>

      <div className="shrink-0 border-t border-zinc-900 px-8 py-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={closeModal}
            className="w-full p-1.5 rounded mc-button"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isPending}
            className="mc-button-purple rounded p-1.5 flex w-full items-center justify-center gap-2"
          >
            <FilePlus className="h-4 w-4" />
            Save
          </button>
        </div>
      </div>
    </form>
  );
}

export default AddFileModal;
