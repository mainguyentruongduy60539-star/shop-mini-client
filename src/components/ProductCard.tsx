import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const outOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-img-link">
        <img src={product.image} alt={product.name} />
      </Link>
      <div className="product-body">
        <div className="card-meta">
          <Link
            to={`/category/${encodeURIComponent(product.category)}`}
            className="product-category category-link"
          >
            {product.category}
          </Link>
          {outOfStock ? (
            <span className="badge-out">Hết hàng</span>
          ) : (
            <span className={`stock-badge ${isLowStock ? "low-stock" : ""}`}>
              Còn {product.stock} đôi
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
          onClick={() => add(product)}
        >
          {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </div>
  );
}
