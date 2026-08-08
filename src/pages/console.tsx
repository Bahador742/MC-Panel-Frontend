
import ConsoleLogs from "../components/console/logs";
import ConsoleCMD from "../components/console/cmd";
import ConsoleQuickActions from "../components/console/quick-actions";

export default function Console() {
  return (
    <div className="flex h-full w-full flex-col gap-3">
      <ConsoleQuickActions />

      <ConsoleLogs />

      <ConsoleCMD />
    </div>
  );
}
