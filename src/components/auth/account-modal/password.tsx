import { useForm } from "react-hook-form";
import {
  changePassSchema,
  type ChangePassDto,
} from "../../../type & schema/schema/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useResetPassMut,
  useVerificationCodeMut,
} from "../../../services/auth/mutations";
import { useUserInfo } from "../../../services/auth/queries";
import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";
import { SkewLoader } from "react-spinners";

function Password() {
  const [showPassword, setShowPassword] = useState(false);

  const { mutate, isPending } = useVerificationCodeMut();
  const { mutate: resetMut, isPending: resetIsPending } = useResetPassMut();

  const { data } = useUserInfo();

  const user = data?.data;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, touchedFields },
  } = useForm<ChangePassDto>({
    resolver: zodResolver(changePassSchema),
  });

  const onSubmit = (data: ChangePassDto) =>
    resetMut({ ...data, email: user?.email });

  const handleSendCode = () => {
    setValue("code", "");
    mutate(user?.email);
  };

  const codeErrors = errors.code && touchedFields.code;
  const newPassErrors = errors.newPass && touchedFields.newPass;
  const confirmNewPassErrors =
    errors.confirmNewPass && touchedFields.confirmNewPass;

  return (
    <form className=" space-y-6 p-8" onSubmit={handleSubmit(onSubmit)}>
      {" "}
      <div>
        <label className={`mc-label mb-2 ${codeErrors && "mc-label-error"}`}>
          {codeErrors ? errors.code?.message : "Verification Code"}
        </label>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              {...register("code")}
              maxLength={6}
              placeholder="XXXXXX"
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
            />
          </div>

          <button
            type="button"
            disabled={isPending}
            onClick={handleSendCode}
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
        <label className={`mb-2 mc-label ${newPassErrors && "mc-label-error"}`}>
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
          className={`mb-2 mc-label ${
            confirmNewPassErrors && "mc-label-error"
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
      <button
        type="submit"
        disabled={resetIsPending}
        className="
             mc-button-purple p-2 w-full
            "
      >
        {resetIsPending ? (
          <SkewLoader color="oklch(81.1% 0.111 293.571)" size={15} />
        ) : (
          "Save Changes"
        )}
      </button>
    </form>
  );
}

export default Password;
