// src/config/routes.config.ts

export const ROUTES = {
  HOME: "/trang-chu",
  LOGIN: "/dang-nhap",
  REGISTER: "/dang-ky",
  PROFILE: "/thong-tin",
  DEPOSIT: "/nap-tien",
  FORGOT_PASSWORD: "/quen-mat-khau",
  // Thêm các đường dẫn khác của hệ thống vào đây về sau...
} as const;

// Dòng 'as const' giúp các chuỗi này trở thành Read-only (chỉ đọc),
// TypeScript sẽ bắt lỗi ngay nếu ai đó vô tình viết sai chính tả khi gọi.
