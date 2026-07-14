import { useState, useRef, useEffect } from "react";
import { profileService } from "../features/profile/services/profileService";
import { useAuthStore } from "../stores/authStore";
import type { UserProfileData } from "../types/profile";
import { setAuthFailureListener } from "../config/axiosClient"; 

export function useNavbarLogic(onNavigate: (page: string) => void) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // State lưu thông tin User từ Backend
  const [currentUser, setCurrentUser] = useState<UserProfileData | null>(null);

  // Lấy token và hàm clearAuth từ Zustand store chuẩn xác
  const token = useAuthStore(
    (state) => (state as unknown as Record<string, string | null>).accessToken,
  );

  // Hàm dọn dẹp Auth dùng chung cho cả Logout chủ động và Bị đá ra do hết hạn token
  const cleanAuthStates = () => {
    const authStoreState = useAuthStore.getState() as unknown as Record<
      string,
      unknown
    >;

    // Xóa state trong Zustand
    if (typeof authStoreState.clearAuth === "function") {
      (authStoreState.clearAuth as () => void)();
    } else if (typeof authStoreState.setAuth === "function") {
      (
        authStoreState.setAuth as (
          user: null,
          token: null,
          refresh: null,
        ) => void
      )(null, null, null);
    }

    // Xóa sạch LocalStorage
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    // Reset React State để giao diện lập tức quay về Hình 2
    setCurrentUser(null);
    setUserDropdownOpen(false);
  };

  // 2. Trạng thái Đăng nhập tính toán trực tiếp: Phải dựa vào cả Token của Zustand VÀ LocalStorage một cách đồng nhất
  const isLoggedIn =
    !!token ||
    (typeof window !== "undefined"
      ? !!localStorage.getItem("accessToken")
      : false);

  // 3. LOGIC KHI HẾT HẠN TOKEN: Kết nối Axios Interceptor với Zustand để ép dọn dẹp bộ nhớ ngầm
  useEffect(() => {
    setAuthFailureListener(() => {
      console.warn(
        "=== [Navbar] Nhận tín hiệu hết hạn token từ Axios! Ép đăng xuất giao diện. ===",
      );
      cleanAuthStates();
      onNavigate("/dang-nhap"); // Đẩy người dùng về trang đăng nhập
    });
  }, [onNavigate]);

  // 4. LOGIC TẢI PROFILE: Tải thông tin nhất quán với Backend
  useEffect(() => {
    let isMounted = true;

    const loadNavbarUserProfile = async () => {
      const currentToken =
        token ||
        (typeof window !== "undefined"
          ? localStorage.getItem("accessToken")
          : null);

      if (!currentToken) {
        if (isMounted) setCurrentUser(null);
        return;
      }

      try {
        const res = (await profileService.getMyProfile()) as unknown;
        if (isMounted) {
          const resObj = res as Record<string, unknown>;
          let serverData: Record<string, unknown> | null = null;

          if (resObj && resObj.data && typeof resObj.data === "object") {
            serverData = resObj.data as Record<string, unknown>;
          } else if (resObj) {
            serverData = resObj;
          }

          if (serverData) {
            if (
              serverData.success === true &&
              serverData.data &&
              typeof serverData.data === "object"
            ) {
              setCurrentUser(serverData.data as unknown as UserProfileData);
            } else if (serverData.displayName || serverData.username) {
              setCurrentUser(serverData as unknown as UserProfileData);
            } else if (serverData.user && typeof serverData.user === "object") {
              setCurrentUser(serverData.user as unknown as UserProfileData);
            } else {
              setCurrentUser(null);
            }
          } else {
            setCurrentUser(null);
          }
        }
      } catch (err: unknown) {
        console.error("=== [Navbar] Lỗi khi gọi API Profile ===", err);
        // Nếu lỗi 401 (hết hạn), hàm listener ở trên sẽ tự xử lý, ở đây chỉ cần set null an toàn
        if (isMounted) setCurrentUser(null);
      }
    };

    loadNavbarUserProfile();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "accessToken") loadNavbarUserProfile();
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      isMounted = false;
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [token]); // Rút gọn dependency lại chỉ cần lắng nghe token từ Zustand thay đổi là đủ

  // Đóng dropdown khi click ra ngoài vùng hiển thị (Giữ nguyên)
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Nút Logout chủ động của người dùng
  const handleLogout = () => {
    cleanAuthStates();
    onNavigate("home");
  };

  return {
    mobileMenuOpen,
    setMobileMenuOpen,
    userDropdownOpen,
    setUserDropdownOpen,
    dropdownRef,
    isLoggedIn,
    currentUser,
    handleLogout,
  };
}
