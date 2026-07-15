// src/features/admin-features/inventory/components/InventoryHeader.tsx
import {
  Download,
  Package,
  AlertTriangle,
  CheckCircle,
  Plus,
} from "lucide-react";

interface InventoryHeaderProps {
  totalItems?: number; // Đổi thành optional để an toàn hơn
  lowStockCount?: number; // Đổi thành optional
  outOfStockCount?: number; // Đổi thành optional
  onExport: () => void;
  onAddProduct: () => void;
}

export function InventoryHeader({
  totalItems = 0, // Thiết lập giá trị mặc định là 0 nếu undefined
  lowStockCount = 0, // Thiết lập giá trị mặc định là 0 nếu undefined
  outOfStockCount = 0, // Thiết lập giá trị mặc định là 0 nếu undefined
  onExport,
  onAddProduct,
}: InventoryHeaderProps) {
  return (
    <div className="mb-6">
      {/* Thanh tiêu đề và các nút hành động */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20 hidden md:block">
            <Package className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-white text-3xl font-bold mb-2">
              Quản lý Kho hàng
            </h1>
            <p className="text-slate-400">
              Theo dõi số lượng tồn kho, cập nhật sản phẩm và quản lý trạng thái
              tài khoản bàn giao
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onExport}
            className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white px-4 py-2.5 rounded-lg font-medium transition-colors text-sm"
            title="Xuất danh sách tồn kho"
          >
            <Download className="w-4 h-4" />
            Xuất Excel/CSV
          </button>

          <button
            onClick={onAddProduct}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Thêm sản phẩm mới
          </button>
        </div>
      </div>

      {/* Thẻ thống kê nhanh */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Tổng số sản phẩm
            </p>
            {/* Sử dụng optional chaining hoặc giá trị fallback đã gán ở trên */}
            <h3 className="text-2xl font-bold text-white mt-1">
              {(totalItems ?? 0).toLocaleString()} loại
            </h3>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-lg">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Sắp hết hàng
            </p>
            <h3 className="text-2xl font-bold text-amber-500 mt-1">
              {(lowStockCount ?? 0).toLocaleString()} sản phẩm
            </h3>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 text-rose-400 rounded-lg">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Đã hết hàng
            </p>
            <h3 className="text-2xl font-bold text-rose-400 mt-1">
              {(outOfStockCount ?? 0).toLocaleString()} sản phẩm
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
