import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import CodeMirror from "@uiw/react-codemirror";
import { githubDark } from "@uiw/codemirror-theme-github";
import { Save, X, ChevronLeft } from "lucide-react";
import { useFileContent } from "../services/filemanager/queries";
import { useEditFileMut } from "../services/filemanager/mutations";
import useModals from "../store/modals";

function Editor() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { openModal } = useModals();
  const path = searchParams.get("path") ?? "";

  const { data, isPending } = useFileContent(path);
  const { mutate } = useEditFileMut();
  const initialContent = data?.data?.fileContent ?? "";

  const [value, setValue] = useState("");
  const [savedValue, setSavedValue] = useState("");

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
      openModal("exit-editor", handleSave);
      return;
    }

    navigate(-1);
  };

  return (
    <main className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-zinc-900 cardBg">
      <div className="flex items-center justify-between border-b border-zinc-900 px-3 py-2">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExit}
              className="flex p-2 items-center justify-center rounded-lg mc-button"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="min-w-0">
              <p className="mc-form-tag">Editor</p>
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
            className="mc-button flex items-center gap-2 px-4 rounded py-1"
          >
            <X className="h-4 w-4" />
            Exit
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={!hasChanges}
            className="mc-button-purple  rounded flex items-center gap-2 px-4 py-1"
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

      <div className="flex items-center justify-between border-t border-zinc-900 px-5 py-3 text-xs text-zinc-500">
        <span className={hasChanges ? "text-red-400" : "text-emerald-400"}>
          {hasChanges ? "Unsaved changes" : "All changes saved"}
        </span>
        <span>{value.length} characters</span>
      </div>
    </main>
  );
}

export default Editor;
