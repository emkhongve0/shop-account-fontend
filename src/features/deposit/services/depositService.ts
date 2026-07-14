// src/features/deposit/services/depositService.ts

 // Giữ lại nếu còn dùng cho các module khác
export const API_BASE_URL = "http://127.0.0.1:3000/api/v1/deposits";

export interface DepositData {
  bank: string;
  accountName: string;
  accountNumber: string;
  amount: number;
  referenceCode: string;
  depositId: string;
  qrCodeUrl: string;
  expiredAt: string;
}

// 1. Hàm tạo lệnh nạp tiền thực tế từ API Backend
export async function createDepositOrderAPI(): Promise<{
  depositData: DepositData;
  timerDuration: number;
} | null> {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await fetch(`${API_BASE_URL}/request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        method: "CIMB",
        amount: 250000,
      }),
    });

    const resData = await response.json();
    if (resData.success && resData.data) {
      const backend = resData.data;

      const depositData: DepositData = {
        bank: "CIMB Việt Nam",
        accountName: backend.manualPaymentInfo.accountName,
        accountNumber: backend.manualPaymentInfo.accountNumber,
        amount: backend.manualPaymentInfo.amount || 250000,
        referenceCode: backend.reference,
        depositId: String(backend.depositId),
        qrCodeUrl: backend.qrCodeUrl,
        expiredAt: backend.expiredAt,
      };

      const diffInSeconds = Math.max(
        0,
        Math.floor((new Date(backend.expiredAt).getTime() - Date.now()) / 1000),
      );
      const timerDuration = diffInSeconds > 0 ? diffInSeconds : 600;

      return { depositData, timerDuration };
    }
    return null;
  } catch (error) {
    console.error("Lỗi khi tạo lệnh nạp tiền thực tế:", error);
    return null;
  }
}

export interface BackendDepositHistoryItem {
  id: number;
  amount: number;
  method: string;
  status: "SUCCESS" | "PENDING" | "FAILED" | string;
  description: string | null;
  createdAt: string;
  balanceBefore?: number;
  balanceAfter?: number;
}

// 2. Hàm lấy lịch sử nạp tiền
export async function getDepositHistoryAPI(): Promise<
  BackendDepositHistoryItem[] | null
> {
  try {
    const token = localStorage.getItem("accessToken");
    const response = await fetch(
      "http://127.0.0.1:3000/api/v1/profile/deposit-history",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const resData = await response.json();
    if (resData.success && resData.data) {
      return resData.data as BackendDepositHistoryItem[];
    }
    return null;
  } catch (error) {
    console.error("Lỗi khi lấy lịch sử nạp tiền:", error);
    return null;
  }
}
