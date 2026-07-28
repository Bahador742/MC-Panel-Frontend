import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  compress,
  createDir,
  createFile,
  decompress,
  del,
  download,
  editFile,
  rename,
  upload,
  wget,
} from "./api";
import type { AxiosError } from "axios";
import type { ApiResponse } from "../../axios";
import useNotif from "../../store/notif";

export function useCreateFileMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFile,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filemanager"],
        refetchType: "all",
      });
      openNotif(data.data.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to create file. try again later",
        "err",
      ),
  });
}

export function useCreateDirMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDir,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filemanager"],
        refetchType: "all",
      });
      openNotif(data.data.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to create directory. try again later",
        "err",
      ),
  });
}

export function useDelMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: del,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filemanager"],
        refetchType: "all",
      });
      openNotif(data.data.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to create file. try again later",
        "err",
      ),
  });
}

export function useRenameMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: rename,
    onSuccess: (data) => {
      
      queryClient.invalidateQueries({
        queryKey: ["filemanager"],
        refetchType: "all",
      });
      openNotif(data.data.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to rename. try again later",
        "err",
      ),
  });
}
export function useUploadMut(onProgress?: (percent: number) => void) {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (vars: { file: File; path: string }) =>
      upload(vars, onProgress),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filemanager"],
        refetchType: "all",
      });
      openNotif(data.data.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to upload. try again later",
        "err",
      ),
  });
}

export function useDownloadMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: download,
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to download. try again later",
        "err",
      ),
  });
}
export function useWgetMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: wget,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filemanager"],
        refetchType: "all",
      });
      openNotif(data.data.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to wget. try again later",
        "err",
      ),
  });
}
export function useCompressMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: compress,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filemanager"],
        refetchType: "all",
      });
      openNotif(data.data.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to compress. try again later",
        "err",
      ),
  });
}
export function useDecompressMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: decompress,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filemanager"],
        refetchType: "all",
      });
      openNotif(data.data.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to decompress. try again later",
        "err",
      ),
  });
}

export function useEditFileMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: editFile,
    onSuccess: (data) => openNotif(data.data.message, "suc"),
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to decompress. try again later",
        "err",
      ),
  });
}
