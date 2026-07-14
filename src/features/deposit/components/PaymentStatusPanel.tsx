import { Clock, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { type PaymentStatus } from "../types";
import { cn } from "../types";

export default function PaymentStatusPanel({
  status,
}: {
  status: PaymentStatus;
}) {
  const states: Record<
    PaymentStatus,
    {
      icon: React.ReactNode;
      label: string;
      desc: string;
      color: string;
      bg: string;
    }
  > = {
    waiting: {
      icon: <Clock size={20} />,
      label: "Đang chờ thanh toán",
      desc: "Quét mã QR và hoàn tất chuyển khoản để tiếp tục.",
      color: "text-slate-500",
      bg: "bg-slate-50 border-slate-200",
    },
    checking: {
      icon: <Loader2 size={20} className="animate-spin" />,
      label: "Đang kiểm tra thanh toán",
      desc: "Chúng tôi đang xác minh giao dịch của bạn. Điều này thường mất vài giây.",
      color: "text-blue-600",
      bg: "bg-blue-50 border-blue-200",
    },
    received: {
      icon: <CheckCircle2 size={20} />,
      label: "Thanh toán đã nhận",
      desc: "Chuyển khoản đã xác nhận. Đang cập nhật số dư của bạn.",
      color: "text-emerald-600",
      bg: "bg-emerald-50 border-emerald-200",
    },
    success: {
      icon: <CheckCircle2 size={20} />,
      label: "Deposit Successful",
      desc: "Số dư ví của bạn đã được cập nhật thành công.",
      color: "text-emerald-600",
      bg: "bg-emerald-50 border-emerald-200",
    },
    expired: {
      icon: <XCircle size={20} />,
      label: "Hết hạn",
      desc: "Mã QR này đã hết hạn. Vui lòng tạo mã mới.",
      color: "text-red-500",
      bg: "bg-red-50 border-red-200",
    },
  };
  const s = states[status];

  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl border",
        s.bg,
        s.color,
      )}
    >
      {s.icon}
      <div className="min-w-0">
        <p className="text-sm font-semibold">{s.label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{s.desc}</p>
      </div>
    </div>
  );
}
