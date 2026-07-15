// src/features/admin-features/inventory/components/InventoryFormPanel.tsx
import { useState } from "react";
import { X, Save, Database } from "lucide-react";
import type { InventoryItem } from "../../../../types/inventory.types";

interface InventoryFormPanelProps {
  item: InventoryItem | null; // Nếu null là Bulk Import
  isOpen: boolean;
  onClose: () => void;
  uniqueProducts: { id: string; name: string; categoryName: string }[];
  onSaveSingle: (item: InventoryItem) => void;
  onSaveBulk: (productId: string, accounts: string[]) => void;
}

export function InventoryFormPanel({
  item,
  isOpen,
  onClose,
  uniqueProducts,
  onSaveSingle,
  onSaveBulk,
}: InventoryFormPanelProps) {
  if (!isOpen) return null;

  return (
    <PanelContent
      item={item}
      onClose={onClose}
      uniqueProducts={uniqueProducts}
      onSaveSingle={onSaveSingle}
      onSaveBulk={onSaveBulk}
    />
  );
}

interface PanelContentProps {
  item: InventoryItem | null;
  onClose: () => void;
  uniqueProducts: { id: string; name: string; categoryName: string }[];
  onSaveSingle: (item: InventoryItem) => void;
  onSaveBulk: (productId: string, accounts: string[]) => void;
}

function PanelContent({
  item,
  onClose,
  uniqueProducts,
  onSaveSingle,
  onSaveBulk,
}: PanelContentProps) {
  const isEditMode = !!item;

  // State cho Edit Single
  const [singleItem, setSingleItem] = useState<InventoryItem>(
    item || {
      id: 0,
      productId: uniqueProducts[0]?.id || "",
      productName: uniqueProducts[0]?.name || "",
      categoryName: uniqueProducts[0]?.categoryName || "",
      accountData: "",
      status: "READY",
      importedAt: "",
    },
  );

  // State cho Bulk Import
  const [selectedProductId, setSelectedProductId] = useState(
    uniqueProducts[0]?.id || "",
  );
  const [bulkText, setBulkText] = useState("");

  const handleProductChange = (prodId: string) => {
    const matched = uniqueProducts.find((p) => p.id === prodId);
    if (matched) {
      if (isEditMode) {
        setSingleItem({
          ...singleItem,
          productId: matched.id,
          productName: matched.name,
          categoryName: matched.categoryName,
        });
      } else {
        setSelectedProductId(matched.id);
      }
    }
  };

  const handleSave = () => {
    if (isEditMode) {
      if (!singleItem.accountData.trim()) {
        alert("Vui lòng điền nội dung tài khoản");
        return;
      }
      onSaveSingle(singleItem);
    } else {
      const accounts = bulkText
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      if (accounts.length === 0) {
        alert("Vui lòng nhập danh sách tài khoản");
        return;
      }
      onSaveBulk(selectedProductId, accounts);
    }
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
          <h2 className="text-white text-lg font-semibold flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-500" />
            {isEditMode
              ? `Cập nhật tài khoản #${singleItem.id}`
              : "Nhập tài khoản hàng loạt"}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1.5 hover:bg-slate-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Lọc sản phẩm liên kết */}
          <div>
            <label className="text-slate-400 text-xs mb-1.5 block font-semibold uppercase tracking-wider">
              Liên kết tới Sản phẩm
            </label>
            <select
              value={isEditMode ? singleItem.productId : selectedProductId}
              onChange={(e) => handleProductChange(e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
            >
              {uniqueProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.categoryName})
                </option>
              ))}
            </select>
          </div>

          {isEditMode ? (
            /* Layout Chỉnh sửa một tài khoản */
            <div className="space-y-4">
              <div>
                <label className="text-slate-400 text-xs mb-1.5 block font-semibold uppercase tracking-wider">
                  Nội dung tài khoản (Account Data)
                </label>
                <input
                  type="text"
                  value={singleItem.accountData}
                  onChange={(e) =>
                    setSingleItem({
                      ...singleItem,
                      accountData: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 text-sm font-mono"
                  placeholder="tài_khoản|mật_khẩu hoặc giftcode..."
                />
              </div>

              <div>
                <label className="text-slate-400 text-xs mb-1.5 block font-semibold uppercase tracking-wider">
                  Trạng thái lưu kho
                </label>
                <select
                  value={singleItem.status}
                  onChange={(e) =>
                    setSingleItem({
                      ...singleItem,
                      status: e.target.value as InventoryItem["status"],
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
                >
                  <option value="READY">Sẵn sàng bán (READY)</option>
                  <option value="SOLD">Đã bán (SOLD)</option>
                  <option value="ERROR">Gặp lỗi hệ thống (ERROR)</option>
                </select>
              </div>
            </div>
          ) : (
            /* Layout Bulk Import */
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    Danh sách tài khoản nhập kho
                  </label>
                  <span className="text-xs text-slate-500">
                    Mỗi dòng một tài khoản
                  </span>
                </div>
                <textarea
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  rows={10}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 text-sm font-mono resize-none"
                  placeholder="Viết theo định dạng bất kỳ, ví dụ:&#10;user01@gmail.com|pass123&#10;user02@gmail.com|pass999&#10;CODE-X821-M71P"
                />
              </div>
              <p className="text-xs text-slate-500 bg-slate-900/40 border border-slate-800 p-3 rounded-lg leading-relaxed">
                💡 **Mẹo:** Hệ thống sẽ tự động tách từng dòng và thêm mới vào
                kho với trạng thái **READY** (Sẵn sàng bán).
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 p-6 border-t border-slate-800 bg-[#1e293b] sticky bottom-0">
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors"
          >
            <Save className="w-4 h-4" />
            {isEditMode ? "Cập nhật tài khoản" : "Nhập kho hàng loạt"}
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white px-4 py-2.5 rounded-lg font-medium text-sm transition-colors"
          >
            Hủy bỏ
          </button>
        </div>
      </div>
    </>
  );
}
