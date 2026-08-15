import api from "../../axios";
import type {
  createDirDTo,
  createFileDTo,
  wgetDTo,
} from "../../type & schema/schema/filemanager";
import { API_URL } from "../../utils/api-url";

const prefix = "/filemanager";

export function getAll(path: string) {
  return api.get(`${prefix}/get-all?path=${path}`);
}

export function getFileContent(path: string) {
  return api.get(`${prefix}/get-file-content?path=${path}`);
}

export function createFile({ filename, content, path }: createFileDTo) {
  return api.post(`${prefix}/create-file`, { filename, content, path });
}

export function createDir({ dirname, path }: createDirDTo) {
  return api.post(`${prefix}/create-dir`, { dirname, path });
}

export function del(paths: string[]) {
  return api.post(`${prefix}/delete`, { paths });
}

export function rename(paths: any[]) {
  return api.put(`${prefix}/rename`, { paths });
}

export function upload(
  { file, path }: { file: File; path: string },
  onProgress?: (percent: number) => void,
) {
  const formData = new FormData();
  formData.append("path", path);
  formData.append("file", file);

  return api.post(`${prefix}/upload`, formData, {
    onUploadProgress: (e) => {
      if (!e.total) return;
      onProgress?.(Math.round((e.loaded * 100) / e.total));
    },
  });
}

export async function download(path: string) {
  window.location.href = `${API_URL + prefix}/download?path=${path}`;
}

export function wget({ path, url, filename }: wgetDTo) {
  return api.post(`${prefix}/wget`, { path, url, filename });
}
export function compress(path: string) {
  return api.post(`${prefix}/compress?path=${path}`);
}
export function decompress(path: string) {
  return api.post(`${prefix}/decompress?path=${path}`);
}

export function editFile({
  newContent,
  path,
}: {
  newContent: string;
  path: string;
}) {
  return api.put(`${prefix}/edit-file`, { path, newContent });
}
