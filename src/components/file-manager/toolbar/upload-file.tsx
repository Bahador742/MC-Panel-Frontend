import React, { useRef } from "react";
import { useUploadMut } from "../../../services/filemanager/mutations";
import { Upload } from "lucide-react";
import useFilemanager from "../../../store/filemanager";

function UploadFile({ path }: { path: string }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {progress, setProgress } = useFilemanager();
  const { mutate, isPending } = useUploadMut(setProgress);

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProgress(0);
    mutate(
      { file, path },
      { onSettled: () => setTimeout(() => setProgress(0), 600) },
    );
    e.target.value = "";
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileSelected}
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isPending || progress !== 0}
        className="mc-button flex items-center gap-2 px-3 py-2 disabled:opacity-50"
      >
        <Upload className="h-4 w-4" />
        Upload
      </button>
    </>
  );
}

export default UploadFile;
