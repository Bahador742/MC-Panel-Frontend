import CreateFileModal from "../components/file-manager/modals/create-file";
import WgetModal from "../components/file-manager/modals/wget";
import ChangePass from "../components/auth/account-modal/account-modal";
import useModals from "../store/modals";
import { AnimatePresence } from "framer-motion";
import AddUser from "../components/users-manager/modals/add-user";
import EditUser from "../components/users-manager/modals/edit-user";

function ModalsManager() {
  const { curModal } = useModals();
  return (
    <AnimatePresence>
      {curModal === "account" && <ChangePass />}
      {curModal === "add-user" && <AddUser />}
      {curModal === "edit-user" && <EditUser />}
      {curModal === "create-file" && <CreateFileModal />}
      {curModal === "wget" && <WgetModal />}
    </AnimatePresence>
  );
}

export default ModalsManager;
