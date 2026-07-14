import { type TxStatus } from "../types";
import { cn } from "../types";

export default function StatusBadge({ status }: { status: TxStatus }) {
  const map: Record<TxStatus, { bg: string; text: string; dot: string }> = {
    Pending: {
      bg: "bg-amber-50 border border-amber-200",
      text: "text-amber-700",
      dot: "bg-amber-400",
    },
    Processing: {
      bg: "bg-blue-50 border border-blue-200",
      text: "text-blue-700",
      dot: "bg-blue-500",
    },
    Completed: {
      bg: "bg-emerald-50 border border-emerald-200",
      text: "text-emerald-700",
      dot: "bg-emerald-500",
    },
    Expired: {
      bg: "bg-slate-100 border border-slate-200",
      text: "text-slate-500",
      dot: "bg-slate-400",
    },
    Failed: {
      bg: "bg-red-50 border border-red-200",
      text: "text-red-600",
      dot: "bg-red-500",
    },
  };
  const s = map[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium font-mono",
        s.bg,
        s.text,
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", s.dot)} />
      {status}
    </span>
  );
}
