import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";
import ProductList from "../components/ProductList";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setQty(1);
    setError("");
    setRelated([]);

    getProductById(Number(id))
      .then((p) => {
        if (!active) return;
        setProduct(p);
        setError("");
        if (p.categoryId) {
          getProducts({ categoryId: p.categoryId, limit: 4 })
            .then((res) => {
              if (active) {
                setRelated(res.items.filter((item) => item.id !== p.id));
              }
            })
            .catch(() => {
              if (active) setRelated([]);
            });
        }
      })
      .catch((err) => {
        if (!active) return;
        setProduct(null);
        setRelated([]);
        setError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <p className="container status">Đang tải chi tiết sản phẩm...</p>;
  }

  if (error || !product) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy sản phẩm"}</p>
        <Link to="/" className="back-link">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="container">
        <Link to="/" className="back-link">
          ← Về trang chủ
        </Link>

        <div className="detail">
          <div className="detail-image-box">
            <img
              src={product.image || "https://placehold.co/400x300?text=ShopMini"}
              alt={product.name}
            />
          </div>
          <div className="detail-info">
            <span className="product-category">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="product-price detail-price">
              {formatPrice(product.price)}
            </p>
            {product.description && (
              <p className="detail-desc">{product.description}</p>
            )}
            <p className="detail-stock">
              Còn lại: <strong>{product.stock}</strong> sản phẩm
            </p>

            {product.stock > 0 ? (
              <div className="detail-actions">
                <div className="qty">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    -
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="btn"
                  onClick={() => add(product, qty)}
                >
                  Thêm vào giỏ
                </button>
              </div>
            ) : (
              <div>
                <span className="badge-out">Hết hàng</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <ProductList title="Sản phẩm cùng danh mục" items={related} />
      )}
    </>
  );
}
