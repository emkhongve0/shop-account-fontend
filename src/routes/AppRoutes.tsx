import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LoginPage from "../features/auth/LoginPage";
import RegisterPage from "../features/auth/RegisterPage";
import HomePage from "../pages/HomePage";
import DepositPage from "../features/deposit/DepositPage";
import ProfilePage from "../features/profile/ProfilePage";
import { ROUTES } from "../config/routes.config";

// 1. ĐỊNH NGHĨA FILE CẤU HÌNH ĐƯỜNG DẪN TẬP TRUNG (CENTRALIZED ROUTES)

export default function AppRoutes() {
  const navigate = useNavigate();

  /**
   * 2. HÀM ĐIỀU HƯỚNG MỚI TỐI ƯU
   * Vừa hỗ trợ các text thô kiểu cũ ("home", "profile"...) để tránh làm hỏng các Component cũ,
   * Vừa hỗ trợ truyền trực tiếp các đường dẫn chuẩn từ ROUTES (ROUTES.PROFILE, ROUTES.DEPOSIT...).
   */
  const handleNavigate = (page: string) => {
    // Nếu truyền vào text kiểu cũ, ta map nó sang đường dẫn chuẩn
    if (page === "home") return navigate(ROUTES.HOME);
    if (page === "login") return navigate(ROUTES.LOGIN);
    if (page === "register") return navigate(ROUTES.REGISTER);
    if (page === "profile") return navigate(ROUTES.PROFILE);
    if (page === "deposit") return navigate(ROUTES.DEPOSIT);

    // Nếu truyền thẳng đường dẫn chuẩn (ví dụ: ROUTES.PROFILE) thì chạy trực tiếp
    navigate(page);
  };

  return (
    <Routes>
      {/* Tự động điều hướng từ trang gốc về trang chủ hệ thống */}
      <Route path="/" element={<Navigate to={ROUTES.HOME} replace />} />

      {/* Áp dụng cấu hình quản lý ROUTES tập trung cho toàn bộ các Component */}
      <Route
        path={ROUTES.LOGIN}
        element={<LoginPage onNavigate={handleNavigate} />}
      />
      <Route
        path={ROUTES.REGISTER}
        element={<RegisterPage onNavigate={handleNavigate} />}
      />

      <Route
        path={ROUTES.HOME}
        element={<HomePage onNavigate={handleNavigate} />}
      />

      <Route path={ROUTES.PROFILE} element={<ProfilePage />} />

      <Route path={ROUTES.DEPOSIT} element={<DepositPage />} />

      {/* Các route phụ trợ khác */}
      <Route
        path={ROUTES.FORGOT_PASSWORD}
        element={
          <div className="p-8 text-center bg-white rounded-xl shadow-sm max-w-md mx-auto mt-20 font-sans">
            <p className="text-slate-600 font-medium">
              Tính năng đang cập nhật
            </p>
          </div>
        }
      />

      {/* Trang báo lỗi 404 */}
      <Route
        path="*"
        element={
          <div className="p-8 text-center text-slate-500 font-sans mt-20">
            <h1 className="text-2xl font-bold mb-2">404</h1>
            <p>Đường dẫn không tồn tại</p>
          </div>
        }
      />
    </Routes>
  );
}
