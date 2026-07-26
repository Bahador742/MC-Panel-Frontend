import { TriangleAlert, RefreshCcw } from "lucide-react";

type Props = {
  retry: () => void;
};

export default function UsersError({ retry }: Props) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="max-w-md rounded-xl border border-red-500/20 bg-zinc-950 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10">
          <TriangleAlert className="h-7 w-7 text-red-400" />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          Couldn't load users
        </h2>

        <p className="mt-2 text-sm text-zinc-500">
          Something went wrong while fetching the users list.
        </p>

        <button
          onClick={retry}
          className="mc-button mx-auto mt-6 flex items-center gap-2 px-4 py-2"
        >
          <RefreshCcw className="h-4 w-4" />
          Try Again
        </button>
      </div>
    </div>
  );
}