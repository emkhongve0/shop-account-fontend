// admin-features/transactions/components/TransactionDetailsPanel.tsx
import { useState } from "react";
import { X, Check, XCircle } from "lucide-react";
import type { Transaction } from "../../../../types/transactions.types";

interface TransactionDetailsPanelProps {
  transaction: Transaction | null;
  isOpen: boolean;
  onClose: () => void;
  onApprove: (id: string, notes: string) => void;
  onReject: (id: string, notes: string) => void;
}

export function TransactionDetailsPanel({
  transaction,
  isOpen,
  onClose,
  onApprove,
  onReject,
}: TransactionDetailsPanelProps) {
  if (!isOpen || !transaction) return null;

  return (
    <PanelContent
      transaction={transaction}
      onClose={onClose}
      onApprove={onApprove}
      onReject={onReject}
    />
  );
}

interface PanelContentProps {
  transaction: Transaction;
  onClose: () => void;
  onApprove: (id: string, notes: string) => void;
  onReject: (id: string, notes: string) => void;
}

function PanelContent({
  transaction,
  onClose,
  onApprove,
  onReject,
}: PanelContentProps) {
  const [adminNotes, setAdminNotes] = useState(transaction.notes || "");

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-[#1e293b] border-l border-slate-800 shadow-2xl z-50 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#1e293b] border-b border-slate-800 p-6 flex items-center justify-between z-10">
          <h2 className="text-white text-lg font-semibold">
            Chi tiết Giao dịch #{transaction.id}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1.5 hover:bg-slate-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Trạng thái và số tiền */}
          <div className="bg-slate-900/30 p-5 rounded-xl border border-slate-800 text-center">
            <span className="text-slate-400 text-xs block uppercase tracking-wider font-semibold">
              Tổng số tiền giao dịch
            </span>
            <span
              className={`text-3xl font-extrabold block mt-2 font-mono ${
                transaction.type === "DEPOSIT" || transaction.type === "REFUND"
                  ? "text-emerald-400"
                  : "text-rose-400"
              }`}
            >
              {transaction.type === "DEPOSIT" || transaction.type === "REFUND"
                ? "+"
                : "-"}
              {transaction.amount.toLocaleString("vi-VN")}đ
            </span>
          </div>

          {/* Chi tiết người dùng và thông tin thanh toán */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-semibold border-b border-slate-800 pb-2">
              Thông tin thanh toán
            </h3>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-slate-400 block">Khách hàng:</span>
                <span className="text-white font-semibold">
                  {transaction.username} (ID: #{transaction.userId})
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Kênh thanh toán:</span>
                <span className="text-white font-semibold">
                  {transaction.paymentMethod}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Loại giao dịch:</span>
                <span className="text-white font-semibold">
                  {transaction.type === "DEPOSIT"
                    ? "Nạp tiền vào ví"
                    : transaction.type === "PAYMENT"
                      ? "Thanh toán mua hàng"
                      : "Hoàn tiền"}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Thời gian tạo:</span>
                <span className="text-white font-mono text-xs">
                  {transaction.createdAt}
                </span>
              </div>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-800/80 mt-2">
              <span className="text-slate-400 text-xs block mb-1">
                Nội dung chuyển khoản / Mã tham chiếu
              </span>
              <span className="text-white font-mono font-bold text-sm block tracking-wide">
                {transaction.referenceCode}
              </span>
            </div>
          </div>

          {/* Cấu hình ghi chú nội bộ */}
          <div className="space-y-2">
            <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
              Ghi chú của quản trị viên
            </label>
            <textarea
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 text-sm resize-none"
              placeholder="Ghi chú lý do từ chối hoặc xác minh chuyển khoản..."
            />
          </div>

          {/* Thông tin thêm nếu đã được xử lý */}
          {transaction.status !== "PENDING" && (
            <div className="p-4 rounded-lg border border-slate-800/50 bg-slate-900/10">
              <span className="text-slate-400 text-xs block">
                Trạng thái hiện tại:
              </span>
              <span
                className={`text-sm font-semibold uppercase ${
                  transaction.status === "SUCCESS"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {transaction.status === "SUCCESS"
                  ? "✓ Thành công"
                  : "✕ Từ chối/Thất bại"}
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons cho giao dịch chờ duyệt */}
        {transaction.status === "PENDING" && (
          <div className="flex items-center gap-3 p-6 border-t border-slate-800 bg-[#1e293b] sticky bottom-0">
            <button
              onClick={() => {
                onApprove(transaction.id, adminNotes);
                onClose();
              }}
              className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors"
            >
              <Check className="w-4 h-4" />
              Duyệt Nạp Tiền
            </button>
            <button
              onClick={() => {
                onReject(transaction.id, adminNotes);
                onClose();
              }}
              className="flex-1 flex items-center justify-center gap-2 bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white border border-red-500/30 px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors"
            >
              <XCircle className="w-4 h-4" />
              Từ Chối duyệt
            </button>
          </div>
        )}
      </div>
    </>
  );
}
