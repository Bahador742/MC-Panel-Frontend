import WgetModal from "../components/file-manager/modals/wget";
import ChangePass from "../components/auth/account-modal/account-modal";
import useModals from "../store/modals";
import { AnimatePresence } from "framer-motion";
import AddUser from "../components/users-manager/modals/add-user";
import EditUser from "../components/users-manager/modals/edit-user";
import AddQuickActionModal from "../components/console/add-quick-action";
import FilemanagerAddModal from "../components/file-manager/modals/add/add";
import ExitModal from "../components/editor/exit-modal";

function ModalsManager() {
  const { curModal } = useModals();
  return (
    <AnimatePresence>
      {curModal === "account" && <ChangePass />}
      {curModal === "add-user" && <AddUser />}
      {curModal === "edit-user" && <EditUser />}
      {curModal === "filemanager-add" && <FilemanagerAddModal />}
      {curModal === "wget" && <WgetModal />}
      {curModal === "add-quick-action" && <AddQuickActionModal />}
      {curModal === "exit-editor" && <ExitModal/>}
    </AnimatePresence>
  );
}

export default ModalsManager;
