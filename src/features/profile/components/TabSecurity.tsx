import { useState, useEffect } from "react";
import { profileService } from "../../profile/services/profileService";
import type {
  SecurityLogData,
  ActiveSessionData,
} from "../../../types/profile";

export default function TabSecurity() {
  const [logs, setLogs] = useState<SecurityLogData[]>([]);
  const [sessions, setSessions] = useState<ActiveSessionData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchSecurityData = async () => {
      try {
        const [logRes, ssRes] = await Promise.all([
          profileService.getSecurityLog(),
          profileService.getActiveSessions(),
        ]);

        if (isMounted) {
          if (logRes.success) setLogs(logRes.data);
          if (ssRes.success) setSessions(ssRes.data);
        }
      } catch (err: unknown) {
        console.error(
          err instanceof Error ? err.message : "Lỗi tải dữ liệu bảo mật",
        );
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchSecurityData();
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading)
    return (
      <div className="text-center py-12 text-xs font-medium text-slate-400 italic animate-pulse">
        🛡️ Đang đọc nhật ký bảo mật...
      </div>
    );

  return (
    <div className="space-y-8 animate-[fadeIn_0.15s_ease]">
      {/* 1. KHỐI PHIÊN HOẠT ĐỘNG */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
          🌐 Thiết bị đang duy trì đăng nhập
        </h3>
        <p className="text-xs text-slate-400">
          Các trình duyệt và vị trí IP đang có quyền truy cập vào tài khoản ví
          của bạn.
        </p>
        <div className="space-y-3">
          {sessions.length === 0 ? (
            <p className="text-xs text-slate-400 py-2 font-medium italic">
              Không tìm thấy phiên hoạt động nào khả dụng.
            </p>
          ) : (
            sessions.map((s: ActiveSessionData) => (
              <div
                key={s.id}
                className="flex items-center justify-between p-3.5 border border-slate-100 rounded-xl bg-slate-50/50 shadow-inner group hover:bg-slate-50/80 transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="text-2xl select-none shrink-0 filter drop-shadow-sm">
                    {s.device === "Mobile" ? "📱" : "💻"}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-700">
                      {s.device} • IP:{" "}
                      <span className="font-mono text-blue-600">{s.ip}</span>
                    </p>
                    <p
                      className="text-[11px] text-slate-400 truncate max-w-md mt-0.5"
                      title={s.userAgent}
                    >
                      {s.userAgent}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold px-2 py-0.5 rounded-full select-none shadow-sm shrink-0">
                  Online
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 2. KHỐI LOG BẢO MẬT */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
          🛡️ Nhật ký bảo mật gần đây (Tối đa 10 bản ghi)
        </h3>
        <div className="max-h-64 overflow-y-auto border border-slate-100 rounded-xl text-xs divide-y divide-slate-50 shadow-sm scrollbar-thin">
          {logs.length === 0 ? (
            <p className="p-5 text-center text-slate-400 font-medium">
              Chưa có hoạt động bảo mật nào được lưu trữ hệ thống.
            </p>
          ) : (
            logs.map((l: SecurityLogData) => (
              <div
                key={l.id}
                className="p-3.5 flex justify-between items-center hover:bg-slate-50/40 transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`font-bold px-2 py-0.5 rounded text-[9px] border uppercase shrink-0 select-none ${
                      l.action.includes("SUCCESS")
                        ? "bg-emerald-50 border-emerald-100 text-emerald-600"
                        : "bg-red-50 border-red-100 text-red-600"
                    }`}
                  >
                    {l.action}
                  </span>
                  <span className="text-slate-600 font-semibold font-mono truncate">
                    IP: {l.ip}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0 pl-2">
                  {new Date(l.createdAt).toLocaleString("vi-VN")}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
