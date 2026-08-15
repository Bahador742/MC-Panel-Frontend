import { useQuery } from "@tanstack/react-query";
import { getAll, getFileContent } from "./api";

export const useFilemanagerInfo = (path: string) => {
  return useQuery({
    queryKey: ["filemanager", path],
    queryFn: () => getAll(path),
  });
};

export const useFileContent = (path: string) => {
  return useQuery({
    queryKey: [path],
    queryFn: () => getFileContent(path),
  });
};
