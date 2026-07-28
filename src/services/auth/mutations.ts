import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendVerificationCode, resetPass, signIn, signOut } from "./api";
import useNotif from "../../store/notif";
import type { AxiosError } from "axios";
import type { ApiResponse } from "../../axios";
import { useNavigate } from "react-router-dom";
import useModals from "../../store/modals";
import { checkPermission } from "./helper-funcs";

export function useSignInMut() {
  const { openNotif } = useNotif();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: signIn,
    onSuccess: (data) => {
      openNotif(data.data?.message, "suc");
      checkPermission({
        permissions: data.data?.permissions,
        isAdmin: data.data?.isAdmin,
        navigate,
      });
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to Sign In. try again later",
        "err",
      ),
  });
}

export function useSignOutMut() {
  const { openNotif } = useNotif();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: signOut,
    onSuccess: (data) => {
      queryClient.removeQueries({ queryKey: ["me"] });
      openNotif(data.data?.message, "suc");
      navigate("/", { replace: true });
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message || "Failed to Sign Out. try again later",
        "err",
      ),
  });
}

export function useVerificationCodeMut() {
  const { openNotif } = useNotif();

  return useMutation({
    mutationFn: sendVerificationCode,
    onSuccess: (data) => openNotif(data.data?.message, "suc"),
    onError: (err: AxiosError<ApiResponse<unknown>>) => {
      openNotif(
        err.response?.data?.message ||
          "Failed to send verification code. try again later",
        "err",
      );
    },
  });
}

export function useResetPassMut() {
  const { openNotif } = useNotif();
  const { closeModal } = useModals();

  const navigate = useNavigate();

  return useMutation({
    mutationFn: resetPass,
    onSuccess: (data, variables) => {
      openNotif(data.data.message, "suc");
      closeModal();

      if (variables?.signIn)
        checkPermission({
          permissions: data.data?.permissions,
          isAdmin: data.data?.isAdmin,
          navigate,
        });
    },
    onError: (err: AxiosError<ApiResponse<unknown>>) =>
      openNotif(
        err.response?.data?.message ||
          "Failed to reset your password. try again later",
        "err",
      ),
  });
}
