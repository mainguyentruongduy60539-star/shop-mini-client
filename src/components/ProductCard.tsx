import { Link } from "react-router";
import type { Product } from "../data/products";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const outOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-img-link">
        <img
          src={product.image || "https://placehold.co/400x300?text=ShopMini"}
          alt={product.name}
        />
      </Link>
      <div className="product-body">
        <div className="card-meta">
          <span className="product-category">{product.category}</span>
          {outOfStock ? (
            <span className="badge-out">Hết hàng</span>
          ) : (
            <span className={`stock-badge ${isLowStock ? "low-stock" : ""}`}>
              Còn {product.stock}
            </span>
          )}
        </div>
        <Link to={`/products/${product.id}`} className="product-title-link">
          <h3>{product.name}</h3>
        </Link>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button
          type="button"
          className="btn"
          disabled={outOfStock}
          onClick={() => add(product, 1)}
        >
          {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
