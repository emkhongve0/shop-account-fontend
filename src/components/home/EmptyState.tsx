// --- EmptyState.tsx ---
export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
        <svg
          className="w-8 h-8 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803 7.5 7.5 0 0015.803 15.803z"
          />
        </svg>
      </div>
      <h3 className="text-base font-bold text-[#334155] mb-1.5">
        Không tìm thấy tài khoản thích hợp
      </h3>
      <p className="text-sm text-slate-500 max-w-xs mb-5">
        Hãy thử thay đổi hoặc làm mới bộ lọc và từ khóa tìm kiếm để tiếp tục tra
        cứu sản phẩm.
      </p>
      <button
        onClick={onReset}
        className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#2563EB] text-white hover:bg-[#1d4ed8] transition-colors duration-150 shadow-md"
      >
        Xóa Bộ Lọc
      </button>
    </div>
  );
}
