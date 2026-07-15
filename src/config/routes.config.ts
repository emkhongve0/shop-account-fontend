// src/config/routes.config.ts

export const ROUTES = {
  HOME: "/trang-chu",
  LOGIN: "/dang-nhap",
  REGISTER: "/dang-ky",
  PROFILE: "/thong-tin",
  DEPOSIT: "/nap-tien",
  FORGOT_PASSWORD: "/quen-mat-khau",

  // Bổ sung cụm Route dành riêng cho Admin
  ADMIN_DASHBOARD: "/admin",
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_PRODUCTS: "/admin/products",
} as const;

// Dòng 'as const' giúp các chuỗi này trở thành Read-only (chỉ đọc),
// TypeScript sẽ bắt lỗi ngay nếu ai đó vô tình viết sai chính tả khi gọi.
