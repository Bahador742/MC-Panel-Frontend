import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { signInSchema, type SignInDto } from "../../type & schema/schema/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import { SkewLoader } from "react-spinners";
import { useSignInMut } from "../../services/auth/mutations";

function SignIn({
  setView,
}: {
  setView: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate } = useSignInMut();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, touchedFields },
  } = useForm<SignInDto>({
    resolver: zodResolver(signInSchema),
  });
  const password = useWatch({
    control,
    name: "password",
    defaultValue: "",
  });

  const onSubmit = (data: SignInDto) => mutate(data);

  const usernameError = errors.username && touchedFields.username;
  const passwordError = errors.password && touchedFields.password;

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

          <h1 className="mc-form-title">Sign in</h1>

          <p className="mc-form-description">
            Enter your credentials to access your server panel.
          </p>
        </div>

        <div className="mc-fields">
          <div className="mc-field">
            <label
              className={`mc-label ${usernameError ? "mc-label-error" : ""}`}
            >
              {usernameError ? errors.username?.message : "Username"}
            </label>

            <div className="mc-input-wrapper">
              <User className="mc-icon-left" />

              <input
                {...register("username")}
                autoComplete="off"
                placeholder="Username"
                className="mc-input mc-input-icon"
              />
            </div>
          </div>

          <div className="mc-field">
            <div className="mc-field-top">
              <label
                className={`mc-label ${passwordError ? "mc-label-error" : ""}`}
              >
                {passwordError ? errors.password?.message : "Password"}
              </label>

              <span className="mc-helper">{password.length} / 16</span>
            </div>

            <div className="mc-input-wrapper">
              <Lock className="mc-icon-left" />

              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                autoComplete="off"
                placeholder="Password"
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

            <div className="mt-3 h-1 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-zinc-500 transition-all duration-200"
                style={{ width: `${password.length * 6.25}%` }}
              />
            </div>

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setView("forgot")}
                className="mc-text-button"
              >
                Forgot password?
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mc-button py-3 w-full mt-2"
          >
            {isSubmitting ? <SkewLoader color="white" size={18} /> : "CONNECT"}
          </button>
        </div>
      </div>
    </motion.form>
  );
}

export default SignIn;
