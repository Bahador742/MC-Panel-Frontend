import {
  Coffee,
  FileArchive,
  FileCode2,
  FileCog,
  FileText,
  FileType,
} from "lucide-react";

export const editableExtensions = new Set([
  "txt",
  "log",
  "json",
  "properties",
  "yml",
  "yaml",
  "xml",
  "cfg",
  "conf",
  "ini",
  "toml",
  "md",
]);

export const archiveExtensions = new Set([
  "zip",
  "tar",
  "gz",
  "tgz",
  "tar.gz",
  "tar.bz2",
  "tar.xz",
]);

export const getExtension = (filename: string) => {
  const lowerName = filename.toLowerCase();

  if (lowerName.endsWith(".tar.gz")) return "tar.gz";
  if (lowerName.endsWith(".tar.bz2")) return "tar.bz2";
  if (lowerName.endsWith(".tar.xz")) return "tar.xz";

  return lowerName.split(".").pop() ?? "";
};

export const getFileIcon = (extension: string) => {
  switch (extension) {
    case "jar":
      return {
        icon: Coffee,
        color: "text-red-400",
      };

    case "zip":
    case "tar":
    case "gz":
    case "tgz":
    case "tar.gz":
    case "tar.bz2":
    case "tar.xz":
      return {
        icon: FileArchive,
        color: "text-orange-400",
      };

    case "json":
      return {
        icon: FileCode2,
        color: "text-yellow-400",
      };

    case "properties":
    case "cfg":
    case "conf":
    case "ini":
      return {
        icon: FileCog,
        color: "text-cyan-400",
      };

    case "yml":
    case "yaml":
      return {
        icon: FileCode2,
        color: "text-purple-400",
      };

    case "log":
      return {
        icon: FileText,
        color: "text-emerald-400",
      };

    case "txt":
    case "md":
      return {
        icon: FileText,
        color: "text-zinc-400",
      };

    default:
      return {
        icon: FileType,
        color: "text-zinc-400",
      };
  }
};
