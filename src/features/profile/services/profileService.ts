import axiosClient from "../../../config/axiosClient"; 
import type {
  ApiResponse,
  UserProfileData,
  DepositHistoryData,
  PurchaseHistoryData,
  SecurityLogData,
  ActiveSessionData,
  NotificationResponse,
} from "../../../types/profile";
import type {
  UpdateProfileInput,
  ChangePasswordInput,
} from "../../../types/profile";

export const profileService = {
  /**
   * 1. GET /me -> Lấy thông tin tài khoản và số dư ví hiện tại
   */
  getMyProfile: (): Promise<ApiResponse<UserProfileData>> => {
    return axiosClient.get("/profile/me");
  },

  /**
   * 2. PUT /me -> Cập nhật tên hiển thị hệ thống mới
   */
  updateProfile: (
    data: UpdateProfileInput,
  ): Promise<ApiResponse<UserProfileData>> => {
    return axiosClient.put("/profile/me", data);
  },

  /**
   * 3. POST /change-password -> Thực hiện đổi mật khẩu bảo mật
   */
  changePassword: (data: ChangePasswordInput): Promise<ApiResponse<null>> => {
    return axiosClient.post("/profile/change-password", data);
  },

  /**
   * 4. GET /security-log -> Lấy lịch sử 50 tác vụ bảo mật gần nhất
   */
  getSecurityLog: (): Promise<ApiResponse<SecurityLogData[]>> => {
    return axiosClient.get("/profile/security-log");
  },

  /**
   * 5. GET /sessions -> Lấy danh sách thiết bị đang duy trì kết nối
   */
  getActiveSessions: (): Promise<ApiResponse<ActiveSessionData[]>> => {
    return axiosClient.get("/profile/sessions");
  },

  /**
   * 6. GET /deposit-history -> Xem lịch sử nạp ví tiền công khai
   */
  getDepositHistory: (): Promise<ApiResponse<DepositHistoryData[]>> => {
    return axiosClient.get("/profile/deposit-history");
  },

  /**
   * 7. GET /purchase-history -> Xem lịch sử các đơn hàng tài khoản đã mua
   */
  getPurchaseHistory: (): Promise<ApiResponse<PurchaseHistoryData[]>> => {
    return axiosClient.get("/profile/purchase-history");
  },

  /**
   * 8. GET /notifications -> Lấy danh sách hộp thư thông báo
   */
  getNotifications: (): Promise<ApiResponse<NotificationResponse>> => {
    return axiosClient.get("/profile/notifications");
  },

  /**
   * 9. PATCH /notifications/:id/read -> Đánh dấu một thông báo cụ thể là đã đọc
   */
  markNotificationAsRead: (id: number): Promise<ApiResponse<null>> => {
    return axiosClient.patch(`/profile/notifications/${id}/read`);
  },

  /**
   * 10. PATCH /notifications/read-all -> Đánh dấu đọc toàn bộ danh sách thông báo tài khoản
   */
  markAllNotificationsAsRead: (): Promise<ApiResponse<null>> => {
    return axiosClient.patch("/profile/notifications/read-all");
  },
};
