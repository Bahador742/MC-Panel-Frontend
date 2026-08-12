import { Info, CheckCircle2, XCircle, AlertTriangle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import useNotif from "../../store/notif";

const TYPE_STYLES = {
  info: {
    accent: "#60a5fa",
    label: "Info",
    Icon: Info,
  },
  suc: {
    accent: "#22c55e",
    label: "Success",
    Icon: CheckCircle2,
  },
  err: {
    accent: "#ef4444",
    label: "Error",
    Icon: XCircle,
  },
  warn: {
    accent: "#f59e0b",
    label: "Warning",
    Icon: AlertTriangle,
  },
} as any;

function Notif() {
  const { msg, msgType, closeNotif, isOpen } = useNotif();
  const { accent, label, Icon } = TYPE_STYLES[msgType] ?? TYPE_STYLES.info;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key={msg}
          initial={{ opacity: 0, x: 40, y: -10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 24,
          }}
          className="fixed right-5 top-6 z-[999] w-[380px] overflow-hidden rounded border border-zinc-900 bg-zinc-950/95 shadow-[0_20px_60px_rgba(0,0,0,.45)] backdrop-blur-xl"
        >
          <div className="flex items-start gap-4 p-4">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
              style={{
                backgroundColor: `${accent}20`,
              }}
            >
              <Icon
                className="h-5 w-5"
                style={{
                  color: accent,
                }}
              />
            </div>

            <div className="min-w-0 flex-1">
              <p
                className="text-xs font-semibold uppercase tracking-[0.18em]"
                style={{
                  color: accent,
                }}
              >
                {label}
              </p>

              <p className="mt-1 text-sm leading-6 text-zinc-300">{msg}</p>
            </div>

            <button
              onClick={closeNotif}
              className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-900 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="h-px bg-zinc-800" />

          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-zinc-800">
            <motion.div
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{
                duration: 5,
                ease: "linear",
              }}
              className="h-full"
              style={{
                backgroundColor: accent,
              }}
              onAnimationComplete={closeNotif}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Notif;
