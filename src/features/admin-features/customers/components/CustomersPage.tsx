import { useState } from "react";
import { CustomersHeader } from "../components/CustomersHeader";
import {
  CustomersFilters,
  type FilterState,
} from "../components/CustomersFilters";
import { CustomersTable, type User } from "../components/CustomersTable";
import { Pagination } from "../components/Pagination";
import { UserDetailsPanel } from "../components/UserDetailsPanel";

// Mock Data chuẩn hóa theo cấu trúc của CustomersTable để hiển thị thực tế
const MOCK_USERS: User[] = [
  {
    id: "user-1",
    name: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    avatar: "",
    role: "customer",
    status: "active",
    orders: 12,
    totalSpent: "15.400.000 đ",
    createdAt: "15/01/2026",
    lastLogin: "14/07/2026 21:00",
    phone: "0901234567",
  },
  {
    id: "user-2",
    name: "Trần Thị B",
    email: "tranthib@example.com",
    avatar: "",
    role: "staff",
    status: "active",
    orders: 45,
    totalSpent: "42.150.000 đ",
    createdAt: "10/11/2025",
    lastLogin: "14/07/2026 22:30",
    phone: "0912345678",
  },
  {
    id: "user-3",
    name: "Phạm Văn C",
    email: "phamvanc@example.com",
    avatar: "",
    role: "customer",
    status: "inactive",
    orders: 3,
    totalSpent: "1.200.000 đ",
    createdAt: "02/03/2026",
    lastLogin: "10/06/2026 08:15",
    phone: "0987654321",
  },
  {
    id: "user-4",
    name: "Lê Văn D",
    email: "levand@example.com",
    avatar: "",
    role: "admin",
    status: "active",
    orders: 0,
    totalSpent: "0 đ",
    createdAt: "01/01/2025",
    lastLogin: "14/07/2026 23:11",
    phone: "0933445566",
  },
  {
    id: "user-5",
    name: "Hoàng Thị E",
    email: "hoangthie@example.com",
    avatar: "",
    role: "customer",
    status: "banned",
    orders: 8,
    totalSpent: "9.800.000 đ",
    createdAt: "20/12/2025",
    lastLogin: "15/05/2026 14:20",
    phone: "0977889900",
  },
];

export function CustomersPage() {
  // 1. Quản lý trạng thái bộ lọc (Filters)
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: "all",
    role: "all",
    dateRange: "all",
  });

  // 2. Quản lý trạng thái phân trang (Pagination)
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // 3. Quản lý trạng thái tích chọn hàng loạt (Bulk Selection)
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  // 4. Quản lý trạng thái mở Panel chi tiết (Detail Panel)
  const [selectedUserForDetail, setSelectedUserForDetail] =
    useState<User | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Xử lý làm sạch bộ lọc
  const handleClearFilters = () => {
    setFilters({
      search: "",
      status: "all",
      role: "all",
      dateRange: "all",
    });
    setCurrentPage(1);
  };

  // Xử lý chọn/bỏ chọn từng hàng của bảng
  const handleSelectUser = (userId: string) => {
    setSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  };

  // Xử lý chọn/bỏ chọn tất cả các hàng
  const handleSelectAll = () => {
    if (selectedUsers.length === MOCK_USERS.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(MOCK_USERS.map((user) => user.id));
    }
  };

  // Xử lý khi bấm xem chi tiết người dùng
  const handleViewUser = (user: User) => {
    setSelectedUserForDetail(user);
    setIsPanelOpen(true);
  };

  // Các hàm callback xử lý sự kiện sửa, xóa (Tùy biến logic API sau này)
  const handleEditUser = (user: User) => {
    console.log("Sửa thông tin người dùng:", user);
  };

  const handleDeleteUser = (user: User) => {
    console.log("Xóa tài khoản người dùng:", user);
  };

  return (
    <div className="space-y-6">
      {/* Thanh tiêu đề quản lý thành viên */}
      <CustomersHeader
        totalUsers={MOCK_USERS.length}
        onAddUser={() => console.log("Thêm thành viên mới")}
        onExport={() => console.log("Xuất file báo cáo tổng hợp")}
      />

      {/* Bộ lọc nâng cao */}
      <CustomersFilters
        filters={filters}
        onFiltersChange={(newFilters) => {
          setFilters(newFilters);
          setCurrentPage(1); // Reset về trang 1 khi thay đổi tiêu chí lọc
        }}
        onClearFilters={handleClearFilters}
      />

      {/* Bảng dữ liệu Khách hàng */}
      <CustomersTable
        users={MOCK_USERS}
        selectedUsers={selectedUsers}
        onSelectUser={handleSelectUser}
        onSelectAll={handleSelectAll}
        onViewUser={handleViewUser}
        onEditUser={handleEditUser}
        onDeleteUser={handleDeleteUser}
      />

      {/* Phân trang hệ thống */}
      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(MOCK_USERS.length / itemsPerPage) || 1}
        totalItems={MOCK_USERS.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(items) => {
          setItemsPerPage(items);
          setCurrentPage(1); // Reset về trang 1 khi đổi số dòng hiển thị
        }}
      />

      {/* Khung trượt thông tin chi tiết người dùng bên phải */}
      <UserDetailsPanel
        user={selectedUserForDetail}
        isOpen={isPanelOpen}
        onClose={() => {
          setIsPanelOpen(false);
          setSelectedUserForDetail(null);
        }}
        onEdit={() => {
          if (selectedUserForDetail) handleEditUser(selectedUserForDetail);
        }}
        onDisable={() => {
          if (selectedUserForDetail)
            console.log(
              "Thay đổi trạng thái kích hoạt:",
              selectedUserForDetail.id,
            );
        }}
        onResetPassword={() => {
          if (selectedUserForDetail)
            console.log(
              "Yêu cầu đặt lại mật khẩu cho:",
              selectedUserForDetail.email,
            );
        }}
      />
    </div>
  );
}
