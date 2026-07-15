import { Search } from "lucide-react";
import  Button  from "../../../../components/ui/Button";

export interface FilterState {
  search: string;
  status: string;
  role: string;
  dateRange: string;
}

interface CustomersFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export function CustomersFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: CustomersFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.status !== "all" ||
    filters.role !== "all" ||
    filters.dateRange !== "all";

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Ô Tìm kiếm */}
        <div className="lg:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm theo tên, email hoặc số điện thoại..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm transition-colors"
          />
        </div>

        {/* Lọc Trạng thái */}
        <div>
          <select
            value={filters.status}
            onChange={(e) =>
              onFiltersChange({ ...filters, status: e.target.value })
            }
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="active">Đang hoạt động</option>
            <option value="inactive">Không hoạt động</option>
            <option value="banned">Đã khóa</option>
          </select>
        </div>

        {/* Lọc Vai trò */}
        <div>
          <select
            value={filters.role}
            onChange={(e) =>
              onFiltersChange({ ...filters, role: e.target.value })
            }
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="all">Tất cả vai trò</option>
            <option value="admin">Quản trị viên</option>
            <option value="staff">Nhân viên</option>
            <option value="customer">Khách hàng</option>
          </select>
        </div>

        {/* Lọc Khoảng thời gian */}
        <div>
          <select
            value={filters.dateRange}
            onChange={(e) =>
              onFiltersChange({ ...filters, dateRange: e.target.value })
            }
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="all">Toàn thời gian</option>
            <option value="today">Hôm nay</option>
            <option value="week">Tuần này</option>
            <option value="month">Tháng này</option>
            <option value="year">Năm này</option>
          </select>
        </div>
      </div>

      {/* Nút Xóa bộ lọc */}
      {hasActiveFilters && (
        <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
          <p className="text-sm text-slate-400">Đang áp dụng bộ lọc</p>
          <Button
            onClick={onClearFilters}
            className="text-slate-400 hover:text-white text-xs bg-slate-800 border-none hover:bg-slate-700"
          >
            Xóa bộ lọc
          </Button>
        </div>
      )}
    </div>
  );
}
