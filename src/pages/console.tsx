import { FaChevronRight, FaCode } from "react-icons/fa";

function Console() {
  return (
    <div className="paper flex flex-col p-2 bg-gray-950">
      <div className="flex-1 relative"></div>
      <div className="w-full flex">
        <div className="InputContainer group  rounded-l w-full">
          <FaCode className="InputIcon" />
          <input
            type="text"
            className="w-full Input p-2.25 border-r-0!"
            placeholder="any command..."
          />
        </div>
        <button className="basicBtn p-3 rounded-r">
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}

export default Console;
