// admin-features/transactions/TransactionsPage.tsx
import { useState } from "react";
import { TransactionsHeader } from "../components/TransactionsHeader";
import { TransactionsFilters } from "../components/TransactionsFilters";
import { TransactionsTable } from "../components/TransactionsTable";
import { TransactionDetailsPanel } from "../components/TransactionDetailsPanel";
import type { Transaction, TransactionFilterState } from "../../../../types/transactions.types";

// Dữ liệu mẫu ban đầu về thanh toán/nạp tiền
const initialTransactions: Transaction[] = [
  {
    id: "TX100982",
    userId: 1042,
    username: "hoang_tuan9x",
    amount: 200000,
    type: "DEPOSIT",
    paymentMethod: "Chuyển khoản MBBank",
    referenceCode: "NAP TIEN HOANG TUAN 9X MBBANK281",
    status: "PENDING",
    createdAt: "2026-07-15 08:30:12",
    updatedAt: "2026-07-15 08:30:12",
  },
  {
    id: "TX100981",
    userId: 1055,
    username: "nguyenvana_sg",
    amount: 150000,
    type: "PAYMENT",
    paymentMethod: "Ví MoMo",
    referenceCode: "THANH TOAN DON HANG DH8827",
    status: "SUCCESS",
    createdAt: "2026-07-15 07:15:00",
    updatedAt: "2026-07-15 07:15:30",
  },
  {
    id: "TX100980",
    userId: 1021,
    username: "thuydung_mmo",
    amount: 500000,
    type: "DEPOSIT",
    paymentMethod: "Chuyển khoản Vietcombank",
    referenceCode: "NAP TIEN ACCOUNT THUYDUNG",
    status: "SUCCESS",
    createdAt: "2026-07-14 21:05:44",
    updatedAt: "2026-07-14 21:07:00",
  },
  {
    id: "TX100979",
    userId: 1099,
    username: "khanh_sky",
    amount: 50000,
    type: "DEPOSIT",
    paymentMethod: "Thẻ cào",
    referenceCode: "THE VIETTEL 50K SERI 1000287122",
    status: "FAILED",
    createdAt: "2026-07-14 18:45:10",
    updatedAt: "2026-07-14 18:47:20",
    notes: "Mã thẻ cào đã được sử dụng từ trước.",
  },
];

export default function TransactionsPage() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const [filters, setFilters] = useState<TransactionFilterState>({
    search: "",
    type: "all",
    status: "all",
    paymentMethod: "all",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Xử lý Duyệt / Từ chối nạp tiền
  const handleApprove = (id: string, notes: string) => {
    setTransactions(
      transactions.map((tx) =>
        tx.id === id
          ? {
              ...tx,
              status: "SUCCESS",
              notes,
              updatedAt: new Date().toISOString(),
            }
          : tx,
      ),
    );
  };

  const handleReject = (id: string, notes: string) => {
    setTransactions(
      transactions.map((tx) =>
        tx.id === id
          ? {
              ...tx,
              status: "FAILED",
              notes,
              updatedAt: new Date().toISOString(),
            }
          : tx,
      ),
    );
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      type: "all",
      status: "all",
      paymentMethod: "all",
    });
    setCurrentPage(1);
  };

  const handleExport = () => {
    alert("Hệ thống đang xuất file Excel báo cáo dòng tiền...");
  };

  // Logic lọc dữ liệu
  const filteredTransactions = transactions.filter((tx) => {
    if (filters.search) {
      const s = filters.search.toLowerCase();
      const matchSearch =
        tx.id.toLowerCase().includes(s) ||
        tx.username.toLowerCase().includes(s) ||
        tx.referenceCode.toLowerCase().includes(s);
      if (!matchSearch) return false;
    }
    if (filters.type !== "all" && tx.type !== filters.type) return false;
    if (filters.status !== "all" && tx.status !== filters.status) return false;
    if (
      filters.paymentMethod !== "all" &&
      tx.paymentMethod !== filters.paymentMethod
    )
      return false;
    return true;
  });

  // Tính toán số liệu thống kê
  const totalRevenue = transactions
    .filter(
      (tx) =>
        tx.status === "SUCCESS" &&
        (tx.type === "DEPOSIT" || tx.type === "PAYMENT"),
    )
    .reduce((sum, tx) => sum + tx.amount, 0);

  const pendingCount = transactions.filter(
    (tx) => tx.status === "PENDING",
  ).length;
  const successCount = transactions.filter(
    (tx) => tx.status === "SUCCESS",
  ).length;

  // Phân trang
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="p-6 bg-[#0f172a] min-h-screen text-slate-100">
      <TransactionsHeader
        totalAmount={totalRevenue}
        pendingCount={pendingCount}
        successCount={successCount}
        onExport={handleExport}
      />

      <TransactionsFilters
        filters={filters}
        onFiltersChange={(f) => {
          setFilters(f);
          setCurrentPage(1);
        }}
        onClearFilters={handleClearFilters}
      />

      {paginatedTransactions.length > 0 ? (
        <TransactionsTable
          transactions={paginatedTransactions}
          onViewDetails={(tx) => {
            setSelectedTx(tx);
            setIsPanelOpen(true);
          }}
          onApprove={(tx) =>
            handleApprove(tx.id, "Duyệt chuyển khoản thủ công")
          }
          onReject={(tx) => handleReject(tx.id, "Từ chối giao dịch")}
        />
      ) : (
        <div className="text-center py-12 bg-[#1e293b] border border-slate-800 rounded-lg text-slate-400">
          Không tìm thấy giao dịch nào phù hợp với bộ lọc hiện tại.
        </div>
      )}

      {/* Phân trang */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 bg-[#1e293b] border border-slate-800 rounded-lg px-4 py-3">
          <div className="text-sm text-slate-400">
            Hiển thị{" "}
            <span className="font-medium text-white">
              {paginatedTransactions.length}
            </span>{" "}
            trên{" "}
            <span className="font-medium text-white">
              {filteredTransactions.length}
            </span>{" "}
            giao dịch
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

      {/* Side Panel chi tiết và xử lý phê duyệt nạp rút */}
      <TransactionDetailsPanel
        key={selectedTx?.id ?? "new-tx"}
        transaction={selectedTx}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
