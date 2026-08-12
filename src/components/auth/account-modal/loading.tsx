import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function AccountSkeleton() {
  return (
    <div className="overflow-y-auto">
      <div className="space-y-6 p-8">
        <div>
          <Skeleton width={70} height={14} className="mb-2" />

          <div className="relative">
            <Skeleton height={42} borderRadius={6} baseColor="#18181b" />
          </div>
        </div>

        <div>
          <Skeleton width={45} height={14} className="mb-2" />

          <div className="relative">
            <Skeleton height={42} borderRadius={6} baseColor="#18181b" />
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-6 p-8">
        <div>
          <Skeleton width={115} height={14} className="mb-2" />

          <div className="flex gap-3">
            <Skeleton
              height={42}
              containerClassName="flex-1"
              baseColor="#18181b"
              borderRadius={6}
            />

            <Skeleton
              width={88}
              height={42}
              highlightColor="#3f3f46"
              borderRadius={6}
            />
          </div>

          <Skeleton
            width={260}
            height={11}
            highlightColor="#3f3f46"
            className="mt-2"
          />
        </div>

        <div>
          <Skeleton
            width={95}
            height={14}
            highlightColor="#3f3f46"
            className="mb-2"
          />

          <Skeleton height={42} baseColor="#18181b" borderRadius={6} />
        </div>

        <div>
          <Skeleton width={125} height={14} className="mb-2" />

          <Skeleton height={42} baseColor="#18181b" borderRadius={6} />
        </div>

        <Skeleton height={38} borderRadius={6} />
      </div>
    </div>
  );
}

export default AccountSkeleton;
