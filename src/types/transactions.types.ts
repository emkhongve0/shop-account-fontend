// admin-features/transactions/types.ts
export interface Transaction {
  id: string; // Mã giao dịch dạng chuỗi (Ví dụ: TX9928172)
  userId: number; // ID người dùng thực hiện giao dịch
  username: string; // Tên tài khoản người dùng
  amount: number; // Số tiền giao dịch (VNĐ)
  type: "DEPOSIT" | "WITHDRAW" | "PAYMENT" | "REFUND"; // Nạp tiền | Rút tiền | Thanh toán | Hoàn tiền
  paymentMethod: string; // Ngân hàng (MBBank, Vietcombank...), Ví (MoMo), Thẻ cào...
  referenceCode: string; // Mã tham chiếu/Nội dung chuyển khoản (Ví dụ: NAP TIEN USER12)
  status: "PENDING" | "SUCCESS" | "FAILED" | "CANCELLED"; // Chờ xử lý | Thành công | Thất bại | Đã hủy
  createdAt: string; // Ngày tạo giao dịch
  updatedAt: string; // Ngày cập nhật cuối cùng
  notes?: string; // Ghi chú nội bộ của Admin
}

export interface TransactionFilterState {
  search: string;
  type: string;
  status: string;
  paymentMethod: string;
}
