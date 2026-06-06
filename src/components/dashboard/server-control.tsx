import { FaPowerOff, FaStop } from "react-icons/fa6";
import { FaGun } from "react-icons/fa6";
import { FiActivity } from "react-icons/fi";

function ServerControl() {
  return (
    <div className="mb-3 p-3">
      <h3 className="DashboardH3">
        <FiActivity className="text-blue-400" /> Server control
      </h3>
      <div className="p-2.5 w-full flex justify-center items-center space-x-6  rounded-lg">
        <button className="bg-teal-700 active:scale-98 transition-all DashboardCtrlBtn">
          <FaPowerOff />
        </button>
        <button className="bg-red-700 active:scale-98 transition-all DashboardCtrlBtn">
          <FaStop />
        </button>
        <button className="bg-gray-700 active:scale-98 transition-all DashboardCtrlBtn">
          <FaGun />
        </button>
      </div>
    </div>
  );
}

export default ServerControl;
