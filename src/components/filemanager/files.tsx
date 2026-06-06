import {
  FaChevronLeft,
  FaChevronRight,
  FaFile,
  FaFolder,
  FaFolderPlus,
  FaSearch,
  FaTrash,
} from "react-icons/fa";
import { FaFileCirclePlus } from "react-icons/fa6";
import { RiFolderTransferFill } from "react-icons/ri";

function Files() {
  return (
    <div className="rounded-tr-lg flex-1 p-2 flex flex-col">
      <div className="border w-full rounded-xl p-1 border-gray-900/40 flex justify-between">
        <div className="flex justify-between w-full items-center">
          <div className="flex  items-center gap-2">
            <div className="flex items-center gap-1">
              <button className="p-2 basicBtn rounded-l-lg rounded-r">
                <FaChevronLeft />
              </button>
              <button className="p-2 basicBtn rounded-l rounded-r-lg">
                <FaChevronRight />
              </button>
            </div>
            <div className="flex group gap-2 p-1 items-center rounded-lg bg-gray-900/95">
              <button className="text-gray-400 group-focus-within::text-teal-300 ml-2">
                <FaSearch />
              </button>
              <input
                type="text"
                className="px-3 text-gray-300 border-l border-gray-800"
                placeholder="search in current dir"
              />
            </div>
            <span className="py-1 px-2 text-gray-300 bg-gray-900/95 rounded">
              FS&FS : <span className="text-sky-300">23</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button className="py-1 px-3 text-gray-300 basicBtn hover:text-red-400! rounded">
              Delete All
            </button>
            <button className="py-1 px-3 text-gray-300 basicBtn rounded basicBtn gradient-text">
              WGET
            </button>

            <button className="p-2 text-gray-300 basicBtn rounded">
              <FaFolderPlus />
            </button>
            <button className="p-2 text-gray-300 basicBtn rounded-r-lg rounded-l">
              <FaFileCirclePlus />
            </button>
          </div>
        </div>
      </div>
      <div className="px-2 py-3 flex flex-col  text-gray-200">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className={`w-full text-gray-400 bg-gray-950 border-b border-gray-900/70 hover:bg-gray-900/50 transition-colors p-2 text-lg flex items-center justify-between gap-3 px-3 ${i == 0 && "bg-blue-600"}`}
          >
            <button className="flex gap-2 items-center cursor-pointer">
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
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className={`w-full text-gray-400 bg-gray-950 border-b border-gray-900/70 hover:bg-gray-900/50 transition-colors p-2 text-lg flex items-center justify-between gap-3 px-3 ${i == 0 && "bg-blue-600"}`}
          >
            <button className="flex gap-2 items-center cursor-pointer">
              {" "}
              <FaFile className="text-gray-300" />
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
      </div>
    </div>
  );
}

export default Files;
