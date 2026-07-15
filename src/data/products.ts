// Lớp bọc giữ lại kiểu dữ liệu để các component import dùng chung toàn sàn
export type Platform =
  | "Facebook"
  | "TikTok"
  | "Instagram"
  | "YouTube"
  | "X"
  | "Discord"
  | "Telegram";

// Định nghĩa cấu trúc sản phẩm chuẩn hóa (Dùng cho cả Frontend đồng bộ Backend)
export interface Product {
  id: number; // Đổi thành number để khớp chuẩn ID Auto-increment của Prisma Backend
  name: string; // Khớp với trường 'name' của database thay vì 'title' giả
  slug: string; // Chuỗi SEO slug từ backend
  price: number;
  description: string;
  status: string; // ProductStatus (ACTIVE, INACTIVE...)
  categoryName: string; // Tên danh mục liên kết qua Relation
  stock: number; // Số lượng tài khoản thực tế còn trong kho
}

export interface ProductFilterState {
  search: string;
  status: string;
}