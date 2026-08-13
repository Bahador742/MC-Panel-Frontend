import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  addUserSchema,
  type AddUserDTo,
} from "../../../type & schema/schema/user";
import { useAddUserMut } from "../../../services/user/mutations";
import useModals from "../../../store/modals";
import CloseModal from "../../ui/close-modal";
import IsAdmin from "./isAdmin";
import UserModalsFooter from "./modal-footer";
import UserModalsPermissions from "./permissions";
import UserModalsInputs from "./inputs";

export default function AddUser() {
  const { closeModal } = useModals();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, touchedFields },
  } = useForm<AddUserDTo>({
    // @ts-ignore
    resolver: zodResolver(addUserSchema),
  });

  const permissions = watch("permissions") ?? [];
  const isAdmin = watch("isAdmin");

  const { mutate, isPending } = useAddUserMut();

  const onSubmit = (data: AddUserDTo) => mutate(data);

  return (
    <div
      className="modalOverlay flex items-center justify-center "
      onMouseDown={closeModal}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] overflow-hidden rounded-lg border border-zinc-900 cardBg"
      >
        <form
          // @ts-ignore
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="border-b border-zinc-900 relative px-8 py-7">
            <CloseModal />
            <p className="mc-form-tag">USER</p>
            <h2 className="mc-form-title">Make User</h2>
            <p className="mc-form-description">
              Create a new user for mc panel management
            </p>
          </div>

          <div className="space-y-6 p-7">
            <UserModalsInputs
              // @ts-ignore
              register={register}
              errors={errors}
              // @ts-ignore
              touchedFields={touchedFields}
            />
            {/* @ts-ignore */}
            <IsAdmin isAdmin={isAdmin} setValue={setValue} />
            <UserModalsPermissions
              permissions={permissions}
              // @ts-ignore
              setValue={setValue}
            />
          </div>

          <UserModalsFooter btnTxt="Save User" isPending={isPending} />
        </form>
      </motion.div>
    </div>
  );
}
