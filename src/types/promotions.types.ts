// F:\shop-account\shop-account-fontend\src\types\promotions.types.ts

export interface Coupon {
  id: string; // ID/Mã code giảm giá (Ví dụ: SUMMER2026, WELCOME50)
  name: string; // Tên chương trình khuyến mãi
  discountType: "PERCENTAGE" | "FIXED_AMOUNT"; // Giảm theo % hoặc số tiền cố định
  discountValue: number; // Giá trị giảm (Ví dụ: 10 cho 10% hoặc 50000 cho 50k VNĐ)
  minOrderAmount: number; // Giá trị đơn hàng tối thiểu để được áp dụng mã
  maxDiscountAmount?: number; // Số tiền giảm tối đa (chỉ áp dụng nếu discountType là PERCENTAGE)
  usageLimit: number; // Giới hạn tổng số lần sử dụng của hệ thống
  usageCount: number; // Số lần đã được sử dụng thực tế
  startDate: string; // Ngày bắt đầu áp dụng (YYYY-MM-DD)
  endDate: string; // Ngày hết hạn mã (YYYY-MM-DD)
  isActive: boolean; // Trạng thái kích hoạt (Bật/Tắt)
}

export interface CouponFilterState {
  search: string; // Tìm theo tên mã hoặc tên chương trình
  discountType: string; // Lọc theo loại hình giảm giá
  status: string; // Lọc theo trạng thái hoạt động / hết hạn
}
