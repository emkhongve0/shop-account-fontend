// src/features/admin-features/orders/components/OrdersHeader.tsx
import {
  Download,
  ShoppingBag,
  Clock,
  CheckCircle,
  RotateCcw,
  DollarSign,
} from "lucide-react";

interface OrdersHeaderProps {
  totalRevenue: number;
  totalOrders: number;
  successCount: number;
  refundedCount: number;
  onExport: () => void;
}

export function OrdersHeader({
  totalRevenue,
  totalOrders,
  successCount,
  refundedCount,
  onExport,
}: OrdersHeaderProps) {
  // Tính toán số lượng đơn hàng đang chờ xử lý dựa trên tổng số đơn và đơn thành công/hoàn tiền
  const pendingCount = Math.max(0, totalOrders - successCount - refundedCount);

  return (
    <div className="mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20 hidden md:block">
            <Clock className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-white text-3xl font-bold mb-2">
              Quản lý Đơn hàng
            </h1>
            <p className="text-slate-400">
              Xem và quản lý lịch sử mua hàng, chi tiết tài khoản đã bàn giao
              cho khách
            </p>
          </div>
        </div>
        <button
          onClick={onExport}
          className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white px-4 py-2.5 rounded-lg font-medium transition-colors text-sm"
        >
          <Download className="w-4 h-4" />
          Xuất file đơn hàng (CSV)
        </button>
      </div>

      {/* Thẻ thống kê (Chuyển thành grid-cols-5 để chứa thêm ô Doanh thu) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Ô DOANH THU - SỬ DỤNG 'totalRevenue' TẠI ĐÂY */}
        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-lg">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Tổng doanh thu
            </p>
            <h3 className="text-xl font-bold text-yellow-500 mt-1">
              {totalRevenue.toLocaleString("vi-VN")}đ
            </h3>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Tổng đơn hàng
            </p>
            <h3 className="text-xl font-bold text-white mt-1">
              {totalOrders.toLocaleString()} đơn
            </h3>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Đơn thành công
            </p>
            <h3 className="text-xl font-bold text-emerald-400 mt-1">
              {successCount} đơn
            </h3>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-lg animate-pulse">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Đang chờ xử lý
            </p>
            <h3 className="text-xl font-bold text-amber-500 mt-1">
              {pendingCount} đơn
            </h3>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 text-rose-400 rounded-lg">
            <RotateCcw className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Đã hoàn tiền
            </p>
            <h3 className="text-xl font-bold text-rose-400 mt-1">
              {refundedCount} đơn
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
