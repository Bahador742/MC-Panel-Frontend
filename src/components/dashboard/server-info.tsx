import { FiInfo } from "react-icons/fi";
import { useClipboard } from "../../lib/hooks/useClipboard";

function ServerInfo() {
  const { copy } = useClipboard();
  return (
    <div className="mb-3 p-3">
      <h3 className="DashboardH3">
        <FiInfo className="text-blue-400" /> Server Info
      </h3>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-slate-300">
          Server Status :<span className="text-teal-400">Online</span>
        </div>
        <div className="flex justify-between text-slate-300">
          N-Players :<span className="text-gray-300">0/20</span>
        </div>
        <div className="flex items-center justify-between text-slate-300">
          Server IP :
          <button onClick={() => copy("127.0.0.1")} className="text-blue-400">
            127.0.0.1
          </button>{" "}
        </div>
      </div>
    </div>
  );
}

export default ServerInfo;
