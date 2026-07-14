import { useState, useEffect } from "react";
import { profileService } from "../../profile/services/profileService";
import type {
  DepositHistoryData,
  PurchaseHistoryData,
} from "../../../types/profile";

export default function TabBilling() {
  const [deposits, setDeposits] = useState<DepositHistoryData[]>([]);
  const [purchases, setPurchases] = useState<PurchaseHistoryData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchBillingData = async () => {
      try {
        const [depRes, purRes] = await Promise.all([
          profileService.getDepositHistory(),
          profileService.getPurchaseHistory(),
        ]);

        if (isMounted) {
          if (depRes.success) setDeposits(depRes.data);
          if (purRes.success) setPurchases(purRes.data);
        }
      } catch (err: unknown) {
        console.error(
          err instanceof Error ? err.message : "Lỗi tải lịch sử giao dịch",
        );
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBillingData();
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading)
    return (
      <div className="text-center py-12 text-xs font-medium text-slate-400 italic animate-pulse">
        ⏳ Đang tải lịch sử giao dịch...
      </div>
    );

  return (
    <div className="space-y-8 animate-[fadeIn_0.15s_ease]">
      {/* 1. BẢNG LỊCH SỬ MUA HÀNG */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          📦 Lịch sử đơn mua tài khoản
        </h3>
        <div className="overflow-x-auto border border-slate-100 rounded-xl shadow-sm">
          <table className="w-full text-left text-xs text-slate-600 border-collapse min-w-[500px]">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-100">
              <tr>
                <th className="p-3">Mã đơn</th>
                <th className="p-3">Số lượng</th>
                <th className="p-3">Tổng tiền</th>
                <th className="p-3">Trạng thái</th>
                <th className="p-3">Ngày mua</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {purchases.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-6 text-center text-slate-400 font-medium"
                  >
                    Bạn chưa thực hiện giao dịch mua đơn hàng nào.
                  </td>
                </tr>
              ) : (
                purchases.map((p: PurchaseHistoryData) => (
                  <tr
                    key={p.id}
                    className="hover:bg-slate-50/40 transition-colors"
                  >
                    <td className="p-3 font-bold text-blue-600">
                      {p.orderCode || `ORD-${p.id}`}
                    </td>
                    <td className="p-3 font-medium">{p.totalQuantity || 1}</td>
                    <td className="p-3 font-semibold text-slate-700">
                      {p.totalAmount?.toLocaleString("vi-VN")}đ
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          p.status === "COMPLETED"
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            : "bg-amber-50 text-amber-600 border border-amber-100"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400 font-medium">
                      {new Date(p.createdAt).toLocaleDateString("vi-VN")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. BẢNG LỊCH SỬ NẠP TIỀN */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          💳 Lịch sử nạp tiền vào ví
        </h3>
        <div className="overflow-x-auto border border-slate-100 rounded-xl shadow-sm">
          <table className="w-full text-left text-xs text-slate-600 border-collapse min-w-[650px]">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-100">
              <tr>
                <th className="p-3">Mã nạp</th>
                <th className="p-3">Phương thức</th>
                <th className="p-3">Số tiền nạp</th>
                <th className="p-3">Số dư trước</th>
                <th className="p-3">Số dư sau</th>
                <th className="p-3">Trạng thái</th>
                <th className="p-3">Thời gian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {deposits.length === 0 ? (
                <tr>
                  <td
                    colSpan={
                      7
                    } /* 🌟 Tăng từ 5 lên 7 để khớp với số lượng cột mới */
                    className="p-6 text-center text-slate-400 font-medium"
                  >
                    Chưa ghi nhận dữ liệu nạp tiền lịch sử.
                  </td>
                </tr>
              ) : (
                deposits.map(
                  (
                    d: any /* 🌟 Sử dụng (d: any) tạm thời để tránh lỗi type nếu chưa kịp khai báo interface */,
                  ) => (
                    <tr
                      key={d.id}
                      className="hover:bg-slate-50/40 transition-colors"
                    >
                      <td className="p-3 font-semibold text-slate-400">
                        #{d.id}
                      </td>
                      <td className="p-3 font-bold text-slate-700">
                        {d.method}
                      </td>

                      {/* 🌟 Sửa định dạng số tiền nạp chuẩn VN */}
                      <td className="p-3 font-black text-emerald-600">
                        +{d.amount?.toLocaleString("vi-VN")} đ
                      </td>

                      {/* 🌟 Bổ sung cột Số dư trước */}
                      <td className="p-3 font-mono text-slate-500">
                        {d.balanceBefore
                          ? `${d.balanceBefore.toLocaleString("vi-VN")} đ`
                          : "---"}
                      </td>

                      {/* 🌟 Bổ sung cột Số dư sau */}
                      <td className="p-3 font-mono font-medium text-slate-700">
                        {d.balanceAfter
                          ? `${d.balanceAfter.toLocaleString("vi-VN")} đ`
                          : "---"}
                      </td>

                      <td className="p-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            d.status === "SUCCESS"
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : "bg-red-50 text-red-600 border border-red-100"
                          }`}
                        >
                          {d.status === "SUCCESS" ? "Thành công" : d.status}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400 font-medium">
                        {new Date(d.createdAt).toLocaleString("vi-VN")}
                      </td>
                    </tr>
                  ),
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
