import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import useModals from "../../store/modals";
import { FaTriangleExclamation, FaX } from "react-icons/fa6";
function DelAgree() {
  const { closeModal } = useModals();

  return (
    <div className="modalOverlay">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className=" p-3 bg-gray-950 border border-gray-900 rounded-xl shadow"
      >
        <div className="PaperSidePanelHeader mb-0!">
          <h3 className="mr-10!">
            <FaTriangleExclamation className="text-amber-400!" /> Are you sure ?
          </h3>
          <button onClick={closeModal} className="p-1.5 mr-2 basicBtn rounded">
            <FaX className="text-xl" />
          </button>

          <button onClick={closeModal} className="p-1.5 basicBtn rounded">
            <FaCheck className="text-xl" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default DelAgree;
