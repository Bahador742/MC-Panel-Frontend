import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import CodeMirror from "@uiw/react-codemirror";
import { githubDark } from "@uiw/codemirror-theme-github";
import { Save, X, ChevronLeft } from "lucide-react";
import { useFileContent } from "../services/filemanager/queries";
import { useEditFileMut } from "../services/filemanager/mutations";

function Editor() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const path = searchParams.get("path") ?? "";

  const { data, isPending } = useFileContent(path);
  const { mutate } = useEditFileMut();
  const initialContent = data?.data?.fileContent ?? "";

  const [value, setValue] = useState("");
  const [savedValue, setSavedValue] = useState("");
  const [showExitModal, setShowExitModal] = useState(false);

  useEffect(() => {
    setValue(initialContent);
    setSavedValue(initialContent);
  }, [initialContent, path]);

  const hasChanges = useMemo(() => value !== savedValue, [value, savedValue]);

  const handleSave = () => {
    const arrPath = path.split("/");
    const correctPath = arrPath.length === 2 ? arrPath.pop() : path;
    mutate({ path: correctPath as string, newContent: value });
    setSavedValue(value);
  };

  const handleExit = () => {
    if (hasChanges) {
      setShowExitModal(true);
      return;
    }

    navigate(-1);
  };

  const confirmExitWithoutSaving = () => {
    setShowExitModal(false);
    navigate(-1);
  };

  const confirmSaveAndExit = async () => {
    handleSave();
    setShowExitModal(false);
    navigate(-1);
  };

  return (
    <main className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExit}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.25em] text-violet-300">
                File Editor
              </p>
              <p className="truncate text-sm text-zinc-400">
                {path || "Untitled"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExit}
            className="mc-button flex items-center gap-2 px-4 py-2"
          >
            <X className="h-4 w-4" />
            Exit
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={!hasChanges}
            className="mc-button flex items-center gap-2 px-4 py-2 disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            Save
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        {isPending ? (
          <div className="flex h-full items-center justify-center text-sm text-zinc-500">
            Loading file...
          </div>
        ) : (
          <CodeMirror
            value={value}
            onChange={(next) => setValue(next)}
            height="100%"
            theme={githubDark}
            basicSetup={{
              lineNumbers: true,
              foldGutter: true,
              highlightActiveLine: true,
              highlightSelectionMatches: true,
            }}
            className="h-full text-sm"
            extensions={[]}
          />
        )}
      </div>

      <div className="flex items-center justify-between border-t border-zinc-800 px-5 py-3 text-xs text-zinc-500">
        <span>{hasChanges ? "Unsaved changes" : "All changes saved"}</span>
        <span>{value.length} characters</span>
      </div>

      {showExitModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onMouseDown={() => setShowExitModal(false)}
        >
          <div
            className="absolute left-1/2 top-1/2 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="border-b border-zinc-800 px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
                Unsaved changes
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Exit without saving?
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                You have unsaved changes in this file. Choose how you want to
                continue.
              </p>
            </div>

            <div className="space-y-3 p-6">
              <button
                type="button"
                onClick={confirmSaveAndExit}
                className="mc-button flex w-full items-center justify-center gap-2 py-3"
              >
                <Save className="h-4 w-4" />
                Save and exit
              </button>

              <button
                type="button"
                onClick={confirmExitWithoutSaving}
                className="w-full rounded-md border border-red-500/20 bg-red-500/10 py-3 font-medium text-red-300 transition hover:bg-red-500/20 hover:text-red-200"
              >
                Exit without saving
              </button>

              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="w-full rounded-md border border-zinc-700 bg-zinc-900 py-3 font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Editor;
