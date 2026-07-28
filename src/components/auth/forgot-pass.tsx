import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  resetPassSchema,
  type ResetPassDto,
} from "../../type & schema/schema/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, Mail } from "lucide-react";
import { SkewLoader } from "react-spinners";
import {
  useVerificationCodeMut,
  useResetPassMut,
} from "../../services/auth/mutations";

function ForgotPass({
  setView,
}: {
  setView: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate,isPending } = useVerificationCodeMut();
  const { mutate: ResetMutate } = useResetPassMut();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, touchedFields },
  } = useForm<ResetPassDto>({
    resolver: zodResolver(resetPassSchema),
    defaultValues: {
      signIn: true,
    },
  });

  const password = useWatch({
    control,
    name: "newPass",
    defaultValue: "",
  });
  const email = useWatch({
    control,
    name: "email",
    defaultValue: "",
  });

  const backToSignIn = () => {
    setView("signin");
  };

  const onSubmit = (data: ResetPassDto) => ResetMutate(data);

  const emailError = errors.email && touchedFields.email;
  const codeError = errors.code && touchedFields.code;
  const newPassError = errors.newPass && touchedFields.newPass;

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 18,
      }}
      className="mc-form"
    >
      <div className="mc-form-divider" />

      <div className="mc-form-body">
        <div className="mc-form-header">
          <p className="mc-form-tag">MC PANEL</p>

          <h1 className="mc-form-title">Reset password</h1>

          <p className="mc-form-description">
            Enter your email, verify your identity and choose a new password.
          </p>
        </div>

        <div className="mc-fields">
          <div className="mc-field">
            <label
              htmlFor="rp-email"
              className={`mc-label ${emailError ? "mc-label-error" : ""}`}
            >
              {emailError ? errors.email?.message : "Email"}
            </label>

            <div className="flex gap-2">
              <div className="mc-input-wrapper flex-1">
                <Mail className="mc-icon-left" />

                <input
                  id="rp-email"
                  {...register("email")}
                  autoComplete="off"
                  placeholder="you@example.com"
                  className="mc-input mc-input-icon"
                />
              </div>

              <button
                type="button"
                disabled={isPending}
                onClick={() => mutate(email)}
                className="mc-button-sm"
              >
                SEND
              </button>
            </div>
          </div>

          <div className="mc-field">
            <label
              htmlFor="rp-code"
              className={`mc-label ${codeError ? "mc-label-error" : ""}`}
            >
              {codeError ? errors.code?.message : "Verification code"}
            </label>

            <div className="mc-input-wrapper">
              <KeyRound className="mc-icon-left" />

              <input
                id="rp-code"
                {...register("code")}
                maxLength={6}
                autoComplete="off"
                placeholder="6-digit code"
                className="mc-input mc-input-icon"
              />
            </div>
          </div>

          <div className="mc-field">
            <div className="mc-field-top">
              <label
                htmlFor="rp-new-password"
                className={`mc-label ${newPassError ? "mc-label-error" : ""}`}
              >
                {newPassError ? errors.newPass?.message : "New password"}
              </label>

              <span className="mc-helper">
                {password.length > 0 ? `${password.length} characters` : ""}
              </span>
            </div>

            <div className="mc-input-wrapper">
              <Lock className="mc-icon-left" />

              <input
                id="rp-new-password"
                type={showPassword ? "text" : "password"}
                {...register("newPass")}
                autoComplete="off"
                placeholder="New password"
                className="mc-input mc-input-icon mc-input-action"
              />

              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="mc-icon-right"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mc-button py-3 w-full mt-2"
          >
            {isSubmitting ? (
              <SkewLoader color="white" size={18} />
            ) : (
              "RESET PASSWORD"
            )}
          </button>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-zinc-800 pt-4 text-xs">
          <button
            type="button"
            onClick={backToSignIn}
            className="flex items-center gap-2 text-zinc-500 transition hover:text-zinc-300"
          >
            <ArrowLeft size={13} />
            Back to sign in
          </button>

          <span className="text-zinc-700">v2.0.0</span>
        </div>
      </div>
    </motion.form>
  );
}

export default ForgotPass;
