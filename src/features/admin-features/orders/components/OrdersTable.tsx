// src/features/admin-features/orders/components/OrdersTable.tsx
import { Receipt, RotateCcw } from "lucide-react";
import type { Order } from "../../../../types/orders.types";

interface OrdersTableProps {
  orders: Order[];
  onViewDetails: (order: Order) => void;
  onRefund: (order: Order) => void;
}

export function OrdersTable({
  orders,
  onViewDetails,
  onRefund,
}: OrdersTableProps) {
  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "SUCCESS":
        return (
          <span className="text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full text-xs font-medium">
            Hoàn thành
          </span>
        );
      case "PENDING":
        return (
          <span className="text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full text-xs font-medium animate-pulse">
            Đang xử lý
          </span>
        );
      case "FAILED":
        return (
          <span className="text-red-500 bg-red-500/10 px-2.5 py-1 rounded-full text-xs font-medium">
            Thất bại
          </span>
        );
      case "REFUNDED":
        return (
          <span className="text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-full text-xs font-medium">
            Đã hoàn tiền
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 text-left bg-slate-900/30">
              <th className="py-4 px-6 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Mã đơn
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Khách hàng
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Sản phẩm mua
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Tổng tiền
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Cổng thanh toán
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Thời gian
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
            {orders.map((order) => {
              const mainItem = order.items[0];
              const extraCount = order.items.length - 1;

              return (
                <tr
                  key={order.id}
                  className="hover:bg-slate-800/30 transition-colors"
                >
                  <td className="py-4 px-6">
                    {/* SỬ DỤNG RECEIPT ĐỂ TRANG TRÍ CẠNH MÃ ĐƠN HÀNG */}
                    <div className="flex items-center gap-2 text-white font-mono text-sm font-bold">
                      <Receipt className="w-4 h-4 text-slate-500" />
                      <span>{order.id}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-col">
                      <span className="text-white font-semibold text-sm">
                        {order.username}
                      </span>
                      <span className="text-slate-500 text-xs">
                        ID: #{order.userId}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {mainItem ? (
                      <div className="flex flex-col">
                        <span className="text-slate-200 text-sm font-medium truncate max-w-[200px]">
                          {mainItem.productName}
                        </span>
                        <span className="text-slate-500 text-xs">
                          SL: {mainItem.quantity} x{" "}
                          {mainItem.price.toLocaleString("vi-VN")}đ
                        </span>
                        {extraCount > 0 && (
                          <span className="text-blue-400 text-xs font-semibold mt-0.5">
                            + và {extraCount} sản phẩm khác
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-slate-600 italic text-xs">
                        Không có sản phẩm
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-sm text-white">
                    {order.totalAmount.toLocaleString("vi-VN")}đ
                  </td>
                  <td className="py-4 px-4 text-slate-300 text-sm">
                    {order.paymentMethod}
                  </td>
                  <td className="py-4 px-4 text-slate-400 text-xs font-mono">
                    {order.createdAt}
                  </td>
                  <td className="py-4 px-4">{getStatusBadge(order.status)}</td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {/* SỬ DỤNG RECEIPT CHO NÚT XEM CHI TIẾT ĐƠN HÀNG/HÓA ĐƠN */}
                      <button
                        onClick={() => onViewDetails(order)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors flex items-center gap-1 text-xs"
                        title="Xem hóa đơn chi tiết"
                      >
                        <Receipt className="w-4 h-4 text-blue-400" />
                        <span className="hidden lg:inline text-slate-400 hover:text-white">
                          Chi tiết
                        </span>
                      </button>
                      {order.status === "SUCCESS" && (
                        <button
                          onClick={() => onRefund(order)}
                          className="p-1.5 bg-slate-800 hover:bg-rose-950/50 text-rose-500 rounded-lg transition-colors"
                          title="Hoàn tiền đơn hàng"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
