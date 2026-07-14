import { useState, useEffect } from "react";
import { profileService } from "../../features/profile/services/profileService";
import TabOverview from "./components/TabOverview";
import TabPassword from "./components/TabPassword";
import TabBilling from "./components/TabBilling";
import TabSecurity from "./components/TabSecurity";
import TabNotifications from "./components/TabNotifications";
import type { UserProfileData } from "../../types/profile";
import Navbar from "../../components/home/Navbar";
import { useNavigate } from "react-router-dom";
import { Footer } from "../../components/home/Footer";

type TabType =
  | "overview"
  | "password"
  | "billing"
  | "security"
  | "notifications";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  /**
   * 🌟 Đã tối ưu hóa hàm điều hướng theo kiểu mới
   * Nhận trực tiếp chuỗi URL chuẩn được truyền từ Navbar và chuyển tiếp thẳng tới react-router-dom
   */
  const handleNavigate = (page: string) => {
    navigate(page);
  };

  const fetchProfileData = async () => {
    try {
      // 🌟 Ép kiểu 'as any' để tránh lỗi gạch đỏ TypeScript kiểm tra thuộc tính .success
      const response = (await profileService.getMyProfile()) as any;
      if (response && response.success) {
        setProfile(response.data);
      }
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Không thể tải thông tin profile.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchProfileData();
    })();
  }, []);

  if (loading)
    return (
      <div className="min-h-[500px] flex items-center justify-center text-sm font-medium text-slate-500 bg-slate-50/30">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span>Đang tải dữ liệu tài khoản...</span>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-[500px] flex items-center justify-center p-8 text-center">
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 max-w-sm text-red-600 font-medium text-sm">
          ⚠️ {error}
        </div>
      </div>
    );

  const tabs = [
    { id: "overview", name: "👤 Thông tin cá nhân" },
    { id: "password", name: "🔒 Đổi mật khẩu" },
    { id: "billing", name: "💳 Lịch sử giao dịch" },
    { id: "security", name: "🛡️ Bảo mật & Thiết bị" },
    { id: "notifications", name: "🔔 Thông báo" },
  ] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      <Navbar onNavigate={handleNavigate} />
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* THANH SIDEBAR THÔNG TIN TỔNG QUAN & CHUYỂN TAB */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-500/20 shrink-0">
                {profile?.displayName?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="min-w-0 flex-1">
                <h2
                  className="font-bold text-slate-800 text-base truncate"
                  title={profile?.displayName}
                >
                  {profile?.displayName}
                </h2>
                <p
                  className="text-xs text-slate-400 truncate"
                  title={profile?.email}
                >
                  {profile?.email}
                </p>
              </div>
            </div>

            <div className="pt-3.5 border-t border-slate-100">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Số dư hiện tại
              </span>
              <p className="text-xl font-black text-emerald-600 mt-0.5">
                {profile?.balance?.toLocaleString("vi-VN")}đ
              </p>
            </div>
          </div>

          <nav className="bg-white border border-slate-100 rounded-2xl p-2 shadow-sm space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-blue-50/80 text-blue-600 shadow-sm"
                    : "text-slate-600 hover:bg-slate-50/80 hover:text-slate-900"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* VÙNG NỘI DUNG HIỂN THỊ CHI TIẾT TỪNG TAB */}
        <div className="lg:col-span-3 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm min-h-[520px]">
          {activeTab === "overview" && (
            <TabOverview profile={profile} onRefresh={fetchProfileData} />
          )}
          {activeTab === "password" && <TabPassword />}
          {activeTab === "billing" && <TabBilling />}
          {activeTab === "security" && <TabSecurity />}
          {activeTab === "notifications" && <TabNotifications />}
        </div>
      </div>
      <Footer />
    </div>
  );
}
