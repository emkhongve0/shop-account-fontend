import {} from "react";
import { useQuery } from "@tanstack/react-query";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface OrderStatusItem {
  name: string;
  value: number;
  color: string;
}

// Giữ lại 1 nhóm dữ liệu đại diện đã map cứng mã màu chuẩn Figma
const MOCK_STATUS_DATA: OrderStatusItem[] = [
  { name: "Completed", value: 320, color: "#10b981" },
];

const fetchOrderStatusBreakdown = async (): Promise<OrderStatusItem[]> => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(MOCK_STATUS_DATA), 300),
  );
};

export function OrderStatusChart() {
  const { data: chartData = [], isLoading } = useQuery({
    queryKey: ["admin", "order-status-breakdown"],
    queryFn: fetchOrderStatusBreakdown,
  });

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-6">
      <h3 className="text-white text-lg font-semibold mb-4">
        Chi tiết trạng thái đơn hàng
      </h3>

      {isLoading ? (
        <div className="h-[280px] flex items-center justify-center text-slate-400 text-sm">
          Đang tải biểu đồ...
        </div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
                outerRadius={80}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Grid Indicators bên dưới */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            {chartData.map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-800/80 rounded-lg p-3"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-slate-400 text-xs font-medium">
                    {item.name}
                  </span>
                </div>
                <p className="text-white text-xl font-bold mt-1 leading-none">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
