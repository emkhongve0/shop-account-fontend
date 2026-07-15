import { useState } from "react";
import { X, Save } from "lucide-react";
import type { Product } from "../../../../data/products";

interface ProductDetailsPanelProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
}

export function ProductDetailsPanel({
  product,
  isOpen,
  onClose,
  onSave,
}: ProductDetailsPanelProps) {
  // KHÔNG dùng useEffect nữa. Nếu không có product thì return null ngay từ đầu
  if (!isOpen || !product) return null;

  return <PanelContent product={product} onClose={onClose} onSave={onSave} />;
}

// Tách phần giao diện và State chỉnh sửa thành một sub-component để reset state tự nhiên qua Key
interface PanelContentProps {
  product: Product;
  onClose: () => void;
  onSave: (product: Product) => void;
}

function PanelContent({ product, onClose, onSave }: PanelContentProps) {
  // State được khởi tạo trực tiếp và an toàn từ props
  const [editedProduct, setEditedProduct] = useState<Product>({ ...product });

  const handleSave = () => {
    onSave(editedProduct);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-[#1e293b] border-l border-slate-800 shadow-2xl z-50 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#1e293b] border-b border-slate-800 p-6 flex items-center justify-between z-10">
          <h2 className="text-white text-lg font-semibold">
            Chỉnh sửa sản phẩm #{editedProduct.id}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1.5 hover:bg-slate-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">
          <div>
            <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
              Tên sản phẩm
            </label>
            <input
              type="text"
              value={editedProduct.name}
              onChange={(e) =>
                setEditedProduct({ ...editedProduct, name: e.target.value })
              }
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
            />
          </div>

          <div>
            <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
              Đường dẫn SEO (Slug)
            </label>
            <input
              type="text"
              value={editedProduct.slug}
              onChange={(e) =>
                setEditedProduct({ ...editedProduct, slug: e.target.value })
              }
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                Danh mục
              </label>
              <input
                type="text"
                value={editedProduct.categoryName}
                onChange={(e) =>
                  setEditedProduct({
                    ...editedProduct,
                    categoryName: e.target.value,
                  })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
              />
            </div>

            <div>
              <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                Trạng thái
              </label>
              <select
                value={editedProduct.status}
                onChange={(e) =>
                  setEditedProduct({ ...editedProduct, status: e.target.value })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm cursor-pointer"
              >
                <option value="ACTIVE">Hoạt động (ACTIVE)</option>
                <option value="INACTIVE">Khóa (INACTIVE)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                Giá bán (đ)
              </label>
              <input
                type="number"
                value={editedProduct.price}
                onChange={(e) =>
                  setEditedProduct({
                    ...editedProduct,
                    price: parseFloat(e.target.value) || 0,
                  })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
              />
            </div>

            <div>
              <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
                Số lượng tồn kho
              </label>
              <input
                type="number"
                value={editedProduct.stock}
                onChange={(e) =>
                  setEditedProduct({
                    ...editedProduct,
                    stock: parseInt(e.target.value, 10) || 0,
                  })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 text-xs mb-1.5 block font-medium uppercase tracking-wider">
              Mô tả sản phẩm
            </label>
            <textarea
              value={editedProduct.description}
              onChange={(e) =>
                setEditedProduct({
                  ...editedProduct,
                  description: e.target.value,
                })
              }
              rows={4}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm resize-none"
            />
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
