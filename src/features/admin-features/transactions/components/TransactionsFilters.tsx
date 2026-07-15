// admin-features/transactions/components/TransactionsFilters.tsx
import { Search, X } from "lucide-react";
import type { TransactionFilterState } from "../../../../types/transactions.types";

interface TransactionsFiltersProps {
  filters: TransactionFilterState;
  onFiltersChange: (filters: TransactionFilterState) => void;
  onClearFilters: () => void;
}

export function TransactionsFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: TransactionsFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.type !== "all" ||
    filters.status !== "all" ||
    filters.paymentMethod !== "all";

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Tìm kiếm tên người dùng hoặc mã giao dịch */}
        <div className="relative md:col-span-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Mã GD, Username, tham chiếu..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-sm"
          />
        </div>

        {/* Lọc loại giao dịch */}
        <select
          value={filters.type}
          onChange={(e) =>
            onFiltersChange({ ...filters, type: e.target.value })
          }
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
        >
          <option value="all">Tất cả loại hình</option>
          <option value="DEPOSIT">Nạp tiền (DEPOSIT)</option>
          <option value="PAYMENT">Thanh toán mua hàng (PAYMENT)</option>
          <option value="REFUND">Hoàn tiền (REFUND)</option>
          <option value="WITHDRAW">Rút tiền (WITHDRAW)</option>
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
          <option value="PENDING">Chờ duyệt (PENDING)</option>
          <option value="SUCCESS">Thành công (SUCCESS)</option>
          <option value="FAILED">Thất bại (FAILED)</option>
          <option value="CANCELLED">Đã hủy (CANCELLED)</option>
        </select>

        {/* Lọc phương thức thanh toán */}
        <select
          value={filters.paymentMethod}
          onChange={(e) =>
            onFiltersChange({ ...filters, paymentMethod: e.target.value })
          }
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
        >
          <option value="all">Tất cả phương thức</option>
          <option value="Chuyển khoản MBBank">Chuyển khoản MBBank</option>
          <option value="Ví MoMo">Ví MoMo</option>
          <option value="Ví ZaloPay">Ví ZaloPay</option>
          <option value="Thẻ cào">Thẻ cào điện thoại</option>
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
