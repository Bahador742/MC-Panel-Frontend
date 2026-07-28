import { Plus, SquareCheckBig, Terminal } from "lucide-react";
import BackAndForward from "./back-and-forward";
import { useSearchParams } from "react-router-dom";
import FilesSearch from "./search";
import useModals from "../../../store/modals";
import { useState } from "react";
import UploadFile from "./upload-file";
import useFilemanager from "../../../store/filemanager";

function Toolbar({
  searchTerm,
  setSearchTerm,
}: {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [searchParams] = useSearchParams();
  const { progress } = useFilemanager();
  const { openModal } = useModals();

  const path = searchParams.get("path") ?? ".";

  return (
    <>
      <div className="rounded border border-zinc-800 bg-zinc-950/80 p-2 backdrop-blur-xl">
        <div className="flex gap-15">
          <BackAndForward path={path} />

          <div className="flex gap-2 w-full">
            <FilesSearch
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
            <div className="flex items-center gap-2">
              <UploadFile path={path} />

              <button className="mc-button flex items-center gap-2 px-3 py-2">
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
