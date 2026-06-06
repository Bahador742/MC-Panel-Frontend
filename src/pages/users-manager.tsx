import {
  FaEdit,
  FaEnvelope,
  FaPlus,
  FaTrashAlt,
  FaUserAlt,
  FaUsers,
} from "react-icons/fa";
import { FaLock } from "react-icons/fa6";
import useModals from "../store/modals";

function UsersManager() {
  const { openModal } = useModals();
  return (
    <div className="paper relative grid grid-rows-[auto_1fr] min-h-0 p-2 bg-gray-950">
      <div className="flex-none">
        <div className="hidden md:block border-b pb-2 border-gray-900 p-1.25 text-gray-300 px-2">
          <div className="hidden md:grid md:grid-cols-12">
            <div className="col-span-1 font-bold flex items-center">
              <button
                onClick={() => openModal("addUser")}
                className="p-1.5 rounded basicBtn"
              >
                <FaPlus />
              </button>
            </div>
            <h1 className="flex items-center col-span-3 gap-1 font-bold">
              <FaUserAlt /> Username
            </h1>
            <h1 className="flex items-center col-span-6 gap-1 font-bold">
              <FaEnvelope /> Email
            </h1>
            <h1 className="flex items-center gap-1 font-bold">
              <FaLock /> AN
            </h1>
          </div>
        </div>
        <button
          onClick={() => openModal("addUser")}
          className="p-2 md:hidden flex items-center gap-3 rounded w-full basicBtn"
        >
          <FaPlus /> Add New User
        </button>
      </div>

      <div className="overflow-y-auto">
        <div className="p-2">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="relative select-text flex md:flex-none group hover:bg-gray-900/50
                       rounded border-gray-900/70 text-slate-400 py-1 md:py-2
                        md:border-none"
            >
              <div className="md:hidden flex bg-blue-500/30  rounded text-gray-300 font-bold flex-col justify-center px-1 mr-3">
                {i + 1}
              </div>
              <div className="flex-1 md:grid md:grid-cols-12 gap-2">
                <div className="hidden md:block md:col-span-1">
                  <span className="py-2 pl-2 pr-4 rounded-r-4xl  bg-blue-500/30 group-hover:ml-1 group-hover:rounded-4xl group-hover:px-4 transition-all font-bold text-gray-300 rounded-l">
                    {i + 1}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <span className="md:hidden text-gray-400 font-semibold mr-2">
                    Username:
                  </span>
                  Bahador
                </div>

                <div className="md:col-span-6">
                  <span className="md:hidden  text-gray-400 font-semibold mr-2">
                    Email:
                  </span>
                  bahadorbaniahmad
                  <span className="text-slate-500">@gmail.com</span>
                </div>

                <div className="md:col-span-1">
                  <span className="md:hidden text-gray-400 font-semibold mr-2">
                    AN:
                  </span>
                  1234
                </div>
              </div>
              <div className="flex absolute top-2 right-2 text-lg md:text-[unset] md:static items-center justify-end gap-2 md:col-span-1">
                <button
                  onClick={() => openModal("addUser")}
                  className="hover:text-blue-400/80 text-gray-400 "
                >
                  <FaEdit />
                </button>
                <button onClick={() => openModal("delAgree")}>
                  <FaTrashAlt className="hover:text-red-400/80 text-gray-400 " />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UsersManager;
