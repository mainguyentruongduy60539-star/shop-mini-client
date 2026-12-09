import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);

  // Gọi dữ liệu một lần khi trang được hiển thị (mảng phụ thuộc rỗng)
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

  const visible = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  }).filter((p) => !inStockOnly || p.stock > 0);

  const isFiltering = Boolean(keyword.trim() || category || sort || inStockOnly);
  const budgetShoes = filterProducts(products, {
    maxPrice: 2000000,
    sort: "asc",
  });
  const tfShoes = filterProducts(products, {
    category: "Đinh TF (Cỏ nhân tạo)",
  });
  const lowStockShoes = products.filter((p) => p.stock >= 1 && p.stock <= 5);

  return (
    <>
      <Banner />
      <CategoryList items={products} />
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
      <ProductList
        id="featured-products"
        title={isFiltering ? "Kết quả tìm kiếm" : "Giày đá banh nổi bật"}
        items={visible}
      />
      {!isFiltering && (
        <>
          <ProductList
            title="Giày giá dưới 2.000.000 đ"
            items={budgetShoes}
          />
          <ProductList
            title="Giày sân cỏ nhân tạo (Đinh TF)"
            items={tfShoes}
          />
          <ProductList title="Sản phẩm sắp hết hàng" items={lowStockShoes} />
        </>
      )}
    </>
  );
}
