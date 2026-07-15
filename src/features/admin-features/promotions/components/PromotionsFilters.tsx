// src/features/admin-features/promotions/components/PromotionsFilters.tsx
import { Search, X } from "lucide-react";
import type { CouponFilterState } from "../../../../types/promotions.types";

interface PromotionsFiltersProps {
  filters: CouponFilterState;
  onFiltersChange: (filters: CouponFilterState) => void;
  onClearFilters: () => void;
}

export function PromotionsFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: PromotionsFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.discountType !== "all" ||
    filters.status !== "all";

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tìm kiếm tên hoặc code */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm mã giảm giá, tên chương trình..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm"
          />
        </div>

        {/* Lọc loại hình giảm giá */}
        <select
          value={filters.discountType}
          onChange={(e) =>
            onFiltersChange({ ...filters, discountType: e.target.value })
          }
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
        >
          <option value="all">Tất cả loại hình giảm</option>
          <option value="PERCENTAGE">Giảm theo phần trăm (%)</option>
          <option value="FIXED_AMOUNT">Giảm số tiền cố định (đ)</option>
        </select>

        {/* Lọc trạng thái kích hoạt */}
        <select
          value={filters.status}
          onChange={(e) =>
            onFiltersChange({ ...filters, status: e.target.value })
          }
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="ACTIVE">Đang hoạt động</option>
          <option value="DISABLED">Đang tạm dừng</option>
        </select>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800">
          <button
            onClick={onClearFilters}
            className="text-slate-400 hover:text-white flex items-center gap-1 text-sm font-medium transition-colors"
          >
            <X className="w-4 h-4" />
            Xóa bộ lọc
          </button>
        </div>
      )}
    </div>
  );
}
