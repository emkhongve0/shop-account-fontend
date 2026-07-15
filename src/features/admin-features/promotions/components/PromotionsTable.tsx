// src/features/admin-features/promotions/components/PromotionsTable.tsx
import { Edit2, Trash2, ToggleLeft, ToggleRight, Ticket } from "lucide-react";
import type { Coupon } from "../../../../types/promotions.types";

interface PromotionsTableProps {
  coupons: Coupon[];
  onEdit: (coupon: Coupon) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export function PromotionsTable({
  coupons,
  onEdit,
  onDelete,
  onToggleStatus,
}: PromotionsTableProps) {
  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 text-left bg-slate-900/30">
              <th className="py-4 px-6 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Mã Code
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Tên chương trình
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Mức giảm giá
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Điều kiện đơn hàng
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Lượt sử dụng
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Thời hạn áp dụng
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="py-4 px-6 text-slate-400 font-medium text-xs uppercase tracking-wider text-right">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {coupons.map((coupon) => (
              <tr
                key={coupon.id}
                className="hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded">
                      <Ticket className="w-4 h-4" />
                    </div>
                    <span className="text-white font-mono font-bold text-sm bg-slate-900 border border-slate-700 px-2 py-0.5 rounded tracking-wide">
                      {coupon.id}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-200 text-sm font-medium">
                  {coupon.name}
                </td>
                <td className="py-4 px-4">
                  <span className="text-emerald-400 font-bold text-sm">
                    {coupon.discountType === "PERCENTAGE"
                      ? `${coupon.discountValue}%`
                      : `${coupon.discountValue.toLocaleString("vi-VN")}đ`}
                  </span>
                  {coupon.discountType === "PERCENTAGE" &&
                    coupon.maxDiscountAmount && (
                      <span className="text-slate-500 text-xs block">
                        (Tối đa{" "}
                        {coupon.maxDiscountAmount.toLocaleString("vi-VN")}đ)
                      </span>
                    )}
                </td>
                <td className="py-4 px-4 text-slate-300 text-xs font-mono">
                  Min đơn: {coupon.minOrderAmount.toLocaleString("vi-VN")}đ
                </td>
                <td className="py-4 px-4">
                  <div className="flex flex-col gap-1 w-24">
                    <div className="flex justify-between text-xs font-mono text-slate-400">
                      <span>{coupon.usageCount}</span>
                      <span>/</span>
                      <span>{coupon.usageLimit}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-500 h-full transition-all"
                        style={{
                          width: `${Math.min(100, (coupon.usageCount / coupon.usageLimit) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-400 text-xs font-mono">
                  <div>TỪ: {coupon.startDate}</div>
                  <div>ĐẾN: {coupon.endDate}</div>
                </td>
                <td className="py-4 px-4">
                  {/* SỬ DỤNG CẶP ICON TOGGLE TRỰC QUAN TẠI ĐÂY */}
                  <button
                    onClick={() => onToggleStatus(coupon.id)}
                    className="flex items-center gap-2 focus:outline-none hover:opacity-80 transition-opacity"
                    title={
                      coupon.isActive
                        ? "Nhấp để tạm dừng mã"
                        : "Nhấp để kích hoạt mã"
                    }
                  >
                    {coupon.isActive ? (
                      <div className="flex items-center gap-1 text-emerald-400">
                        <ToggleRight className="w-7 h-7" />
                        <span className="text-xs font-semibold">Bật</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-slate-500">
                        <ToggleLeft className="w-7 h-7" />
                        <span className="text-xs font-semibold">Tắt</span>
                      </div>
                    )}
                  </button>
                </td>
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(coupon)}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 rounded-lg transition-colors"
                      title="Sửa cấu hình mã"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(coupon.id)}
                      className="p-1.5 bg-slate-800 hover:bg-red-950 text-red-500 rounded-lg transition-colors"
                      title="Xóa mã"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
