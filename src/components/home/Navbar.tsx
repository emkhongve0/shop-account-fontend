import { useEffect, useState, useRef } from "react";
import { useNavbarLogic } from "../../hooks/useNavbarLogic";
import { walletService } from "../../features/wallet/services/walletService";
import { profileService } from "../../features/profile/services/profileService";
import { ROUTES } from "../../config/routes.config"; // 🌟 IMPORT KIỂU ĐƯỜNG DẪN MỚI TẬP TRUNG (Chỉnh lại path nếu cần)

interface NavbarProps {
  // 🌟 Thay đổi kiểu dữ liệu cũ thành string để nhận đường dẫn từ ROUTES linh hoạt
  onNavigate: (page: string) => void;
}

interface MiniNotification {
  id: number;
  title: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

const NAV_LINKS = [
  "Trang chủ",
  "Danh mục",
  "Tài khoản mới",
  "Bán chạy nhất",
  "Liên hệ",
] as const;

export default function Navbar({ onNavigate }: NavbarProps) {
  const [balance, setBalance] = useState<number | null>(null);

  // State quản lý Dropdown thông báo và dữ liệu thông báo thu nhỏ
  const [notiDropdownOpen, setNotiDropdownOpen] = useState(false);
  const [miniNotis, setMiniNotis] = useState<MiniNotification[]>([]);
  const notiDropdownRef = useRef<HTMLDivElement>(null);

  const {
    mobileMenuOpen,
    setMobileMenuOpen,
    userDropdownOpen,
    setUserDropdownOpen,
    dropdownRef,
    isLoggedIn,
    currentUser,
    handleLogout,
  } = useNavbarLogic(onNavigate as any); // Ép kiểu tạm thời để hook useNavbarLogic cũ hoạt động mà không lỗi

  // Lấy dữ liệu số dư ví
  useEffect(() => {
    const fetchUserBalance = async () => {
      if (isLoggedIn) {
        try {
          const response = (await walletService.getWalletDetails()) as any;

          if (response.success) {
            setBalance(response.data.currentBalance);
          }
        } catch (error) {
          console.error("Lỗi đồng bộ số dư ví lên thanh điều hướng:", error);
        }
      } else {
        setBalance(null);
      }
    };
    fetchUserBalance();
  }, [isLoggedIn, userDropdownOpen]);

  // Khai báo hàm kích hoạt tải lại dữ liệu dùng khi người dùng click đọc thông báo lẻ
  const triggerReloadNotifications = async () => {
    if (!isLoggedIn) return;
    try {
      const response = await profileService.getNotifications();
      if (response.success && response.data) {
        const rawData = response.data as unknown as Record<string, unknown>;
        let list: MiniNotification[] = [];

        if (Array.isArray(response.data)) {
          list = response.data as MiniNotification[];
        } else if (rawData && Array.isArray(rawData.notifications)) {
          list = rawData.notifications as MiniNotification[];
        }
        setMiniNotis(list);
      }
    } catch (error) {
      console.error("Lỗi tải thông báo:", error);
    }
  };

  // 🛠️ ĐƯA HÀM FETCH VÀO TRONG EFFECT ĐỂ TRÁNH LỖI CASCADING VÀ MISSING DEPENDENCY
  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchMiniNotis = async () => {
      try {
        const response = await profileService.getNotifications();
        if (response.success && response.data) {
          const rawData = response.data as unknown as Record<string, unknown>;
          let list: MiniNotification[] = [];

          if (Array.isArray(response.data)) {
            list = response.data as MiniNotification[];
          } else if (rawData && Array.isArray(rawData.notifications)) {
            list = rawData.notifications as MiniNotification[];
          }
          setMiniNotis(list);
        }
      } catch (error) {
        console.error("Lỗi tải thông báo thu nhỏ:", error);
      }
    };

    fetchMiniNotis();

    const interval = setInterval(fetchMiniNotis, 30000);
    return () => clearInterval(interval);
  }, [isLoggedIn]);

  // Click bên ngoài để đóng hộp thông báo popup
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        notiDropdownRef.current &&
        !notiDropdownRef.current.contains(event.target as Node)
      ) {
        setNotiDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Xử lý khi nhấn vào 1 thông báo thu nhỏ trên popup
  const handleMiniNotiClick = async (noti: MiniNotification) => {
    setNotiDropdownOpen(false);
    if (!noti.isRead) {
      try {
        await profileService.markNotificationAsRead(noti.id);
        triggerReloadNotifications();
      } catch (err) {
        console.error(err);
      }
    }
    // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
    onNavigate(ROUTES.PROFILE);
  };

  // Đếm số lượng thông báo chưa đọc để hiển thị chấm đỏ báo hiệu
  const unreadCount = miniNotis.filter((n) => !n.isRead).length;

  const handleLinkClick = (
    e: React.MouseEvent,
    link: (typeof NAV_LINKS)[number],
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (link === "Trang chủ") {
      // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
      onNavigate(ROUTES.HOME);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm shadow-slate-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between md:grid md:grid-cols-3 h-16">
          {/* Logo hệ thống */}
          <div className="flex items-center justify-start">
            <div
              className="flex items-center gap-2.5 shrink-0 cursor-pointer group"
              // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
              onClick={() => onNavigate(ROUTES.HOME)}
            >
              <div className="w-8 h-8 rounded-xl bg-[#2563EB] shadow-md shadow-blue-500/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="font-bold text-[#334155] text-sm hidden sm:block group-hover:text-blue-600 transition-colors duration-150">
                Shop Tài Khoản
              </span>
            </div>
          </div>

          {/* Thanh điều hướng chính */}
          <nav className="hidden lg:flex items-center justify-between w-full max-w-xl mx-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                onClick={(e) => handleLinkClick(e, link)}
                className="px-3 py-1.5 rounded-lg text-sm text-slate-500 hover:text-[#334155] hover:bg-slate-50 transition-all duration-150 whitespace-nowrap font-medium text-center flex-1"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Khối Thông báo popup & Dropdown Profile */}
          <div className="flex items-center justify-end gap-3 relative">
            {/* 🔔 KHỐI QUẢ CHUÔNG THÔNG BÁO VỚI BOX ĐỔ XUỐNG */}
            {isLoggedIn && (
              <div className="relative" ref={notiDropdownRef}>
                <button
                  onClick={() => setNotiDropdownOpen(!notiDropdownOpen)}
                  className={`p-2 rounded-xl border transition-all duration-150 relative ${
                    notiDropdownOpen
                      ? "text-blue-600 bg-blue-50 border-blue-100"
                      : "text-slate-400 hover:text-slate-600 hover:bg-slate-50 border-transparent hover:border-slate-100"
                  }`}
                  aria-label="Notifications"
                >
                  <svg
                    className={`w-5 h-5 ${unreadCount > 0 ? "animate-[wiggle_1s_ease-in-out_infinite]" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>

                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1 shadow-sm shadow-red-500/40 animate-pulse">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </button>

                {/* Hộp Box nhỏ đổ xuống (Notification Popup Card) */}
                {notiDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-slate-100 rounded-2xl shadow-xl py-2 z-50 origin-top-right animate-[fadeIn_0.12s_ease]">
                    <div className="px-4 py-2 border-b border-slate-50 flex items-center justify-between">
                      <span className="font-bold text-slate-800 text-sm">
                        Thông báo gần đây
                      </span>
                      {unreadCount > 0 && (
                        <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-bold">
                          {unreadCount} mới
                        </span>
                      )}
                    </div>

                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-50">
                      {miniNotis.length === 0 ? (
                        <div className="p-6 text-center text-slate-400 text-xs">
                          📭 Hộp thư của bạn trống
                        </div>
                      ) : (
                        miniNotis.slice(0, 5).map((noti) => (
                          <div
                            key={noti.id}
                            onClick={() => handleMiniNotiClick(noti)}
                            className={`p-3 text-left cursor-pointer transition-all hover:bg-slate-50 flex items-start gap-2.5 ${
                              !noti.isRead ? "bg-blue-50/20" : ""
                            }`}
                          >
                            <div className="mt-1.5 shrink-0">
                              <span
                                className={`block w-2 h-2 rounded-full ${!noti.isRead ? "bg-blue-500 animate-pulse" : "bg-slate-200"}`}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-xs truncate ${!noti.isRead ? "font-bold text-slate-800" : "text-slate-600"}`}
                              >
                                {noti.title}
                              </p>
                              <p className="text-[11px] text-slate-400 truncate mt-0.5">
                                {noti.content}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="px-3 pt-2 border-t border-slate-50">
                      <button
                        onClick={() => {
                          setNotiDropdownOpen(false);
                          // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
                          onNavigate(ROUTES.PROFILE);
                        }}
                        className="w-full text-center py-1.5 rounded-xl text-xs font-semibold bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-all"
                      >
                        Xem tất cả thông báo
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Menu tài khoản */}
            <div className="flex items-center gap-2">
              {!isLoggedIn ? (
                <div className="flex items-center gap-5 pr-2 select-none">
                  <a
                    href={ROUTES.LOGIN}
                    onClick={(e) => {
                      e.preventDefault();
                      // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
                      onNavigate(ROUTES.LOGIN);
                    }}
                    className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-150"
                  >
                    Đăng Nhập
                  </a>
                  <a
                    href={ROUTES.REGISTER}
                    onClick={(e) => {
                      e.preventDefault();
                      // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
                      onNavigate(ROUTES.REGISTER);
                    }}
                    className="px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 rounded-full shadow-md shadow-blue-500/10 hover:shadow-lg transition-all duration-200 transform active:scale-95"
                  >
                    Đăng Ký
                  </a>
                </div>
              ) : (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setUserDropdownOpen((v) => !v)}
                    className="p-1.5 pr-3 rounded-xl text-slate-500 hover:text-[#334155] hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all duration-150 focus:outline-none flex items-center gap-2"
                    aria-label="User menu"
                  >
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                      {currentUser?.displayName
                        ? currentUser.displayName.charAt(0).toUpperCase()
                        : "✦"}
                    </div>
                    <span className="text-xs font-semibold text-slate-700 hidden md:block max-w-[100px] truncate">
                      {currentUser?.displayName}
                    </span>
                    <svg
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${userDropdownOpen ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-100 rounded-2xl shadow-xl py-1.5 z-50 origin-top-right animate-[fadeIn_0.12s_ease] divide-y divide-slate-100">
                      {/* Bản sao thông tin tài khoản */}
                      <div className="px-3.5 py-3 bg-gradient-to-b from-slate-50/60 to-white flex items-center gap-3 select-none">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-sm shrink-0 font-bold text-sm">
                          {currentUser?.displayName
                            ? currentUser.displayName.charAt(0).toUpperCase()
                            : "✦"}
                        </div>
                        <div className="min-w-0 flex-1 flex flex-col justify-center">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">
                            Tài khoản của bạn
                          </p>
                          <p className="text-sm font-semibold text-slate-700 truncate">
                            {currentUser?.displayName}
                          </p>
                        </div>
                      </div>

                      {/* Các chức năng menu */}
                      <div className="p-1 space-y-0.5">
                        <button
                          onClick={() => {
                            // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
                            onNavigate(ROUTES.PROFILE);
                            setUserDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-all duration-150 font-medium text-left"
                        >
                          Thông tin của tôi
                        </button>

                        <button
                          onClick={() => {
                            // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
                            onNavigate(ROUTES.PROFILE);
                            setUserDropdownOpen(false);
                          }}
                          className="w-full flex items-center justify-between px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-all duration-150"
                        >
                          <span className="font-medium">Ví tiền</span>
                          <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg text-xs">
                            {balance !== null
                              ? `${balance.toLocaleString()}đ`
                              : "0đ"}
                          </span>
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
                            onNavigate(ROUTES.DEPOSIT);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-all duration-150 text-left group"
                        >
                          <svg
                            className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                          <span className="font-medium group-hover:text-blue-600 transition-colors">
                            Nạp tiền
                          </span>
                        </button>

                        <button
                          onClick={() => {
                            // 🌟 SỬ DỤNG LINK MỚI TẬP TRUNG
                            onNavigate(ROUTES.PROFILE);
                            setUserDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-all duration-150 font-medium text-left"
                        >
                          Lịch sử nạp tiền
                        </button>
                      </div>

                      {/* Nút Đăng xuất */}
                      <div className="p-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-500 hover:bg-red-50/60 rounded-xl font-medium transition-all duration-150 text-left"
                        >
                          Đăng xuất
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Trigger */}
            <button
              className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-all duration-150"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Container */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 py-3 space-y-1 animate-[fadeIn_0.15s_ease]">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                onClick={(e) => handleLinkClick(e, link)}
                className="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
