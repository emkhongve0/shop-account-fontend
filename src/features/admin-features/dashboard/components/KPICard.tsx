import {} from "react";
import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  iconBgColor: string;
  iconColor: string;
}

export function KPICard({
  title,
  value,
  change,
  icon: Icon,
  iconBgColor,
  iconColor,
}: KPICardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-[#1e293b] border border-slate-800 hover:border-slate-700 rounded-xl transition-colors p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-slate-400 text-sm font-medium mb-2">{title}</p>
          <h3 className="text-white text-3xl font-bold mb-3">{value}</h3>
          <div className="flex items-center gap-1">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-green-500" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
            <span
              className={`text-sm font-medium ${isPositive ? "text-green-500" : "text-red-500"}`}
            >
              {isPositive ? "+" : ""}
              {change}%
            </span>
            <span className="text-slate-500 text-sm ml-1">
              so với tháng trước
            </span>
          </div>
        </div>
        <div
          className={`w-12 h-12 ${iconBgColor} rounded-xl flex items-center justify-center flex-shrink-0`}
        >
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}
