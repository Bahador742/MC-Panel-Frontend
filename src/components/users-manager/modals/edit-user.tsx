import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  type EditUserDTo,
  editUserSchema,
} from "../../../type & schema/schema/user";
import { useEditUserMut } from "../../../services/user/mutations";
import useModals from "../../../store/modals";
import IsAdmin from "./isAdmin";
import CloseModal from "../../ui/close-modal";
import UserModalsFooter from "./modal-footer";
import UserModalsPermissions from "./permissions";
import UserModalsInputs from "./inputs";

export default function EditUser() {
  const { closeModal, temp } = useModals();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, touchedFields },
  } = useForm<EditUserDTo>({
    // @ts-ignore
    resolver: zodResolver(editUserSchema),
    defaultValues: temp,
  });

  const permissions = watch("permissions") ?? [];
  const isAdmin = watch("isAdmin");

  const { mutate, isPending } = useEditUserMut();

  const onSubmit = (data: EditUserDTo) => {
    if (data.password === temp.password) {
      const { password, ...dataWithoutPassword } = data;
      // @ts-ignore
      mutate({ ...dataWithoutPassword, id: temp.id });
    } else {
      // @ts-ignore
      mutate({ ...data, id: temp.id });
    }
  };

  return (
    <div
      className="modalOverlay flex items-center justify-center"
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
            <h2 className="mc-form-title">Edit User</h2>
            <p className="mc-form-description">
              Edit the user informations and permissions
            </p>
          </div>

          <div className="space-y-6 p-7">
            <UserModalsInputs
              errors={errors}
              register={register}
              // @ts-ignore
              touchedFields={touchedFields}
            />
            <IsAdmin isAdmin={isAdmin} setValue={setValue} />
            <UserModalsPermissions
              permissions={permissions}
              setValue={setValue}
            />
          </div>

          <UserModalsFooter btnTxt="Save Changes" isPending={isPending} />
        </form>
      </motion.div>
    </div>
  );
}
