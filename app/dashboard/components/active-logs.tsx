import { ActivityLogType } from "@/app/dashboard/types";
import { use } from "react";

export const ActiveLogs = ({
  logsPromise,
}: {
  logsPromise: Promise<ActivityLogType[]>;
}) => {
  const logs = use(logsPromise);
  return (
    <div className="p-4 bg-gray-50 rounded-md">
      <ul className="list-disc list-inside space-y-1">
        {logs.map((log) => (
          <li key={log.id}>
            [{new Date(log.timestamp).toLocaleTimeString()}] {log.message}
          </li>
        ))}
      </ul>
    </div>
  );
};
