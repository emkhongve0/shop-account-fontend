// admin-features/transactions/components/TransactionsHeader.tsx
import { Download, TrendingUp, Clock, CheckCircle2 } from "lucide-react";

interface TransactionsHeaderProps {
  totalAmount: number;
  pendingCount: number;
  successCount: number;
  onExport: () => void;
}

export function TransactionsHeader({
  totalAmount,
  pendingCount,
  successCount,
  onExport,
}: TransactionsHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-white text-3xl font-bold mb-2">
            Quản lý Giao dịch & Thanh toán
          </h1>
          <p className="text-slate-400">
            Theo dõi dòng tiền và phê duyệt giao dịch nạp rút trên hệ thống
          </p>
        </div>
        <button
          onClick={onExport}
          className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          <Download className="w-4 h-4" />
          Xuất báo cáo Excel
        </button>
      </div>

      {/* Thẻ thống kê nhanh */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Doanh thu thành công
            </p>
            <h3 className="text-2xl font-bold text-white mt-1">
              {totalAmount.toLocaleString("vi-VN")}đ
            </h3>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Yêu cầu chờ xử lý
            </p>
            <h3 className="text-2xl font-bold text-amber-400 mt-1">
              {pendingCount} giao dịch
            </h3>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Giao dịch thành công
            </p>
            <h3 className="text-2xl font-bold text-blue-400 mt-1">
              {successCount} đơn
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
