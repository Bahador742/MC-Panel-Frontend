import { ArchiveRestore, Check, Download, Move, Pencil } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  useDecompressMut,
  useDelMut,
  useDownloadMut,
  useRenameMut,
} from "../../services/filemanager/mutations";
import type { File } from "../../type & schema/types/filemanager";
import useFilemanager from "../../store/filemanager";
import DeleteBtn from "../ui/delete-btn";
import {
  archiveExtensions,
  editableExtensions,
  getExtension,
  getFileIcon,
} from "../../utils/filemanager";

interface Props {
  file: File;
  path: string;
  isSelecting: boolean;
  itemsToSelect: string[];
  setItemsToSelect: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function FileRow({
  file,
  path,
  isSelecting,
  itemsToSelect,
  setItemsToSelect,
}: Props) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [draftName, setDraftName] = useState(file.name);
  const { setDraggableValue, setCutPath, cutPath } = useFilemanager();

  const { mutate: deleteFile, isPending: isDeleting } = useDelMut();
  const { mutate: renameFile } = useRenameMut();
  const { mutate: downloadFile, isPending: isDownloading } = useDownloadMut();
  const { mutate: decompressFile, isPending: isDecompressing } =
    useDecompressMut();

  const navigate = useNavigate();

  const inputRef = useRef<HTMLInputElement>(null);

  const filePath = path === "." ? file.name : `${path}/${file.name}`;
  const extension = getExtension(file.name);

  const { icon: FileIcon, color: iconColor } = getFileIcon(extension);

  const isEditable = editableExtensions.has(extension);
  const isArchive = archiveExtensions.has(extension);

  const isSelected = itemsToSelect.includes(filePath);

  useEffect(() => {
    if (!isRenaming) return;

    inputRef.current?.focus();
    inputRef.current?.select();
  }, [isRenaming]);

  const startRename = () => {
    setDraftName(file.name);
    setIsRenaming(true);
  };

  const cancelRename = () => {
    setDraftName(file.name);
    setIsRenaming(false);
  };

  const finishRename = () => {
    const nextName = draftName.trim();

    if (!nextName || nextName === file.name) {
      cancelRename();
      return;
    }

    renameFile([
      {
        path: filePath,
        newPath: path === "." ? nextName : `${path}/${nextName}`,
      },
    ]);

    setIsRenaming(false);
  };

  const handleSelect = () => {
    setItemsToSelect((prev) =>
      isSelected
        ? prev.filter((item) => item !== filePath)
        : [...prev, filePath],
    );
  };

  return (
    <div className="flex items-center justify-between gap-4 border-b  border-zinc-900 px-5 py-2.5 transition hover:bg-zinc-900/50">
      <div className="flex min-w-0 items-center gap-4">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center bg-zinc-900 rounded-md border border-zinc-800`}
        >
          <FileIcon className={`h-[18px] w-[18px] ${iconColor}`} />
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
                if (e.key === "Escape") cancelRename();
              }}
              className="w-full max-w-60 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1 text-sm text-white outline-none focus:border-violet-500/40"
            />
          ) : (
            <button
              type="button"
              draggable
              onDoubleClick={startRename}
              onDragStart={() => {
                setDraggableValue({
                  path: filePath,
                  newPath: "",
                });
              }}
              className="block max-w-full text-left"
            >
              <p className="truncate font-medium text-white">{file.name}</p>
            </button>
          )}

          <p className="truncate text-sm uppercase text-zinc-500">
            {extension || "file"}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          disabled={isDownloading}
          onClick={() => downloadFile(filePath)}
          className="actionBtn hover:border-sky-500/30! hover:bg-sky-500/10! hover:text-sky-300!"
        >
          <Download className="h-4 w-4" />
        </button>

        {isEditable && (
          <button
            type="button"
            onClick={() =>
              navigate(`/editor?path=${encodeURIComponent(filePath)}`)
            }
            className="actionBtn hover:border-blue-500/30! hover:bg-blue-500/10! hover:text-blue-300!"
          >
            <Pencil className="h-4 w-4" />
          </button>
        )}

        {isArchive && (
          <button
            type="button"
            disabled={isDecompressing}
            onClick={() => decompressFile(filePath)}
            className="actionBtn hover:border-orange-500/30! hover:bg-orange-500/10! hover:text-orange-400!"
          >
            <ArchiveRestore className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          disabled={cutPath !== null}
          onClick={() => {
            setCutPath({
              name: file.name,
              path: filePath,
            });
          }}
          className="actionBtn hover:border-purple-500/30! hover:bg-purple-500/10! hover:text-purple-400!"
        >
          <Move className="h-4 w-4" />
        </button>

        <DeleteBtn
          isPending={isDeleting}
          onClick={() => deleteFile([filePath])}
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
  );
}
