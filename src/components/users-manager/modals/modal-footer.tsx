import { SkewLoader } from "react-spinners";
import useModals from "../../../store/modals";

interface Props {
  isPending: boolean;
  btnTxt: string;
}
function UserModalsFooter({ isPending, btnTxt }: Props) {
  const { closeModal } = useModals();

  return (
    <div className="flex items-center justify-end gap-3 border-t border-zinc-900 p-6">
      <button
        type="button"
        onClick={closeModal}
        className="mc-button rounded py-2 px-5"
      >
        Close
      </button>

      <button
        type="submit"
        disabled={isPending}
        className="rounded w-full mc-button-purple py-2"
      >
        {isPending ? (
          <SkewLoader color="oklch(81.1% 0.111 293.571)" size={15} />
        ) : (
          btnTxt
        )}
      </button>
    </div>
  );
}

export default UserModalsFooter;
