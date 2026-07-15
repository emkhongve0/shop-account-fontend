// src/features/admin-features/promotions/components/PromotionsFormPanel.tsx
import { useState } from "react";
import { X, Save } from "lucide-react";
import type { Coupon } from "../../../../types/promotions.types";

interface PromotionsFormPanelProps {
  coupon: Coupon | null; // Nếu null tức là đang chế độ Tạo mới
  isOpen: boolean;
  onClose: () => void;
  onSave: (coupon: Coupon) => void;
}

export function PromotionsFormPanel({
  coupon,
  isOpen,
  onClose,
  onSave,
}: PromotionsFormPanelProps) {
  if (!isOpen) return null;

  return <PanelContent coupon={coupon} onClose={onClose} onSave={onSave} />;
}

interface PanelContentProps {
  coupon: Coupon | null;
  onClose: () => void;
  onSave: (coupon: Coupon) => void;
}

function PanelContent({ coupon, onClose, onSave }: PanelContentProps) {
  const isEditMode = !!coupon;

  const [formData, setFormData] = useState<Coupon>(
    coupon || {
      id: "",
      name: "",
      discountType: "PERCENTAGE",
      discountValue: 0,
      minOrderAmount: 0,
      maxDiscountAmount: undefined,
      usageLimit: 100,
      usageCount: 0,
      startDate: new Date().toISOString().substring(0, 10),
      endDate: new Date().toISOString().substring(0, 10),
      isActive: true,
    },
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id.trim()) {
      alert("Vui lòng nhập Mã Code giảm giá");
      return;
    }
    if (!formData.name.trim()) {
      alert("Vui lòng nhập Tên chương trình");
      return;
    }
    onSave(formData);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-[#1e293b] border-l border-slate-800 shadow-2xl z-50 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#1e293b] border-b border-slate-800 p-6 flex items-center justify-between z-10">
          <h2 className="text-white text-lg font-bold">
            {isEditMode
              ? `Cập nhật mã giảm giá ${formData.id}`
              : "Tạo mã giảm giá mới"}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 hover:bg-slate-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">
              Mã Code (Chữ in hoa viết liền)
            </label>
            <input
              type="text"
              disabled={isEditMode}
              value={formData.id}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  id: e.target.value.toUpperCase().replace(/\s/g, ""),
                })
              }
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm font-mono uppercase placeholder-slate-500 disabled:opacity-50"
              placeholder="Ví dụ: SUMMER50K"
            />
          </div>

          <div>
            <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">
              Tên chương trình khuyến mãi
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm"
              placeholder="Ví dụ: Ưu đãi chào hè 2026"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">
                Loại hình giảm giá
              </label>
              <select
                value={formData.discountType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    discountType: e.target.value as Coupon["discountType"],
                  })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm cursor-pointer"
              >
                <option value="PERCENTAGE">Phần trăm (%)</option>
                <option value="FIXED_AMOUNT">Số tiền cố định (đ)</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">
                Giá trị giảm
              </label>
              <input
                type="number"
                value={formData.discountValue}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    discountValue: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">
                Đơn hàng tối thiểu (đ)
              </label>
              <input
                type="number"
                value={formData.minOrderAmount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    minOrderAmount: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm font-mono"
              />
            </div>

            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">
                Giảm tối đa (đ nếu là %)
              </label>
              <input
                type="number"
                value={formData.maxDiscountAmount || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    maxDiscountAmount: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  })
                }
                disabled={formData.discountType !== "PERCENTAGE"}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm font-mono disabled:opacity-40"
                placeholder="Không giới hạn"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">
                Ngày bắt đầu
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm font-mono cursor-pointer"
              />
            </div>

            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">
                Ngày kết thúc
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm font-mono cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider block mb-1">
              Tổng lượt sử dụng tối đa
            </label>
            <input
              type="number"
              value={formData.usageLimit}
              onChange={(e) =>
                setFormData({ ...formData, usageLimit: Number(e.target.value) })
              }
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm font-mono"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) =>
                setFormData({ ...formData, isActive: e.target.checked })
              }
              className="w-4 h-4 bg-slate-800 border-slate-700 rounded text-blue-500 focus:ring-0 cursor-pointer"
            />
            <label
              htmlFor="isActive"
              className="text-white text-sm font-medium cursor-pointer select-none"
            >
              Kích hoạt chạy chương trình ngay lập tức
            </label>
          </div>

          {/* Buttons Footer */}
          <div className="flex items-center gap-3 pt-6 border-t border-slate-800 mt-6 bg-[#1e293b] sticky bottom-0">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors"
            >
              <Save className="w-4 h-4" />
              Lưu cấu hình mã
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white px-4 py-2.5 rounded-lg font-medium text-sm transition-colors"
            >
              Hủy bỏ
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
