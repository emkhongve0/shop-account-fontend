import { useState, useMemo, useEffect } from "react";
import axiosClient from "../config/axiosClient"; // Import axiosClient kết nối backend
import type { Platform } from "../data/products"; // Giữ lại Type Platform cũ
import SearchSection from "../components/home/SearchSection";
import CategorySection from "../components/home/CategorySection";
import Filters, { type FilterState } from "../components/home/Filters";
import Sidebar from "../components/home/Sidebar";
import ProductCard from "../components/home/ProductCard";

// GỌI NAVBAR MỚI (Đã tích hợp cụm Icon User quản lý đăng nhập)
import Navbar from "../components/home/Navbar";

// Nhóm EmptyState, Pagination, Footer độc lập
import { EmptyState } from "../components/home/EmptyState";
import { Pagination } from "../components/home/Pagination";
import { Footer } from "../components/home/Footer";

const PAGE_SIZE = 6;

interface HomePageProps {
  onNavigate: (page: string) => void;
}

// 1. TẠO KIỂU DỮ LIỆU MỞ RỘNG CỤC BỘ: Thêm verifiedOnly để an toàn tuyệt đối
interface ExtendedFilterState extends FilterState {
  verifiedOnly?: boolean;
}

// 2. CẬP NHẬT: Ép kiểu object này qua tầng trung gian để TypeScript không bắt bẻ thuộc tính lạ
const DEFAULT_FILTERS = {
  platform: null,
  maxPrice: 99999,
  minFollowers: 0,
  verifiedOnly: false,
  sort: "newest",
} as unknown as ExtendedFilterState;

export default function HomePage({ onNavigate }: HomePageProps) {
  // KHAI BÁO STATE LƯU TRỮ DANH SÁCH SẢN PHẨM THỰC TẾ TỪ BACKEND
  const [dbProducts, setDbProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [activePlatform, setActivePlatform] = useState<Platform | null>(null);

  // 3. CẬP NHẬT: Sử dụng kiểu dữ liệu mở rộng cho State bộ lọc
  const [filters, setFilters] = useState<ExtendedFilterState>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);

  // Tối ưu hóa SEO tiêu đề trang chủ & Tải dữ liệu từ Backend
  useEffect(() => {
    document.title =
      "Shop MMO - Mua Bán Tài Khoản Facebook, TikTok, Instagram Tự Động, Uy Tín";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Hệ thống mua bán tài khoản mạng xã hội tự động hóa, giao dịch trung gian an toàn tuyệt đối.",
      );
    }

    // GỌI API BACKEND ĐỂ LẤY SẢN PHẨM HOẠT ĐỘNG Real-time
    axiosClient
      .get("/products") // Interceptor tự bóc tách ra dữ liệu { success: true, data: [...] }
      .then((res: any) => {
        const backendData = res.data || [];
        // Ánh xạ dữ liệu để tương thích mượt mà với logic cũ của bạn (name -> title, categoryName -> platform)
        const normalizedData = backendData.map((p: any) => ({
          ...p,
          title: p.name, // Đồng bộ 'name' của DB vào 'title' của UI cũ
          platform: p.categoryName, // Đồng bộ 'categoryName' thành 'platform'
          followers: p.followers || 0, // Đề phòng trường hợp DB chưa nhập số followers
          verified: p.verified ?? true, // Hoặc gán true làm mặc định
          age: p.age || p.id, // Sắp xếp theo tuổi đời account hoặc ID
        }));
        setDbProducts(normalizedData);
      })
      .catch((err) => console.error("Lỗi đồng bộ sản phẩm tại trang chủ:", err))
      .finally(() => setLoading(false));
  }, []);

  function handlePlatformChange(p: Platform | null) {
    setActivePlatform(p);
    setFilters((f) => ({ ...f, platform: p }));
    setPage(1);
  }

  // 4. CẬP NHẬT: Ép kiểu tham số nhận vào để khớp với component Filters bên dưới
  function handleFiltersChange(f: FilterState) {
    const extendedFilters = f as unknown as ExtendedFilterState;
    setFilters(extendedFilters);
    setActivePlatform(extendedFilters.platform);
    setPage(1);
  }

  function resetAll() {
    setSearchQuery("");
    setActivePlatform(null);
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  }

  // GIỮ NGUYÊN HOÀN TOÀN LOGIC LỌC / SẮP XẾP CŨ CỦA BẠN (Thay PRODUCTS bằng dbProducts)
  const filtered = useMemo(() => {
    let result = dbProducts.filter((p) => {
      if (filters.platform && p.platform !== filters.platform) return false;
      if (p.price > filters.maxPrice) return false;
      if (p.followers < filters.minFollowers) return false;

      // 5. AN TOÀN: Đọc thuộc tính verifiedOnly mà không lo crash lỗi type
      if (filters.verifiedOnly && !p.verified) return false;

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (
          !p.title.toLowerCase().includes(q) &&
          !p.platform.toLowerCase().includes(q) &&
          !p.country?.toLowerCase().includes(q) && // Thêm toán tử optional chaining tránh lỗi trống trường từ DB
          !p.description?.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });

    switch (filters.sort) {
      case "price-asc":
        result = result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = result.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        result = result.sort((a, b) => b.followers - a.followers);
        break;
      case "best-selling":
        result = result.sort((a, b) => b.age - a.age);
        break;
      default:
        // Đổi localeCompare thành phép trừ số thực tế vì ID từ DB Fastify/Prisma là kiểu Int tự tăng (Auto-increment)
        result = result.sort((a, b) => Number(b.id) - Number(a.id));
    }

    return result;
  }, [filters, searchQuery, dbProducts]); // Theo dõi thêm dbProducts khi API hoàn tất trả về

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      <Navbar onNavigate={onNavigate} /> {/* */}
      <SearchSection
        query={searchQuery}
        onQueryChange={(q) => {
          setSearchQuery(q);
          setPage(1);
        }}
        activePlatform={activePlatform}
        onPlatformChange={handlePlatformChange}
      />{" "}
      {/* */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        {" "}
        {/* */}
        <CategorySection
          onSelect={(p) =>
            handlePlatformChange(activePlatform === p ? null : p)
          }
          active={activePlatform}
        />{" "}
        {/* */}
        <div className="flex gap-6 mt-2">
          {" "}
          {/* */}
          <div className="hidden xl:block">
            {" "}
            {/* */}
            <Sidebar
              onPlatformSelect={handlePlatformChange}
              activePlatform={activePlatform}
            />{" "}
            {/* */}
          </div>
          <div className="flex-1 min-w-0 flex flex-col gap-4">
            {" "}
            {/* */}
            {/* 6. CẬP NHẬT: Ép kiểu ngược lại về FilterState gốc để Component con nhận diện chính xác */}
            <Filters
              filters={filters as unknown as FilterState}
              onChange={handleFiltersChange}
              total={filtered.length}
            />
            {loading ? (
              // Trạng thái chờ dữ liệu thực tế tải về từ máy chủ Backend
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
                {[...Array(PAGE_SIZE)].map((_, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-100 rounded-2xl p-5 h-64"
                  />
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <EmptyState onReset={resetAll} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {" "}
                {/* */}
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
            {totalPages > 1 && (
              <div className="mt-4">
                {" "}
                {/* */}
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onChange={(p) => {
                    setPage(p);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer /> {/* */}
    </div>
  );
}
