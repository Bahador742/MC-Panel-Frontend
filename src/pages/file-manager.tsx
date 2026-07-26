import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  SquareCheckBig,
  Terminal,
  Upload,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useFilemanagerInfo } from "../services/filemanager/queries";
import useModals from "../store/modals";
import FolderNodeView from "../components/file-manager/folder";
import FileRow from "../components/file-manager/file-row";
import type { Directory } from "../type & schema/types/filemanager";
import { useUploadMut } from "../services/filemanager/mutations";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function FileManager() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [lastStack ,setLastStack] = useState(0)
  const path = searchParams.get("path") ?? ".";
  const { openModal } = useModals();
  const [searchTerm, setSearhTerm] = useState("");
  const { data } = useFilemanagerInfo(path);
  const [progress, setProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadMut = useUploadMut(setProgress);

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProgress(0);
    uploadMut.mutate(
      { file, path },
      { onSettled: () => setTimeout(() => setProgress(null), 600) },
    );
    e.target.value = "";
  };

  const files: File[] = useMemo(() => {
    const all = data?.data.filter((i: File) => i.type === "file") ?? [];
    if (!searchTerm.trim()) return all;
    return all.filter((f: File) =>
      f.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [data?.data, searchTerm, path]);

  const directories: Directory[] = useMemo(() => {
    return data?.data.filter((i: Directory) => i.type === "directory");
  }, [path, data?.data]);
  
  const goBack = () => {
    let arrPath = path.split("/");
    if (arrPath.length === 1) return;
    if (arrPath.length === 2) setSearchParams({ path: arrPath.at(-2)! });
    else {
      arrPath.pop();
      setLastStack(i=>i+1)
      setSearchParams({ path: arrPath.join("/") });
    }
  };

  const goForward = () => {
    if(lastStack === 0)return
    setLastStack(i=>i-1)
    navigate(-1)
  };
  return (
    <div className="flex h-full w-full flex-col gap-4">
      <div className="grid min-h-0 flex-1 grid-cols-1  xl:grid-cols-[310px_minmax(0,1fr)]">
        <aside className="flex min-h-0 flex-col overflow-hidden rounded border border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
          <div className="border-b border-zinc-800 px-5 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-300">
                Folders
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                Collapsible directory tree
              </p>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-3">
            <div className="space-y-1">
              {directories?.map((folder) => (
                <FolderNodeView
                  setSearchParamw={setSearchParams}
                  path={path}
                  key={folder.name}
                  dir={folder}
                />
              ))}
            </div>
          </div>
        </aside>

        <section className="flex min-h-0 flex-col overflow-hidden">
          <div className="rounded border border-zinc-800 bg-zinc-950/80 p-4 backdrop-blur-xl">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  onClick={goBack}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <button
                  onClick={goForward}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
                <div className="relative w-full xl:w-[320px]">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    value={searchTerm}
                    onChange={(e) => setSearhTerm(e.target.value)}
                    placeholder="Search files and folders..."
                    className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-2.5 pl-11 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-violet-500/40"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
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
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    onChange={handleFileSelected}
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadMut.isPending}
                    className="mc-button flex items-center gap-2 px-3 py-2 disabled:opacity-50"
                  >
                    <Upload className="h-4 w-4" />
                    Upload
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
          {progress !== null && (
            <div className="h-1 w-full overflow-hidden bg-zinc-800">
              <div
                className="h-full bg-violet-500 transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
          <div className="min-h-0 flex-1 overflow-y-auto">
            {files?.map((file) => (
              <FileRow key={file.name} path={path} file={file} />
            ))}
          </div>
        </section>
      </div>

      <div className="rounded border border-zinc-800 bg-zinc-950/80 px-5 py-3 backdrop-blur-xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3 text-xs text-zinc-500">
            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 uppercase tracking-[0.18em] text-zinc-400">
              PATH
            </span>

            <div className="min-w-0 font-mono">{path}</div>
          </div>

          <div className="flex items-center gap-4 text-xs text-zinc-600">
            <span>{directories?.length} directories</span>
            <span>{files?.length} files</span>
          </div>
        </div>
      </div>
    </div>
  );
}
