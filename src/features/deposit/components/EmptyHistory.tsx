import { Search } from "lucide-react";

export default function EmptyHistory() {
  return (
    <div className="flex flex-col items-center justify-center py-14 gap-3">
      <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
        <Search size={24} className="text-slate-300" />
      </div>
      <p className="text-sm text-slate-400 font-medium">
        No deposit history available.
      </p>
    </div>
  );
}
