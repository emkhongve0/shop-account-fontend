import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  // Quản lý trạng thái đóng mở Sidebar cho toàn bộ giao diện Admin
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen w-screen bg-[#0f172a] overflow-hidden font-sans antialiased text-slate-200">
      {/* 1. Thanh Sidebar bên trái */}
      <Sidebar
        isCollapsed={isCollapsed}
        onToggle={() => setIsCollapsed(!isCollapsed)}
      />

      {/* Khoảng không gian bên phải bao gồm Header và Nội dung chính */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* 2. Thanh Header phía trên */}
        <Header />

        {/* 3. Vùng chứa nội dung trang Dashboard / Quản lý thay đổi động */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#0f172a] custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
