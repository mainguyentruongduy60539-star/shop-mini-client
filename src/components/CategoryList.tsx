import type { Product } from "../data/products";
import { getCategories, groupByCategory } from "../utils/product";

type Props = {
  items: Product[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
};

export default function CategoryList({
  items,
  selectedCategory,
  onSelectCategory,
}: Props) {
  const categories = getCategories(items);
  const counts = groupByCategory(items);

  return (
    <section className="container category-section">
      <div className="category-list">
        <button
          type="button"
          className={`category-badge ${selectedCategory === "" ? "active" : ""}`}
          onClick={() => onSelectCategory("")}
        >
          Tất cả ({items.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`category-badge ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat} ({counts[cat] ?? 0})
          </button>
        ))}
      </div>
    </section>
  );
}