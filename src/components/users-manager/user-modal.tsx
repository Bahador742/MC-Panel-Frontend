import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { User, Mail, Lock, Shield, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  addUserSchema,
  type EditUserDTo,
  editUserSchema,
  type AddUserDTo,
} from "../../type & schema/schema/user";
import { Permission } from "../../type & schema/types/user";
import { useAddUserMut, useEditUserMut } from "../../services/user/mutations";
import useModals from "../../store/modals";
import { useUserInfo } from "../../services/auth/queries";
import { SkewLoader } from "react-spinners";

const PERMISSIONS = Object.values(Permission);
type UserForm = AddUserDTo | EditUserDTo;

export default function UserModal() {
  const { closeModal, temp } = useModals();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, touchedFields },
  } = useForm<UserForm>({
    // @ts-ignore
    resolver: zodResolver(temp ? editUserSchema : addUserSchema),
    defaultValues: temp
      ? temp
      : {
          permissions: [],
          isAdmin: false,
        },
  });
  const { data: userInfo } = useUserInfo();

  const permissions = watch("permissions") ?? [];
  const isAdmin = watch("isAdmin");
  const isItCurrUser = temp?.username === userInfo?.data.username;

  const { mutate, isPending } = useAddUserMut();
  const { mutate: editMutate, isPending: editIsPending } = useEditUserMut();

  const togglePermission = (permission: Permission) => {
    setValue(
      "permissions",
      permissions.includes(permission)
        ? permissions.filter((p) => p !== permission)
        : [...permissions, permission],
      { shouldValidate: true },
    );
  };

  const onSubmit = (data: UserForm) => {
    console.log(data);
    if (isItCurrUser) {
      const { password, ...dataWithoutPassword } = data;
      editMutate({ ...dataWithoutPassword, id: temp.id } as any);
    } else if (temp) editMutate({ ...data, id: temp.id });
    // @ts-ignore
    else mutate(data);
  };

  const usernameError = errors.username && touchedFields.username;
  const emailError = errors.email && touchedFields.email;
  const passwordError = errors.password && touchedFields.password;

  return (
    <motion.div
      className="fixed inset-0 z-200 flex items-center justify-center bg-black/50 backdrop-blur-sm p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onMouseDown={closeModal}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-[470px] overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 shadow-2xl"
      >
        <form
          // @ts-ignore
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="border-b border-zinc-800 px-8 py-7">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-300">
              USER
            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">
              {temp ? "Edit User" : "Add User"}
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              {temp
                ? "Change user permissions, admin privilege, email, username, password"
                : "Create a new user for mc panel management"}
            </p>
          </div>

          <div className="space-y-6 p-7">
            <div>
              <label
                className={`mb-2 block text-xs font-medium uppercase tracking-wider ${usernameError ? "mc-label-error" : "text-zinc-500 "}`}
              >
                {usernameError ? errors.username?.message : "username"}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  {...register("username")}
                  placeholder="steve"
                  className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-violet-500/40"
                />
              </div>
            </div>

            <div>
              <label
                className={`mb-2 block text-xs font-medium uppercase tracking-wider ${emailError ? "mc-label-error" : "text-zinc-500 "}`}
              >
                {emailError ? errors.email?.message : "email"}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  {...register("email")}
                  placeholder="steve@gmail.com"
                  className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-violet-500/40"
                />
              </div>
            </div>

            {!isItCurrUser && (
              <div>
                <label
                  className={`mb-2 block text-xs font-medium uppercase tracking-wider ${passwordError ? "mc-label-error" : "text-zinc-500 "}`}
                >
                  {passwordError ? errors.password?.message : "password"}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    {...register("password")}
                    placeholder="12345678"
                    className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-violet-500/40"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900">
                  {isAdmin ? <ShieldCheck className="h-5 w-5 text-violet-300"/> : <Shield className="h-5 w-5 text-violet-300" />}
                </div>
                <div>
                  <p className="font-medium text-white">Administrator</p>
                  <p className="text-sm text-zinc-500">
                    Full access to every section
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setValue("isAdmin", !isAdmin)}
                className={`relative h-7 w-14 rounded-full transition-all ${
                  isAdmin ? "bg-violet-500" : "bg-zinc-800"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                    isAdmin ? "left-8" : "left-1"
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="mb-3 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                Permissions
              </label>
              <div className="grid grid-cols-2 gap-3">
                {PERMISSIONS.map((permission) => {
                  const active = permissions.includes(permission);

                  return (
                    <button
                      key={permission}
                      type="button"
                      onClick={() => togglePermission(permission)}
                      className={`group flex items-center gap-3 rounded-lg border p-3 text-left transition-all ${
                        active
                          ? "border-violet-500/40 bg-violet-500/10"
                          : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold transition ${
                          active
                            ? "bg-violet-500 text-white"
                            : "bg-zinc-800 text-zinc-400 group-hover:bg-zinc-700"
                        }`}
                      >
                        {permission.charAt(0)}
                      </div>
                      <div>
                        {" "}
                        <p className="font-medium text-white">{permission}</p>
                        <p className="mt-1 text-xs text-zinc-500">
                          Allow access
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-zinc-800 p-6">
            <button
              type="button"
              onClick={closeModal}
              className="mc-button py-2 px-5"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isPending || editIsPending}
              className="rounded-md border border-violet-500/20 bg-violet-500/10 px-5 py-2.5 text-sm font-medium text-violet-300 shadow-[0_4px_0_rgb(49,46,129)] transition-all duration-75 hover:bg-violet-500/20 active:translate-y-1 active:shadow-none disabled:opacity-50"
            >
              {isPending || editIsPending ? (
                <SkewLoader color=" oklch(81.1% 0.111 293.571)" size={13} />
              ) : (
                "Save"
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
