// admin-features/categories/components/CategoryDetailsPanel.tsx
import { useState } from "react";
import { X, Save, Globe } from "lucide-react";
import type { Category } from "../../../../types/category.types";

interface CategoryDetailsPanelProps {
  category: Category | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (category: Category) => void;
}

export function CategoryDetailsPanel({
  category,
  isOpen,
  onClose,
  onSave,
}: CategoryDetailsPanelProps) {
  if (!isOpen || !category) return null;

  return <PanelContent category={category} onClose={onClose} onSave={onSave} />;
}

interface PanelContentProps {
  category: Category;
  onClose: () => void;
  onSave: (category: Category) => void;
}

function PanelContent({ category, onClose, onSave }: PanelContentProps) {
  const [editedCategory, setEditedCategory] = useState<Category>({
    ...category,
    seo: category.seo
      ? { ...category.seo }
      : { title: "", description: "", keywords: "" },
  });

  const handleSave = () => {
    onSave(editedCategory);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-xl bg-[#1e293b] border-l border-slate-800 shadow-2xl z-50 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#1e293b] border-b border-slate-800 p-6 flex items-center justify-between z-10">
          <h2 className="text-white text-lg font-semibold">
            {editedCategory.id === 0
              ? "Thêm danh mục mới"
              : `Chỉnh sửa danh mục #${editedCategory.id}`}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1.5 hover:bg-slate-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-6">
          <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-4">
            <h3 className="text-white text-sm font-semibold border-b border-slate-800 pb-2">
              Thông tin Cơ bản
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                  Tên danh mục
                </label>
                <input
                  type="text"
                  value={editedCategory.name}
                  onChange={(e) =>
                    setEditedCategory({
                      ...editedCategory,
                      name: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                  placeholder="Nhập tên danh mục..."
                />
              </div>

              <div>
                <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                  Thứ tự hiển thị
                </label>
                <input
                  type="number"
                  value={editedCategory.displayOrder}
                  onChange={(e) =>
                    setEditedCategory({
                      ...editedCategory,
                      displayOrder: parseInt(e.target.value, 10) || 0,
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                  placeholder="ví dụ: 1, 2, 3..."
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                  Đường dẫn ảnh (Avatar)
                </label>
                <input
                  type="text"
                  value={editedCategory.avatar}
                  onChange={(e) =>
                    setEditedCategory({
                      ...editedCategory,
                      avatar: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                  Icon đại diện (Emoji / SVG)
                </label>
                <input
                  type="text"
                  value={editedCategory.icon}
                  onChange={(e) =>
                    setEditedCategory({
                      ...editedCategory,
                      icon: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                  placeholder="ví dụ: 📁, 🎮, ⚡"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                Trạng thái danh mục
              </label>
              <select
                value={editedCategory.status}
                onChange={(e) =>
                  setEditedCategory({
                    ...editedCategory,
                    status: e.target.value,
                  })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm cursor-pointer"
              >
                <option value="ACTIVE">Hoạt động (ACTIVE)</option>
                <option value="INACTIVE">Khóa tạm thời (INACTIVE)</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                Mô tả danh mục
              </label>
              <textarea
                value={editedCategory.description}
                onChange={(e) =>
                  setEditedCategory({
                    ...editedCategory,
                    description: e.target.value,
                  })
                }
                rows={3}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm resize-none"
                placeholder="Mô tả tóm tắt..."
              />
            </div>
          </div>

          {/* Cấu hình SEO */}
          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/80 space-y-4">
            <h3 className="text-white text-sm font-semibold border-b border-slate-800 pb-2 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-blue-400" />
              Tối ưu SEO Website
            </h3>

            <div>
              <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                Tiêu đề SEO (SEO Title)
              </label>
              <input
                type="text"
                value={editedCategory.seo.title}
                onChange={(e) =>
                  setEditedCategory({
                    ...editedCategory,
                    seo: { ...editedCategory.seo, title: e.target.value },
                  })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                placeholder="Meta title hiển thị trên Google Search..."
              />
            </div>

            <div>
              <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                Từ khóa SEO (SEO Keywords)
              </label>
              <input
                type="text"
                value={editedCategory.seo.keywords}
                onChange={(e) =>
                  setEditedCategory({
                    ...editedCategory,
                    seo: { ...editedCategory.seo, keywords: e.target.value },
                  })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                placeholder="Ví dụ: netflix gia re, tai khoan premium..."
              />
            </div>

            <div>
              <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                Mô tả SEO (SEO Description)
              </label>
              <textarea
                value={editedCategory.seo.description}
                onChange={(e) =>
                  setEditedCategory({
                    ...editedCategory,
                    seo: { ...editedCategory.seo, description: e.target.value },
                  })
                }
                rows={3}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm resize-none"
                placeholder="Meta description tóm tắt ngắn để thu hút lượt click trên Google..."
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center gap-3 p-6 border-t border-slate-800 bg-[#1e293b] sticky bottom-0">
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium text-sm transition-colors"
          >
            <Save className="w-4 h-4" />
            Lưu thay đổi
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white px-4 py-2.5 rounded-lg font-medium text-sm transition-colors"
          >
            Hủy
          </button>
        </div>
      </div>
    </>
  );
}
