import CreateFileModal from "../components/file-manager/modals/create-file";
import WgetModal from "../components/file-manager/modals/wget";
import ChangePass from "../components/auth/account-modal/account-modal";
import UserModal from "../components/users-manager/user-modal";
import useModals from "../store/modals";
import { AnimatePresence } from "framer-motion";

function ModalsManager() {
  const { curModal } = useModals();
  return (
    <AnimatePresence>
      {curModal === "account" && <ChangePass />}
      {curModal === "user-modal" && <UserModal />}
      {curModal === "create-file" && <CreateFileModal />}
      {curModal === "wget" && <WgetModal />}
    </AnimatePresence>
  );
}

export default ModalsManager;
