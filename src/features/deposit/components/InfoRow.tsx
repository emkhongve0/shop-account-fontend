import React from "react";
import { cn } from "../types";

interface InfoRowProps {
  label: string;
  value: React.ReactNode;
  mono?: boolean;
  action?: React.ReactNode;
}

export default function InfoRow({
  label,
  value,
  mono = false,
  action,
}: InfoRowProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
      <span className="text-sm text-slate-500 shrink-0 w-36">{label}</span>
      <div className="flex items-center gap-2 min-w-0">
        <span
          className={cn(
            "text-sm font-medium text-slate-800 truncate",
            mono && "font-mono",
          )}
        >
          {value}
        </span>
        {action}
      </div>
    </div>
  );
}
