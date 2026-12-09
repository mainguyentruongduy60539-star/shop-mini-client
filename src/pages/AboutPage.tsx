import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="container">
      <div className="about-card">
        <h2>Giới thiệu DuySport Store</h2>
        <p>
          <strong>DuySport Store</strong> (ShopMini) là ứng dụng mẫu của môn{" "}
          <em>Công nghệ lập trình hiện đại</em>, xây dựng bằng{" "}
          <strong>React + TypeScript + React Router</strong>.
        </p>
        <p>
          Cửa hàng chuyên cung cấp các mẫu giày đá banh chính hãng Nike, Adidas,
          Mizuno, Puma, Kamito, Joma và Desporte với đầy đủ dòng đinh sân cỏ
          nhân tạo (TF), sân cỏ tự nhiên (FG) và sân futsal (IC).
        </p>
        <Link to="/" className="btn">
          Khám phá sản phẩm
        </Link>
      </div>
    </div>
  );
}
