import { Search, X, Grid, List } from "lucide-react";
import type { ProductFilterState } from "../../../../data/products";

interface ProductsFiltersProps {
  filters: ProductFilterState;
  onFiltersChange: (filters: ProductFilterState) => void;
  onClearFilters: () => void;
  viewMode: "table" | "grid";
  onViewModeChange: (mode: "table" | "grid") => void;
}

export function ProductsFilters({
  filters,
  onFiltersChange,
  onClearFilters,
  viewMode,
  onViewModeChange,
}: ProductsFiltersProps) {
  const hasActiveFilters = filters.search || filters.status !== "all";

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* Tìm kiếm */}
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm theo tên sản phẩm..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-sm"
          />
        </div>

        {/* Trạng thái sản phẩm (Sử dụng select HTML thuần) */}
        <select
          value={filters.status}
          onChange={(e) =>
            onFiltersChange({ ...filters, status: e.target.value })
          }
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-sm cursor-pointer"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="ACTIVE">Đang hoạt động (ACTIVE)</option>
          <option value="INACTIVE">Ngừng hoạt động (INACTIVE)</option>
        </select>
      </div>

      <div className="flex items-center justify-between">
        <div>
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="text-slate-400 hover:text-white flex items-center gap-1 text-sm font-medium transition-colors"
            >
              <X className="w-4 h-4" />
              Xóa bộ lọc
            </button>
          )}
        </div>

        {/* Chuyển đổi giao diện hiển thị */}
        <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-1 border border-slate-700/50">
          <button
            onClick={() => onViewModeChange("table")}
            className={`
              px-3 py-1 rounded-md flex items-center gap-1.5 text-xs font-medium transition-colors
              ${
                viewMode === "table"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }
            `}
          >
            <List className="w-3.5 h-3.5" />
            Bảng
          </button>
          <button
            onClick={() => onViewModeChange("grid")}
            className={`
              px-3 py-1 rounded-md flex items-center gap-1.5 text-xs font-medium transition-colors
              ${
                viewMode === "grid"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }
            `}
          >
            <Grid className="w-3.5 h-3.5" />
            Lưới
          </button>
        </div>
      </div>
    </div>
  );
}
