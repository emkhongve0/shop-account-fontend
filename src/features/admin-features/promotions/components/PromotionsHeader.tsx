// src/features/admin-features/promotions/components/PromotionsHeader.tsx
import { Plus, Ticket, CheckCircle2, AlertCircle } from "lucide-react";

interface PromotionsHeaderProps {
  totalActive: number;
  totalExpired: number;
  onCreateClick: () => void;
}

export function PromotionsHeader({
  totalActive,
  totalExpired,
  onCreateClick,
}: PromotionsHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          {/* SỬ DỤNG TICKET ICON TẠI ĐÂY */}
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20 hidden md:block">
            <Ticket className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-white text-3xl font-bold mb-2">
              Quản lý Khuyến mãi
            </h1>
            <p className="text-slate-400">
              Tạo mã giảm giá, thiết lập sự kiện và phân phối chương trình ưu
              đãi cho khách hàng
            </p>
          </div>
        </div>
        <button
          onClick={onCreateClick}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          Tạo mã giảm giá mới
        </button>
      </div>

      {/* Thẻ thống kê */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Mã đang hoạt động
            </p>
            <h3 className="text-2xl font-bold text-white mt-1">
              {totalActive} mã code
            </h3>
          </div>
        </div>

        <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 text-rose-400 rounded-lg">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
              Mã đã hết hạn / tạm dừng
            </p>
            <h3 className="text-2xl font-bold text-rose-400 mt-1">
              {totalExpired} mã code
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
