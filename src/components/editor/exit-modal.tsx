import { Save } from "lucide-react";
import useModals from "../../store/modals";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function ExitModal() {
  const navigate = useNavigate();
  const { closeModal, temp } = useModals();

  const confirmExitWithoutSaving = () => {
    closeModal();
    navigate(-1);
  };

  const confirmSaveAndExit = async () => {
    temp();
    closeModal();
    navigate(-1);
  };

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
        className="w-full max-w-[400px] overflow-hidden rounded-lg border border-zinc-900 cardBg"
      >
        <div className="border-b border-zinc-800 px-6 py-5">
          <p className="mc-form-tag">Unsaved changes</p>
          <h2 className="mc-form-title">Exit without saving?</h2>
          <p className="mc-form-description">
            You have unsaved changes in this file. Choose how you want to
            continue.
          </p>
        </div>

        <div className="space-y-3 p-6">
          <button
            type="button"
            onClick={confirmSaveAndExit}
            className="mc-button-purple rounded flex w-full items-center justify-center gap-2 py-2"
          >
            <Save className="h-4 w-4" />
            Save and exit
          </button>

          <button
            type="button"
            onClick={confirmExitWithoutSaving}
            className="w-full rounded py-2 border border-red-500/20 bg-red-500/10 py-2 font-medium text-red-300 shadow-[0_4px_0_rgb(127,29,29)] transition-all duration-75 hover:bg-red-500/20 active:translate-y-1 active:shadow-none"
          >
            Exit without saving
          </button>

          <button
            type="button"
            onClick={closeModal}
            className="w-full rounded mc-button py-2"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default ExitModal;
