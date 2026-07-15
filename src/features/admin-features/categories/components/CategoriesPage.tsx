// admin-features/categories/CategoriesPage.tsx
import { useState } from "react";
import { CategoriesHeader } from "../components/CategoriesHeader";
import { CategoriesFilters } from "../components/CategoriesFilters";
import { CategoriesTable } from "../components/CategoriesTable";
import { CategoriesGrid } from "../components/CategoriesGrid";
import { CategoryDetailsPanel } from "../components/CategoryDetailsPanel";
import type { Category, CategoryFilterState } from "../../../../types/category.types";

// Danh sách dữ liệu mẫu đúng chuẩn structure Category của Backend của bạn
const initialCategories: Category[] = [
  {
    id: 1,
    name: "Giải trí & Phim ảnh",
    description:
      "Tài khoản xem phim chất lượng cao 4K Netflix, Youtube Premium, Spotify",
    icon: "🎬",
    avatar:
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=150",
    displayOrder: 1,
    status: "ACTIVE",
    totalProducts: 12,
    totalAccountsAvailable: 145, // Random field ở Backend
    seo: {
      title: "Tài khoản Xem Phim Phim Giá Rẻ - Netflix, Youtube Premium",
      description:
        "Cung cấp tài khoản Netflix Premium, Youtube Premium chất lượng, giá ưu đãi.",
      keywords: "netflix gia re, youtube premium gia re",
    },
  },
  {
    id: 2,
    name: "Thiết kế đồ họa",
    description:
      "Bộ công cụ dành cho nhà thiết kế đồ họa chuyên nghiệp Canva Pro, Adobe",
    icon: "🎨",
    avatar:
      "https://images.unsplash.com/photo-1541462608141-2ff580de15a5?w=150",
    displayOrder: 2,
    status: "ACTIVE",
    totalProducts: 8,
    totalAccountsAvailable: 89,
    seo: {
      title: "Mua Canva Pro, Tài khoản Adobe Bản Quyền Giá Tốt",
      description:
        "Hỗ trợ nâng cấp Canva Pro chính chủ, bán tài khoản Adobe trọn bộ.",
      keywords: "canva pro, adobe creative cloud",
    },
  },
  {
    id: 3,
    name: "Học tập & Ngoại ngữ",
    description: "Phát triển bản thân toàn diện với Elsa Speak, Duolingo Super",
    icon: "📚",
    avatar:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=150",
    displayOrder: 3,
    status: "ACTIVE",
    totalProducts: 5,
    totalAccountsAvailable: 34,
    seo: {
      title: "Tài khoản học Elsa Speak, Duolingo Super Giá Rẻ",
      description:
        "Đăng ký tài khoản Elsa Speak Premium chính chủ, học ngoại ngữ giá mềm nhất.",
      keywords: "elsa speak premium, duolingo super",
    },
  },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Bộ lọc
  const [filters, setFilters] = useState<CategoryFilterState>({
    search: "",
    status: "all",
  });

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const handleClearFilters = () => {
    setFilters({ search: "", status: "all" });
    setCurrentPage(1);
  };

  const handleOpenAddCategory = () => {
    setSelectedCategory({
      id: 0,
      name: "",
      description: "",
      icon: "📁",
      avatar: "",
      displayOrder: categories.length + 1,
      status: "ACTIVE",
      totalProducts: 0,
      totalAccountsAvailable: 0,
      seo: {
        title: "",
        description: "",
        keywords: "",
      },
    });
    setIsPanelOpen(true);
  };

  const handleEditCategory = (category: Category) => {
    setSelectedCategory(category);
    setIsPanelOpen(true);
  };

  const handleSaveCategory = (updatedCat: Category) => {
    if (updatedCat.id === 0) {
      const newId =
        categories.length > 0
          ? Math.max(...categories.map((c) => c.id)) + 1
          : 1;
      setCategories([...categories, { ...updatedCat, id: newId }]);
    } else {
      setCategories(
        categories.map((c) => (c.id === updatedCat.id ? updatedCat : c)),
      );
    }
  };

  const handleDeleteCategory = (category: Category) => {
    if (window.confirm(`Bạn có chắc muốn xóa danh mục "${category.name}"?`)) {
      setCategories(categories.filter((c) => c.id !== category.id));
    }
  };

  // Logic lọc danh mục
  const filteredCategories = categories.filter((category) => {
    if (
      filters.search &&
      !category.name.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    if (filters.status !== "all" && category.status !== filters.status) {
      return false;
    }
    return true;
  });

  // Logic Phân trang
  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);
  const paginatedCategories = filteredCategories.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="p-6 bg-[#0f172a] min-h-screen text-slate-100">
      <CategoriesHeader
        totalCategories={filteredCategories.length}
        onAddCategory={handleOpenAddCategory}
      />

      <CategoriesFilters
        filters={filters}
        onFiltersChange={(f) => {
          setFilters(f);
          setCurrentPage(1);
        }}
        onClearFilters={handleClearFilters}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {paginatedCategories.length > 0 ? (
        viewMode === "table" ? (
          <CategoriesTable
            categories={paginatedCategories}
            onViewCategory={handleEditCategory}
            onEditCategory={handleEditCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        ) : (
          <CategoriesGrid
            categories={paginatedCategories}
            onViewCategory={handleEditCategory}
            onEditCategory={handleEditCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        )
      ) : (
        <div className="text-center py-12 bg-[#1e293b] border border-slate-800 rounded-lg text-slate-400">
          Không tìm thấy danh mục nào phù hợp.
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 bg-[#1e293b] border border-slate-800 rounded-lg px-4 py-3">
          <div className="text-sm text-slate-400">
            Hiển thị{" "}
            <span className="font-medium text-white">
              {paginatedCategories.length}
            </span>{" "}
            trên{" "}
            <span className="font-medium text-white">
              {filteredCategories.length}
            </span>{" "}
            danh mục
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

      {/* Tách biệt logic và Render State an toàn bằng Key là ID của danh mục đang chỉnh sửa */}
      <CategoryDetailsPanel
        key={selectedCategory?.id ?? "new-category"}
        category={selectedCategory}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        onSave={handleSaveCategory}
      />
    </div>
  );
}
