import {} from "react";
import { useQuery } from "@tanstack/react-query";
import { MoreVertical } from "lucide-react";

interface Order {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: "completed" | "shipped" | "pending" | "canceled";
  date: string;
}

// Lấy 1 mẫu dữ liệu ảo đại diện cho table
const MOCK_ORDERS: Order[] = [
  {
    id: "#ORD-2845",
    customer: "John Williams",
    product: "iPhone 15 Pro Max",
    amount: "$1,299",
    status: "completed",
    date: "2026-02-06",
  },
];

const fetchRecentOrders = async (): Promise<Order[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_ORDERS), 300));
};

const getStatusStyles = (status: Order["status"]) => {
  switch (status) {
    case "completed":
      return "bg-green-500/10 text-green-500";
    case "shipped":
      return "bg-blue-500/10 text-blue-500";
    case "pending":
      return "bg-orange-500/10 text-orange-500";
    case "canceled":
      return "bg-red-500/10 text-red-500";
  }
};

export function RecentOrdersTable() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["admin", "recent-orders"],
    queryFn: fetchRecentOrders,
  });

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-xl p-6">
      {/* Table Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white text-lg font-semibold">Recent Orders</h3>
        <button className="text-sm text-slate-400 hover:text-white transition-colors">
          Xem tất cả
        </button>
      </div>

      {/* Table Content */}
      {isLoading ? (
        <div className="text-slate-400 text-sm py-4">Loading orders...</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-3 px-4 text-slate-400 font-medium text-sm">
                  Mã đơn hàng
                </th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium text-sm">
                  Khách hàng
                </th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium text-sm">
                  Sản phẩm
                </th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium text-sm">
                  Số lượng
                </th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium text-sm">
                  Trạng thái
                </th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium text-sm">
                  Ngày
                </th>
                <th className="text-right py-3 px-4 text-slate-400 font-medium text-sm">
                  Các hành động
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors"
                >
                  <td className="py-3 px-4 text-blue-400 font-medium text-sm">
                    {order.id}
                  </td>
                  <td className="py-3 px-4 text-white text-sm">
                    {order.customer}
                  </td>
                  <td className="py-3 px-4 text-slate-300 text-sm">
                    {order.product}
                  </td>
                  <td className="py-3 px-4 text-white font-semibold text-sm">
                    {order.amount}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusStyles(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-400 text-sm">
                    {order.date}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button className="text-slate-400 hover:text-white transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
