import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../data/products";
import type { CartItem } from "../utils/cart";
import {
  addToCart,
  calcTotal,
  countItems,
  removeFromCart,
  updateQuantity,
} from "../utils/cart";

export type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  add: (product: Product, quantity?: number) => void;
  changeQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "shopmini-cart";

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);

  // Mỗi khi giỏ hàng đổi, lưu vào localStorage để F5 không bị mất
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const value: CartContextValue = {
    items,
    count: countItems(items),
    total: calcTotal(items),
    add: (product, quantity = 1) => {
      setItems((prev) => addToCart(prev, product, quantity));
      setToast({
        id: Date.now(),
        text: `Đã thêm ${quantity > 1 ? `${quantity} x ` : ""}"${product.name}" vào giỏ hàng!`,
      });
    },
    changeQuantity: (id, quantity) =>
      setItems((prev) => updateQuantity(prev, id, quantity)),
    remove: (id) => setItems((prev) => removeFromCart(prev, id)),
    clear: () => setItems([]),
  };

  // React 19: dùng thẳng <CartContext> làm Provider
  return (
    <CartContext value={value}>
      {children}
      {toast && (
        <div className="toast-notification" role="status">
          <span className="toast-icon">✓</span>
          <span className="toast-text">{toast.text}</span>
        </div>
      )}
    </CartContext>
  );
}
