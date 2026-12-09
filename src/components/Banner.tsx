export default function Banner() {
  const scrollToProducts = () => {
    document
      .getElementById("featured-products")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="container">
      <div className="banner">
        <span className="banner-tag">Ưu đãi mùa giải mới</span>
        <h2>Bùng Nổ Sân Cỏ – Giảm Đến 25%</h2>
        <p>
          Săn ngay các mẫu giày đá banh chính hãng Nike, Adidas, Mizuno, Kamito
          với đầy đủ đinh TF, FG và IC tại DuySport Store.
        </p>
        <button
          type="button"
          className="btn banner-btn"
          onClick={scrollToProducts}
        >
          Mua ngay
        </button>
      </div>
    </section>
  );
}
