import { Status } from "@/types";

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export default function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const styles: Record<Status, string> = {
    "Not Started": "bg-red-500/15 text-red-400 border-red-500/30",
    "In Progress": "bg-amber-500/15 text-amber-400 border-amber-500/30",
    "Completed": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  };

  const dots: Record<Status, string> = {
    "Not Started": "bg-red-400",
    "In Progress": "bg-amber-400",
    "Completed": "bg-emerald-400",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${styles[status]} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status]}`} />
      {status}
    </span>
  );
}
