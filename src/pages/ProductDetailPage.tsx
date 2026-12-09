import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type DetailState = {
  fetchedId?: string;
  product?: Product;
  related: Product[];
  error: string;
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [detail, setDetail] = useState<DetailState>({
    fetchedId: undefined,
    product: undefined,
    related: [],
    error: "",
  });
  const [quantity, setQuantity] = useState(1);

  // Chạy lại mỗi khi id trên URL thay đổi
  useEffect(() => {
    let active = true;
    const productId = Number(id);

    Promise.all([getProductById(productId), getProducts()])
      .then(([found, all]) => {
        if (!active) return;
        const related = found
          ? all
              .filter((p) => p.category === found.category && p.id !== found.id)
              .slice(0, 3)
          : [];
        setDetail({ fetchedId: id, product: found, related, error: "" });
        setQuantity(1);
      })
      .catch((err: Error) => {
        if (active) {
          setDetail({
            fetchedId: id,
            product: undefined,
            related: [],
            error: err.message,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  const loading = detail.fetchedId !== id;
  const { product, related, error } = detail;

  if (loading) {
    return <p className="container status">Đang tải...</p>;
  }
  if (error) {
    return <p className="container status error">{error}</p>;
  }
  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/" className="back-link">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  const handleBuy = () => {
    const safeQuantity = Math.max(1, Math.min(product.stock, quantity || 1));
    add(product, safeQuantity);
    navigate("/cart");
  };

  return (
    <>
      <div className="container">
        <Link to="/" className="back-link">
          ← Về trang chủ
        </Link>

        <div className="detail">
          <div className="detail-image-box">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="detail-info">
            <Link
              to={`/category/${encodeURIComponent(product.category)}`}
              className="product-category category-link"
            >
              {product.category}
            </Link>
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
                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (Number.isNaN(val)) return;
                    setQuantity(Math.max(1, Math.min(product.stock, val)));
                  }}
                />
                <button type="button" className="btn" onClick={handleBuy}>
                  Mua ngay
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
        <ProductList title="Sản phẩm tương tự" items={related} />
      )}
    </>
  );
}
