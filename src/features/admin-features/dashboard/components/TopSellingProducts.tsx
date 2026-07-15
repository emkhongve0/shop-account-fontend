import {} from "react";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Package } from "lucide-react";

interface ProductRanking {
  id: number;
  name: string;
  category: string;
  sales: number;
  revenue: string;
  image: string;
}

// Giữ lại 1 mẫu dữ liệu ảo đại diện theo yêu cầu
const MOCK_TOP_PRODUCTS: ProductRanking[] = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    category: "Electronics",
    sales: 1245,
    revenue: "$1,245,000",
    image:
      "https://images.unsplash.com/photo-1763541398528-83c5bf720883?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
  },
];

const fetchTopSellingProducts = async (): Promise<ProductRanking[]> => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(MOCK_TOP_PRODUCTS), 300),
  );
};

export function TopSellingProducts() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin", "top-selling-products"],
    queryFn: fetchTopSellingProducts,
  });

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-6">
      <h3 className="text-white text-lg font-semibold mb-4">
        Các sản phẩm bán chạy nhất
      </h3>

      {isLoading ? (
        <div className="text-slate-400 text-sm py-4">
          Đang tải các sản phẩm hàng đầu...
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-4 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors border border-slate-700/30"
            >
              {/* Product Image Wrapper */}
              <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-700 flex-shrink-0 flex items-center justify-center border border-slate-600">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Xử lý fallback ảnh bị lỗi trực tiếp bằng code
                      e.currentTarget.style.display = "none";
                      e.currentTarget.parentElement?.classList.add("p-2");
                    }}
                  />
                ) : (
                  <Package className="w-5 h-5 text-slate-400" />
                )}
              </div>

              {/* Product Details */}
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-medium text-sm truncate">
                  {product.name}
                </h4>
                <p className="text-slate-400 text-xs mt-0.5">
                  {product.category}
                </p>
              </div>

              {/* Sales & Revenue Stats */}
              <div className="text-right flex-shrink-0">
                <p className="text-white font-semibold text-sm">
                  {product.revenue}
                </p>
                <div className="flex items-center gap-1 justify-end mt-0.5">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  <span className="text-slate-400 text-xs">
                    {product.sales} sales
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
