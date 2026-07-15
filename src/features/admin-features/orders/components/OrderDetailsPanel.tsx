// src/features/admin-features/orders/components/OrderDetailsPanel.tsx
import { useState } from "react";
import { X, Clipboard, CheckCircle, RotateCcw } from "lucide-react";
import type { Order } from "../../../../types/orders.types";

interface OrderDetailsPanelProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onRefundAction: (orderId: string, notes: string) => void;
}

export function OrderDetailsPanel({
  order,
  isOpen,
  onClose,
  onRefundAction,
}: OrderDetailsPanelProps) {
  if (!isOpen || !order) return null;

  return (
    <PanelContent
      order={order}
      onClose={onClose}
      onRefundAction={onRefundAction}
    />
  );
}

interface PanelContentProps {
  order: Order;
  onClose: () => void;
  onRefundAction: (orderId: string, notes: string) => void;
}

function PanelContent({ order, onClose, onRefundAction }: PanelContentProps) {
  const [adminNotes, setAdminNotes] = useState(order.notes || "");
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const handleCopy = (text: string, indexKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(indexKey);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleRefundSubmit = () => {
    if (
      window.confirm(
        `Xác nhận hoàn lại tiền (${order.totalAmount.toLocaleString("vi-VN")}đ) cho đơn hàng ${order.id}?`,
      )
    ) {
      onRefundAction(
        order.id,
        adminNotes || "Hoàn tiền theo yêu cầu khách hàng/lỗi tài khoản",
      );
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-xl bg-[#1e293b] border-l border-slate-800 shadow-2xl z-50 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#1e293b] border-b border-slate-800 p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-white text-lg font-bold">
              Chi tiết Đơn hàng #{order.id}
            </h2>
            <p className="text-slate-400 text-xs mt-0.5">
              Ngày tạo: {order.createdAt}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1.5 hover:bg-slate-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Thông tin khách hàng & hóa đơn */}
          <div className="grid grid-cols-2 gap-4 bg-slate-900/30 p-4 rounded-xl border border-slate-800/80 text-sm">
            <div>
              <span className="text-slate-400 block text-xs">Khách hàng</span>
              <span className="text-white font-semibold">
                {order.username} (ID: #{order.userId})
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-xs">
                Cổng thanh toán
              </span>
              <span className="text-white font-semibold">
                {order.paymentMethod}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-xs">
                Trạng thái hiện tại
              </span>
              {/* SỬ DỤNG CHECKCIRCLE TẠI ĐÂY KHI TRẠNG THÁI LÀ SUCCESS */}
              {order.status === "SUCCESS" ? (
                <span className="font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Đã hoàn thành
                </span>
              ) : order.status === "REFUNDED" ? (
                <span className="font-bold text-rose-400">✕ Đã hoàn tiền</span>
              ) : (
                <span className="font-bold text-amber-500">{order.status}</span>
              )}
            </div>
            <div>
              <span className="text-slate-400 block text-xs">
                Tổng số thanh toán
              </span>
              <span className="text-white font-bold font-mono">
                {order.totalAmount.toLocaleString("vi-VN")}đ
              </span>
            </div>
          </div>

          {/* Danh sách sản phẩm mua hàng */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider text-slate-300">
              Sản phẩm và Tài khoản bàn giao
            </h3>

            {order.items.map((item, itemIdx) => (
              <div
                key={item.productId}
                className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-white font-semibold text-sm">
                      {item.productName}
                    </h4>
                    <span className="text-slate-500 text-xs">
                      Mã sản phẩm: {item.productId}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-white font-semibold text-sm block">
                      {item.price.toLocaleString("vi-VN")}đ
                    </span>
                    <span className="text-slate-400 text-xs">
                      Số lượng: x{item.quantity}
                    </span>
                  </div>
                </div>

                {/* Tài khoản bàn giao thực tế */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800/60">
                  <span className="text-slate-400 text-xs font-semibold block">
                    Dữ liệu tài khoản đã gửi khách:
                  </span>
                  {item.accounts && item.accounts.length > 0 ? (
                    <div className="space-y-1">
                      {item.accounts.map((acc, accIdx) => {
                        const uniqueKey = `${itemIdx}-${accIdx}`;
                        const isCopied = copiedIndex === uniqueKey;
                        return (
                          <div
                            key={accIdx}
                            className="flex items-center justify-between bg-slate-950 px-3 py-1.5 rounded border border-slate-800 text-xs font-mono"
                          >
                            <span className="text-emerald-400 select-all">
                              {acc}
                            </span>
                            <button
                              onClick={() => handleCopy(acc, uniqueKey)}
                              className={`transition-colors flex items-center gap-1 ${
                                isCopied
                                  ? "text-emerald-400"
                                  : "text-slate-500 hover:text-white"
                              }`}
                              title="Sao chép tài khoản"
                            >
                              {/* SỬ DỤNG CHECKCIRCLE TẠI ĐÂY KHI COPY THÀNH CÔNG */}
                              {isCopied ? (
                                <>
                                  <CheckCircle className="w-3.5 h-3.5" />
                                  <span className="text-[10px] font-sans font-bold">
                                    Đã chép!
                                  </span>
                                </>
                              ) : (
                                <Clipboard className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-slate-500 italic text-xs">
                      Chưa nạp hoặc không dùng hệ thống tài khoản tự động
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Ghi chú quản trị */}
          <div className="space-y-2">
            <label className="text-slate-400 text-xs font-bold uppercase tracking-wider">
              Ghi chú quản lý nội bộ
            </label>
            <textarea
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 text-sm resize-none"
              placeholder="Ghi lý do hoàn tiền hoặc sự cố đơn hàng..."
            />
          </div>
        </div>

        {/* Action Buttons ở cuối */}
        {order.status === "SUCCESS" && (
          <div className="p-6 border-t border-slate-800 bg-[#1e293b] sticky bottom-0">
            <button
              onClick={handleRefundSubmit}
              className="w-full flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-lg font-bold text-sm transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Xác nhận hoàn tiền đơn hàng
            </button>
          </div>
        )}
      </div>
    </>
  );
}
