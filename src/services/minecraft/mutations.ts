import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { ApiResponse } from "../../axios";
import useNotif from "../../store/notif";
import {
  changeServerIp,
  changeStartScript,
  start,
  stop,
  restart,
  kill,
  command,
  addQuickAction,
  delQuickAction,
} from "./api";

export function useStartMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: start,
    onSuccess: (data) => {
      openNotif(data.data.message ?? "Starting the server!", "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to start the server. Try again later.",
        "err",
      ),
  });
}

export function useStopMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: stop,
    onSuccess: (data) => {
      openNotif(data.data.message ?? "Stopping the server!", "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to stop the server. Try again later.",
        "err",
      ),
  });
}

export function useRestartMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: restart,
    onSuccess: (data) => {
      openNotif(data.data.message ?? "Restarting the server!", "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to restart the server. Try again later.",
        "err",
      ),
  });
}

export function useKillMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: kill,
    onSuccess: (data) => {
      openNotif(data.data.message ?? "Server process killed.", "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to kill the server. Try again later.",
        "err",
      ),
  });
}

export function useChangeServerIpMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: changeServerIp,
    onSuccess: (data) => {
      openNotif(data.data.message ?? "Server IP updated.", "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to update the server IP. Try again later.",
        "err",
      ),
  });
}

export function useChangeStartScriptMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: changeStartScript,
    onSuccess: (data) => {
      openNotif(data.data.message ?? "Start script updated.", "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to update the start script. Try again later.",
        "err",
      ),
  });
}
export function useCommandMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: command,

    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to update the start script. Try again later.",
        "err",
      ),
  });
}
export function useAddQuickActionMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addQuickAction,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["quickactions"] });
      openNotif(data.data.message ?? "Quick action added!", "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to add the quick action. Try again later.",
        "err",
      ),
  });
}

export function useDelQuickActionMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: delQuickAction,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["quickactions"] });

      openNotif(data.data.message ?? "Quick action deleted.", "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to remove the quick action. Try again later.",
        "err",
      ),
  });
}
