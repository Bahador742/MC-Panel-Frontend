import { Plus, SquareCheckBig, Terminal, Trash2 } from "lucide-react";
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

function Toolbar({
  searchTerm,
  isSelecting,
  setIsSelecting,
  setSearchTerm,
  itemsToSelect,
  setItemsToSelect,
  filesPaths,
}: {
  searchTerm: string;
  isSelecting: boolean;
  setIsSelecting: React.Dispatch<React.SetStateAction<boolean>>;
  setItemsToSelect: React.Dispatch<React.SetStateAction<string[]>>;
  itemsToSelect: string[];
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  filesPaths: string[];
}) {
  const [searchParams] = useSearchParams();
  const { progress } = useFilemanager();
  const { openModal } = useModals();
  const { mutate, isPending } = useDelMut();
  const { mutate: rMutate, isPending: rIsPending } = useRenameMut();
  const path = searchParams.get("path") ?? ".";
  
  const cutPaths = itemsToSelect.map((p, i) => ({
    path: p,
    newPath: path === "." ? p.split("/").at(-1) : path + "/" + p.split("/").at(-1),
  }));

  return (
    <>
      <div className="rounded border border-zinc-800 bg-zinc-950/80 p-2 backdrop-blur-xl">
        <div className="flex gap-15">
          <BackAndForward path={path} />
          {isSelecting ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (itemsToSelect === filesPaths) {
                    setItemsToSelect([]);
                  } else {
                    setItemsToSelect(filesPaths);
                  }
                }}
                className="mc-button flex items-center gap-2 px-3 py-2"
              >
                Select All
              </button>
              <button
                disabled={isPending}
                onClick={() => mutate(itemsToSelect)}
                className="mc-button flex items-center gap-2 px-3 py-2"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
              <button
                disabled={rIsPending}
                onClick={() => rMutate(cutPaths)}
                className="mc-button flex items-center gap-2 px-3 py-2"
              >
                <Trash2 className="h-4 w-4" />
                Move
              </button>
              <button
                onClick={() => {
                  setIsSelecting(false);
                  setItemsToSelect([]);
                }}
                className="mc-button flex items-center gap-2 px-3 py-2"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex gap-2 w-full">
              <FilesSearch
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />
              <div className="flex items-center gap-2">
                <UploadFile path={path} />

                <button
                  onClick={() => setIsSelecting(true)}
                  className="mc-button flex items-center gap-2 px-3 py-2"
                >
                  <SquareCheckBig className="h-4 w-4" />
                  Select
                </button>

                <button
                  onClick={() => openModal("create-file", path)}
                  className="mc-button flex items-center gap-2 px-3 py-2"
                >
                  <Plus className="h-4 w-4" />
                  Add
                </button>

                <button
                  onClick={() => openModal("wget", path)}
                  className="mc-button flex items-center gap-2 px-3 py-2"
                >
                  <Terminal className="h-4 w-4" />
                  Wget
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {progress !== 0 && (
        <div className="h-1 w-full overflow-hidden bg-zinc-800">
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
