import { useMutation, useQueryClient } from "@tanstack/react-query";
import useNotif from "../../store/notif";
import { addUser, delUser, editUser } from "./api";
import type { AxiosError } from "axios";
import type { ApiResponse } from "../../axios";
import type { User } from "../../type & schema/types/user";
import useModals from "../../store/modals";

export function useAddUserMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addUser,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
        refetchType: "all",
      });
      openNotif(data.data?.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) => {
      openNotif(
        err.response?.data?.message ?? "Failed to add user. Try again later.",
        "err",
      );
    },
  });
}

export function useEditUserMut() {
  const { openNotif } = useNotif();
  const { closeModal } = useModals();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editUser,
    onSuccess: (data, vars) => {
      if (vars?.itsMe)
        queryClient.invalidateQueries({ queryKey: ["me"], refetchType: "all" });
      else {
        queryClient.invalidateQueries({
          queryKey: ["users"],
          refetchType: "all",
        });
        closeModal();
      }
      openNotif(data.data?.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) => {
      openNotif(
        err.response?.data?.message ?? "Failed to edit user. Try again later.",
        "err",
      );
    },
  });
}

export function useDelUserMut() {
  const { openNotif } = useNotif();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: delUser,
    onSuccess: (data, userId) => {
      queryClient.setQueryData(["users"], (old: any) => {
        if (!old?.data) return old;

        return {
          ...old,
          data: old.data.filter((user: User) => user.id !== userId),
        };
      });

      openNotif(data.data.message, "suc");
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) => {
      openNotif(
        err.response?.data?.message ??
          "Failed to delete user. Try again later.",
        "err",
      );
    },
  });
}
