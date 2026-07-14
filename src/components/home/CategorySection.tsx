import { useEffect, useState } from "react";
import { CategoryService } from "../../services/category.service";
import type { Category } from "../../types/category.types";
import type { Platform } from "../../data/products";
import PlatformIcon from "./PlatformIcon";

interface CategorySectionProps {
  onSelect: (p: Platform) => void;
  active: Platform | null;
}

export default function CategorySection({
  onSelect,
  active,
}: CategorySectionProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CategoryService.getAll()
      .then((res) => {
        if (res.success) {
          setCategories(res.data);
        }
      })
      .catch((err) => console.error("Lỗi tải danh mục:", err))
      .finally(() => setLoading(false));
  }, []);

  // Giao diện Skeleton Loading hiện đại hơn
  if (loading) {
    return (
      <section className="py-8 animate-pulse">
        <div className="max-w-7xl mx-auto">
          <div className="h-6 w-48 bg-slate-200 rounded-md mb-6" />
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-4">
            {[...Array(7)].map((_, idx) => (
              <div
                key={idx}
                className="h-28 bg-slate-100 rounded-2xl border border-slate-200/60"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8" aria-labelledby="platform-heading">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2
              id="platform-heading"
              className="text-lg font-bold text-slate-800 tracking-tight"
            >
              Danh mục
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Tìm kiếm tài khoản theo danh mục
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-4">
          {categories.map((cat) => {
            const isActive = active === cat.name;
            return (
              <button
                key={cat.id}
                onClick={() => onSelect(cat.name as Platform)}
                className={`group relative flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border text-center transition-all duration-300 transform hover:-translate-y-1 ${
                  isActive
                    ? "border-blue-600 bg-gradient-to-b from-blue-50/50 to-blue-50 text-blue-600 shadow-lg shadow-blue-500/10 z-10"
                    : "border-slate-200/80 bg-white text-slate-700 hover:border-blue-400/60 hover:shadow-xl hover:shadow-slate-100"
                }`}
              >
                {/* Đốm sáng nhẹ phía sau icon khi active */}
                {isActive && (
                  <span className="absolute inset-0 rounded-2xl bg-blue-500/[0.03] animate-pulse pointer-events-none" />
                )}

                {/* Container bọc icon giúp tăng trải nghiệm thị giác */}
                <div
                  className={`p-2 rounded-xl transition-colors duration-300 ${
                    isActive
                      ? "bg-white shadow-sm"
                      : "bg-slate-50 group-hover:bg-blue-50"
                  }`}
                >
                  <PlatformIcon platform={cat.name as Platform} size="md" />
                </div>

                <div className="w-full truncate px-1">
                  <p
                    className={`text-xs font-bold tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "text-blue-600"
                        : "text-slate-800 group-hover:text-blue-600"
                    }`}
                  >
                    {cat.name}
                  </p>
                  <p
                    className={`text-[10px] mt-0.5 font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-blue-400"
                        : "text-slate-400 group-hover:text-slate-500"
                    }`}
                  >
                    {cat.totalProducts.toLocaleString()} item
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
