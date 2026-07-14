import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  XCircle,
  AlertCircle,
  Loader2,
  ChevronRight,
  Info,
  Home,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

import Navbar from "../../components/home/Navbar";
import { Footer } from "../../components/home/Footer";
import CopyButton from "./components/CopyButton";
import InfoRow from "./components/InfoRow";
import EmptyHistory from "./components/EmptyHistory";
import QRCodeDisplay from "./components/QRCodeDisplay";

import {
  createDepositOrderAPI,
  getDepositHistoryAPI,
  type DepositData,
  type BackendDepositHistoryItem,
} from "../deposit/services/depositService";

export default function DepositPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  const [depositData, setDepositData] = useState<DepositData | null>(null);
  const [historyData, setHistoryData] = useState<BackendDepositHistoryItem[]>(
    [],
  );

  const handleNavigate = (targetPath: string) => {
    navigate(targetPath);
  };

  // Hàm tải lại lịch sử nạp tiền
  const fetchDepositHistory = useCallback(async () => {
    setIsLoadingHistory(true);
    const data = await getDepositHistoryAPI();
    if (data) {
      setHistoryData(data);
    }
    setIsLoadingHistory(false);
  }, []);

  // Tải cấu hình cổng nạp định danh
  const loadDepositConfig = useCallback(async () => {
    setIsLoading(true);
    const result = await createDepositOrderAPI();
    if (result) {
      setDepositData(result.depositData);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    let isMounted = true;
    const initPageData = async () => {
      if (isMounted) {
        await loadDepositConfig();
        await fetchDepositHistory();
      }
    };
    initPageData();
    return () => {
      isMounted = false;
    };
  }, [loadDepositConfig, fetchDepositHistory]);

  const renderStatusBadge = (status: string) => {
    if (status === "SUCCESS") {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 size={12} /> Thành công
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
        <XCircle size={12} /> Thất bại
      </span>
    );
  };

  return (
    <div
      className="min-h-screen bg-background flex flex-col justify-between"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div>
        <Navbar onNavigate={handleNavigate} />

        <div className="bg-slate-50 border-b border-border py-3">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-1 text-xs text-slate-400">
            <Home size={12} />
            <ChevronRight size={10} />
            <span>Ví điện tử</span>
            <ChevronRight size={10} />
            <span className="text-[#2563eb] font-medium">
              Nạp tiền QR định danh
            </span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">
                Nạp Tiền Tài Khoản
              </h1>
              <p className="text-sm text-slate-500 mt-1 max-w-xl">
                Hệ thống sử dụng công nghệ quét mã VietQR định danh trọn đời.
                Bạn có thể nạp tiền bất kỳ lúc nào, hệ thống sẽ tự động duyệt
                hóa đơn.
              </p>
            </div>
            {/* Nút bấm để người dùng chủ động cập nhật lịch sử nhanh */}
            <button
              onClick={fetchDepositHistory}
              disabled={isLoadingHistory}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-medium shadow-sm transition disabled:opacity-60"
            >
              <RefreshCw
                size={14}
                className={isLoadingHistory ? "animate-spin" : ""}
              />
              Làm mới lịch sử
            </button>
          </div>

          <div className="flex flex-col-reverse md:flex-row gap-5 items-start">
            {/* CỘT TRÁI - THÔNG TIN CHUYỂN KHOẢN */}
            <div className="w-full md:w-[40%] flex flex-col gap-4">
              <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <Info size={15} className="text-[#2563eb]" />
                  <h2 className="text-sm font-semibold text-slate-700">
                    Thông Tin Chuyển Khoản
                  </h2>
                </div>
                <div className="px-5 py-1">
                  {isLoading || !depositData ? (
                    <div className="py-4 space-y-4">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div
                          key={i}
                          className="bg-slate-200 rounded-lg h-4 w-full animate-pulse"
                        />
                      ))}
                    </div>
                  ) : (
                    <>
                      <InfoRow
                        label="Ngân Hàng Đối Tác"
                        value={depositData.bank}
                      />
                      <InfoRow
                        label="Tên Tài Khoản Hưởng"
                        value={depositData.accountName}
                      />
                      <InfoRow
                        label="Số Tài Khoản"
                        value={depositData.accountNumber}
                        mono
                        action={
                          <CopyButton
                            value={depositData.accountNumber}
                            label="Copy"
                          />
                        }
                      />
                      <InfoRow
                        label="Nội Dung Giao Dịch"
                        value={depositData.referenceCode}
                        mono
                        action={
                          <CopyButton
                            value={depositData.referenceCode}
                            label="Copy"
                          />
                        }
                      />
                      <div className="flex items-center justify-between py-3">
                        <span className="text-sm text-slate-500 w-36">
                          Thời hạn mã QR
                        </span>
                        <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                          Vô thời hạn
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4">
                <div className="flex items-start gap-2 mb-3">
                  <AlertCircle
                    size={15}
                    className="text-[#2563eb] mt-0.5 shrink-0"
                  />
                  <p className="text-xs font-semibold text-[#2563eb]">
                    Lưu Ý Quan Trọng
                  </p>
                </div>
                <ul className="space-y-2">
                  {[
                    "Nội dung chuyển khoản bắt buộc phải giữ nguyên mã định danh (Reference Code). TUYỆT ĐỐI KHÔNG TỰ Ý SỬA CHỮA.",
                    "Chọn hình thức CHUYỂN TIỀN NHANH 24/7 để tiền vào tài khoản ngay lập tức.",
                    "Hệ thống tự động duyệt tiền từ 10 giây đến 1 phút. Sau khi chuyển khoản xong, vui lòng bấm nút 'Làm mới lịch sử' để kiểm tra số dư.",
                  ].map((note, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-blue-700"
                    >
                      <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CỘT PHẢI - QUÉT MÃ QR */}
            <div className="w-full md:w-[60%] flex flex-col gap-4">
              <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-700">
                      Quét Mã Để Thanh Toán
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      VietQR kết nối hệ thống ngân hàng
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center px-6 py-12 gap-6">
                  {isLoading || !depositData ? (
                    <div className="bg-slate-200 rounded-xl w-[260px] h-[260px] animate-pulse" />
                  ) : (
                    <QRCodeDisplay value={depositData.qrCodeUrl} size={260} />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* LỊCH SỬ NẠP TIỀN */}
          <div className="mt-8">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
                  Lịch sử nạp thành công
                </h2>
              </div>

              {isLoadingHistory ? (
                <div className="p-8 flex items-center justify-center gap-2 text-slate-400 text-sm">
                  <Loader2 size={16} className="animate-spin" /> Đang tải lịch
                  sử giao dịch...
                </div>
              ) : historyData.length === 0 ? (
                <EmptyHistory />
              ) : (
                <>
                  {/* Bảng cho Desktop (ẩn trên mobile) */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                          <th className="px-6 py-4">Mã đơn</th>
                          <th className="px-6 py-4">Phương thức</th>
                          <th className="px-6 py-4">Số tiền nạp</th>
                          <th className="px-6 py-4">Số dư trước</th>
                          <th className="px-6 py-4">Số dư sau</th>
                          <th className="px-6 py-4">Nội dung</th>
                          <th className="px-6 py-4">Thời gian</th>
                          <th className="px-6 py-4 text-right">Trạng thái</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
                        {historyData.map((tx) => (
                          <tr
                            key={tx.id}
                            className="hover:bg-slate-50/80 transition-colors"
                          >
                            <td className="px-6 py-4 font-mono text-xs font-semibold text-slate-700">
                              #{tx.id}
                            </td>
                            <td className="px-6 py-4 text-xs font-medium text-slate-500">
                              {tx.method}
                            </td>
                            <td className="px-6 py-4 font-mono font-bold text-emerald-600">
                              +{tx.amount.toLocaleString("vi-VN")} đ
                            </td>
                            <td className="px-6 py-4 font-mono text-slate-500 text-xs">
                              {tx.balanceBefore?.toLocaleString("vi-VN") ||
                                "---"}{" "}
                              đ
                            </td>
                            <td className="px-6 py-4 font-mono text-slate-700 font-semibold text-xs">
                              {tx.balanceAfter?.toLocaleString("vi-VN") ||
                                "---"}{" "}
                              đ
                            </td>
                            <td className="px-6 py-4 text-xs text-slate-500 truncate max-w-[150px]">
                              {tx.description || "Nạp tiền tự động"}
                            </td>
                            <td className="px-6 py-4 text-xs text-slate-400">
                              {new Date(tx.createdAt).toLocaleString("vi-VN")}
                            </td>
                            <td className="px-6 py-4 text-right">
                              {renderStatusBadge(tx.status)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Danh sách thẻ cho Mobile (ẩn trên desktop) */}
                  <div className="md:hidden divide-y divide-slate-100">
                    {historyData.map((tx) => (
                      <div key={tx.id} className="p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-xs font-bold text-slate-800">
                              #{tx.id}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {new Date(tx.createdAt).toLocaleString("vi-VN")}
                            </p>
                          </div>
                          {renderStatusBadge(tx.status)}
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">{tx.method}</span>
                          <span className="font-bold text-emerald-600">
                            +{tx.amount.toLocaleString("vi-VN")} đ
                          </span>
                        </div>
                        <div className="bg-slate-50 p-2 rounded text-[11px] text-slate-600 space-y-1">
                          <div className="flex justify-between">
                            <span>Số dư trước:</span>{" "}
                            <span className="font-mono">
                              {tx.balanceBefore?.toLocaleString("vi-VN")} đ
                            </span>
                          </div>
                          <div className="flex justify-between font-semibold">
                            <span>Số dư sau:</span>{" "}
                            <span className="font-mono">
                              {tx.balanceAfter?.toLocaleString("vi-VN")} đ
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
