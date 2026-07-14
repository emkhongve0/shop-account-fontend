import type { Platform } from "../../data/products";

const QUICK_FILTERS: Platform[] = [
  "Facebook",
  "TikTok",
  "Instagram",
  "YouTube",
  "X",
  "Discord",
];

interface SearchSectionProps {
  query: string;
  onQueryChange: (q: string) => void;
  activePlatform: Platform | null;
  onPlatformChange: (p: Platform | null) => void;
}

export default function SearchSection({
  query,
  onQueryChange,
  activePlatform,
  onPlatformChange,
}: SearchSectionProps) {
  return (
    <section
      className="bg-white border-b border-slate-100 py-6"
      aria-label="Bộ lọc kiếm tìm nâng cao"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {/* Thanh tìm kiếm */}
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                d="M8.5 3a5.5 5.5 0 100 11 5.5 5.5 0 000-11zm9 9l-3-3"
              />
            </svg>
            <input
              type="search"
              placeholder="Tìm kiếm nhanh nền tảng, chủ đề, quốc gia hoặc số lượng followers..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              className="w-full pl-12 pr-36 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-sm text-[#334155] placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 transition-all duration-150 shadow-sm"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-sm font-semibold px-5 py-2 rounded-xl transition-all duration-150 active:scale-[0.97] shadow-md shadow-blue-500/20">
              Tìm kiếm
            </button>
          </div>

          {/* Chips lọc nhanh */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-medium mr-1 shrink-0">
              Tìm nhanh:
            </span>
            {QUICK_FILTERS.map((p) => (
              <button
                key={p}
                onClick={() =>
                  onPlatformChange(activePlatform === p ? null : p)
                }
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-150 ${
                  activePlatform === p
                    ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm shadow-blue-500/20"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB]"
                }`}
              >
                {p}
              </button>
            ))}
            {activePlatform && (
              <button
                onClick={() => onPlatformChange(null)}
                className="px-2 py-1 rounded-full text-xs text-slate-400 hover:text-slate-500 transition-colors"
              >
                ✕ Xóa lọc
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
