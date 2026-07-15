import { Plus } from "lucide-react";

interface ProductsHeaderProps {
  totalProducts: number;
  onAddProduct: () => void;
}

export function ProductsHeader({
  totalProducts,
  onAddProduct,
}: ProductsHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-white text-3xl font-bold mb-2">
            Quản lý Sản phẩm
          </h1>
          <p className="text-slate-400">
            Tổng số: {totalProducts.toLocaleString()} sản phẩm
          </p>
        </div>
        <button
          onClick={onAddProduct}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          Thêm sản phẩm mới
        </button>
      </div>
    </div>
  );
}
