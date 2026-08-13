import { TriangleAlert, RefreshCcw } from "lucide-react";

type Props = {
  retry: () => void;
  h2: string;
  p: string;
};

export default function DataFetchError({ retry, h2, p }: Props) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="max-w-md rounded-xl border border-red-500/20 bg-zinc-950 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10">
          <TriangleAlert className="h-7 w-7 text-red-400" />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          {h2}
        </h2>

        <p className="mt-2 text-sm text-zinc-500">
          {p}
        </p>

        <button
          onClick={retry}
          className="mc-button rounded mx-auto mt-6 flex items-center gap-2 px-4 py-2"
        >
          <RefreshCcw className="h-4 w-4" />
          Try Again
        </button>
      </div>
    </div>
  );
}
