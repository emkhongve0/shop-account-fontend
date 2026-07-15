// src/features/admin-features/promotions/PromotionsPage.tsx
import { useState } from "react";
import { PromotionsHeader } from "../components/PromotionsHeader";
import { PromotionsFilters } from "../components/PromotionsFilters";
import { PromotionsTable } from "../components/PromotionsTable";
import { PromotionsFormPanel } from "../components/PromotionsFormPanel";
import type {
  Coupon,
  CouponFilterState,
} from "../../../../types/promotions.types";

// Dữ liệu mẫu danh sách mã ưu đãi ban đầu
const initialCoupons: Coupon[] = [
  {
    id: "WELCOME50",
    name: "Chào mừng thành viên mới",
    discountType: "FIXED_AMOUNT",
    discountValue: 50000,
    minOrderAmount: 100000,
    usageLimit: 500,
    usageCount: 142,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    isActive: true,
  },
  {
    id: "SUMMER26",
    name: "Đón hè rực rỡ giảm giá sốc",
    discountType: "PERCENTAGE",
    discountValue: 15,
    minOrderAmount: 200000,
    maxDiscountAmount: 60000,
    usageLimit: 200,
    usageCount: 200, // Đã hết lượt dùng
    startDate: "2026-06-01",
    endDate: "2026-08-31",
    isActive: true,
  },
  {
    id: "ADMINVIP",
    name: "Mã tri ân khách hàng thân thiết",
    discountType: "PERCENTAGE",
    discountValue: 20,
    minOrderAmount: 0,
    usageLimit: 50,
    usageCount: 12,
    startDate: "2026-07-01",
    endDate: "2026-09-30",
    isActive: false, // Quản trị viên đang tạm dừng
  },
];

export default function PromotionsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Bộ lọc
  const [filters, setFilters] = useState<CouponFilterState>({
    search: "",
    discountType: "all",
    status: "all",
  });

  const handleClearFilters = () => {
    setFilters({ search: "", discountType: "all", status: "all" });
  };

  const handleToggleStatus = (id: string) => {
    setCoupons(
      coupons.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c)),
    );
  };

  const handleDelete = (id: string) => {
    if (
      window.confirm(
        `Bạn có chắc muốn xóa mã ưu đãi ${id} khỏi hệ thống không?`,
      )
    ) {
      setCoupons(coupons.filter((c) => c.id !== id));
    }
  };

  const handleSaveCoupon = (savedCoupon: Coupon) => {
    const exists = coupons.some((c) => c.id === savedCoupon.id);
    if (exists) {
      // Chế độ Edit
      setCoupons(
        coupons.map((c) => (c.id === savedCoupon.id ? savedCoupon : c)),
      );
    } else {
      // Chế độ Thêm mới
      setCoupons([...coupons, savedCoupon]);
    }
  };

  // Logic lọc dữ liệu
  const filteredCoupons = coupons.filter((c) => {
    if (filters.search) {
      const s = filters.search.toLowerCase();
      if (!c.id.toLowerCase().includes(s) && !c.name.toLowerCase().includes(s))
        return false;
    }
    if (
      filters.discountType !== "all" &&
      c.discountType !== filters.discountType
    )
      return false;
    if (filters.status !== "all") {
      const isActiveFilter = filters.status === "ACTIVE";
      if (c.isActive !== isActiveFilter) return false;
    }
    return true;
  });

  // Thống kê số liệu
  const totalActive = coupons.filter(
    (c) => c.isActive && c.usageCount < c.usageLimit,
  ).length;
  const totalExpired = coupons.length - totalActive;

  return (
    <div className="p-6 bg-[#0f172a] min-h-screen text-slate-100">
      <PromotionsHeader
        totalActive={totalActive}
        totalExpired={totalExpired}
        onCreateClick={() => {
          setSelectedCoupon(null);
          setIsPanelOpen(true);
        }}
      />

      <PromotionsFilters
        filters={filters}
        onFiltersChange={setFilters}
        onClearFilters={handleClearFilters}
      />

      {filteredCoupons.length > 0 ? (
        <PromotionsTable
          coupons={filteredCoupons}
          onEdit={(c) => {
            setSelectedCoupon(c);
            setIsPanelOpen(true);
          }}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      ) : (
        <div className="text-center py-12 bg-[#1e293b] border border-slate-800 rounded-lg text-slate-400">
          Không tìm thấy mã giảm giá nào phù hợp với bộ lọc hiện tại.
        </div>
      )}

      {/* Side Panel Thêm / Sửa mã */}
      <PromotionsFormPanel
        key={selectedCoupon?.id ?? "new-coupon"}
        coupon={selectedCoupon}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        onSave={handleSaveCoupon}
      />
    </div>
  );
}
