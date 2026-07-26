import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function UsersTableSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
      <div className="border-b border-zinc-800 bg-zinc-900 px-6 py-4">
        <Skeleton height={18} width={320} />
      </div>

      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between border-b border-zinc-800 px-6 py-5 last:border-b-0"
        >
          <div className="flex items-center gap-4">
            <Skeleton circle width={44} height={44} />

            <div>
              <Skeleton width={120} height={14} />

              <Skeleton className="mt-2" width={180} height={12} />
            </div>
          </div>

          <Skeleton width={120} height={28} />

          <Skeleton width={70} height={28} />

          <div className="flex gap-2">
            <Skeleton width={36} height={36} />

            <Skeleton width={36} height={36} />
          </div>
        </div>
      ))}
    </div>
  );
}
