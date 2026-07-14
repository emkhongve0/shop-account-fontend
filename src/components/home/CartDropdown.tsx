import { useCartStore } from "../../stores/cartStore";

interface CartDropdownProps {
  onClose: () => void;
}

export default function CartDropdown({ onClose }: CartDropdownProps) {
  // Sửa 'total' thành 'getTotalPrice' đúng theo store khai báo
  const { items, remove, getTotalPrice } = useCartStore();

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl shadow-slate-200/80 border border-slate-100 z-50 animate-[fadeIn_0.15s_ease]">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100">
        <h3 className="font-semibold text-[#334155] text-sm">Shopping Cart</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">
            {items.length} item{items.length !== 1 ? "s" : ""}
          </span>
          {/* Sửa lỗi 'onClose' never read: Thêm nút X để người dùng bấm đóng dropdown */}
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-sm p-1 transition-colors"
            title="Close"
          >
            ✕
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="py-10 text-center">
          <div className="text-3xl mb-2">🛒</div>
          <p className="text-sm text-slate-500">Your cart is empty</p>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
            {items.map((item) => (
              // Sửa lỗi: Truy cập id thông qua item.product.id
              <li
                key={item.product.id}
                className="flex items-center gap-3 px-4 py-3"
              >
                <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-xs font-bold text-[#2563EB] shrink-0">
                  {/* Sửa lỗi: Truy cập platform qua item.product.platform */}
                  {item.product.platform ? item.product.platform[0] : "📦"}
                </div>
                <div className="flex-1 min-w-0">
                  {/* Sửa lỗi: item.title -> item.product.title */}
                  <p className="text-sm font-medium text-[#334155] truncate">
                    {item.product.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    {item.product.platform} · Qty {item.quantity}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  {/* Sửa lỗi: item.price -> item.product.price */}
                  <p className="text-sm font-semibold text-[#334155]">
                    ${(item.product.price * item.quantity).toLocaleString()}
                  </p>
                  <button
                    // Sửa lỗi: item.id -> item.product.id
                    onClick={() => remove(item.product.id)}
                    className="text-xs text-red-400 hover:text-red-600 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="px-4 py-3.5 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-500">Subtotal</span>
              {/* Sửa lỗi: gọi hàm getTotalPrice() thay vì total() */}
              <span className="text-base font-bold text-[#334155]">
                ${getTotalPrice().toLocaleString()}
              </span>
            </div>
            <button className="w-full bg-[#2563EB] text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-[#1d4ed8] transition-colors duration-150 active:scale-[0.98]">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
