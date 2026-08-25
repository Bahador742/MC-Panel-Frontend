import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FilePlus } from "lucide-react";
import {
  createDirSchema,
  type createDirDTo,
} from "../../../../type & schema/schema/filemanager";
import useModals from "../../../../store/modals";
import { useCreateDirMut } from "../../../../services/filemanager/mutations";

function AddDirectoryModal() {
  const { closeModal, temp } = useModals();

  const { mutate, isPending } = useCreateDirMut();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<createDirDTo>({
    resolver: zodResolver(createDirSchema),
    defaultValues: {
      path: temp,
    },
  });

  const onSubmit = (data: createDirDTo) => {
    mutate(data);
  };

  const dirnameError = touchedFields.dirname && errors.dirname;
  const pathError = touchedFields.path && errors.path;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex h-full flex-col">
      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-8">
        <div>
          <label
            className={`mb-2 block mc-label ${
              dirnameError ? "mc-label-error" : ""
            }`}
          >
            {dirnameError ? errors.dirname?.message : "Dirname"}
          </label>

          <input
            {...register("dirname")}
            placeholder="example-folder"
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
      </div>

      <div className="shrink-0 border-t border-zinc-900 px-8 py-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={closeModal}
            className="w-full rounded p-1.5 mc-button"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isPending}
            className="mc-button-purple p-1.5 rounded flex w-full items-center justify-center gap-2"
          >
            <FilePlus className="h-4 w-4" />
            Save
          </button>
        </div>
      </div>
    </form>
  );
}

export default AddDirectoryModal;
