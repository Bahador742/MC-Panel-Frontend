import { FaSignOutAlt, FaUser } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Header() {

  return (
    <div className="w-full flex items-center justify-center">
      <motion.header
        initial={{ opacity: 0.5, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-[98%] relative [@media(min-width:1400px)]:w-[85%]! [@media(min-width:1700px)]:w-[75%]! bg-gray-950/75 p-6 h-[50px] border border-gray-900 rounded-lg  flex items-center justify-center"
      >
        <h1 className="text-gray-300 font-bold font-serif text-3xl">
          MC-Panel
        </h1>
        <div className="absolute left-3  flex items-center justify-center gap-2">
          {true && (
            <>
              <button className="hover:bg-gray-800/95 group cursor-pointer bg-gray-900 p-2 rounded">
                <FaSignOutAlt className="rotate-180 group-hover:-translate-x-0.5 transition-transform text-red-400/80" />
              </button>
              <button className="flex items-center gap-2 text-gray-100 gap-1 py-1 px-2 cursor-pointer">
                <FaUser className="text-xl text-blue-400/80" />
                <span className="font-bold text-xl"> Bahador</span>
              </button>
            </>
          )}
        </div>
        
      </motion.header>
    </div>
  );
}
