import DelAgree from "../components/modals/delAgree";
import AddUser from "../components/usersmanager/addUser";
import useModals from "../store/modals";

function ModalsManager() {
  const { curModal } = useModals();
  return (
    <>
      {curModal === "addUser" && <AddUser />}
      {curModal === "delAgree" && <DelAgree />}
    </>
  );
}

export default ModalsManager;
