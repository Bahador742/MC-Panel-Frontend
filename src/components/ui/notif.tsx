import { FaInfo } from "react-icons/fa";
import useNotif from "../../store/notif";
import { motion } from "framer-motion";

function Notif() {
  const { msg, msgType } = useNotif();

  const getIcon = () => {
    switch (msgType) {
      case "info":
        return <FaInfo className="text-blue-400 text-xl" />;
      case "suc":
        return <FaInfo className="text-green-400 text-xl" />;
      case "err":
        return <FaInfo className="text-red-400 text-xl" />;
      case "warn":
        return <FaInfo className="text-yellow-400 text-xl" />;
      default:
        return <FaInfo className="text-blue-400 text-xl" />;
    }
  };
  const getBorderColor = () => {
    switch (msgType) {
      case "info":
        return "border-blue-400";
      case "suc":
        return "border-green-400";
      case "err":
        return "border-red-400";
      case "warn":
        return "border-yellow-400";
      default:
        return "border-blue-400";
    }
  };
  return (
    <motion.div
      initial={{ x: -50, scale: 0.95, opacity: 0.5 }}
      animate={{ x: 0, scale: 1, opacity: 1 }}
      className={`absolute flex items-center justify-between p-3  left-0 bottom-2 z-2 w-[280px] h-[80px] bg-gray-950 rounded-r-xl border-r ${getBorderColor()} border-y-2 border-y-gray-900`}
    >
      <p className="text-gray-100 font-semibold">{msg}</p>
      {getIcon()}
    </motion.div>
  );
}

export default Notif;
