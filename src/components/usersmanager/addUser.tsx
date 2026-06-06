import { motion } from "framer-motion";
import { useRef } from "react";
import { FaEnvelope, FaLock, FaPlus, FaUserAlt } from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import useModals from "../../store/modals";

function AddUser() {
  const { closeModal } = useModals();
  const inpRef1 = useRef<HTMLInputElement>(null);
  const inpRef2 = useRef<HTMLInputElement>(null);
  const inpRef3 = useRef<HTMLInputElement>(null);
  const inpRef4 = useRef<HTMLInputElement>(null);

  const handleCheck = (ref: React.RefObject<HTMLInputElement | null>) => {
    if (ref && ref.current) ref.current.checked = !ref.current.checked;
  };

  return (
    <div className="modalOverlay">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col gap-2 p-3 bg-gray-950  rounded-xl shadow"
      >
        <div className="PaperSidePanelHeader">
          <h3>
            <FaUserAlt className="text-blue-400/90" /> New user
          </h3>

          <button onClick={closeModal} className="p-1.5  basicBtn rounded">
            <FaX className="text-xl" />
          </button>
        </div>
        <div className="p-3 flex flex-col gap-2">
          <label htmlFor="username" className="text-slate-400">
            Username
          </label>
          <div className="InputContainer group rounded">
            <FaUserAlt className="InputIcon" />
            <input
              type="text"
              id="username"
              placeholder="username"
              className="Input p-2 rounded"
            />
          </div>
          <label htmlFor="email" className="text-slate-400">
            Email
          </label>
          <div className="InputContainer group rounded">
            <FaEnvelope className="InputIcon" />
            <input
              id="email"
              type="text"
              placeholder="example@example.com"
              className="Input p-2 rounded"
            />
          </div>
          <label htmlFor="password" className="text-slate-400">
            Password
          </label>
          <div className="InputContainer group rounded">
            <FaLock className="InputIcon" />
            <input
              id="password"
              type="text"
              placeholder="password"
              className="Input p-2 rounded"
            />
          </div>
          <div className="p-2 mt-3">
            <div className="flex flex-col gap-1">
              {" "}
              <button
                onClick={() => handleCheck(inpRef1)}
                className="p-2 text-gray-300 font-semibold flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    ref={inpRef1}
                    className="accent-blue-400/90 "
                  />
                  <span>Dashboard</span>
                </div>
                <span className="text-gray-400">an: 1</span>
              </button>
              <button
                onClick={() => handleCheck(inpRef2)}
                className="p-2 text-gray-300 font-semibold flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    ref={inpRef2}
                    className="accent-blue-400/90 "
                  />
                  <span>File Manager</span>
                </div>
                <span className="text-gray-400">an: 2</span>
              </button>
              <button
                onClick={() => handleCheck(inpRef3)}
                className="p-2 text-gray-300 font-semibold flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    ref={inpRef3}
                    className="accent-blue-400/90 "
                  />
                  <span>Users Manager</span>
                </div>
                <span className="text-gray-400">an: 3</span>
              </button>
              <button
                onClick={() => handleCheck(inpRef4)}
                className="p-2 text-gray-300 font-semibold flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    ref={inpRef4}
                    className="accent-blue-400/90 "
                  />
                  <span>Console</span>
                </div>
                <span className="text-slate-400">an: 4</span>
              </button>
            </div>
          </div>
        </div>
        <button className="p-1.75  bg-blue-500/30  transition-all text-gray-300 rounded active:scale-99 mx-2 font-bold">
          Save
        </button>
      </motion.div>
    </div>
  );
}

export default AddUser;
