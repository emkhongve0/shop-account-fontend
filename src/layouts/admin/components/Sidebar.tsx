import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Layers,
  Users,
  Warehouse,
  CreditCard,
  Ticket,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { NavLink } from "react-router-dom"; // Import NavLink để xử lý chuyển trang mượt mà

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

// Cấu hình danh mục menu, thêm trường 'to' trỏ đến các đường dẫn URL tương ứng
const navigationItems = [
  { icon: LayoutDashboard, label: "Tổng quan Dashboard", to: "/admin" },
  { icon: Users, label: "Quản lý Khách hàng", to: "/admin/customers" },
  { icon: ShoppingCart, label: "Quản lý Đơn hàng", to: "/admin/orders" },
  { icon: Package, label: "Quản lý Sản phẩm", to: "/admin/products" },
  { icon: Layers, label: "Danh mục sản phẩm", to: "/admin/categories" },
  {
    icon: CreditCard,
    label: "Giao dịch & Thanh toán",
    to: "/admin/transactions",
  },
  { icon: Warehouse, label: "Quản lý Kho hàng", to: "/admin/inventory" },
  { icon: Ticket, label: "Mã giảm giá & Ưu đãi", to: "/admin/promotions" },
];

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={`relative h-screen bg-[#0f172a] border-r border-slate-800 transition-all duration-300 flex flex-col ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo Section */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 flex-shrink-0">
        {!isCollapsed ? (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-semibold text-lg">AdminHub</span>
          </div>
        ) : (
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto">
            <ShoppingCart className="w-5 h-5 text-white" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar">
        <ul className="space-y-1">
          {navigationItems.map((item, index) => (
            <li key={index}>
              {/* Sử dụng NavLink để tự động bắt trạng thái Active dựa theo URL */}
              <NavLink
                to={item.to}
                end={item.to === "/admin"} // Đảm bảo trang chủ chỉ active khi khớp chính xác "/"
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && (
                  <span className="text-sm font-medium truncate">
                    {item.label}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Collapse Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-6 w-6 h-6 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center border border-slate-700 transition-colors z-50"
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 text-slate-400" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-slate-400" />
        )}
      </button>
    </aside>
  );
}
