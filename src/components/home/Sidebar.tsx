import { useEffect, useState } from "react";
import type { Platform } from "../../data/products";
import PlatformIcon from "./PlatformIcon";
import { SidebarService } from "../../services/sidebar.service";
import type {
  SidebarStats,
  SidebarRecentProduct,
} from "../../types/sidebar.types";

const PLATFORMS: Platform[] = [
  "Facebook",
  "TikTok",
  "Instagram",
  "YouTube",
  "X",
  "Discord",
  "Telegram",
];

interface SidebarProps {
  onPlatformSelect: (p: Platform | null) => void;
  activePlatform: Platform | null;
}

export default function Sidebar({
  onPlatformSelect,
  activePlatform,
}: SidebarProps) {
  const [stats, setStats] = useState<SidebarStats | null>(null);
  const [recent, setRecent] = useState<SidebarRecentProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    SidebarService.getSidebarData()
      .then((res) => {
        if (res.success) {
          setStats(res.stats);
          setRecent(res.recentProducts);
        }
      })
      .catch((err) => console.error("Lỗi đồng bộ giao diện Sidebar:", err))
      .finally(() => setLoading(false));
  }, []);

  // Hiển thị khung xương (Skeleton) trong lúc chờ đợi API Backend phản hồi
  if (loading || !stats) {
    return (
      <aside
        className="flex flex-col gap-5 w-56 shrink-0 animate-pulse"
        aria-label="Đang tải danh mục..."
      >
        {[...Array(4)].map((_, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-100 p-5 h-40"
          />
        ))}
      </aside>
    );
  }

  return (
    <aside
      className="flex flex-col gap-5 w-56 shrink-0"
      aria-label="Bộ lọc tìm kiếm danh mục"
    >
      {/* 1. Tất cả danh mục với số lượng tồn kho thực tế */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          Tất cả danh mục
        </h3>
        <ul className="flex flex-col gap-1">
          <li>
            <button
              onClick={() => onPlatformSelect(null)}
              className={`w-full text-left flex items-center justify-between px-2.5 py-1.5 rounded-lg text-sm transition-all duration-150 ${
                activePlatform === null
                  ? "bg-blue-50 text-[#2563EB] font-semibold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span>Tất cả nền tảng</span>
              <span className="text-xs text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded-md font-medium">
                {stats.totalProducts.toLocaleString()}
              </span>
            </button>
          </li>
          {PLATFORMS.map((p) => {
            const count = stats.platformCounts[p] || 0;
            return (
              <li key={p}>
                <button
                  onClick={() => onPlatformSelect(p)}
                  className={`w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm transition-all duration-150 ${
                    activePlatform === p
                      ? "bg-blue-50 text-[#2563EB] font-semibold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <PlatformIcon platform={p} size="sm" />
                  <span className="flex-1 truncate">{p}</span>
                  <span className="text-xs text-slate-400 font-medium">
                    {count.toLocaleString()}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* 2. Nhãn Phổ Biến */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          Nhãn Phổ Biến
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {stats.popularTags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-600 hover:bg-[#2563EB]/10 hover:text-[#2563EB] cursor-pointer transition-all duration-150 border border-slate-100"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Khoảng Giá */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 font-semibold">
          Khoảng Giá
        </h3>
        <div className="flex flex-col gap-2">
          {stats.priceRanges.map((range) => (
            <label
              key={range.label}
              className="flex items-center justify-between gap-2 cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="price-range"
                  className="accent-[#2563EB] h-4 w-4"
                />
                <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
                  {range.label}
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                ({range.count})
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 4. Mới Lên Sàn - Đồng bộ từ DB */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          Mới Lên Sàn
        </h3>
        <ul className="flex flex-col gap-3">
          {recent.map((p) => (
            <li
              key={p.id}
              className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <div className="p-1.5 bg-slate-50 rounded-lg shrink-0">
                <PlatformIcon platform={p.platform} size="sm" />
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="text-xs font-semibold text-[#334155] truncate"
                  title={p.title}
                >
                  {p.title}
                </p>
                <p className="text-xs text-[#10B981] font-bold mt-0.5">
                  ${p.price.toLocaleString()}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
