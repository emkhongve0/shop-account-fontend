import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface ChartDataPoint {
  name: string;
  revenue: number;
  orders: number;
}

// Giữ lại 1 mẫu dữ liệu ảo đại diện cho mỗi mốc thời gian
const MOCK_REVENUE_DATA = {
  daily: [{ name: "Mon", revenue: 12400, orders: 24 }],
  weekly: [{ name: "Week 1", revenue: 85000, orders: 180 }],
  monthly: [{ name: "Jan", revenue: 320000, orders: 680 }],
};

// Giả lập API fetch dữ liệu analytics
const fetchRevenueAnalytics = async (
  period: "daily" | "weekly" | "monthly",
): Promise<ChartDataPoint[]> => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(MOCK_REVENUE_DATA[period]), 400),
  );
};

export function RevenueChart() {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("daily");

  // Quản lý server state tự động cập nhật mỗi khi biến 'period' thay đổi
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin", "revenue-analytics", period],
    queryFn: () => fetchRevenueAnalytics(period),
  });

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-6">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4">
        <h3 className="text-white text-lg font-semibold">Revenue Analytics</h3>
        <div className="flex gap-2">
          {(["daily", "weekly", "monthly"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setPeriod(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                period === type
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700 hover:text-white"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Content */}
      <div className="w-full">
        {isLoading ? (
          <div className="h-[300px] flex items-center justify-center text-slate-400 text-sm">
            Đang tải biểu đồ...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend wrapperStyle={{ paddingTop: "10px" }} />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: "#3b82f6", r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ fill: "#8b5cf6", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
