import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const outOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-body">
        <div className="card-meta">
          <span className="product-category">{product.category}</span>
          {outOfStock ? (
            <span className="out-of-stock">Hết hàng</span>
          ) : (
            <span className={`stock-badge ${isLowStock ? "low-stock" : ""}`}>
              Còn {product.stock} đôi
            </span>
          )}
        </div>
        <h3>{product.name}</h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button
          type="button"
          className="btn"
          disabled={outOfStock}
          onClick={() => onAdd(product)}
        >
          {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </div>
  );
}