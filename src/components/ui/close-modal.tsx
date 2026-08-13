import { X } from "lucide-react";
import useModals from "../../store/modals";

function CloseModal() {
    const {closeModal} = useModals()
  return (
    <button
      onClick={closeModal}
      className="rounded-md absolute right-5 top-5 p-1 text-zinc-500 transition hover:bg-zinc-900 hover:text-white"
    >
      <X />
    </button>
  );
}

export default CloseModal;
