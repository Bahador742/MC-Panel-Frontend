import { motion } from "framer-motion";
import Username from "./username";
import Email from "./email";
import useModals from "../../../store/modals";
import Password from "./password";
import { Suspense } from "react";
import AccountSkeleton from "./loading";
import { useUserInfo } from "../../../services/auth/queries";

function ChangePass() {
  const { closeModal } = useModals();
  const { isPending } = useUserInfo();
  return (
    <div onMouseDown={closeModal} className="modalOverlay">
      <motion.div
        initial={{ x: 420 }}
        animate={{ x: 0 }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 24,
        }}
        onMouseDown={(e) => e.stopPropagation()}
        className="absolute right-0 top-0 flex h-full w-full flex-col border-l border-zinc-900 cardBg md:w-[400px]"
      >
        <div className="border-b border-zinc-900 px-8 py-7">
          <p className="mc-form-tag">ACCOUNT</p>
          <h2 className="mc-form-title">Account Info</h2>
          <p className="mc-form-description">
            Change your account's informations.
          </p>
        </div>

        {isPending ? (
          <AccountSkeleton />
        ) : (
          <fieldset className="flex-1 overflow-y-auto">
            <div className="space-y-6 p-8">
              <Username />
              <Email />
            </div>

            <Password />
          </fieldset>
        )}

        <div className="md:hidden border-t border-zinc-900 px-8 py-5">
          <button
            type="button"
            onClick={closeModal}
            className="mc-button p-2 w-full"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default ChangePass;
