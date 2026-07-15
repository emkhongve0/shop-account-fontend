// admin-features/categories/components/CategoriesGrid.tsx
import type { Category } from "../../../../types/category.types";

interface CategoriesGridProps {
  categories: Category[];
  onViewCategory: (category: Category) => void;
  onEditCategory: (category: Category) => void;
  onDeleteCategory: (category: Category) => void;
}

export function CategoriesGrid({
  categories,
  onViewCategory,
  onEditCategory,
  onDeleteCategory,
}: CategoriesGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {categories.map((category) => (
        <div
          key={category.id}
          className="bg-[#1e293b] border border-slate-800 rounded-lg overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between"
        >
          <div
            className="p-5 cursor-pointer flex-1"
            onClick={() => onViewCategory(category)}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs bg-slate-800 text-slate-400 px-2.5 py-0.5 rounded-full font-bold border border-slate-700">
                Thứ tự: {category.displayOrder}
              </span>
              {category.status === "ACTIVE" ? (
                <span className="text-green-500 bg-green-500/10 px-2 py-0.5 rounded text-xs font-medium">
                  Hoạt động
                </span>
              ) : (
                <span className="text-slate-400 bg-slate-500/10 px-2 py-0.5 rounded text-xs font-medium">
                  Khóa
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 mb-4">
              {category.avatar ? (
                <img
                  src={category.avatar}
                  alt={category.name}
                  className="w-12 h-12 rounded-lg object-cover bg-slate-800 border border-slate-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://placehold.co/100x100/1e293b/ffffff?text=No+Img";
                  }}
                />
              ) : (
                <div className="w-12 h-12 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 text-xs">
                  No Img
                </div>
              )}
              <div>
                <h3 className="text-white font-semibold text-sm line-clamp-1 flex items-center gap-1.5">
                  <span>{category.icon || "📁"}</span>
                  <span>{category.name}</span>
                </h3>
                <p className="text-slate-500 text-xs font-mono">
                  ID #{category.id}
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs line-clamp-2 min-h-[32px] mb-4">
              {category.description || "Chưa có mô tả cho danh mục này."}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800/60 text-xs">
              <div className="text-slate-400">
                Sản phẩm:{" "}
                <span className="text-white font-bold">
                  {category.totalProducts}
                </span>
              </div>
              <div className="text-slate-400 text-right">
                Kho tài khoản:{" "}
                <span className="text-emerald-400 font-bold">
                  {category.totalAccountsAvailable}
                </span>
              </div>
            </div>
          </div>

          <div className="px-5 py-3 border-t border-slate-800 bg-slate-900/10 flex items-center justify-end gap-2">
            <button
              onClick={() => onEditCategory(category)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 text-xs rounded-lg transition-colors flex items-center gap-1.5"
            >
              Sửa
            </button>
            <button
              onClick={() => onDeleteCategory(category)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-red-950 text-red-500 text-xs rounded-lg transition-colors flex items-center gap-1.5"
            >
              Xóa
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
