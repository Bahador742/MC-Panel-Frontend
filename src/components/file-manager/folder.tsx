import { Check, FileArchive, FolderClosed, Move } from "lucide-react";
import {
  useCompressMut,
  useDelMut,
  useRenameMut,
} from "../../services/filemanager/mutations";
import type { Directory } from "../../type & schema/types/filemanager";
import type { SetURLSearchParams } from "react-router-dom";
import useFilemanager from "../../store/filemanager";
import DeleteBtn from "../ui/delete-btn";

export default function FolderNodeView({
  dir,
  path,
  setSearchParams,
  itemsToSelect,
  setItemsToSelect,
  isSelecting,
}: {
  dir: Directory;
  path: string;
  setSearchParams: SetURLSearchParams;
  isSelecting: boolean;
  itemsToSelect: string[];
  setItemsToSelect: React.Dispatch<React.SetStateAction<string[]>>;
}) {
  const { draggableValue, cutPath, setDraggableValue, setCutPath } =
    useFilemanager();

  const { mutate, isPending } = useDelMut();
  const { mutate: renameMutate } = useRenameMut();
  const { mutate: compressMutate, isPending: compressIsPending } =
    useCompressMut();
  const folderPath = `${path}/${dir.name}`;
  const isCutDisabled = cutPath !== null;

  const isSelected = itemsToSelect.includes(folderPath);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDraggableValue({
      path: draggableValue?.path!,
      newPath: folderPath + "/" + draggableValue?.path,
    });
  };

  const handleSelect = () => {
    setItemsToSelect((prev) =>
      isSelected
        ? prev.filter((item) => item !== folderPath)
        : [...prev, folderPath],
    );
  };

  return (
    <div className="group w-full">
      <div
        onDragOver={handleDragOver}
        onDrop={() => {
          
          if (draggableValue?.path! !== draggableValue?.newPath!.split("/.")[0])
            renameMutate([
              {
                path: draggableValue?.path!,
                newPath: draggableValue?.newPath!,
              },
            ]);
        }}
        className="
            flex
            items-center
            justify-between
            gap-3
            rounded
            px-3
            py-2.5
            text-zinc-300
            transition
            hover:bg-zinc-900/70
          "
      >
        <button
          type="button"
          onClick={() => setSearchParams({ path: folderPath })}
          className="flex min-w-0 items-center gap-3"
          draggable
          onDragStart={() =>
            setDraggableValue({ path: folderPath, newPath: "" })
          }
        >
          <FolderClosed className="h-4 w-4 shrink-0 text-zinc-500" />
          <span className="truncate font-medium">{dir.name}</span>
        </button>

        <div className="flex items-center gap-2 transition ">
          <button
            disabled={isCutDisabled}
            onClick={() =>
              setCutPath({
                path: folderPath,
                name: dir.name,
              })
            }
            className="actionBtn
                hover:border-purple-500/30!
                hover:bg-purple-500/10!
                hover:text-purple-400!
                "
          >
            <Move className="h-4 w-4" />
          </button>
          <button
            disabled={compressIsPending}
            onClick={() => compressMutate(folderPath)}
            className="
                actionBtn
                hover:border-orange-500/30!
                hover:bg-orange-500/10!
                hover:text-orange-400!
              "
          >
            <FileArchive className="h-4 w-4" />
          </button>

          <DeleteBtn
            isPending={isPending}
            onClick={() => mutate([folderPath])}
          />
          {isSelecting && (
            <button
              type="button"
              onClick={handleSelect}
              className="actionBtn hover:border-emerald-500/30! hover:bg-emerald-500/10! hover:text-emerald-400!"
            >
              {isSelected && <Check className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
