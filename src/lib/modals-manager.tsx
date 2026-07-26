import CreateFileModal from "../components/file-manager/modals/create-file";
import WgetModal from "../components/file-manager/modals/wget";
import ChangePass from "../components/modals/change-pass";
import UserModal from "../components/modals/user-modal";
import useModals from "../store/modals";

function ModalsManager() {
  const { curModal } = useModals();
  return (
    <>
      {curModal === "change-pass" && <ChangePass />}
      {curModal === "user-modal" && <UserModal />}
      {curModal === "create-file" && <CreateFileModal />}
      {curModal === "wget" && <WgetModal/>}
    </>
  );
}

export default ModalsManager;
