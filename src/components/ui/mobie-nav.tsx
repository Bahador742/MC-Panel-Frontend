import { AiFillDashboard } from "react-icons/ai";
import { FaArchive, FaCode, FaUsers } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

function MobileNav() {
  const location = useLocation()
  const path = location.pathname
  return (
    <div className="w-full flex items-center justify-center">
      <div className="w-[98%] [@media(min-width:1400px)]:w-[85%]! [@media(min-width:1700px)]:w-[75%]! mx-auto flex justify-center">
        <div className="w-full flex items-center gap-3 text-gray-400 bg-gray-950/75 border  border-gray-900 rounded-lg">
          <Link
            to="/dashboard"
            className={`p-2 text-3xl  flex-1 flex justify-center rounded ${path === "/dashboard" && "text-blue-400/80 bg-gray-900/40 transition-colors w"}`}
          >
            <AiFillDashboard />
          </Link>
          <Link
            to="/file-manager"
            className={`p-2 text-3xl  flex-1 flex justify-center rounded ${path === "/file-manager" && "text-blue-400/80 bg-gray-900/40 transition-colors w"}`}
          >
            <FaArchive />
          </Link>
          <Link
            to="/users-manager"
            className={`p-2 text-3xl  flex-1 flex justify-center rounded ${path === "/users-manager" && "text-blue-400/80 bg-gray-900/40 transition-colors w"}`}
          >
            <FaUsers />
          </Link>
          <Link
            to="/console"
            className={`p-2 text-3xl  flex-1 flex justify-center rounded ${path === "/console" && "text-blue-400/80 bg-gray-900/40 transition-colors w"}`}
          >
            <FaCode />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MobileNav;
