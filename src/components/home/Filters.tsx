import type { Platform } from "../../data/products";

export type SortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "popular"
  | "best-selling";

const PLATFORMS: (Platform | "All")[] = [
  "All",
  "Facebook",
  "TikTok",
  "Instagram",
  "YouTube",
  "X",
  "Discord",
  "Telegram",
];
const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Mới nhất gần đây" },
  { value: "price-asc", label: "Giá từ: Thấp → Cao" },
  { value: "price-desc", label: "Giá từ: Cao → Thấp" },
  { value: "popular", label: "Nhiều Follower nhất" },
  { value: "best-selling", label: "Hoạt động lâu năm nhất" },
];

export interface FilterState {
  platform: Platform | null;
  maxPrice: number;
  minFollowers: number;
  sort: SortOption;
}

interface FiltersProps {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  total: number;
}

export default function Filters({ filters, onChange, total }: FiltersProps) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        {/* Nền tảng */}
        <div className="flex items-center gap-1.5">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wide whitespace-nowrap">
            Nền Tảng
          </label>
          <select
            value={filters.platform ?? "All"}
            onChange={(e) =>
              onChange({
                ...filters,
                platform:
                  e.target.value === "All"
                    ? null
                    : (e.target.value as Platform),
              })
            }
            className="text-sm text-[#334155] border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-blue-100 transition-all cursor-pointer"
          >
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>
                {p === "All" ? "Tất cả nền tảng" : p}
              </option>
            ))}
          </select>
        </div>

        {/* Mức giá */}
        <div className="flex items-center gap-1.5">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wide whitespace-nowrap">
            Giá tối đa
          </label>
          <select
            value={filters.maxPrice}
            onChange={(e) =>
              onChange({ ...filters, maxPrice: Number(e.target.value) })
            }
            className="text-sm text-[#334155] border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-blue-100 transition-all cursor-pointer"
          >
            <option value={99999}>Mọi mức giá</option>
            <option value={500}>Dưới $500</option>
            <option value={1000}>Dưới $1,000</option>
            <option value={2000}>Dưới $2,000</option>
            <option value={5000}>Dưới $5,000</option>
          </select>
        </div>

        {/* Người theo dõi */}
        <div className="flex items-center gap-1.5">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wide whitespace-nowrap">
            Followers
          </label>
          <select
            value={filters.minFollowers}
            onChange={(e) =>
              onChange({ ...filters, minFollowers: Number(e.target.value) })
            }
            className="text-sm text-[#334155] border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-blue-100 transition-all cursor-pointer"
          >
            <option value={0}>Bất kỳ</option>
            <option value={10000}>Từ 10K+ trở lên</option>
            <option value={50000}>Từ 50K+ trở lên</option>
            <option value={100000}>Từ 100K+ trở lên</option>
            <option value={200000}>Từ 200K+ trở lên</option>
          </select>
        </div>
        
        <div className="flex-1" />

        {/* Sắp xếp */}
        <div className="flex items-center gap-1.5">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wide whitespace-nowrap">
            Sắp xếp
          </label>
          <select
            value={filters.sort}
            onChange={(e) =>
              onChange({ ...filters, sort: e.target.value as SortOption })
            }
            className="text-sm text-[#334155] border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-blue-100 transition-all cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs text-slate-400 shrink-0 font-medium">
          Tìm thấy {total} kết quả
        </span>
      </div>
    </div>
  );
}
