import {} from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface CategorySalesItem {
  category: string;
  sales: number;
  orders: number;
}

// Giữ lại 1 mẫu dữ liệu ảo đại diện
const MOCK_CATEGORY_DATA: CategorySalesItem[] = [
  { category: "Electronics", sales: 125000, orders: 450 },
];

const fetchSalesByCategory = async (): Promise<CategorySalesItem[]> => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(MOCK_CATEGORY_DATA), 300),
  );
};

export function SalesByCategoryChart() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin", "sales-by-category"],
    queryFn: fetchSalesByCategory,
  });

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-6">
      <h3 className="text-white text-lg font-semibold mb-4">
        Doanh số theo danh mục
      </h3>

      <div className="w-full">
        {isLoading ? (
          <div className="h-[300px] flex items-center justify-center text-slate-400 text-sm">
            Đang tải biểu đồ...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="category" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend wrapperStyle={{ color: "#94a3b8", paddingTop: "10px" }} />
              <Bar dataKey="sales" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="orders" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
