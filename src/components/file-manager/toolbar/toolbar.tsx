import { Move, Plus, SquareCheckBig, Terminal, Trash2 } from "lucide-react";
import BackAndForward from "./back-and-forward";
import { useSearchParams } from "react-router-dom";
import FilesSearch from "./search";
import useModals from "../../../store/modals";
import UploadFile from "./upload-file";
import useFilemanager from "../../../store/filemanager";
import {
  useDelMut,
  useRenameMut,
} from "../../../services/filemanager/mutations";
import { useState } from "react";

function Toolbar({
  searchTerm,
  isSelecting,
  setIsSelecting,
  setSearchTerm,
  itemsToSelect,
  setItemsToSelect,
  filesPaths,
  dirsPaths,
}: {
  searchTerm: string;
  isSelecting: boolean;
  setIsSelecting: React.Dispatch<React.SetStateAction<boolean>>;
  setItemsToSelect: React.Dispatch<React.SetStateAction<string[]>>;
  itemsToSelect: string[];
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  filesPaths: string[];
  dirsPaths: string[];
}) {
  const [isSure, setIsSure] = useState(false);
  const [searchParams] = useSearchParams();
  const { progress, cutPath, setCutPath } = useFilemanager();
  const { openModal } = useModals();
  const { mutate, isPending } = useDelMut();
  const { mutate: cutMutate, isPending: cutIsPending } = useRenameMut();
  const { mutate: rMutate, isPending: rIsPending } = useRenameMut();
  const path = searchParams.get("path") ?? ".";

  const cutPaths = itemsToSelect.map((p, i) => ({
    path: p,
    newPath:
      path === "." ? p?.split("/").at(-1) : path + "/" + p.split("/").at(-1),
  }));

  return (
    <>
      <div className="rounded border border-zinc-900 border-l-0 rounded-r-lg cardBg p-3">
        <div className="flex gap-15">
          <BackAndForward path={path} />
          {cutPath && (
            <button
              className="mc-button rounded px-3"
              disabled={cutIsPending}
              onClick={() =>
                cutMutate(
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
              Paste
            </button>
          )}

          <div className="flex gap-2 w-full">
            <FilesSearch
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
            <div className="flex items-center gap-2">
              {isSelecting ? (
                <>
                  <button
                    onClick={() => {
                      const allPaths = filesPaths.concat(dirsPaths);
                      if (
                        itemsToSelect.length > 0 &&
                        itemsToSelect.every((v) => allPaths.includes(v))
                      ) {
                        setItemsToSelect([]);
                      } else {
                        setItemsToSelect(allPaths);
                      }
                    }}
                    className="mc-button flex items-center gap-2 px-3 py-1.5 rounded"
                  >
                    Select All
                  </button>
                  <button
                    disabled={isPending}
                    onClick={() => {
                      if (isSure) {
                        setItemsToSelect([]);
                        mutate(itemsToSelect);
                      } else setIsSure(true);
                    }}
                    className="mc-button flex items-center gap-2 px-3 py-1.5 rounded"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                  <button
                    disabled={rIsPending}
                    onClick={() => {
                      setItemsToSelect([]);
                      rMutate(cutPaths);
                    }}
                    className="mc-button flex items-center gap-2 px-3 py-1.5 rounded"
                  >
                    <Move className="h-4 w-4" />
                    Move
                  </button>
                  <button
                    onClick={() => {
                      setIsSelecting(false);
                      setItemsToSelect([]);
                    }}
                    className="mc-button flex items-center gap-2 px-3 py-1.5 rounded"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <UploadFile path={path} />

                  <button
                    onClick={() => setIsSelecting(true)}
                    className="mc-button flex items-center gap-2 px-3 py-1.5 rounded"
                  >
                    <SquareCheckBig className="h-4 w-4" />
                    Select
                  </button>

                  <button
                    onClick={() => openModal("filemanager-add", path)}
                    className="mc-button flex items-center gap-2 px-3 py-1.5 rounded"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>

                  <button
                    onClick={() => openModal("wget", path)}
                    className="mc-button flex items-center gap-2 px-3 py-1.5 rounded"
                  >
                    <Terminal className="h-4 w-4" />
                    Wget
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      {progress !== 0 && (
        <div className="h-0.5 w-full overflow-hidden bg-zinc-800">
          <div
            className="h-full bg-violet-500 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </>
  );
}

export default Toolbar;
