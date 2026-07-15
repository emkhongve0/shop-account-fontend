// src/types/category.types.ts
export interface Category {
  id: number;
  name: string;
  description: string;
  icon: string;
  avatar: string;
  displayOrder: number;
  status: string;
  totalProducts: number;
  totalAccountsAvailable: number; // Trường bạn đang random ở backend
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
}

export interface CategoryFilterState {
  search: string;
  status: string;
}