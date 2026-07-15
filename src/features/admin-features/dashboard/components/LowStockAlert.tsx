import {} from "react";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Package } from "lucide-react";

// Định nghĩa kiểu dữ liệu mẫu
interface LowStockItem {
  id: number;
  name: string;
  sku: string;
  stock: number;
  threshold: number;
}

// 1 Dữ liệu ảo làm mẫu (Mock Data)
const MOCK_LOW_STOCK: LowStockItem[] = [
  {
    id: 1,
    name: "iPhone 15 Pro - Space Black",
    sku: "IPH-15-PRO-BLK",
    stock: 5,
    threshold: 20,
  },
];

// Hàm giả lập fetch API (Sau này thay bằng axiosClient của bạn)
const fetchLowStockItems = async (): Promise<LowStockItem[]> => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(MOCK_LOW_STOCK), 500),
  );
};

export function LowStockAlert() {
  // Tích hợp TanStack Query quản lý state từ server
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["admin", "low-stock"],
    queryFn: fetchLowStockItems,
  });

  if (isLoading) {
    return (
      <div className="text-slate-400 text-sm p-6 bg-[#1e293b] rounded-xl">
        Đang tải thông báo...
      </div>
    );
  }

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white text-lg font-semibold flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          Cảnh báo tồn kho thấp
        </h3>
        <span className="bg-orange-500/10 text-orange-500 px-2.5 py-0.5 rounded-full text-xs font-medium">
          {items.length} Items
        </span>
      </div>

      {/* Content */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 rounded-lg bg-slate-800/50 border border-orange-500/20 hover:border-orange-500/40 transition-colors"
          >
            <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Package className="w-5 h-5 text-orange-500" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-medium text-sm truncate">
                {item.name}
              </h4>
              <p className="text-slate-400 text-xs">SKU: {item.sku}</p>
            </div>
            <div className="text-right">
              <p className="text-orange-500 font-bold text-lg leading-tight">
                {item.stock}
              </p>
              <p className="text-slate-400 text-xs">of {item.threshold}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 px-4 bg-orange-500/10 hover:bg-orange-500/20 text-orange-500 rounded-lg font-medium text-sm transition-colors">
        Nhập lại hàng cho tất cả các mặt hàng
      </button>
    </div>
  );
}
