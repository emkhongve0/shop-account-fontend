import { useState } from "react";
import { MoreVertical, Eye, Edit, Trash2 } from "lucide-react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "admin" | "staff" | "customer";
  status: "active" | "inactive" | "banned";
  orders: number;
  totalSpent: string;
  createdAt: string;
  lastLogin: string;
  phone: string;
}

interface CustomersTableProps {
  users: User[];
  selectedUsers: string[];
  onSelectUser: (userId: string) => void;
  onSelectAll: () => void;
  onViewUser: (user: User) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (user: User) => void;
}

const getRoleBadgeStyle = (role: string) => {
  switch (role) {
    case "admin":
      return {
        text: "Quản trị",
        style: "bg-purple-500/10 text-purple-400 border border-purple-500/20",
      };
    case "staff":
      return {
        text: "Nhân viên",
        style: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
      };
    default:
      return {
        text: "Khách hàng",
        style: "bg-slate-500/10 text-slate-400 border border-slate-700/50",
      };
  }
};

const getStatusBadgeStyle = (status: string) => {
  switch (status) {
    case "active":
      return { text: "Hoạt động", style: "bg-green-500/10 text-green-400" };
    case "inactive":
      return { text: "Ngoại tuyến", style: "bg-orange-500/10 text-orange-400" };
    case "banned":
      return { text: "Đã khóa", style: "bg-red-500/10 text-red-400" };
    default:
      return { text: status, style: "bg-slate-500/10 text-slate-400" };
  }
};

export function CustomersTable({
  users,
  selectedUsers,
  onSelectAll,
  onSelectUser,
  onViewUser,
  onEditUser,
  onDeleteUser,
}: CustomersTableProps) {
  const allSelected = users.length > 0 && selectedUsers.length === users.length;
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <div className="bg-[#1e293b] border border-slate-800 rounded-xl overflow-hidden shadow-md">
      {/* Thanh xử lý tác vụ hàng loạt khi tích chọn */}
      {selectedUsers.length > 0 && (
        <div className="bg-blue-500/10 border-b border-blue-500/20 px-6 py-3 flex items-center justify-between transition-all">
          <p className="text-blue-400 text-sm font-medium">
            Đã chọn{" "}
            <span className="font-bold text-white">{selectedUsers.length}</span>{" "}
            người dùng
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors">
              Xuất danh sách chọn
            </button>
            <button className="px-3 py-1.5 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white text-xs font-medium rounded-lg transition-colors">
              Xóa mục đã chọn
            </button>
          </div>
        </div>
      )}

      {/* Cấu trúc Bảng dữ liệu */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-800/20">
              <th className="py-4 px-6 w-12 text-center">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onSelectAll}
                  className="w-4 h-4 rounded border-slate-700 text-blue-600 bg-slate-800 focus:ring-blue-500"
                />
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Thành viên
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Email
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Vai trò
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Đơn hàng
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Tổng chi tiêu
              </th>
              <th className="py-4 px-4 text-slate-400 font-medium text-xs uppercase tracking-wider">
                Ngày tham gia
              </th>
              <th className="py-4 px-6 text-right text-slate-400 font-medium text-xs uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {users.map((user) => {
              const roleBadge = getRoleBadgeStyle(user.role);
              const statusBadge = getStatusBadgeStyle(user.status);

              return (
                <tr
                  key={user.id}
                  className="hover:bg-slate-800/30 transition-colors cursor-pointer"
                  onClick={() => onViewUser(user)}
                >
                  {/* Ô checkbox chọn */}
                  <td
                    className="py-3.5 px-6 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => onSelectUser(user.id)}
                      className="w-4 h-4 rounded border-slate-700 text-blue-600 bg-slate-800 focus:ring-blue-500"
                    />
                  </td>

                  {/* Thông tin cá nhân */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-semibold text-xs">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-white font-medium text-sm truncate">
                          {user.name}
                        </p>
                        <p className="text-slate-500 text-xs mt-0.5">
                          {user.phone}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Địa chỉ email */}
                  <td className="py-3.5 px-4 text-slate-300 text-sm truncate max-w-[180px]">
                    {user.email}
                  </td>

                  {/* Quyền quản trị */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${roleBadge.style}`}
                    >
                      {roleBadge.text}
                    </span>
                  </td>

                  {/* Trạng thái hoạt động */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge.style}`}
                    >
                      {statusBadge.text}
                    </span>
                  </td>

                  {/* Số lượng đơn hàng */}
                  <td className="py-3.5 px-4 text-slate-300 text-sm">
                    <span className="text-white font-medium">
                      {user.orders}
                    </span>{" "}
                    đơn
                  </td>

                  {/* Số tiền chi tiêu */}
                  <td className="py-3.5 px-4 text-green-400 font-semibold text-sm">
                    {user.totalSpent}
                  </td>

                  {/* Ngày tham gia */}
                  <td className="py-3.5 px-4 text-slate-400 text-sm whitespace-nowrap">
                    {user.createdAt}
                  </td>

                  {/* Dropdown nút hành động */}
                  <td
                    className="py-3.5 px-6 text-right relative"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === user.id ? null : user.id,
                        )
                      }
                      className="text-slate-400 hover:text-white transition-colors p-1.5 hover:bg-slate-800 rounded-lg"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {activeDropdown === user.id && (
                      <>
                        <div
                          className="fixed inset-0 z-20"
                          onClick={() => setActiveDropdown(null)}
                        />
                        <div className="absolute right-6 mt-1 w-44 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-30 text-left py-1 overflow-hidden">
                          <button
                            onClick={() => {
                              onViewUser(user);
                              setActiveDropdown(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-300 hover:bg-slate-700 hover:text-white"
                          >
                            <Eye className="w-3.5 h-3.5 text-slate-400" />
                            Xem chi tiết
                          </button>
                          <button
                            onClick={() => {
                              onEditUser(user);
                              setActiveDropdown(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-300 hover:bg-slate-700 hover:text-white"
                          >
                            <Edit className="w-3.5 h-3.5 text-blue-400" />
                            Sửa tài khoản
                          </button>
                          <button
                            onClick={() => {
                              onDeleteUser(user);
                              setActiveDropdown(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Xóa tài khoản
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
