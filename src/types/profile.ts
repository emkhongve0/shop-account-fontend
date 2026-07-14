// Định nghĩa cấu trúc chuẩn của mọi phản hồi từ Backend
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

// 1. Kiểu dữ liệu Profile Người dùng (Khớp ProfileService.getProfile)
export interface UserProfileData {
  id: number;
  displayName: string;
  email: string;
  status: string;
  balance: number;
  createdAt: string;
}

// 2. Kiểu dữ liệu Lịch sử giao dịch ví (Khớp getDepositHistory)
export interface DepositHistoryData {
  id: number;
  amount: number;
  method: string;
  status: string;
  description: string | null;
  createdAt: string;
}

// 3. Kiểu dữ liệu Đơn hàng tài khoản (Khớp getPurchaseHistory)
export interface PurchaseHistoryData {
  id: number;
  orderCode: string | null;
  totalAmount: number;
  totalQuantity: number;
  status: string;
  createdAt: string;
}

// 4. Kiểu dữ liệu Log bảo mật hệ thống (Khớp getLoginHistory)
export interface SecurityLogData {
  id: number;
  action: string;
  ip: string;
  userAgent: string;
  device: string;
  createdAt: string;
}

// 5. Kiểu dữ liệu Phiên đăng nhập hoạt động (Khớp getActiveSessions)
export interface ActiveSessionData {
  id: number;
  ip: string;
  userAgent: string;
  device: string;
  lastActive: string;
}

// 6. Kiểu dữ liệu Hộp thư thông báo (Khớp getNotifications)
export interface NotificationData {
  id: number;
  title: string;
  content: string;
  isRead: boolean;
  isGlobal: boolean;
  createdAt: string;
}

// Định nghĩa kiểu dữ liệu cho API cập nhật thông tin cá nhân
export interface UpdateProfileInput {
  displayName: string;
}

/**
 * Input gửi lên API để đổi mật khẩu.
 * @field oldPassword - Mật khẩu cũ của người dùng.
 * @field newPassword - Mật khẩu mới mong muốn.
 * @field confirmPassword - Phải trùng khớp với newPassword.
 */
export interface ChangePasswordInput {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

/**
 * Cấu trúc phản hồi từ API danh sách thông báo.
 * @field notifications - Mảng chứa danh sách các thông báo của người dùng.
 * @field pagination - Thông tin phân trang (trang hiện tại, tổng số, limit...).
 */
export interface NotificationResponse {
  notifications: NotificationData[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
