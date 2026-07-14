import { useState, useEffect } from "react";
import { profileService } from "../../profile/services/profileService";
import type { NotificationData } from "../../../types/profile";

export default function TabNotifications() {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotis = async (isMounted: boolean) => {
    try {
      const res = await profileService.getNotifications();

      if (res.success && isMounted) {
        const data = res.data;
        const payload =
          data && typeof data === "object" && "notifications" in data
            ? (data as { notifications: NotificationData[] }).notifications
            : Array.isArray(data)
              ? data
              : [];

        setNotifications(payload as NotificationData[]);
      }
    } catch (err: unknown) {
      console.error(
        err instanceof Error ? err.message : "Lỗi tải danh sách thông báo",
      );
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    const initNotifications = async () => {
      await fetchNotis(isMounted);
    };
    initNotifications();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleReadAll = async () => {
    try {
      // 1. Đổi giao diện sang "Đã đọc" trước để tạo cảm giác mượt mà
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));

      // 2. Gọi API xuống backend
      const res = await profileService.markAllNotificationsAsRead();

      // 3. Tải lại danh sách chuẩn từ DB (nếu res trả về không có success, hãy console.log ra xem)
      console.log("Kết quả API read-all:", res);
      await fetchNotis(true);
    } catch (err: unknown) {
      console.error("Lỗi khi đánh dấu đọc tất cả:", err);
      // Nếu lỗi thì fetch lại để khôi phục trạng thái cũ
      await fetchNotis(true);
    }
  };

  // MỚI: Hàm đánh dấu đọc cho từng thông báo
  const handleReadOne = async (id: number, currentIsRead: boolean) => {
    if (currentIsRead) return; // Nếu đã đọc rồi thì không làm gì cả

    try {
      // 1. Cập nhật giao diện UI ngay lập tức (Đổi isRead thành true trong State)
      setNotifications((prevNotis) =>
        prevNotis.map((noti) =>
          noti.id === id ? { ...noti, isRead: true } : noti,
        ),
      );

      // 2. Gửi request báo với Backend dưới nền
      await profileService.markNotificationAsRead(id);

      // 3. Gọi fetchNotis để đồng bộ lại dữ liệu chuẩn xác từ Database
      await fetchNotis(true);
    } catch  {
      // Nếu API lỗi, khôi phục lại trạng thái cũ bằng cách tải lại danh sách
      await fetchNotis(true);
    }
  };

  if (loading)
    return (
      <div className="text-center py-12 text-xs font-medium text-slate-400 italic animate-pulse">
        🔔 Đang tải thông báo...
      </div>
    );

  return (
    <div className="space-y-4 animate-[fadeIn_0.15s_ease]">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-base font-bold text-slate-800">
            🔔 Thông báo
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Xem toàn bộ thông báo trên hệ thống.
          </p>
        </div>
        {notifications.some((n: NotificationData) => !n.isRead) && (
          <button
            onClick={handleReadAll}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline transition-all whitespace-nowrap"
          >
            ✓ Đánh dấu đã đọc tất cả
          </button>
        )}
      </div>

      <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
        {notifications.length === 0 ? (
          <p className="text-center text-xs font-medium text-slate-400 py-12 italic">
            Hộp thư thông báo của bạn hiện đang trống.
          </p>
        ) : (
          notifications.map((n: NotificationData, index: number) => (
            <div
              key={`${n.id}-${index}`}
              // Thêm onClick để gọi hàm đánh dấu đọc
              onClick={() => handleReadOne(n.id, n.isRead)}
              className={`p-4 rounded-xl border transition-all ${
                n.isRead
                  ? "bg-white border-slate-100 opacity-70"
                  : "bg-blue-50/30 border-blue-100/60 shadow-sm cursor-pointer hover:border-blue-200"
              }`}
            >
              <div className="flex justify-between items-start gap-4">
                <h4
                  className={`text-xs font-bold ${n.isRead ? "text-slate-700" : "text-slate-900"}`}
                >
                  {n.title}
                </h4>
                <span className="text-[10px] text-slate-400 font-semibold whitespace-nowrap">
                  {new Date(n.createdAt).toLocaleDateString("vi-VN")}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                {n.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
