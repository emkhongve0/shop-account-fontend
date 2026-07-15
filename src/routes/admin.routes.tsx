import { AdminDashboardPage } from "../features/admin-features/dashboard/pages/AdminDashboardPage";
import { CustomersPage } from "../features/admin-features/customers/components/CustomersPage";
import ProductsPage from "../features/admin-features/products/components/ProductsPage";
import CategoriesPage from "../features/admin-features/categories/components/CategoriesPage";
import TransactionsPage from "../features/admin-features/transactions/components/TransactionsPage";
import InventoryPage from "../features/admin-features/inventory/components/InventoryPage";
import OrdersPage from "../features/admin-features/orders/components/OrdersPage";
import PromotionsPage from "../features/admin-features/promotions/components/PromotionsPage";

export function getAdminRoutes() {
  return [
    {
      // Đường dẫn /admin (Trang chủ tổng quan của Admin)
      path: "",
      element: <AdminDashboardPage />,
    },
    {
      // 🚀 Thay đổi từ placeholder thành component OrdersPage thực tế
      path: "orders",
      element: <OrdersPage />,
    },
    {
      path: "customers", // Đường dẫn truy cập: /admin/customers
      element: <CustomersPage />, // <-- KẾT NỐI TRANG KHÁCH HÀNG TIẾNG VIỆT
    },
    {
      // Đường dẫn /admin/products
      path: "products", // Đường dẫn truy cập: /admin/products
      element: <ProductsPage />, // <-- 🚀 KẾT NỐI TRANG QUẢN LÝ SẢN PHẨM KHÔNG CÓ UI NGOÀI
    },
    {
      // 🚀 Thêm đường dẫn liên kết cho danh mục trùng khớp với Sidebar
      path: "categories",
      element: <CategoriesPage />,
    },
    {
      // 🚀 Thêm đường dẫn liên kết trang giao dịch
      path: "transactions",
      element: <TransactionsPage />,
    },

    {
      // 🚀 Thêm đường dẫn liên kết cho kho hàng
      path: "inventory",
      element: <InventoryPage />,
    },

    {
      // 🚀 Đường dẫn liên kết trang khuyến mãi mới
      path: "promotions",
      element: <PromotionsPage />,
    },
  ];
}
