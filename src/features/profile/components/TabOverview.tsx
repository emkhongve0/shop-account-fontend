import { useState } from "react";
import { profileService } from "../../profile/services/profileService";
import type { UserProfileData } from "../../../types/profile";

interface TabOverviewProps {
  profile: UserProfileData | null;
  onRefresh: () => Promise<void> | void;
}

export default function TabOverview({ profile, onRefresh }: TabOverviewProps) {
  const [displayName, setDisplayName] = useState(profile?.displayName || "");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName.trim().length < 2) {
      return setMessage({
        type: "error",
        text: "Tên hiển thị tối thiểu 2 ký tự",
      });
    }
    setSubmitting(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await profileService.updateProfile({ displayName });
      if (res.success) {
        setMessage({
          type: "success",
          text: res.message || "Cập nhật thành công.",
        });
        await onRefresh();
      }
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Có lỗi xảy ra khi cập nhật.";
      setMessage({ type: "error", text: errorMessage });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-[fadeIn_0.15s_ease]">
      <div>
        <h3 className="text-base font-bold text-slate-800">
          👤 Thông tin cá nhân
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Xem thông tin tài khoản và điều chỉnh tên hiển thị công khai trên hệ
          thống.
        </p>
      </div>

      {message.text && (
        <div
          className={`p-3 rounded-xl text-xs font-medium border ${
            message.type === "success"
              ? "bg-emerald-50 border-emerald-100 text-emerald-600"
              : "bg-red-50 border-red-100 text-red-500"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleUpdate} className="space-y-4 max-w-md">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            Địa chỉ Email
          </label>
          <input
            type="text"
            disabled
            value={profile?.email || ""}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-400 cursor-not-allowed"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            Tên hiển thị hệ thống
          </label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-100 transition-all"
            placeholder="Nhập tên hiển thị mới"
          />
        </div>
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 shadow-sm"
          >
            {submitting ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </div>
      </form>
    </div>
  );
}
