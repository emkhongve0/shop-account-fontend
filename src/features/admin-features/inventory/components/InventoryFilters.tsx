// src/features/admin-features/inventory/components/InventoryFilters.tsx
import { Search, X } from "lucide-react";
import type { InventoryFilterState } from "../../../../types/inventory.types";

interface InventoryFiltersProps {
  filters: InventoryFilterState;
  onFiltersChange: (filters: InventoryFilterState) => void;
  onClearFilters: () => void;
  uniqueProducts: { id: string; name: string }[];
}

export function InventoryFilters({
  filters,
  onFiltersChange,
  onClearFilters,
  uniqueProducts,
}: InventoryFiltersProps) {
  const hasActiveFilters =
    filters.search || filters.productId !== "all" || filters.status !== "all";

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tìm kiếm */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm theo nội dung tài khoản, ID..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
          />
        </div>

        {/* Lọc theo sản phẩm */}
        <select
          value={filters.productId}
          onChange={(e) =>
            onFiltersChange({ ...filters, productId: e.target.value })
          }
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
        >
          <option value="all">Tất cả sản phẩm</option>
          {uniqueProducts.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        {/* Lọc trạng thái */}
        <select
          value={filters.status}
          onChange={(e) =>
            onFiltersChange({ ...filters, status: e.target.value })
          }
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="READY">Sẵn sàng bán (READY)</option>
          <option value="SOLD">Đã bán (SOLD)</option>
          <option value="ERROR">Lỗi/Tạm khóa (ERROR)</option>
        </select>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800">
          <button
            onClick={onClearFilters}
            className="text-slate-400 hover:text-white flex items-center gap-1 text-sm font-medium transition-colors"
          >
            <X className="w-4 h-4" />
            Xóa bộ lọc kho hàng
          </button>
        </div>
      )}
    </div>
  );
}
