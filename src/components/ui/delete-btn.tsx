import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";

function DeleteBtn({
  onClick,
  isPending,
}: {
  onClick: any;
  isPending: boolean;
}) {
  const [isSure, setIsSure] = useState(false);
  return (
    <button
      onClick={() => {
        setIsSure(true);
        if (isSure) onClick();
      }}
      disabled={isPending}
      className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-md
                border
                border-zinc-800
                bg-zinc-900
                text-zinc-400
                transition
                hover:border-red-500/30
                hover:bg-red-500/10
                hover:text-red-400
                disabled:opacity-60
                disabled:cursor-not-allowed
              "
    >
      {!isSure ? (
        isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Trash2 className="h-4 w-4" />
        )
      ) : (
        "?"
      )}
    </button>
  );
}

export default DeleteBtn;
