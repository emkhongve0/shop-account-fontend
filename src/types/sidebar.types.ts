import type { Platform } from "../data/products";

export interface SidebarStats {
  totalProducts: number;
  platformCounts: Record<Platform, number>;
  popularTags: string[];
  priceRanges: {
    label: string;
    maxPrice: number;
    count: number;
  }[];
}

export interface SidebarRecentProduct {
  id: number;
  title: string;
  price: number;
  platform: Platform;
}

export interface SidebarDataResponse {
  success: boolean;
  stats: SidebarStats;
  recentProducts: SidebarRecentProduct[];
}
