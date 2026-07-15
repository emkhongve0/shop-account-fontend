// src/features/admin-features/inventory/components/InventoryTable.tsx
import { Trash2, Edit2, AlertOctagon } from "lucide-react";
import type { InventoryItem } from "../../../../types/inventory.types";

interface InventoryTableProps {
  items: InventoryItem[];
  onEdit: (item: InventoryItem) => void;
  onDelete: (id: number) => void;
  onMarkError: (id: number) => void;
}

export function InventoryTable({
  items,
  onEdit,
  onDelete,
  onMarkError,
}: InventoryTableProps) {
  const getStatusBadge = (status: InventoryItem["status"]) => {
    switch (status) {
      case "READY":
        return (
          <span className="text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-md text-xs font-semibold">
            Sẵn sàng bán
          </span>
        );
      case "SOLD":
        return (
          <span className="text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md text-xs font-semibold">
            Đã bán
          </span>
        );
      case "ERROR":
        return (
          <span className="text-rose-500 bg-rose-500/10 px-2.5 py-1 rounded-md text-xs font-semibold">
            Lỗi hệ thống
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 text-left bg-slate-900/30">
              <th className="py-4 px-6 text-slate-400 font-medium text-xs uppercase tracking-wider w-16">
                ID
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Sản phẩm liên kết
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Danh mục
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Nội dung tài khoản (Account Data)
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Ngày nhập kho
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Chi tiết bán ra
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="py-4 px-6 text-slate-400 font-medium text-xs uppercase tracking-wider text-right">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {items.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-4 px-6 text-slate-400 font-mono text-sm">
                  #{item.id}
                </td>
                <td className="py-4 px-4">
                  <div className="flex flex-col">
                    <span className="text-white font-semibold text-sm">
                      {item.productName}
                    </span>
                    <span className="text-slate-500 text-xs">
                      SKU: {item.productId}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-slate-300 text-sm">
                    {item.categoryName}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div
                    className="bg-slate-900/50 border border-slate-800 rounded px-2.5 py-1.5 font-mono text-xs text-emerald-400 max-w-xs truncate"
                    title={item.accountData}
                  >
                    {item.accountData}
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-400 text-xs font-mono">
                  {item.importedAt}
                </td>
                <td className="py-4 px-4">
                  {item.soldAt ? (
                    <div className="flex flex-col gap-0.5">
                      <span className="text-slate-300 text-xs font-mono">
                        {item.soldAt}
                      </span>
                      {item.orderId && (
                        <span className="text-blue-400 text-xs font-semibold">
                          Đơn: #{item.orderId}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-slate-600 italic text-xs">
                      Chưa bán ra
                    </span>
                  )}
                </td>
                <td className="py-4 px-4">{getStatusBadge(item.status)}</td>
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 rounded-lg transition-colors"
                      title="Chỉnh sửa tài khoản"
                    >
                      <Edit2 className="w-4.5 h-4.5" />
                    </button>
                    {item.status === "READY" && (
                      <button
                        onClick={() => onMarkError(item.id)}
                        className="p-1.5 bg-slate-800 hover:bg-amber-950/60 text-amber-500 rounded-lg transition-colors"
                        title="Đánh dấu lỗi"
                      >
                        <AlertOctagon className="w-4.5 h-4.5" />
                      </button>
                    )}
                    <button
                      onClick={() => onDelete(item.id)}
                      className="p-1.5 bg-slate-800 hover:bg-red-950 text-red-500 rounded-lg transition-colors"
                      title="Xóa khỏi kho"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
