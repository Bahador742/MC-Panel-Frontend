import { useRenameMut } from "../../services/filemanager/mutations";
import useFilemanager from "../../store/filemanager";

function Path({
  path,
  dirsLength,
  filesLength,
}: {
  path: string;
  dirsLength: number;
  filesLength: number;
}) {
  const { cutPath, setCutPath } = useFilemanager();
  const { mutate, isPending } = useRenameMut();
  return (
    <div className="rounded border border-zinc-800 bg-zinc-950/80 px-5 py-3 backdrop-blur-xl">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3 text-xs text-zinc-500">
          {cutPath && (
            <button
              disabled={isPending}
              onClick={() =>
                mutate(
                  [
                    {
                      path: cutPath.path,
                      newPath: path + "/" + cutPath.name,
                    },
                  ],
                  { onSuccess: () => setCutPath(null) },
                )
              }
            >
              PASTE
            </button>
          )}
          <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 uppercase tracking-[0.18em] text-zinc-400">
            PATH
          </span>

          <div className="min-w-0 font-mono">{path}</div>
        </div>

        <div className="flex items-center gap-4 text-xs text-zinc-600">
          <span>{dirsLength} directories</span>
          <span>{filesLength} files</span>
        </div>
      </div>
    </div>
  );
}

export default Path;
