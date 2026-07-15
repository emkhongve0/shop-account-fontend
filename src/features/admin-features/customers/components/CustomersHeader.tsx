import { Plus, Download } from "lucide-react";
import Button from "../../../../components/ui/Button";

interface CustomersHeaderProps {
  totalUsers: number;
  onAddUser: () => void;
  onExport: () => void;
}

export function CustomersHeader({
  totalUsers,
  onAddUser,
  onExport,
}: CustomersHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-white text-3xl font-bold mb-2">Khách hàng</h1>
          <div className="flex items-center gap-2">
            <p className="text-slate-400">
              {totalUsers.toLocaleString()} người dùng đang hoạt động
            </p>
            <span className="bg-green-500/10 text-green-500 px-2.5 py-0.5 rounded-full text-xs font-medium">
              +142 tháng này
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={onExport}
            className="bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white"
          >
            <Download className="w-4 h-4 mr-2" />
            Xuất file
          </Button>
          <Button
            onClick={onAddUser}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Thêm thành viên
          </Button>
        </div>
      </div>
    </div>
  );
}
