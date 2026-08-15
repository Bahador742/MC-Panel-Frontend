import { Check, User } from "lucide-react";
import { useUserInfo } from "../../../services/auth/queries";
import { useState } from "react";
import { useEditUserMut } from "../../../services/user/mutations";
import { emailSchema } from "../../../type & schema/schema/shared";

function Email() {
  const { data } = useUserInfo();
  const [email, setEmail] = useState(data?.data?.email);
  const [error, setError] = useState("");

  const { mutate, isPending } = useEditUserMut();

  const handleSubmit = () => {
    const validation = emailSchema.safeParse(email);
    if (validation.error) setError(validation.error.issues[0].message);
    else {
      const { password, ...dataWithoutPassword } = data?.data;
      mutate({ ...dataWithoutPassword, email, itsMe: true });
      setError("");
    }
  };

  return (
    <div>
      <label className={`mb-2 mc-label ${error && "mc-label-error"}`}>
        {error ? error : "email"}
      </label>

      <div className="relative">
        <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

        <input
          value={email}
          disabled={isPending}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-11 py-2.5 pr-11 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/40"
        />
        {data?.data?.email !== email && (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isPending}
            className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-md border border-violet-400/20 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-300 transition-all hover:border-violet-400/30 hover:bg-violet-500/20 hover:text-violet-200 active:scale-95 disabled:pointer-events-none disabled:opacity-50"
          >
            <Check className="h-3.5 w-3.5" />
            Save
          </button>
        )}
      </div>
    </div>
  );
}

export default Email;
