import { useRef, useState } from "react";
import {
  FaCheck,
  FaChevronDown,
  FaChevronRight,
  FaChevronUp,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import { FiCode } from "react-icons/fi";
import { motion } from "framer-motion";

function ScriptControl() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(true);

  const scriptRef = useRef<HTMLTextAreaElement>(null);

  const handleEdit = () => {
    setIsEdit(!isEdit);
  };

  return (
    <div className="mb-3 p-3">
      <h3 className="DashboardH3">
        <FiCode className="text-blue-400" /> Script control
      </h3>

      <div className="flex flex-col relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full border border-b-0 relative border-gray-900 p-2 rounded-t flex justify-between items-center"
        >
          <span>Scripts</span>
          {isOpen ? (
            <FaChevronUp className="rotate-180 transition-transform" />
          ) : (
            <FaChevronDown className="rotate-270 transition-transform" />
          )}
        </button>
        {isOpen && (
          <motion.div
            initial={{ y: -10, opacity: 0, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            className="absolute top-10 bg-gray-800 w-54 p-2 h-[122px] overflow-y-auto rounded-b-lg"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <div className="flex items-center justify-between">
                {i + 1}
                <span>Name </span>
              </div>
            ))}
          </motion.div>
        )}

        <textarea
          name="script"
          id="script"
          ref={scriptRef}
          placeholder="#script"
          disabled={isEdit}
          spellCheck={false}
          className="h-30 p-2 outline-0 w-full bg-gray-900  text-gray-300 resize-none rounded-b-lg"
        />
      </div>
      <div className="mt-2 text-gray-400 -bottom-8 right-0 flex justify-center items-center">
        {!isEdit && (
          <motion.button
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="DashboardScriptCtrlBtn  hover:text-green-300 rounded-l"
          >
            <FaCheck />
          </motion.button>
        )}
        <button
          onClick={handleEdit}
          className={`DashboardScriptCtrlBtn hover:text-blue-300 ${isEdit && "rounded"}`}
        >
          <FaEdit />
        </button>
        {!isEdit && (
          <motion.button
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="DashboardScriptCtrlBtn hover:text-red-300 rounded-r"
          >
            <FaTrash />
          </motion.button>
        )}
      </div>
    </div>
  );
}

export default ScriptControl;
