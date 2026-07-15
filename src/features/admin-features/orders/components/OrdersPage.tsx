// src/features/admin-features/orders/OrdersPage.tsx
import { useState } from "react";
import { OrdersHeader } from "../components/OrdersHeader";
import { OrdersFilters } from "../components/OrdersFilters";
import { OrdersTable } from "../components/OrdersTable";
import { OrderDetailsPanel } from "../components/OrderDetailsPanel";
import type { Order, OrderFilterState } from "../../../../types/orders.types";

// Dữ liệu mẫu đơn hàng ban đầu
const initialOrders: Order[] = [
  {
    id: "DH100982",
    userId: 1042,
    username: "hoang_tuan9x",
    totalAmount: 220000,
    status: "SUCCESS",
    paymentMethod: "Số dư tài khoản",
    createdAt: "2026-07-15 08:30:12",
    updatedAt: "2026-07-15 08:30:12",
    items: [
      {
        productId: "PROD-NETFLIX",
        productName: "Netflix Premium 1 Tháng",
        price: 220000,
        quantity: 1,
        accounts: ["netflixuser01@gmail.com|pass9912a"],
      },
    ],
  },
  {
    id: "DH100981",
    userId: 1055,
    username: "nguyenvana_sg",
    totalAmount: 300000,
    status: "SUCCESS",
    paymentMethod: "Ví MoMo",
    createdAt: "2026-07-15 07:15:00",
    updatedAt: "2026-07-15 07:15:30",
    items: [
      {
        productId: "PROD-CANVA",
        productName: "Canva Pro Nâng Cấp",
        price: 150000,
        quantity: 2,
        accounts: ["canva_invite_link_x9921", "canva_invite_link_y8821"],
      },
    ],
  },
  {
    id: "DH100980",
    userId: 1021,
    username: "thuydung_mmo",
    totalAmount: 500000,
    status: "REFUNDED",
    paymentMethod: "Cổng VietQR",
    createdAt: "2026-07-14 21:05:44",
    updatedAt: "2026-07-15 09:10:00",
    notes: "Khách hàng báo tài khoản bị lỗi và đổi sang sản phẩm khác.",
    items: [
      {
        productId: "PROD-YOUTUBE",
        productName: "Youtube Premium 1 Năm",
        price: 500000,
        quantity: 1,
        accounts: ["youtube_premium_giftcode_used1"],
      },
    ],
  },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Trạng thái bộ lọc
  const [filters, setFilters] = useState<OrderFilterState>({
    search: "",
    status: "all",
    paymentMethod: "all",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const handleClearFilters = () => {
    setFilters({ search: "", status: "all", paymentMethod: "all" });
    setCurrentPage(1);
  };

  const handleRefundAction = (orderId: string, notes: string) => {
    setOrders(
      orders.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              status: "REFUNDED",
              notes,
              updatedAt: new Date().toISOString(),
            }
          : ord,
      ),
    );
  };

  const handleExport = () => {
    alert("Hệ thống đang trích xuất dữ liệu danh sách hóa đơn đơn hàng...");
  };

  // Logic lọc dữ liệu đơn hàng
  const filteredOrders = orders.filter((order) => {
    if (filters.search) {
      const s = filters.search.toLowerCase();
      const matchSearch =
        order.id.toLowerCase().includes(s) ||
        order.username.toLowerCase().includes(s) ||
        order.items.some((item) => item.productName.toLowerCase().includes(s));
      if (!matchSearch) return false;
    }
    if (filters.status !== "all" && order.status !== filters.status)
      return false;
    if (
      filters.paymentMethod !== "all" &&
      order.paymentMethod !== filters.paymentMethod
    )
      return false;
    return true;
  });

  // Số liệu thống kê tổng thể
  const totalRevenue = orders
    .filter((o) => o.status === "SUCCESS")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalOrders = orders.length;
  const successCount = orders.filter((o) => o.status === "SUCCESS").length;
  const refundedCount = orders.filter((o) => o.status === "REFUNDED").length;

  // Phân trang
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="p-6 bg-[#0f172a] min-h-screen text-slate-100">
      <OrdersHeader
        totalRevenue={totalRevenue}
        totalOrders={totalOrders}
        successCount={successCount}
        refundedCount={refundedCount}
        onExport={handleExport}
      />

      <OrdersFilters
        filters={filters}
        onFiltersChange={(f) => {
          setFilters(f);
          setCurrentPage(1);
        }}
        onClearFilters={handleClearFilters}
      />

      {paginatedOrders.length > 0 ? (
        <OrdersTable
          orders={paginatedOrders}
          onViewDetails={(ord) => {
            setSelectedOrder(ord);
            setIsPanelOpen(true);
          }}
          onRefund={(ord) => {
            setSelectedOrder(ord);
            setIsPanelOpen(true);
          }}
        />
      ) : (
        <div className="text-center py-12 bg-[#1e293b] border border-slate-800 rounded-lg text-slate-400">
          Không tìm thấy đơn hàng nào phù hợp với bộ lọc hiện tại.
        </div>
      )}

      {/* Phân trang */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 bg-[#1e293b] border border-slate-800 rounded-lg px-4 py-3">
          <div className="text-sm text-slate-400">
            Hiển thị{" "}
            <span className="font-medium text-white">
              {paginatedOrders.length}
            </span>{" "}
            trên{" "}
            <span className="font-medium text-white">
              {filteredOrders.length}
            </span>{" "}
            đơn hàng
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-slate-800 border border-slate-700 rounded text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 text-sm transition-colors"
            >
              Trang trước
            </button>
            <span className="text-sm text-slate-300 font-mono">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-slate-800 border border-slate-700 rounded text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 text-sm transition-colors"
            >
              Trang sau
            </button>
          </div>
        </div>
      )}

      {/* Panel chi tiết đơn hàng */}
      <OrderDetailsPanel
        key={selectedOrder?.id ?? "no-order"}
        order={selectedOrder}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        onRefundAction={handleRefundAction}
      />
    </div>
  );
}
