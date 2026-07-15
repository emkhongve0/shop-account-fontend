import { DollarSign, ShoppingBag, Users, Activity } from "lucide-react";
import { KPICard } from "../components/KPICard";
import { LowStockAlert } from "../components/LowStockAlert";
import { RevenueChart } from "../components/RevenueChart";
import { RecentOrdersTable } from "../components/RecentOrdersTable";
import { OrderStatusChart } from "../components/OrderStatusChart";
import { SalesByCategoryChart } from "../components/SalesByCategoryChart";
import { TopSellingProducts } from "../components/TopSellingProducts";

export function AdminDashboardPage() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      {/* Tiêu đề trang */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Dashboard Overview
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Chào mừng bạn trở lại, đây là tổng quan hiệu suất hệ thống hôm nay.
        </p>
      </div>

      {/* Lưới 1: Bốn thẻ KPI chỉ số quan trọng (Hàng trên cùng) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <KPICard
          title="Tổng doanh thu"
          value="$45,231.89"
          change={12.5}
          icon={DollarSign}
          iconBgColor="bg-blue-500/10"
          iconColor="text-blue-500"
        />
        <KPICard
          title="Đơn hàng"
          value="+2,345"
          change={8.2}
          icon={ShoppingBag}
          iconBgColor="bg-purple-500/10"
          iconColor="text-purple-500"
        />
        <KPICard
          title="Khách hàng đang hoạt động"
          value="+12,234"
          change={19.1}
          icon={Users}
          iconBgColor="bg-green-500/10"
          iconColor="text-green-500"
        />
        <KPICard
          title="Tỷ lệ chuyển đổi"
          value="3.24%"
          change={-2.4}
          icon={Activity}
          iconBgColor="bg-red-500/10"
          iconColor="text-red-500"
        />
      </div>

      {/* Lưới 2: Biểu đồ doanh thu lớn chiếm 2/3 và Cảnh báo kho hàng chiếm 1/3 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <LowStockAlert />
        </div>
      </div>

      {/* Lưới 3: Biểu đồ cột danh mục và Top sản phẩm bán chạy */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <SalesByCategoryChart />
        </div>
        <div className="lg:col-span-1">
          <OrderStatusChart />
        </div>
        <div className="lg:col-span-1">
          <TopSellingProducts />
        </div>
      </div>

      {/* Hàng dưới cùng: Bảng danh sách đơn hàng vừa cập nhật */}
      <div className="w-full">
        <RecentOrdersTable />
      </div>
    </div>
  );
}
