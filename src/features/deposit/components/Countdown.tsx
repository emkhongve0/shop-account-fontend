import { useState, useEffect } from "react";
import { Clock } from "lucide-react";
import { formatTime, cn } from "../types";

interface CountdownProps {
  totalSeconds: number;
  onExpire: () => void;
}

export default function Countdown({ totalSeconds, onExpire }: CountdownProps) {
  const [remaining, setRemaining] = useState(totalSeconds);


  useEffect(() => {
    if (remaining <= 0) {
      onExpire();
      return;
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [remaining, onExpire]);

  const pct = (remaining / totalSeconds) * 100;
  const urgent = remaining < 120;

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={cn(
          "flex items-center gap-2 font-mono text-2xl font-semibold tabular-nums",
          urgent ? "text-red-500" : "text-slate-700",
        )}
      >
        <Clock
          size={20}
          className={urgent ? "text-red-400" : "text-slate-400"}
        />
        {formatTime(remaining)}
      </div>
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            urgent ? "bg-red-400" : "bg-blue-500",
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-slate-400">
        {urgent
          ? "Expiring soon — scan now"
          : "Expires in " + formatTime(remaining)}
      </p>
    </div>
  );
}
