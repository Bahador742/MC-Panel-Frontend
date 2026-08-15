import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function BackAndForward({ path }: { path: string }) {
  const [_, setSearchParams] = useSearchParams();
  const [lastStack, setLastStack] = useState(0);
  const navigate = useNavigate();

  const handleBack = () => {
    let arrPath = path.split("/");
    if (arrPath.length === 1) return;
    if (arrPath.length === 2) setSearchParams({ path: arrPath.at(-2)! });
    else {
      arrPath.pop();
      setLastStack((i) => i + 1);
      setSearchParams({ path: arrPath.join("/") });
    }
  };

  const handleForward = () => {
    if (lastStack === 0) return;
    setLastStack((i) => i - 1);
    navigate(-1);
  };

  return (
    <div className="flex min-w-0 items-center gap-2">
      <button
        onClick={handleBack}
        className="flex p-2 items-center justify-center rounded mc-button"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <button
        onClick={handleForward}
        className="flex p-2 items-center justify-center rounded mc-button"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

export default BackAndForward;
