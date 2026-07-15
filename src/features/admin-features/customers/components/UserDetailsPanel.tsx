import {
  X,
  Mail,
  Phone,
  Calendar,
  ShoppingCart,
  DollarSign,
  Clock,
  Edit,
  Ban,
  Key,
} from "lucide-react";
import type { User } from "./CustomersTable";

interface UserDetailsPanelProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDisable: () => void;
  onResetPassword: () => void;
}

const getRoleLabelAndColor = (role: string) => {
  switch (role) {
    case "admin":
      return { text: "Quản trị viên", bg: "bg-purple-500/10 text-purple-400" };
    case "staff":
      return { text: "Nhân viên", bg: "bg-blue-500/10 text-blue-400" };
    case "customer":
      return { text: "Khách hàng", bg: "bg-slate-500/10 text-slate-400" };
    default:
      return { text: role, bg: "bg-slate-500/10 text-slate-400" };
  }
};

const getStatusLabelAndColor = (status: string) => {
  switch (status) {
    case "active":
      return { text: "Hoạt động", bg: "bg-green-500/10 text-green-400" };
    case "inactive":
      return { text: "Ngoại tuyến", bg: "bg-orange-500/10 text-orange-400" };
    case "banned":
      return { text: "Đã khóa", bg: "bg-red-500/10 text-red-400" };
    default:
      return { text: status, bg: "bg-slate-500/10 text-slate-400" };
  }
};

export function UserDetailsPanel({
  user,
  isOpen,
  onClose,
  onEdit,
  onDisable,
  onResetPassword,
}: UserDetailsPanelProps) {
  if (!isOpen || !user) return null;

  const roleInfo = getRoleLabelAndColor(user.role);
  const statusInfo = getStatusLabelAndColor(user.status);

  return (
    <>
      {/* Lớp nền mờ phía sau */}
      <div
        className="fixed inset-0 bg-black/60 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Khung Panel trượt từ phải sang */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-[#1e293b] border-l border-slate-800 shadow-2xl z-50 overflow-y-auto">
        {/* Thanh tiêu đề Panel */}
        <div className="sticky top-0 bg-[#1e293b] border-b border-slate-800 p-6 flex items-center justify-between z-10">
          <h2 className="text-white text-xl font-semibold">
            Chi tiết người dùng
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1.5 hover:bg-slate-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nội dung chi tiết */}
        <div className="p-6 space-y-6">
          {/* Ảnh đại diện chữ cái & Tên */}
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4 border border-slate-700 shadow-md">
              <span className="text-white font-bold text-2xl">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
            </div>
            <h3 className="text-white text-2xl font-bold mb-2">{user.name}</h3>
            <div className="flex items-center justify-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${roleInfo.bg}`}
              >
                {roleInfo.text}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.bg}`}
              >
                {statusInfo.text}
              </span>
            </div>
          </div>

          {/* Thông tin liên hệ */}
          <div className="bg-slate-800/40 rounded-xl p-4 space-y-4 border border-slate-700/30">
            <h4 className="text-white font-semibold text-sm">
              Thông tin liên hệ
            </h4>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 text-blue-500" />
              </div>
              <div>
                <p className="text-slate-400 text-xs mb-0.5">Địa chỉ Email</p>
                <p className="text-white text-sm break-all">{user.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-green-500" />
              </div>
              <div>
                <p className="text-slate-400 text-xs mb-0.5">Số điện thoại</p>
                <p className="text-white text-sm">{user.phone}</p>
              </div>
            </div>
          </div>

          {/* Thông tin tài khoản hệ thống */}
          <div className="bg-slate-800/40 rounded-xl p-4 space-y-4 border border-slate-700/30">
            <h4 className="text-white font-semibold text-sm">
              Thông tin hệ thống
            </h4>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-4 h-4 text-purple-500" />
              </div>
              <div>
                <p className="text-slate-400 text-xs mb-0.5">Ngày tham gia</p>
                <p className="text-white text-sm">{user.createdAt}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-orange-500" />
              </div>
              <div>
                <p className="text-slate-400 text-xs mb-0.5">
                  Đăng nhập lần cuối
                </p>
                <p className="text-white text-sm">{user.lastLogin}</p>
              </div>
            </div>
          </div>

          {/* Thống kê mua hàng */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/30">
              <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center mb-2">
                <ShoppingCart className="w-4 h-4 text-blue-500" />
              </div>
              <p className="text-white text-2xl font-bold mb-0.5">
                {user.orders}
              </p>
              <p className="text-slate-400 text-xs">Tổng đơn hàng</p>
            </div>

            <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/30">
              <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center mb-2">
                <DollarSign className="w-4 h-4 text-green-500" />
              </div>
              <p className="text-white text-2xl font-bold mb-0.5">
                {user.totalSpent}
              </p>
              <p className="text-slate-400 text-xs">Tổng chi tiêu</p>
            </div>
          </div>

          {/* Các nút hành động thao tác */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <button
              onClick={onEdit}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition-colors"
            >
              <Edit className="w-4 h-4" />
              Chỉnh sửa thông tin
            </button>

            <button
              onClick={onResetPassword}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white rounded-lg font-medium text-sm transition-colors"
            >
              <Key className="w-4 h-4" />
              Đặt lại mật khẩu
            </button>

            <button
              onClick={onDisable}
              className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors border ${
                user.status === "active"
                  ? "bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20"
                  : "bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20"
              }`}
            >
              <Ban className="w-4 h-4" />
              {user.status === "active"
                ? "Khóa tài khoản này"
                : "Kích hoạt lại tài khoản"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
