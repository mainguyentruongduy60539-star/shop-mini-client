import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import CategoryList from "../components/CategoryList";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";

export default function CategoryPage() {
  const { name } = useParams();
  const categoryName = name ? decodeURIComponent(name) : "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="container status">Đang tải sản phẩm...</p>;
  }
  if (error) {
    return <p className="container status error">{error}</p>;
  }

  const filtered = products.filter((p) => p.category === categoryName);

  return (
    <>
      <div className="container">
        <Link to="/" className="back-link">
          ← Về trang chủ
        </Link>
      </div>
      <CategoryList items={products} selectedCategory={categoryName} />
      <ProductList title={`Danh mục: ${categoryName}`} items={filtered} />
    </>
  );
}
