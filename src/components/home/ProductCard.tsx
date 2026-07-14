import { useState } from "react";
import { useCartStore } from "../../stores/cartStore";
import PlatformIcon from "./PlatformIcon";

// Hàm rút gọn số followers (Ví dụ: 150000 -> 150K)
function formatFollowers(n: number): string {
  if (!n) return "0";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}

// Hàm format tuổi đời tài khoản
function formatAge(months: number): string {
  if (!months) return "Mới";
  if (months >= 24) return `${Math.floor(months / 12)} năm`;
  return `${months} tháng`;
}

interface ProductCardProps {
  product: any; // Nhận Object sản phẩm chuẩn hóa từ Backend thông qua HomePage
  skeleton?: false;
}

interface SkeletonProps {
  skeleton: true;
}

export default function ProductCard(props: ProductCardProps | SkeletonProps) {
  const [added, setAdded] = useState(false);
  const add = useCartStore((s) => s.add);

  // =========================================================
  // 1. GIAO DIỆN KHUNG XƯƠNG (SKELETON LOADING) HIỆN ĐẠI
  // =========================================================
  if (props.skeleton) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col gap-4 animate-pulse">
        <div className="flex justify-between items-center">
          <div className="w-24 h-6 bg-slate-100 rounded-lg" />
          <div className="w-16 h-5 bg-slate-100 rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="w-full h-5 bg-slate-100 rounded-md" />
          <div className="w-3/4 h-5 bg-slate-100 rounded-md" />
        </div>
        <div className="flex gap-2">
          <div className="w-16 h-5 bg-slate-100 rounded-md" />
          <div className="w-20 h-5 bg-slate-100 rounded-md" />
        </div>
        <div className="w-full h-16 bg-slate-50 rounded-xl" />
        <div className="flex justify-between items-center pt-2">
          <div className="w-20 h-7 bg-slate-100 rounded-md" />
          <div className="w-24 h-9 bg-slate-100 rounded-xl" />
        </div>
      </div>
    );
  }

  const p = props.product;

  // Xử lý sự kiện thêm sản phẩm vào giỏ hàng
  const handleAddToCart = () => {
    add({
      id: p.id,
      categoryName: p.categoryName || p.platform, // Khớp với thuộc tính trong interface Product của DB
      title: p.name || p.title,
      price: p.price,
      quantity: 1,
    } as any); // Thêm "as any" nếu bạn muốn bỏ qua bộ lọc type kiểm tra nhanh của Vite

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] hover:border-blue-500/20 transition-all duration-300 flex flex-col justify-between overflow-hidden p-5">
      {/* Hiệu ứng dải màu gradient mờ nhẹ ở góc trên khi hover tăng tính thẩm mỹ */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        {/* HEADER: Tên nền tảng + Badge Trạng thái kho hàng */}
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2 bg-slate-50 group-hover:bg-blue-50 px-2.5 py-1.5 rounded-xl transition-colors duration-200">
            <PlatformIcon platform={p.platform || p.categoryName} size="sm" />
            <span className="text-xs font-bold text-slate-700 group-hover:text-blue-700 transition-colors duration-200">
              {p.platform || p.categoryName}
            </span>
          </div>

          <span
            className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
              p.stock > 0
                ? "text-emerald-600 bg-emerald-50 border border-emerald-100"
                : "text-rose-500 bg-rose-50 border border-rose-100"
            }`}
          >
            {p.stock > 0 ? `Sẵn hàng (${p.stock})` : "Hết hàng"}
          </span>
        </div>

        {/* TIÊU ĐỀ SẢN PHẨM (Khớp name / title từ Backend) */}
        <h3
          className="font-bold text-slate-800 text-[15px] leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors duration-200 mb-2.5 min-h-[42px]"
          title={p.title || p.name}
        >
          {p.title || p.name}
        </h3>

        {/* HỆ THỐNG META BADGES: Hiển thị thuộc tính chuyên sâu của Account */}
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {/* Badge Quốc gia (Nếu có dữ liệu) */}
          {p.country && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium bg-slate-100/70 text-slate-600 border border-slate-200/40">
              <span>{p.countryFlag || "🌐"}</span>
              <span>{p.country}</span>
            </span>
          )}

          {/* Badge Xác minh danh tính */}
          {p.verified !== undefined && (
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-semibold ${
                p.verified
                  ? "bg-blue-50 text-blue-600 border border-blue-100"
                  : "bg-amber-50 text-amber-600 border border-amber-100"
              }`}
            >
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M2.166 4.999A11.954 11.954 0 0010 1.944a11.954 11.954 0 007.834 3.056 11.95 11.95 0 01-1.8 8.444 11.94 11.94 0 01-6.034 4.56 11.94 11.94 0 01-6.034-4.56 11.95 11.95 0 01-1.8-8.444zM10 5a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{p.verified ? "Đã Xác Minh" : "Chưa Xác Minh"}</span>
            </span>
          )}
        </div>

        {/* MÔ TẢ NGẮN (Lọc sạch các tag HTML nếu dữ liệu admin nhập dạng Rich Text) */}
        <p className="text-xs text-slate-400 line-clamp-2 mb-4 bg-slate-50/50 p-2.5 rounded-xl border border-slate-100/50 min-h-[52px]">
          {p.description
            ? p.description.replace(/<[^>]*>/g, "")
            : "Tài khoản chất lượng cao, bàn giao thông tin tự động lập tức sau khi thanh toán thành công."}
        </p>

        {/* THÔNG SỐ KỸ THUẬT CHI TIẾT */}
        <div className="grid grid-cols-2 gap-2 bg-slate-50/80 rounded-xl p-2.5 mb-4 border border-slate-100">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Người theo dõi
            </span>
            <span className="text-sm font-black text-slate-700 mt-0.5">
              {formatFollowers(p.followers)}
            </span>
          </div>
          <div className="flex flex-col border-l border-slate-200/70 pl-3">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Tuổi tài khoản
            </span>
            <span className="text-sm font-black text-slate-700 mt-0.5">
              {formatAge(p.age)}
            </span>
          </div>
        </div>
      </div>

      {/* FOOTER CARD: Giá tiền thực tế + Cụm nút Hành động CTA */}
      <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Giá công khai
          </span>
          <span className="text-xl font-black text-emerald-600 tracking-tight">
            ${p.price.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-1 justify-end">
          {/* Nút Xem chi tiết */}
          <button
            className="p-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-600 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50/30 transition-all duration-200 active:scale-95"
            title="Xem chi tiết tài khoản"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
          </button>

          {/* Nút Mua ngay / Thêm giỏ hàng */}
          <button
            onClick={handleAddToCart}
            disabled={p.stock === 0}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all duration-200 active:scale-95 flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 ${
              added
                ? "bg-emerald-600 text-white"
                : p.stock > 0
                  ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-500/10 hover:shadow-md hover:shadow-blue-500/20"
                  : "bg-slate-100 text-slate-400"
            }`}
          >
            {added ? (
              <>
                <svg
                  className="w-3.5 h-3.5 animate-bounce"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Đã thêm!</span>
              </>
            ) : p.stock > 0 ? (
              <>
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z"
                  />
                </svg>
                <span>Mua ngay</span>
              </>
            ) : (
              <span>Hết hàng</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}