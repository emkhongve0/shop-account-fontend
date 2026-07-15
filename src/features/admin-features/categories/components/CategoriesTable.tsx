// admin-features/categories/components/CategoriesTable.tsx
import { Edit, Trash2 } from "lucide-react";
import type { Category } from "../../../../types/category.types";

interface CategoriesTableProps {
  categories: Category[];
  onViewCategory: (category: Category) => void;
  onEditCategory: (category: Category) => void;
  onDeleteCategory: (category: Category) => void;
}

export function CategoriesTable({
  categories,
  onViewCategory,
  onEditCategory,
  onDeleteCategory,
}: CategoriesTableProps) {
  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 text-left bg-slate-900/30">
              <th className="py-4 px-6 text-slate-400 font-medium text-xs uppercase tracking-wider w-16">
                Stt Sắp xếp
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Ảnh / Icon
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Tên danh mục
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Mô tả
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider text-center">
                Sản phẩm
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider text-center">
                Tài khoản có sẵn
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="py-4 px-6 text-slate-400 font-medium text-xs uppercase tracking-wider text-right">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {categories.map((category) => (
              <tr
                key={category.id}
                className="hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-4 px-6 text-center text-slate-300 font-mono text-sm">
                  <span className="bg-slate-800 text-slate-400 px-2.5 py-1 rounded-md font-bold border border-slate-700">
                    {category.displayOrder}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2.5">
                    {category.avatar ? (
                      <img
                        src={category.avatar}
                        alt={category.name}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-800 border border-slate-700"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://placehold.co/100x100/1e293b/ffffff?text=No+Img";
                        }}
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 text-xs">
                        No Img
                      </div>
                    )}
                    <div className="text-xl" title="Icon hiển thị">
                      {category.icon || "📁"}
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex flex-col">
                    <span
                      className="text-white font-semibold text-sm hover:text-blue-400 cursor-pointer transition-colors"
                      onClick={() => onViewCategory(category)}
                    >
                      {category.name}
                    </span>
                    <span className="text-slate-500 text-xs mt-0.5">
                      ID: #{category.id}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-400 text-sm max-w-xs truncate">
                  {category.description || (
                    <span className="text-slate-600 italic">Chưa có mô tả</span>
                  )}
                </td>
                <td className="py-4 px-4 text-center text-white text-sm font-semibold">
                  <span className="text-blue-400">
                    {category.totalProducts}
                  </span>
                </td>
                <td className="py-4 px-4 text-center text-sm font-semibold">
                  <span className="text-emerald-400">
                    {category.totalAccountsAvailable}
                  </span>
                </td>
                <td className="py-4 px-4 text-sm">
                  {category.status === "ACTIVE" ? (
                    <span className="text-green-500 bg-green-500/10 px-2.5 py-1 rounded text-xs font-medium">
                      Hoạt động
                    </span>
                  ) : (
                    <span className="text-slate-400 bg-slate-500/10 px-2.5 py-1 rounded text-xs font-medium">
                      Tạm khóa
                    </span>
                  )}
                </td>
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEditCategory(category)}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 rounded-lg transition-colors"
                      title="Chỉnh sửa"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteCategory(category)}
                      className="p-1.5 bg-slate-800 hover:bg-red-950 text-red-500 rounded-lg transition-colors"
                      title="Xóa"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
