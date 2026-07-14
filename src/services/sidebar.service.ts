import axiosClient from "../config/axiosClient"; // Điều chỉnh đường dẫn import cho đúng dự án của bạn
import type { SidebarDataResponse } from "../types/sidebar.types";

export class SidebarService {
  /**
   * Lấy toàn bộ dữ liệu thực tế từ Backend và tổng hợp cho bộ lọc Sidebar
   */
  static async getSidebarData(): Promise<SidebarDataResponse> {
    try {
      // Tự động kết nối tới endpoint: ${VITE_API_URL}/api/v1/products
      const result: any = await axiosClient.get("/products");

      // Lấy mảng sản phẩm ACTIVE từ database backend
      const products = result.data || [];

      // 1. Phân tích số lượng tồn kho (stock) thực tế theo từng nền tảng mạng xã hội
      const platformCounts: any = {
        Facebook: 0,
        TikTok: 0,
        Instagram: 0,
        YouTube: 0,
        X: 0,
        Discord: 0,
        Telegram: 0,
      };

      products.forEach((p: any) => {
        const platformName = p.categoryName as string;
        if (platformCounts[platformName] !== undefined) {
          // Cộng dồn dựa trên tổng số tài khoản AVAILABLE thực tế trong kho
          platformCounts[platformName] += p.stock || 0;
        }
      });

      // 2. Tính tổng toàn bộ tài khoản có trên sàn
      const totalProducts = Object.values(platformCounts).reduce(
        (a: any, b: any) => a + b,
        0,
      ) as number;

      // 3. Lấy ra 3 sản phẩm vừa mới được đăng (Dựa trên ID số giảm dần từ Backend)
      const recentProducts = [...products]
        .sort((a, b) => b.id - a.id)
        .slice(0, 3)
        .map((p) => ({
          id: p.id,
          title: p.name, // Khớp trường 'name' của database
          price: p.price,
          platform: p.categoryName as any,
        }));

      return {
        success: true,
        stats: {
          totalProducts,
          platformCounts,
          popularTags: [
            "Đã Xác Minh",
            "Khách US",
            "Bật Kiếm Tiền",
            "Tương Tác Cao",
            "Organic Real",
            "Chủ Đề Ngách",
          ],
          priceRanges: [
            {
              label: "Dưới $500",
              maxPrice: 500,
              count: products.filter((p: any) => p.price < 500).length,
            },
            {
              label: "Từ $500 – $1,000",
              maxPrice: 1000,
              count: products.filter(
                (p: any) => p.price >= 500 && p.price <= 1000,
              ).length,
            },
            {
              label: "Từ $1,000 – $2,500",
              maxPrice: 2500,
              count: products.filter(
                (p: any) => p.price > 1000 && p.price <= 2500,
              ).length,
            },
            {
              label: "Trên $2,500",
              maxPrice: 99999,
              count: products.filter((p: any) => p.price > 2500).length,
            },
          ],
        },
        recentProducts,
      };
    } catch (error) {
      console.error("Lỗi đồng bộ dữ liệu Sidebar từ Backend:", error);
      return {
        success: false,
        stats: {
          totalProducts: 0,
          platformCounts: {} as any,
          popularTags: [],
          priceRanges: [],
        },
        recentProducts: [],
      };
    }
  }
}
