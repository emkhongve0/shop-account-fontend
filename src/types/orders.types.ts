// F:\shop-account\shop-account-fontend\src\types\orders.types.ts

export interface OrderItem {
  productId: string; // ID sản phẩm mua (Ví dụ: PROD-NETFLIX)
  productName: string; // Tên sản phẩm
  price: number; // Đơn giá lúc mua
  quantity: number; // Số lượng mua
  accounts: string[]; // Danh sách thông tin tài khoản được bàn giao (ví dụ: ["netflix1|pass", "netflix2|pass"])
}

export interface Order {
  id: string; // Mã đơn hàng dạng chuỗi (Ví dụ: DH100982)
  userId: number; // ID khách hàng mua
  username: string; // Tên tài khoản khách hàng
  totalAmount: number; // Tổng giá trị đơn hàng (VNĐ)
  status: "SUCCESS" | "PENDING" | "FAILED" | "REFUNDED"; // Hoàn thành | Chờ xử lý | Thất bại | Đã hoàn tiền
  paymentMethod: string; // Ví dụ: "Số dư tài khoản", "Momo", "MBBank"
  createdAt: string; // Ngày tạo đơn hàng
  updatedAt: string; // Ngày cập nhật
  items: OrderItem[]; // Chi tiết các sản phẩm trong đơn hàng
  notes?: string; // Ghi chú đơn hàng của Admin hoặc khách hàng
}

export interface OrderFilterState {
  search: string; // Tìm theo mã đơn hàng, username, tên sản phẩm
  status: string; // Lọc theo trạng thái đơn hàng
  paymentMethod: string; // Lọc theo phương thức thanh toán
}
