import { Link } from "react-router";
import type { Product } from "../data/products";
import { getCategories, groupByCategory } from "../utils/product";

type Props = {
  items: Product[];
  selectedCategory?: string;
};

export default function CategoryList({ items, selectedCategory = "" }: Props) {
  const categories = getCategories(items);
  const counts = groupByCategory(items);

  return (
    <section className="container category-section">
      <div className="category-list">
        <Link
          to="/"
          className={`category-badge ${selectedCategory === "" ? "active" : ""}`}
        >
          Tất cả ({items.length})
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat}
            to={`/category/${encodeURIComponent(cat)}`}
            className={`category-badge ${selectedCategory === cat ? "active" : ""}`}
          >
            {cat} ({counts[cat] ?? 0})
          </Link>
        ))}
      </div>
    </section>
  );
}
