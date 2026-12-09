import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
  id?: string;
};

export default function ProductList({ title, items, id }: Props) {
  return (
    <section id={id} className="container">
      <h2 className="section-title">
        {title} <small>({items.length})</small>
      </h2>
      {items.length === 0 ? (
        <p className="empty">Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
