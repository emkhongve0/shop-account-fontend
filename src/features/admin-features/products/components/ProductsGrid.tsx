import { Edit, Trash2 } from "lucide-react";
import type { Product } from "../../../../data/products";

interface ProductsGridProps {
  products: Product[];
  onViewProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (product: Product) => void;
}

export function ProductsGrid({
  products,
  onViewProduct,
  onEditProduct,
  onDeleteProduct,
}: ProductsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-[#1e293b] border border-slate-800 rounded-lg overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between"
        >
          <div
            className="p-5 cursor-pointer flex-1"
            onClick={() => onViewProduct(product)}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-500 text-xs font-mono">
                ID #{product.id}
              </span>
              {product.status === "ACTIVE" ? (
                <span className="text-green-500 bg-green-500/10 px-2 py-0.5 rounded text-xs font-medium">
                  Hoạt động
                </span>
              ) : (
                <span className="text-slate-400 bg-slate-500/10 px-2 py-0.5 rounded text-xs font-medium">
                  Tạm khóa
                </span>
              )}
            </div>

            <span className="inline-block text-purple-400 bg-purple-500/10 text-xs px-2.5 py-0.5 rounded mb-3 font-medium">
              {product.categoryName}
            </span>

            <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2 min-h-[40px]">
              {product.name}
            </h3>

            <p className="text-slate-500 text-xs mb-4 font-mono">
              /{product.slug}
            </p>

            <div className="flex items-center justify-between mt-auto">
              <div className="text-blue-500 font-bold text-base">
                {product.price.toLocaleString("vi-VN")} đ
              </div>
              {product.stock === 0 ? (
                <span className="text-red-500 bg-red-500/10 px-2 py-0.5 rounded text-xs font-medium">
                  Hết hàng
                </span>
              ) : (
                <span className="text-green-500 bg-green-500/10 px-2 py-0.5 rounded text-xs font-medium">
                  Còn: {product.stock}
                </span>
              )}
            </div>
          </div>

          <div className="px-5 py-3 border-t border-slate-800 bg-slate-900/10 flex items-center justify-end gap-2">
            <button
              onClick={() => onEditProduct(product)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 text-xs rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Edit className="w-3.5 h-3.5" /> Sửa
            </button>
            <button
              onClick={() => onDeleteProduct(product)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-red-950 text-red-500 text-xs rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> Xóa
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
