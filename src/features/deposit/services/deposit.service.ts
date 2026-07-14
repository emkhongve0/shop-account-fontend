import type { PaymentStatus } from "../types";

const API_BASE_URL = "http://127.0.0.1:3000/api/v1/deposits";
const STORAGE_KEY = "current_active_deposit";

// ĐỊNH NGHĨA KIỂU DỮ LIỆU RÕ RÀNG THAY CHO ANY
export interface DepositData {
  id: number;
  depositId?: string;
  depositCode: string;
  amount: number;
  bankName: string;
  accountName: string;
  accountNumber: string;
  qrCodeUrl: string;
  createdAtTimestamp: number;
}

export const FrontendDepositService = {
  /**
   * Khôi phục đơn nạp tiền cũ từ localStorage nếu chưa quá 10 phút
   */
  getValidSavedDeposit(): {
    depositData: DepositData;
    remainingSeconds: number;
  } | null {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;

    try {
      const parsedData: DepositData = JSON.parse(saved);
      const now = Date.now();
      const timeElapsed = now - parsedData.createdAtTimestamp;
      const remainingSeconds = Math.floor((600000 - timeElapsed) / 1000); // 10 phút = 600,000ms

      if (remainingSeconds > 0) {
        return {
          depositData: parsedData,
          remainingSeconds,
        };
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch{
      localStorage.removeItem(STORAGE_KEY);
    }
    return null;
  },

  /**
   * Gọi API Backend tạo đơn nạp tiền mới và lưu vào localStorage
   */
  async createNewDeposit(amount: number): Promise<DepositData> {
    const token = localStorage.getItem("accessToken");
    const response = await fetch(`${API_BASE_URL}/request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ amount }),
    });

    const resData = await response.json();
    if (!resData.success) {
      throw new Error(resData.message || "Không thể tạo hóa đơn nạp tiền.");
    }

    // Bọc thêm mốc thời gian tạo đơn để tính toán khi F5
    const newDepositObject: DepositData = {
      ...resData.data,
      createdAtTimestamp: Date.now(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newDepositObject));
    return newDepositObject;
  },

  /**
   * Khởi tạo cổng kết nối WebSocket real-time lắng nghe biến động từ Webhook Backend
   */
  connectWebSocket(
    onSuccess: (amountReceived: number, newBalance: number) => void,
    onError?: (err: Event) => void, // Thay any bằng Event chuẩn của trình duyệt
  ): WebSocket {
    const currentUserId = localStorage.getItem("userId") || "1";
    const ws = new WebSocket(
      `ws://127.0.0.1:3000/ws/deposit?userId=${currentUserId}`,
    );

    ws.onmessage = (event: MessageEvent) => {
      // Định nghĩa kiểu MessageEvent cho tham số event
      try {
        const message = JSON.parse(event.data);
        if (message.event === "DEPOSIT_SUCCESS") {
          localStorage.removeItem(STORAGE_KEY);
          onSuccess(message.data.amountReceived, message.data.newBalance);
          ws.close();
        }
      } catch (error) {
        console.error("Lỗi phân rã gói tin WebSocket:", error);
      }
    };

    if (onError) {
      ws.onerror = (err: Event) => onError(err);
    }

    return ws;
  },

  /**
   * Xóa đơn nạp hiện tại khỏi bộ nhớ máy (khi hết hạn hoặc tạo lại)
   */
  clearSavedDeposit(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};
