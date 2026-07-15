// src/features/admin-features/orders/components/OrdersFilters.tsx
import { Search, X } from "lucide-react";
import type { OrderFilterState } from "../../../../types/orders.types";

interface OrdersFiltersProps {
  filters: OrderFilterState;
  onFiltersChange: (filters: OrderFilterState) => void;
  onClearFilters: () => void;
}

export function OrdersFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: OrdersFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.status !== "all" ||
    filters.paymentMethod !== "all";

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tìm kiếm */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Mã đơn hàng, Username, tên sản phẩm..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
          />
        </div>

        {/* Trạng thái đơn hàng */}
        <select
          value={filters.status}
          onChange={(e) =>
            onFiltersChange({ ...filters, status: e.target.value })
          }
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="SUCCESS">Hoàn thành (SUCCESS)</option>
          <option value="PENDING">Đang chờ (PENDING)</option>
          <option value="FAILED">Thất bại (FAILED)</option>
          <option value="REFUNDED">Đã hoàn tiền (REFUNDED)</option>
        </select>

        {/* Phương thức thanh toán */}
        <select
          value={filters.paymentMethod}
          onChange={(e) =>
            onFiltersChange({ ...filters, paymentMethod: e.target.value })
          }
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
        >
          <option value="all">Tất cả cổng thanh toán</option>
          <option value="Số dư tài khoản">Số dư tài khoản</option>
          <option value="Ví MoMo">Ví MoMo</option>
          <option value="Cổng VietQR">Cổng VietQR</option>
        </select>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800">
          <button
            onClick={onClearFilters}
            className="text-slate-400 hover:text-white flex items-center gap-1 text-sm font-medium transition-colors"
          >
            <X className="w-4 h-4" />
            Xóa bộ lọc tìm kiếm
          </button>
        </div>
      )}
    </div>
  );
}
