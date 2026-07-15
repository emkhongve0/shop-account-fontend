// src/features/admin-features/inventory/InventoryPage.tsx
import { useState } from "react";
import { InventoryHeader } from "../components/InventoryHeader";
import { InventoryFilters } from "../components/InventoryFilters";
import { InventoryTable } from "../components/InventoryTable";
import { InventoryFormPanel } from "../components/InventoryFormPanel";
import type {
  InventoryItem,
  InventoryFilterState,
} from "../../../../types/inventory.types";

// Danh sách sản phẩm mẫu để liên kết
const mockProducts = [
  {
    id: "PROD-NETFLIX",
    name: "Netflix Premium 1 Tháng",
    categoryName: "Giải trí",
  },
  { id: "PROD-CANVA", name: "Canva Pro Nâng Cấp", categoryName: "Thiết kế" },
  {
    id: "PROD-YOUTUBE",
    name: "Youtube Premium 1 Năm",
    categoryName: "Giải trí",
  },
  { id: "PROD-ELSA", name: "Elsa Speak Pro Trọn Đời", categoryName: "Học tập" },
];

// Danh sách dữ liệu kho hàng ban đầu
const initialInventory: InventoryItem[] = [
  {
    id: 1,
    productId: "PROD-NETFLIX",
    productName: "Netflix Premium 1 Tháng",
    categoryName: "Giải trí",
    accountData: "netflixuser01@gmail.com|pass9912a",
    status: "READY",
    importedAt: "2026-07-14 12:00:00",
  },
  {
    id: 2,
    productId: "PROD-CANVA",
    productName: "Canva Pro Nâng Cấp",
    categoryName: "Thiết kế",
    accountData: "canva_premium_invite_link_9921",
    status: "READY",
    importedAt: "2026-07-15 08:00:00",
  },
  {
    id: 3,
    productId: "PROD-NETFLIX",
    productName: "Netflix Premium 1 Tháng",
    categoryName: "Giải trí",
    accountData: "netflixuser02@gmail.com|88273612",
    status: "SOLD",
    importedAt: "2026-07-12 10:00:00",
    soldAt: "2026-07-15 09:00:00",
    orderId: "DH10992",
  },
  {
    id: 4,
    productId: "PROD-YOUTUBE",
    productName: "Youtube Premium 1 Năm",
    categoryName: "Giải trí",
    accountData: "yt_code_premium_x727b1",
    status: "ERROR",
    importedAt: "2026-07-10 14:00:00",
  },
];

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Bộ lọc
  const [filters, setFilters] = useState<InventoryFilterState>({
    search: "",
    productId: "all",
    status: "all",
  });

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const handleClearFilters = () => {
    setFilters({ search: "", productId: "all", status: "all" });
    setCurrentPage(1);
  };

  const handleMarkError = (id: number) => {
    setInventory(
      inventory.map((item) =>
        item.id === id ? { ...item, status: "ERROR" } : item,
      ),
    );
  };

  const handleDelete = (id: number) => {
    if (
      window.confirm(
        "Bạn có chắc chắn muốn xóa tài khoản này khỏi kho hàng không?",
      )
    ) {
      setInventory(inventory.filter((item) => item.id !== id));
    }
  };

  // Cập nhật 1 tài khoản
  const handleSaveSingle = (updatedItem: InventoryItem) => {
    setInventory(
      inventory.map((item) =>
        item.id === updatedItem.id ? updatedItem : item,
      ),
    );
  };

  // Nhập hàng loạt tài khoản vào hệ thống
  const handleSaveBulk = (productId: string, accounts: string[]) => {
    const matchedProduct = mockProducts.find((p) => p.id === productId);
    if (!matchedProduct) return;

    const startId =
      inventory.length > 0 ? Math.max(...inventory.map((i) => i.id)) + 1 : 1;
    const newItems: InventoryItem[] = accounts.map((acc, index) => ({
      id: startId + index,
      productId: matchedProduct.id,
      productName: matchedProduct.name,
      categoryName: matchedProduct.categoryName,
      accountData: acc,
      status: "READY",
      importedAt: new Date().toISOString().replace("T", " ").substring(0, 19),
    }));

    setInventory([...inventory, ...newItems]);
  };

  // Logic lọc danh sách kho hàng
  const filteredInventory = inventory.filter((item) => {
    if (filters.search) {
      const s = filters.search.toLowerCase();
      const matchSearch =
        item.accountData.toLowerCase().includes(s) ||
        item.productName.toLowerCase().includes(s) ||
        item.id.toString().includes(s);
      if (!matchSearch) return false;
    }
    if (filters.productId !== "all" && item.productId !== filters.productId)
      return false;
    if (filters.status !== "all" && item.status !== filters.status)
      return false;
    return true;
  });

  // Thống kê nhanh
  const totalReady = inventory.filter((i) => i.status === "READY").length;
  const totalSold = inventory.filter((i) => i.status === "SOLD").length;
  const totalError = inventory.filter((i) => i.status === "ERROR").length;

  // Phân trang
  const totalPages = Math.ceil(filteredInventory.length / itemsPerPage);
  const paginatedInventory = filteredInventory.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="p-6 bg-[#0f172a] min-h-screen text-slate-100">
      <InventoryHeader
        totalReady={totalReady}
        totalSold={totalSold}
        totalError={totalError}
        onBulkImport={() => {
          setSelectedItem(null); // Set null để biểu thị chế độ Bulk Import
          setIsPanelOpen(true);
        }}
      />

      <InventoryFilters
        filters={filters}
        onFiltersChange={(f) => {
          setFilters(f);
          setCurrentPage(1);
        }}
        onClearFilters={handleClearFilters}
        uniqueProducts={mockProducts}
      />

      {paginatedInventory.length > 0 ? (
        <InventoryTable
          items={paginatedInventory}
          onEdit={(item) => {
            setSelectedItem(item);
            setIsPanelOpen(true);
          }}
          onDelete={handleDelete}
          onMarkError={handleMarkError}
        />
      ) : (
        <div className="text-center py-12 bg-[#1e293b] border border-slate-800 rounded-lg text-slate-400">
          Không có tài khoản nào được tìm thấy trong kho.
        </div>
      )}

      {/* Phân trang */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 bg-[#1e293b] border border-slate-800 rounded-lg px-4 py-3">
          <div className="text-sm text-slate-400">
            Hiển thị{" "}
            <span className="font-medium text-white">
              {paginatedInventory.length}
            </span>{" "}
            trên{" "}
            <span className="font-medium text-white">
              {filteredInventory.length}
            </span>{" "}
            tài khoản trong kho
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

      {/* Cấu hình Panel Form (Gắn key an toàn bằng ID của item đang chọn hoặc 'bulk') */}
      <InventoryFormPanel
        key={selectedItem?.id ?? "bulk"}
        item={selectedItem}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        uniqueProducts={mockProducts}
        onSaveSingle={handleSaveSingle}
        onSaveBulk={handleSaveBulk}
      />
    </div>
  );
}
