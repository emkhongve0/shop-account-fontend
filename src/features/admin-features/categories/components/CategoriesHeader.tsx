// admin-features/categories/components/CategoriesHeader.tsx
import { Plus } from "lucide-react";

interface CategoriesHeaderProps {
  totalCategories: number;
  onAddCategory: () => void;
}

export function CategoriesHeader({
  totalCategories,
  onAddCategory,
}: CategoriesHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-white text-3xl font-bold mb-2">
            Danh mục Sản phẩm
          </h1>
          <p className="text-slate-400">
            Hệ thống đang có {totalCategories.toLocaleString()} danh mục sản
            phẩm hoạt động
          </p>
        </div>
        <button
          onClick={onAddCategory}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          Thêm danh mục mới
        </button>
      </div>
    </div>
  );
}
