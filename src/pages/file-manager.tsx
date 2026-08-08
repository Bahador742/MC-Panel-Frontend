import { useMemo, useState } from "react";
import { useFilemanagerInfo } from "../services/filemanager/queries";
import FolderNodeView from "../components/file-manager/folder";
import FileRow from "../components/file-manager/file-row";
import type { Directory, File } from "../type & schema/types/filemanager";
import { useSearchParams } from "react-router-dom";
import Path from "../components/file-manager/path";
import Toolbar from "../components/file-manager/toolbar/toolbar";

export default function FileManager() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [itemsToSelect, setItemsToSelect] = useState<string[]>([]);
  const [isSelecting, setIsSelecting] = useState(false);

  const path = searchParams.get("path") ?? ".";
  const { data } = useFilemanagerInfo(path);

  const files: File[] = useMemo(() => {
    const all = data?.data.filter((i: File) => i.type === "file") ?? [];
    if (!searchTerm.trim()) return all;
    return all.filter((f: File) =>
      f.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [data?.data, searchTerm, path]);

  const filesPaths = useMemo(
    () =>
      files.map((file) => {
        if (path === ".") {
          return file.name;
        } else {
          return path + "/" + file.name;
        }
      }),
    [path],
  );

  const directories: Directory[] = useMemo(() => {
    return data?.data.filter((i: Directory) => i.type === "directory");
  }, [path, data?.data]);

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
          <Toolbar
            itemsToSelect={itemsToSelect}
            isSelecting={isSelecting}
            setIsSelecting={setIsSelecting}
            setItemsToSelect={setItemsToSelect}
            searchTerm={searchTerm}
            filesPaths={filesPaths}
            setSearchTerm={setSearchTerm}
          />
          <div className="min-h-0 flex-1 overflow-y-auto">
            {files?.map((file) => (
              <FileRow
                key={file.name}
                path={path}
                file={file}
                isSelecting={isSelecting}
                setItemsToSelect={setItemsToSelect}
                itemsToSelect={itemsToSelect}
              />
            ))}
          </div>
        </section>
      </div>

      <Path
        dirsLength={directories?.length}
        filesLength={files?.length}
        path={path}
      />
    </div>
  );
}
