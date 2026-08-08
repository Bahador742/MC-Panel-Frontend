import {
  ArchiveRestore,
  Check,
  Download,
  FileText,
  Move,
  Pencil,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { File } from "../../type & schema/types/filemanager";
import {
  useDecompressMut,
  useDelMut,
  useDownloadMut,
  useRenameMut,
} from "../../services/filemanager/mutations";
import { useNavigate } from "react-router-dom";
import useFilemanager from "../../store/filemanager";

export default function FileRow({
  file,
  path,
  isSelecting,
  setItemsToSelect,
  itemsToSelect,
}: {
  file: File;
  path: string;
  isSelecting: boolean;
  itemsToSelect: string[];
  setItemsToSelect: React.Dispatch<React.SetStateAction<string[]>>;
}) {
  const { mutate, isPending } = useDelMut();
  const { mutate: rMutate } = useRenameMut();
  const { mutate: dMutate, isPending: dIsPending } = useDownloadMut();
  const { mutate: deMutate, isPending: deIsPending } = useDecompressMut();
  const { setDraggableValue, setCutPath } = useFilemanager();
  const navigate = useNavigate();
  const [isSure, setIsSure] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);
  const [draftName, setDraftName] = useState(file.name);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const filePath = path === "." ? "" : path;

  useEffect(() => {
    if (isRenaming) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isRenaming]);

  const startRename = () => {
    setDraftName(file.name);
    setIsRenaming(true);
  };

  const finishRename = () => {
    const nextName = draftName.trim();

    setIsRenaming(false);

    if (!nextName || nextName === file.name) {
      setDraftName(file.name);
      return;
    }

    rMutate([
      {
        path: filePath + file.name,
        newPath: filePath + inputRef.current?.value,
      },
    ]);
  };

  const item = path === "." ? filePath + file.name : filePath + "/" + file.name;

  const isSelected = itemsToSelect.includes(item);

  const handleSelect = () => {
    if (isSelected) {
      setItemsToSelect((prev) => prev.filter((i) => i !== item));
    } else {
      setItemsToSelect((prev) => [...prev, item]);
    }
  };
  return (
    <div
      className="
        flex justify-between
        items-center
        gap-4
        border-b
        border-zinc-800
        px-5
        py-3
        transition
        hover:bg-zinc-900/50
      "
    >
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900">
          <FileText className="h-4 w-4 text-zinc-400" />
        </div>

        <div className="min-w-0">
          {isRenaming ? (
            <input
              ref={inputRef}
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onBlur={finishRename}
              onKeyDown={(e) => {
                if (e.key === "Enter") finishRename();
                if (e.key === "Escape") {
                  setDraftName(file.name);
                  setIsRenaming(false);
                }
              }}
              className="w-full max-w-[240px] rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1 text-sm text-white outline-none focus:border-violet-500/40"
            />
          ) : (
            <button
              type="button"
              onDoubleClick={startRename}
              draggable
              onDragStart={() =>
                setDraggableValue({ path: filePath + file.name, newPath: "" })
              }
              className="block max-w-full text-left"
            >
              <p className="truncate font-medium text-white">{file.name}</p>
            </button>
          )}

          <p className="truncate text-sm text-zinc-500">
            {file.name.split(".").at(-1)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2">
        <button
          onClick={() => dMutate(filePath + "/" + file.name)}
          disabled={dIsPending}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-400 transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-300"
        >
          <Download className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => navigate(`/editor?path=${path + "/" + file.name}`)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-400 transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-300"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          disabled={deIsPending}
          onClick={() => deMutate(path + "/" + file.name)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
        >
          <ArchiveRestore className="h-4 w-4" />
        </button>
        <button
          onClick={() =>
            setCutPath({
              name: file.name,
              path: path + "/" + file.name,
            })
          }
          className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
        >
          <Move className="h-4 w-4" />
        </button>

        <button
          onClick={() => {
            setIsSure(true);
            
            if (isSure)
              mutate([
                (filePath.at(1) === "/" ? filePath + "/" : filePath) +
                  file.name,
              ]);
          }}
          disabled={isPending}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
        >
          {isSure ? "?" : <Trash2 className="h-4 w-4" />}
        </button>
        {isSelecting && (
          <button
            onClick={handleSelect}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
          >
            {isSelected && <Check />}
          </button>
        )}
      </div>
    </div>
  );
}
