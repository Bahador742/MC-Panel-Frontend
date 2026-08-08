import {
  FileArchive,
  Folder,
  Loader2,
  Move,
  Scissors,
  Trash2,
} from "lucide-react";
import {
  useCompressMut,
  useDelMut,
  useRenameMut,
} from "../../services/filemanager/mutations";
import { useState } from "react";
import type { Directory } from "../../type & schema/types/filemanager";
import type { SetURLSearchParams } from "react-router-dom";
import useFilemanager from "../../store/filemanager";

export default function FolderNodeView({
  dir,
  path,
  setSearchParamw,
}: {
  dir: Directory;
  path: string;
  setSearchParamw: SetURLSearchParams;
}) {
  const { mutate, isPending } = useDelMut();
  const { draggableValue, cutPath, setDraggableValue, setCutPath } =
    useFilemanager();
  const { mutate: rMutate } = useRenameMut();
  const { mutate: cMutate, isPending: cIsPending } = useCompressMut();
  const [isSure, setIsSure] = useState(false);

  const isCutDisabled = cutPath !== null;

  return (
    <div className="group w-full">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDraggableValue({
            path: draggableValue?.path!,
            newPath: path + "/" + dir.name + "/" + draggableValue?.path,
          });
        }}
        onDrop={() =>
          rMutate([
            {
              path: draggableValue?.path!,
              newPath: draggableValue?.newPath!,
            },
          ])
        }
        className="
            flex
            items-center
            justify-between
            gap-3
            rounded-lg
            px-3
            py-2.5
            text-sm
            text-zinc-300
            transition
            hover:bg-zinc-900/70
          "
      >
        <button
          type="button"
          onClick={() => setSearchParamw({ path: path + "/" + dir.name })}
          className="flex min-w-0 items-center gap-3"
          draggable
          onDragStart={() =>
            setDraggableValue({ path: path + "/" + dir.name, newPath: "" })
          }
        >
          <Folder className="h-4 w-4 shrink-0 text-zinc-500" />
          <span className="truncate font-medium">{dir.name}</span>
        </button>

        <div className="flex items-center gap-2 opacity-0 transition group-hover:opacity-100">
          <button
            disabled={isCutDisabled}
            onClick={() =>
              setCutPath({
                path: path + "/" + dir.name,
                name: dir.name,
              })
            }
            className="rounded-md border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-400 transition hover:border-zinc-600 hover:text-white"
          >
            {isCutDisabled ? (
              <Scissors className="h-3.5 w-3.5" />
            ) : (
              <Move className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            disabled={cIsPending}
            onClick={() => cMutate(path + "/" + dir.name)}
            className="rounded-md border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-400 transition hover:border-zinc-600 hover:text-white"
          >
            <FileArchive className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => {
              setIsSure(true);
              if (isSure) mutate([path + "/" + dir.name]);
            }}
            className="rounded-md border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
          >
            {!isSure ? (
              isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )
            ) : (
              "?"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
