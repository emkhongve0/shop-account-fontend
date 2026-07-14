interface DividerProps {
  label?: string;
}

export default function Divider({ label }: DividerProps) {
  return (
    <div className="flex items-center gap-3 my-1">
      <div className="flex-1 h-px bg-slate-200" />
      {label && (
        <span className="text-xs text-slate-400 font-medium shrink-0">
          {label}
        </span>
      )}
      <div className="flex-1 h-px bg-slate-200" />
    </div>
  );
}
