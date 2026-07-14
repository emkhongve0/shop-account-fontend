// src/services/category.service.ts
import axiosClient from "../config/axiosClient";
import type { Category } from "../types/category.types";

export interface CategoryResponse {
  success: boolean;
  data: Category[];
}

// src/services/category.service.ts
export const CategoryService = {
  getAll: async (): Promise<CategoryResponse> => {
    // Ép kiểu trực tiếp cho kết quả trả về từ axiosClient
    return (await axiosClient.get("/categories")) as CategoryResponse;
  },
};