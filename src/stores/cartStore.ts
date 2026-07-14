import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../data/products";

// Định nghĩa cấu trúc của một sản phẩm trong giỏ hàng (bao gồm thông tin gốc và số lượng mua)
export interface CartItem {
  product: Product;
  quantity: number;
}

// Định nghĩa các trạng thái (State) và hành động (Actions) của kho lưu trữ giỏ hàng
interface CartState {
  items: CartItem[];
  add: (product: Product) => void;
  remove: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  // Sử dụng middleware 'persist' để tự động lưu giỏ hàng vào localStorage.
  // Khi F5 làm mới trang hoặc tắt trình duyệt, giỏ hàng vẫn sẽ được giữ nguyên không bị mất!
  persist(
    (set, get) => ({
      items: [],

      // Thêm sản phẩm vào giỏ hàng
      add: (product: Product) => {
        // Nếu sản phẩm đã hết hàng (stock = 0), không cho phép thêm
        if (product.stock <= 0) return;

        const currentItems = get().items;
        const existingItem = currentItems.find(
          (item) => item.product.id === product.id,
        );

        if (existingItem) {
          // Nếu đã có trong giỏ, kiểm tra xem có vượt quá số lượng trong kho (stock) hay không
          if (existingItem.quantity >= product.stock) return;

          set({
            items: currentItems.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          });
        } else {
          // Nếu chưa có, thêm mới sản phẩm vào mảng với số lượng ban đầu là 1
          set({ items: [...currentItems, { product, quantity: 1 }] });
        }
      },

      // Xóa sản phẩm khỏi giỏ hàng
      remove: (productId: string) => {
        set({
          items: get().items.filter((item) => item.product.id !== productId),
        });
      },

      // Cập nhật số lượng thủ công (Ví dụ tăng/giảm số lượng trong trang Giỏ hàng)
      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().remove(productId);
          return;
        }

        set({
          items: get().items.map((item) => {
            if (item.product.id === productId) {
              // Khống chế không cho tăng vượt giới hạn tồn kho của mặt hàng đó
              const finalQuantity =
                quantity > item.product.stock ? item.product.stock : quantity;
              return { ...item, quantity: finalQuantity };
            }
            return item;
          }),
        });
      },

      // Xóa sạch giỏ hàng (Sau khi thanh toán thành công chẳng hạn)
      clear: () => set({ items: [] }),

      // Hàm tính tổng số tiền hiện có trong giỏ hàng
      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0,
        );
      },

      // Hàm tính tổng số lượng các item đang có trong giỏ hàng
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: "social-market-cart", // Tên key định danh lưu dưới LocalStorage
    },
  ),
);
