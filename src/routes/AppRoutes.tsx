import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { ROUTES } from "../config/routes.config";
import { AdminLayout } from "../layouts/admin/AdminLayout";

// Import các cấu hình định tuyến riêng biệt
import { getUserRoutes } from "./user.routes";
import { getAdminRoutes } from "./admin.routes";

export default function AppRoutes() {
  const navigate = useNavigate();

  // Giữ nguyên hàm handleNavigate cũ tối ưu của bạn để không làm lỗi các trang Home/Login/Register cũ
  const handleNavigate = (page: string) => {
    if (page === "home") return navigate(ROUTES.HOME);
    if (page === "login") return navigate(ROUTES.LOGIN);
    if (page === "register") return navigate(ROUTES.REGISTER);
    if (page === "profile") return navigate(ROUTES.PROFILE);
    if (page === "deposit") return navigate(ROUTES.DEPOSIT);
    navigate(page);
  };

  const userRoutes = getUserRoutes(handleNavigate);
  const adminRoutes = getAdminRoutes();

  return (
    <Routes>
      {/* 1. Tự động điều hướng từ trang gốc về trang chủ hệ thống của Người dùng */}
      <Route path="/" element={<Navigate to={ROUTES.HOME} replace />} />

      {/* 2. ĐĂNG KÝ CÁC ROUTE CỦA NGƯỜI DÙNG (USER THÔNG THƯỜNG) */}
      {userRoutes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}

      {/* 3. ĐĂNG KÝ CÁC ROUTE CỦA ADMIN (TÁCH BIỆT HOÀN TOÀN TRONG LAYOUT ADMIN) */}
      <Route
        path="/admin/*"
        element={
          // Toàn bộ các trang /admin/* sẽ tự động thừa hưởng cấu trúc Sidebar + Header cố định
          <AdminLayout>
            <Routes>
              {adminRoutes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={route.element}
                />
              ))}
              {/* Nếu gõ sai đường dẫn trong mục admin, tự động đá về Dashboard Overview */}
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </AdminLayout>
        }
      />

      {/* 4. TRANG BÁO LỖI 404 TOÀN CỤC */}
      <Route
        path="*"
        element={
          <div className="p-8 text-center bg-white rounded-xl shadow-sm max-w-md mx-auto mt-20 font-sans">
            <p className="text-slate-600 font-medium">
              Đường dẫn không tồn tại (404)
            </p>
          </div>
        }
      />
    </Routes>
  );
}
