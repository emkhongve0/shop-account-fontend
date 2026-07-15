import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (items: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}: PaginationProps) {
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
      {/* Khối bên trái - Thống kê số lượng hàng đang xem */}
      <div className="flex flex-wrap items-center gap-4 justify-center sm:justify-start">
        <p className="text-slate-400 text-sm">
          Hiển thị <span className="text-white font-medium">{startItem}</span>{" "}
          đến <span className="text-white font-medium">{endItem}</span> trong
          tổng số <span className="text-white font-medium">{totalItems}</span>{" "}
          người dùng
        </p>

        {/* Chọn số dòng trên mỗi trang */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 text-sm whitespace-nowrap">
            Số dòng hiển thị:
          </span>
          <select
            value={itemsPerPage.toString()}
            onChange={(e) => onItemsPerPageChange(parseInt(e.target.value))}
            className="bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-lg px-2.5 py-1 focus:outline-none focus:border-blue-500"
          >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </div>
      </div>

      {/* Khối bên phải - Cụm nút bấm chuyển trang */}
      <div className="flex items-center gap-1.5">
        {/* Nút lùi 1 trang */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-1.5 bg-slate-800 text-slate-300 border border-slate-700 rounded-lg hover:bg-slate-700 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Danh sách các số trang */}
        {getPageNumbers().map((page, index) => (
          <React.Fragment key={index}>
            {page === "..." ? (
              <span className="text-slate-500 px-2 select-none">...</span>
            ) : (
              <button
                onClick={() => onPageChange(page as number)}
                className={`px-3 py-1 text-sm font-medium rounded-lg transition-colors border ${
                  currentPage === page
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white"
                }`}
              >
                {page}
              </button>
            )}
          </React.Fragment>
        ))}

        {/* Nút tiến 1 trang */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="p-1.5 bg-slate-800 text-slate-300 border border-slate-700 rounded-lg hover:bg-slate-700 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
