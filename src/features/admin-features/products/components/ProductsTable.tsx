import { Edit, Trash2 } from "lucide-react";
import type { Product } from "../../../../data/products";

interface ProductsTableProps {
  products: Product[];
  onViewProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (product: Product) => void;
}

export function ProductsTable({
  products,
  onViewProduct,
  onEditProduct,
  onDeleteProduct,
}: ProductsTableProps) {
  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="sticky top-0 bg-[#1e293b] z-10">
            <tr className="border-b border-slate-800 text-left">
              <th className="py-4 px-6 text-slate-400 font-medium text-xs uppercase tracking-wider">
                ID
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Sản phẩm
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Danh mục
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Giá bán
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Kho hàng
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
            {products.map((product) => (
              <tr
                key={product.id}
                className="hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-4 px-6 text-slate-400 text-sm font-medium">
                  #{product.id}
                </td>
                <td className="py-4 px-4">
                  <div className="flex flex-col">
                    <span
                      className="text-white font-medium text-sm hover:text-blue-400 cursor-pointer transition-colors"
                      onClick={() => onViewProduct(product)}
                    >
                      {product.name}
                    </span>
                    <span className="text-slate-500 text-xs mt-0.5">
                      /{product.slug}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-300 text-sm">
                  {product.categoryName}
                </td>
                <td className="py-4 px-4 text-white text-sm font-semibold">
                  {product.price.toLocaleString("vi-VN")} đ
                </td>
                <td className="py-4 px-4 text-sm">
                  {product.stock === 0 ? (
                    <span className="text-red-500 bg-red-500/10 px-2.5 py-1 rounded text-xs font-medium">
                      Hết hàng
                    </span>
                  ) : (
                    <span className="text-green-500 bg-green-500/10 px-2.5 py-1 rounded text-xs font-medium">
                      Kho: {product.stock}
                    </span>
                  )}
                </td>
                <td className="py-4 px-4 text-sm">
                  {product.status === "ACTIVE" ? (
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
                      onClick={() => onEditProduct(product)}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 rounded-lg transition-colors"
                      title="Sửa"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteProduct(product)}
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
