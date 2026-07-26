function PermissionBadge({ permission }: { permission: string }) {
  return (
    <div
      className="
        flex
        h-7
        w-7
        items-center
        justify-center
        rounded-md
        border
        border-zinc-700
        bg-zinc-900
        text-[11px]
        font-bold
        text-zinc-300
      "
    >
      {permission[0]}
    </div>
  );
}
export default PermissionBadge;
