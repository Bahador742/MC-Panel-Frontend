import { Lock, Mail, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type {
  AddUserDTo,
  EditUserDTo,
} from "../../../type & schema/schema/user";

interface Props {
  register: UseFormRegister<AddUserDTo | EditUserDTo>;
  errors: FieldErrors<AddUserDTo | EditUserDTo>;
  touchedFields: Partial<Readonly<AddUserDTo | EditUserDTo>>;
}

type InputName = "username" | "email" | "password";

interface InputConfig {
  name: InputName;
  label: string;
  placeholder: string;
  icon: LucideIcon;
}

const inputs: InputConfig[] = [
  {
    name: "username",
    label: "username",
    placeholder: "steve",
    icon: User,
  },
  {
    name: "email",
    label: "email",
    placeholder: "steve@gmail.com",
    icon: Mail,
  },
  {
    name: "password",
    label: "password",
    placeholder: "12345678",
    icon: Lock,
  },
];

function UserModalsInputs({ register, errors, touchedFields }: Props) {
  return (
    <>
      {inputs.map(({ name, label, placeholder, icon: Icon }) => {
        const hasError = errors[name] && touchedFields[name];
        const errorMessage = errors[name]?.message;

        return (
          <div key={name}>
            <label
              className={`mb-2 mc-label ${
                hasError ? "mc-label-error" : "text-zinc-500"
              }`}
            >
              {hasError ? errorMessage : label}
            </label>

            <div className="relative">
              <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

              <input
                {...register(name)}
                placeholder={placeholder}
                className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-violet-500/40"
              />
            </div>
          </div>
        );
      })}
    </>
  );
}

export default UserModalsInputs;
