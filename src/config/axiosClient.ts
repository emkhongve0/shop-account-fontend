import axios, { AxiosError } from "axios";
// Sử dụng 'import type' để sửa triệt để lỗi verbatimModuleSyntax
import type { InternalAxiosRequestConfig } from "axios";

// Định nghĩa cấu hình mở rộng cho Request (giữ lại any theo nhu cầu)
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

// Cấu trúc hàng đợi giải quyết bất đồng bộ đồng thời cho nhiều API
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (token) {
      prom.resolve(token);
    } else {
      prom.reject(error);
    }
  });
  failedQueue = [];
};

let onAuthFailure: (() => void) | null = null;
export const setAuthFailureListener = (callback: () => void) => {
  onAuthFailure = callback;
};

const axiosClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/v1`,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// Chèn Access Token vào đầu mỗi Request trước khi gửi lên Backend
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Xử lý dữ liệu trả về và tự động đổi token ngầm khi Access Token (1 phút) hết hạn
axiosClient.interceptors.response.use(
  (response) => {
    // Trả trực tiếp cục JSON payload (success, data, message) của Backend ra tầng Service/Component
    return response.data;
  },
  async (error: AxiosError<any>) => {
    // Chấp nhận 'any' ở đây sau khi đã tắt rule ESLint
    const originalRequest = error.config as CustomAxiosRequestConfig;

    // Nếu không có response từ máy chủ (mất mạng, server sập)
    if (!error.response) {
      return Promise.reject(
        new Error("Không thể kết nối tới máy chủ Backend!"),
      );
    }

    // BƯỚC 1: BẮT LỖI 401 VÀ TỰ ĐỘNG REFRESH TOKEN NGẦM
    if (
      error.response.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/refresh-token")
    ) {
      // Nếu đang có một API khác đi đổi token rồi, các API chạy song song (như /me, /notifications) sẽ xếp hàng đợi
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              resolve(axiosClient(originalRequest));
            },
            reject: (err: any) => {
              reject(err);
            },
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true; // Đánh dấu trạng thái đang xử lý đổi token độc quyền

      try {
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) throw new Error("No refresh token found");

        // Gọi API bằng thực thể axios gốc để lấy token mới từ Backend
        const res = await axios.post(
          `${axiosClient.defaults.baseURL}/auth/refresh-token`,
          {
            refreshToken,
          },
        );

        // Đọc token mới dựa trên cấu trúc trả về của hàm refreshTokenHandler
        const newAccessToken = res.data?.data?.accessToken;

        if (newAccessToken) {
          localStorage.setItem("accessToken", newAccessToken);

          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          }

          // Kích hoạt lại toàn bộ danh sách các API đang bị đóng băng chờ token
          processQueue(null, newAccessToken);
          isRefreshing = false;

          // Chạy lại chính request lỗi ban đầu với token mới vừa đổi
          return axiosClient(originalRequest);
        } else {
          throw new Error("Cấu trúc phản hồi đổi token không hợp lệ");
        }
      } catch (refreshError) {
        // Nếu tiến trình đổi token thất bại (Refresh token cũng hết hạn 7 ngày)
        processQueue(refreshError, null);
        isRefreshing = false;

        // Tiến hành dọn dẹp và đá người dùng ra trang đăng nhập công khai
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");

        if (onAuthFailure) onAuthFailure();
        if (typeof window !== "undefined") window.location.href = "/dang-nhap";

        return Promise.reject(refreshError);
      }
    }

    // BƯỚC 2: XỬ LÝ CÁC ĐẦU LỖI KHÁC (400, 403, 429, 500)
    const errorMessage =
      error.response.data?.message || "Đã có lỗi xảy ra từ hệ thống.";
    return Promise.reject(new Error(errorMessage));
  },
);

export default axiosClient;
