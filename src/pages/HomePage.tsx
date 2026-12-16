import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Banner from "../components/Banner";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";
import type { Category, ProductPage, ProductSort } from "../types/api";
import { getCategories, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [data, setData] = useState<ProductPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [categoryId, setCategoryId] = useState(
    searchParams.get("categoryId") || ""
  );
  const [sort, setSort] = useState<ProductSort>(
    (searchParams.get("sort") as ProductSort) || "newest"
  );
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = setTimeout(() => {
      const nextParams: Record<string, string> = {};
      if (keyword.trim()) nextParams.keyword = keyword.trim();
      if (categoryId) nextParams.categoryId = categoryId;
      if (sort !== "newest") nextParams.sort = sort;
      if (page > 1) nextParams.page = String(page);
      setSearchParams(nextParams, { replace: true });

      getProducts({
        keyword: keyword.trim() || undefined,
        categoryId: categoryId ? Number(categoryId) : undefined,
        sort,
        page,
        limit: 8,
      })
        .then((res) => {
          if (!active) return;
          setData(res);
          setError("");
        })
        .catch((err) => {
          if (!active) return;
          setError(getErrorMessage(err));
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 400);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [keyword, categoryId, sort, page, setSearchParams]);

  const changeFilter = (fn: () => void) => {
    fn();
    setPage(1);
  };

  return (
    <>
      <Banner />
      <SearchBar
        keyword={keyword}
        categoryId={categoryId}
        sort={sort}
        categories={categories}
        onKeywordChange={(v) => changeFilter(() => setKeyword(v))}
        onCategoryChange={(v) => changeFilter(() => setCategoryId(v))}
        onSortChange={(v) => changeFilter(() => setSort(v))}
      />
      {error && <p className="container status error">{error}</p>}
      {loading && !data && (
        <p className="container status">Đang tải sản phẩm...</p>
      )}
      {data && (
        <div className={loading ? "loading-fade" : ""}>
          <ProductList
            id="featured-products"
            title="Sản phẩm"
            items={data.items}
          />
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={setPage}
          />
        </div>
      )}
    </>
  );
}
