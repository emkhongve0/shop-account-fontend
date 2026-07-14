import { useState } from "react";
import { profileService } from "../../profile/services/profileService";
import type { ChangePasswordInput } from "../../../types/profile";

export default function TabPassword() {
  const [form, setForm] = useState<ChangePasswordInput>({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      return setMessage({
        type: "error",
        text: "Nhập lại mật khẩu mới không khớp.",
      });
    }
    setSubmitting(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await profileService.changePassword(form);
      if (res.success) {
        setMessage({
          type: "success",
          text: res.message || "Đổi mật khẩu thành công.",
        });
        setForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
      }
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Đổi mật khẩu không thành công.";
      setMessage({ type: "error", text: errorMessage });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-[fadeIn_0.15s_ease]">
      <div>
        <h3 className="text-base font-bold text-slate-800">
          🔒 Đổi mật khẩu bảo mật
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Giới hạn thay đổi mật khẩu tối đa 1 giờ một lần để bảo vệ tài khoản
          của bạn.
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

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            Mật khẩu hiện tại
          </label>
          <input
            type="password"
            value={form.oldPassword}
            onChange={(e) => setForm({ ...form, oldPassword: e.target.value })}
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-blue-600 transition-all"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            Mật khẩu mới (Tối thiểu 8 ký tự)
          </label>
          <input
            type="password"
            value={form.newPassword}
            onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-blue-600 transition-all"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            Xác nhận mật khẩu mới
          </label>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-blue-600 transition-all"
            required
          />
        </div>
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 shadow-sm"
          >
            {submitting ? "Đang cập nhật..." : "Cập nhật mật khẩu"}
          </button>
        </div>
      </form>
    </div>
  );
}
