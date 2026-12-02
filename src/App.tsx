import { useEffect, useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";
import { products } from "./data/products";
import type { Product } from "./data/products";
import { filterProducts, getCategories } from "./utils/product";
import type { SortOrder } from "./utils/product";
import {
  addToCart,
  calcTotal,
  countItems,
  removeFromCart,
  updateQuantity,
} from "./utils/cart";
import type { CartItem } from "./utils/cart";
import { formatPrice } from "./utils/format";
import "./App.css";

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<{
    count: number;
    total: number;
  } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const visibleProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  }).filter((p) => !inStockOnly || p.stock > 0);

  const budgetShoes = filterProducts(products, { maxPrice: 2000000, sort: "asc" });
  const tfShoes = filterProducts(products, { category: "Đinh TF (Cỏ nhân tạo)" });
  const lowStockShoes = products.filter((p) => p.stock >= 1 && p.stock <= 5);

  const handleAdd = (product: Product) => {
    setCart((prev) => addToCart(prev, product));
    setToast({
      id: Date.now(),
      text: `Đã thêm "${product.name}" vào giỏ hàng!`,
    });
  };

  const handleChangeQuantity = (productId: number, quantity: number) => {
    setCart((prev) => updateQuantity(prev, productId, quantity));
  };

  const handleRemove = (productId: number) => {
    setCart((prev) => removeFromCart(prev, productId));
  };

  const handleCheckout = () => {
    setOrderSuccess({
      count: countItems(cart),
      total: calcTotal(cart),
    });
    setCart([]);
    setShowCart(false);
  };

  return (
    <>
      <Header
        cartCount={countItems(cart)}
        onCartClick={() => setShowCart((prev) => !prev)}
      />
      <main>
        <Banner />
        <CategoryList
          items={products}
          selectedCategory={category}
          onSelectCategory={setCategory}
        />
        <SearchBar
          keyword={keyword}
          category={category}
          sort={sort}
          inStockOnly={inStockOnly}
          categories={getCategories(products)}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategory}
          onSortChange={setSort}
          onInStockChange={setInStockOnly}
        />
        <ProductList title="Giày đá banh nổi bật" items={visibleProducts} onAdd={handleAdd} />
        <ProductList title="Giày giá dưới 2.000.000 đ" items={budgetShoes} onAdd={handleAdd} />
        <ProductList title="Giày sân cỏ nhân tạo (Đinh TF)" items={tfShoes} onAdd={handleAdd} />
        <ProductList title="Sản phẩm sắp hết hàng" items={lowStockShoes} onAdd={handleAdd} />
      </main>

      {toast && (
        <div className="toast-notification" role="status">
          <span className="toast-icon">✓</span>
          <span className="toast-text">{toast.text}</span>
        </div>
      )}

      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClear={() => setCart([])}
          onCheckout={handleCheckout}
          onClose={() => setShowCart(false)}
        />
      )}

      {orderSuccess && (
        <div className="modal-overlay" onClick={() => setOrderSuccess(null)}>
          <div
            className="cart-modal success-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="success-icon">✓</div>
            <h3>Đặt hàng thành công!</h3>
            <p>
              Cảm ơn bạn đã mua sắm tại <strong>DuySport Store</strong>.
            </p>
            <div className="success-summary">
              <div>
                <span>Số lượng sản phẩm:</span>
                <strong>{orderSuccess.count} đôi</strong>
              </div>
              <div>
                <span>Tổng thanh toán:</span>
                <strong>{formatPrice(orderSuccess.total)}</strong>
              </div>
            </div>
            <button
              type="button"
              className="btn checkout-btn"
              onClick={() => setOrderSuccess(null)}
            >
              Tiếp tục mua sắm
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default App;