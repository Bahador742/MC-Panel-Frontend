import { useState } from "react";
import { FaBars, FaFolder, FaFolderOpen, FaTrash } from "react-icons/fa";
import { FaFolderTree } from "react-icons/fa6";
import { RiFolderTransferFill } from "react-icons/ri";
import { motion } from "framer-motion";

function Folders() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`PaperSidePanelContainer ${isOpen ? "w-60" : "w-12.5"} `}>
      <div className="PaperSidePanelHeader m-2">
        {isOpen && (
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <FaFolderTree className="text-blue-400" /> Folders
          </motion.h3>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="basicBtn p-1.5 rounded"
        >
          <FaBars className="text-xl" />
        </button>
      </div>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-1 p-2"
        >
          <div
            className={`w-full bg-gray-900 text-gray-200 rounded p-2 text-lg flex items-center justify-between gap-3 px-3`}
          >
            <button className="flex gap-2 items-center cursor-pointer">
              {" "}
              <FaFolderOpen className="text-amber-300" />
              Worlds
            </button>
            <div className="flex items-center gap-2">
              <button className="hover:text-blue-400 cursor-pointer">
                <RiFolderTransferFill />
              </button>
              <button className="hover:text-red-400 cursor-pointer">
                <FaTrash />
              </button>
            </div>
          </div>
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`w-full  text-gray-400 hover:text-gray-300 hover:bg-gray-900/50 transition-colors rounded p-2 text-lg flex items-center justify-between gap-3 px-3`}
            >
              <button className="flex gap-2 items-center  cursor-pointer">
                {" "}
                <FaFolder className="text-amber-300" />
                Worlds
              </button>
              <div className="flex items-center gap-2">
                <button className="hover:text-blue-400 cursor-pointer">
                  <RiFolderTransferFill />
                </button>
                <button className="hover:text-red-400 cursor-pointer">
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

export default Folders;
