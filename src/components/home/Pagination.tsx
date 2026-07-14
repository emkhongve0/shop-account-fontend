// --- Pagination.tsx ---
export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav
      className="flex items-center justify-center gap-1.5"
      aria-label="Điều hướng phân trang"
    >
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 border border-slate-200 disabled:opacity-40 transition-all"
      >
        Trước
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${p === page ? "bg-[#2563EB]" : "text-slate-600 border"}`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 border border-slate-200 disabled:opacity-40 transition-all"
      >
        Sau
      </button>
    </nav>
  );
}
