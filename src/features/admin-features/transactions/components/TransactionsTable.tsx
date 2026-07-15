// admin-features/transactions/components/TransactionsTable.tsx
import { Eye, Check, XCircle } from "lucide-react";
import type { Transaction } from "../../../../types/transactions.types";

interface TransactionsTableProps {
  transactions: Transaction[];
  onViewDetails: (transaction: Transaction) => void;
  onApprove: (transaction: Transaction) => void;
  onReject: (transaction: Transaction) => void;
}

export function TransactionsTable({
  transactions,
  onViewDetails,
  onApprove,
  onReject,
}: TransactionsTableProps) {
  const getTypeBadge = (type: Transaction["type"]) => {
    switch (type) {
      case "DEPOSIT":
        return (
          <span className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded text-xs font-semibold">
            Nạp tiền
          </span>
        );
      case "PAYMENT":
        return (
          <span className="text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded text-xs font-semibold">
            Thanh toán
          </span>
        );
      case "REFUND":
        return (
          <span className="text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded text-xs font-semibold">
            Hoàn tiền
          </span>
        );
      case "WITHDRAW":
        return (
          <span className="text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded text-xs font-semibold">
            Rút tiền
          </span>
        );
      default:
        return (
          <span className="text-slate-400 bg-slate-500/10 px-2 py-0.5 rounded text-xs">
            Giao dịch
          </span>
        );
    }
  };

  const getStatusBadge = (status: Transaction["status"]) => {
    switch (status) {
      case "SUCCESS":
        return (
          <span className="text-green-500 bg-green-500/10 px-2.5 py-1 rounded-full text-xs font-medium">
            Thành công
          </span>
        );
      case "PENDING":
        return (
          <span className="text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full text-xs font-medium animate-pulse">
            Chờ duyệt
          </span>
        );
      case "FAILED":
        return (
          <span className="text-red-500 bg-red-500/10 px-2.5 py-1 rounded-full text-xs font-medium">
            Thất bại
          </span>
        );
      case "CANCELLED":
        return (
          <span className="text-slate-400 bg-slate-500/10 px-2.5 py-1 rounded-full text-xs font-medium">
            Đã hủy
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
                Mã GD
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Khách hàng
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Số tiền
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Loại
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Kênh thanh toán
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Nội dung / Tham chiếu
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
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-4 px-6 text-white font-mono text-sm font-semibold">
                  {tx.id}
                </td>
                <td className="py-4 px-4">
                  <div className="flex flex-col">
                    <span className="text-white font-medium text-sm">
                      {tx.username}
                    </span>
                    <span className="text-slate-500 text-xs">
                      ID: #{tx.userId}
                    </span>
                  </div>
                </td>
                <td
                  className={`py-4 px-4 font-mono font-bold text-sm ${
                    tx.type === "DEPOSIT" || tx.type === "REFUND"
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {tx.type === "DEPOSIT" || tx.type === "REFUND" ? "+" : "-"}
                  {tx.amount.toLocaleString("vi-VN")}đ
                </td>
                <td className="py-4 px-4">{getTypeBadge(tx.type)}</td>
                <td className="py-4 px-4 text-slate-300 text-sm">
                  {tx.paymentMethod}
                </td>
                <td
                  className="py-4 px-4 text-slate-400 text-xs font-mono max-w-xs truncate"
                  title={tx.referenceCode}
                >
                  {tx.referenceCode}
                </td>
                <td className="py-4 px-4 text-slate-400 text-xs font-mono">
                  {tx.createdAt}
                </td>
                <td className="py-4 px-4">{getStatusBadge(tx.status)}</td>
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onViewDetails(tx)}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors"
                      title="Xem chi tiết"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {tx.status === "PENDING" && (
                      <>
                        <button
                          onClick={() => onApprove(tx)}
                          className="p-1.5 bg-emerald-950 hover:bg-emerald-900 text-emerald-400 rounded-lg transition-colors"
                          title="Duyệt giao dịch"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onReject(tx)}
                          className="p-1.5 bg-red-950 hover:bg-red-900 text-red-500 rounded-lg transition-colors"
                          title="Từ chối"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </>
                    )}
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
