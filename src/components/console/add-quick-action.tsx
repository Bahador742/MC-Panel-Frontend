import { useAddQuickActionMut } from "../../services/minecraft/mutations";
import useModals from "../../store/modals";
import { motion } from "framer-motion";
import CloseModal from "../ui/close-modal";
import { useState } from "react";
import { useUserInfo } from "../../services/auth/queries";
import { Plus, Tag } from "lucide-react";
import { SkewLoader } from "react-spinners";

export default function AddQuickActionModal() {
  const [name, setName] = useState("");
  const [command, setCommand] = useState("");
  const { closeModal } = useModals();

  const { data: userData } = useUserInfo();
  const userId = userData?.data?.id;

  const { mutate, isPending } = useAddQuickActionMut();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!userId || !name.trim() || !command.trim()) return;

    mutate({
      name: name.trim(),
      command: command.trim(),
      userId,
    });

    setName("");
    setCommand("");
  };

  return (
    <div
      className="modalOverlay flex items-center justify-center "
      onMouseDown={closeModal}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-[380px] overflow-hidden rounded-lg border border-zinc-900 cardBg"
      >
        <form onSubmit={handleSubmit}>
          <div className="border-b border-zinc-900 relative px-8 py-7">
            <CloseModal />
            <p className="mc-form-tag">Quick Action</p>
            <h2 className="mc-form-title">Add Quick Action</h2>
            <p className="mc-form-description">
              Add a new quick action for speed
            </p>
          </div>

          <div className="space-y-6 p-7">
            <div>
              <label
                className={`mb-2 mc-label 
                   text-zinc-500
              `}
              >
                Name
              </label>

              <div className="relative">
                <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Action name"
                  className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-violet-500/40"
                />
              </div>
            </div>
            <div>
              <label
                className={`mb-2 mc-label 
                   text-zinc-500
              `}
              >
                Command
              </label>

              <div className="relative">
                <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

                <input
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  placeholder="Command, e.g. @kill"
                  className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-violet-500/40"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 border-t border-zinc-900 pt-7">
              {" "}
              <button
                type="button"
                onClick={closeModal}
                className="mc-button w-full py-2 flex items-center justify-center gap-2  rounded"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={
                  !userId || !name.trim() || !command.trim() || isPending
                }
                className="mc-button-purple w-full py-2 flex items-center justify-center gap-2  rounded"
              >
                {isPending ? <SkewLoader color="oklch(81.1% 0.111 293.571)" /> : "Save"}
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
