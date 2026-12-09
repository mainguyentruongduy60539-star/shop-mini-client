const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {CURRENT_YEAR} DuySport Store · Chuyên giày đá banh chính hãng</p>
        <p>Hotline: 1900 6868 · Email: cskh@duysport.vn</p>
      </div>
    </footer>
  );
}