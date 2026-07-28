import { motion } from "framer-motion";
import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";
import useModals from "../../store/modals";
import {
  useVerificationCodeMut,
  useResetPassMut,
} from "../../services/auth/mutations";
import { useUserInfo } from "../../services/auth/queries";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  changePassSchema,
  type ChangePassDto,
} from "../../type & schema/schema/auth";
import { SkewLoader } from "react-spinners";

function ChangePass() {
  const [showPassword, setShowPassword] = useState(false);
  const { data } = useUserInfo();
  const { closeModal } = useModals();
  const { mutate, isPending } = useVerificationCodeMut();
  const { mutate: resetMut, isPending: resetIsPending } = useResetPassMut();
  const user = data?.data;

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<ChangePassDto>({
    resolver: zodResolver(changePassSchema),
    defaultValues: {
      email: user?.email,
    },
  });

  const onSubmit = (data: any) => resetMut(data);

  const codeErrors = errors.code && touchedFields.code;
  const newPassErrors = errors.newPass && touchedFields.newPass;
  const confirmNewPassErrors =
    errors.confirmNewPass && touchedFields.confirmNewPass;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={closeModal}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
    >
      <motion.form
        initial={{ x: 420 }}
        animate={{ x: 0 }}
        exit={{ x: 420 }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 24,
        }}
        onSubmit={handleSubmit(onSubmit)}
        onMouseDown={(e) => e.stopPropagation()}
        className="absolute right-0 top-0 flex h-full w-full flex-col border-l border-zinc-800 bg-zinc-950 md:w-[420px]"
      >
        <div className="border-b border-zinc-800 px-8 py-7">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-300">
            ACCOUNT
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white">
            Change password
          </h2>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Choose a new password for your account.
          </p>
        </div>
        <div className="flex-1 space-y-6 overflow-y-auto p-8">
          <div>
            <label
              className={`mb-2 block text-xs font-medium uppercase tracking-wider ${
                codeErrors ? "text-red-400" : "text-zinc-500"
              }`}
            >
              {codeErrors ? errors.code?.message : "Verification Code"}
            </label>

            <div className="flex gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  {...register("code")}
                  maxLength={6}
                  placeholder="6-digit code"
                  className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
                />
              </div>

              <button
                type="button"
                disabled={isPending}
                onClick={() => mutate(user?.email)}
                className="mc-button-sm"
              >
                Send Code
              </button>
            </div>

            <p className="mt-2 text-xs text-zinc-600">
              A verification code will be sent to your account email.
            </p>
          </div>

          <div>
            <label
              className={`mb-2 block text-xs font-medium uppercase tracking-wider ${
                newPassErrors ? "text-red-400" : "text-zinc-500"
              }`}
            >
              {newPassErrors ? errors.newPass?.message : "New Password"}
            </label>

            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="New password"
                {...register("newPass")}
                className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-11 py-2.5 pr-11 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
              />

              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 transition hover:text-white"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <div>
            <label
              className={`mb-2 block text-xs font-medium uppercase tracking-wider ${
                confirmNewPassErrors ? "text-red-400" : "text-zinc-500"
              }`}
            >
              {confirmNewPassErrors
                ? errors.confirmNewPass?.message
                : "Confirm Password"}
            </label>

            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm password"
                {...register("confirmNewPass")}
                className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-11 py-2.5 pr-11 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 p-8">
          <button
            type="submit"
            disabled={resetIsPending}
            className="
              w-full
              rounded-md
              border
              border-zinc-700
              bg-zinc-800
              py-3
              font-medium
              text-white
              shadow-[0_4px_0_rgb(39,39,42)]
              transition-all
              duration-75
              hover:bg-zinc-700
              active:translate-y-1
              active:shadow-none
            "
          >
            {resetIsPending ? (
              <SkewLoader color="white" size={18} />
            ) : (
              "Save Changes"
            )}
          </button>

          <button
            type="button"
            onClick={closeModal}
            className="mt-4 w-full text-sm text-zinc-500 transition hover:text-white"
          >
            Cancel
          </button>
        </div>
      </motion.form>
    </motion.div>
  );
}

export default ChangePass;
