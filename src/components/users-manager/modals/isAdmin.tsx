import { Shield, ShieldCheck } from "lucide-react";
import type { UseFormSetValue } from "react-hook-form";
import type {
  AddUserDTo,
  EditUserDTo,
} from "../../../type & schema/schema/user";
import { useUserInfo } from "../../../services/auth/queries";

interface Props {
  isAdmin: boolean;
  setValue: UseFormSetValue<AddUserDTo | EditUserDTo>;
}

function IsAdmin({ isAdmin, setValue }: Props) {
  const { data } = useUserInfo();

  if (!data?.data?.isAdmin) return null;

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900">
          {isAdmin ? (
            <ShieldCheck className="h-6 w-6 animate-bounce text-violet-300" />
          ) : (
            <Shield className="h-5 w-5 text-violet-300" />
          )}
        </div>
        <div>
          <p className="font-medium text-white">Administrator</p>
          <p className="text-sm text-zinc-500">Full access to every section</p>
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
  );
}

export default IsAdmin;
