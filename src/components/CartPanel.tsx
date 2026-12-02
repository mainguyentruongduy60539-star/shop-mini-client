import type { CartItem } from "../utils/cart";
import { calcTotal } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
  onCheckout: () => void;
  onClose: () => void;
};

export default function CartPanel({
  items,
  onChangeQuantity,
  onRemove,
  onClear,
  onCheckout,
  onClose,
}: Props) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="cart-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Giỏ hàng"
      >
        <div className="cart-head">
          <h2>Giỏ hàng</h2>
          <div className="cart-head-actions">
            {items.length > 0 && (
              <button type="button" className="link-btn" onClick={onClear}>
                Xóa hết
              </button>
            )}
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Đóng giỏ hàng"
            >
              ✕
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p className="empty">Giỏ hàng đang trống.</p>
            <button type="button" className="btn" onClick={onClose}>
              Tiếp tục mua sắm
            </button>
          </div>
        ) : (
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <img
                  src={product.image}
                  alt={product.name}
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <strong>{product.name}</strong>
                  <p>{formatPrice(product.price)}</p>
                  <span className="cart-item-stock">
                    Tồn kho: {product.stock} đôi
                  </span>
                </div>
                <div className="qty">
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(product.id, quantity - 1)}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => onRemove(product.id)}
                >
                  Xóa
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-footer">
          <div className="cart-total">
            <span>Tổng cộng</span>
            <strong>{formatPrice(calcTotal(items))}</strong>
          </div>
          {items.length > 0 && (
            <button type="button" className="btn checkout-btn" onClick={onCheckout}>
              Đặt hàng
            </button>
          )}
        </div>
      </div>
    </div>
  );
}