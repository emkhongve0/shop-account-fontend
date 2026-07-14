import { CheckCircle2, ShoppingBag, Wallet } from "lucide-react";
import InfoRow from "./InfoRow";

interface SuccessPanelProps {
  amount: number;
  orderId: string;
  newBalance: number; // Thêm prop này để truyền số dư thật từ Backend sang
  onContinue: () => void;
  onWallet: () => void;
}

export default function SuccessPanel({
  amount,
  orderId,
  newBalance,
  onContinue,
  onWallet,
}: SuccessPanelProps) {
  return (
    <div className="flex flex-col items-center text-center py-10 px-6 gap-4">
      <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
        <CheckCircle2 size={40} className="text-emerald-500" />
      </div>
      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          Nạp Tiền Thành Công
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Số dư tài khoản của bạn đã được cập nhật tự động.
        </p>
      </div>
      <div className="w-full bg-slate-50 rounded-xl p-4 space-y-2 text-left">
        <InfoRow
          label="Số tiền đã nạp"
          value={`đ ${amount.toLocaleString("vi-VN")}`}
          mono
        />
        <InfoRow label="Mã giao dịch" value={orderId} mono />
        <InfoRow
          label="Số dư ví hiện tại"
          value={`đ ${newBalance.toLocaleString("vi-VN")}`} // Render số dư thật từ DB
          mono
        />
      </div>
      <div className="flex gap-3 w-full">
        <button
          onClick={onContinue}
          className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition flex items-center justify-center gap-2"
        >
          <ShoppingBag size={15} /> Tiếp tục mua sắm
        </button>
        <button
          onClick={onWallet}
          className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition flex items-center justify-center gap-2"
        >
          <Wallet size={15} /> Xem ví điện tử
        </button>
      </div>
    </div>
  );
}
