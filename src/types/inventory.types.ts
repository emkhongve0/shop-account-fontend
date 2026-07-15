// F:\shop-account\shop-account-fontend\src\types\inventory.types.ts

export interface InventoryItem {
  id: number; // ID của tài khoản/item cụ thể trong kho
  productId: string; // ID sản phẩm liên kết (Ví dụ: "PROD-001")
  productName: string; // Tên sản phẩm để hiển thị nhanh
  categoryName: string; // Tên danh mục sản phẩm (Giải trí, Đồ họa...)
  accountData: string; // Dữ liệu tài khoản (Thường dạng: tài_khoản|mật_khẩu hoặc mã_code)
  status: "READY" | "SOLD" | "ERROR"; // Sẵn sàng bán | Đã bán | Lỗi/Khóa
  importedAt: string; // Ngày nhập kho
  soldAt?: string; // Ngày bán ra (nếu có)
  orderId?: string; // Mã đơn hàng liên kết nếu đã bán
}

export interface InventoryFilterState {
  search: string; // Tìm theo tên sản phẩm, accountData hoặc ID
  productId: string; // Lọc theo sản phẩm cụ thể
  status: string; // Lọc trạng thái READY, SOLD, ERROR
}
