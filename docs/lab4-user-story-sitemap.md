# Lab 4 – User Story & Sitemap cho DuySport Store (ShopMini)

## 1. User Story (Vai trò: Khách hàng)

1. **Là khách hàng**, tôi muốn xem danh sách giày đá banh kèm tìm kiếm, lọc theo danh mục và sắp xếp theo giá ở trang chủ **để** nhanh chóng tìm được đôi giày phù hợp với mặt sân và ngân sách.
2. **Là khách hàng**, tôi muốn bấm vào từng sản phẩm để xem trang chi tiết (mô tả, tồn kho, chọn số lượng, sản phẩm tương tự) **để** nắm rõ thông tin trước khi quyết định mua.
3. **Là khách hàng**, tôi muốn xem sản phẩm theo từng danh mục riêng (đinh TF, đinh FG, đinh IC) **để** dễ dàng so sánh các mẫu giày cùng loại sân.
4. **Là khách hàng**, tôi muốn quản lý giỏ hàng (thêm sản phẩm, tăng/giảm số lượng, xóa từng món hoặc xóa hết) và giữ nguyên dữ liệu sau khi tải lại trang (F5) **để** không phải chọn lại sản phẩm từ đầu.
5. **Là khách hàng**, tôi muốn chuyển đổi giữa các trang (Trang chủ, Chi tiết, Danh mục, Giỏ hàng, Giới thiệu) mượt mà không tải lại toàn trang và có thông báo rõ ràng khi truy cập đường dẫn không tồn tại (404) **để** có trải nghiệm mua sắm liền mạch.

---

## 2. Sitemap

Tất cả các trang đều dùng chung khung **`Layout`** gồm **`Header`** ở trên, **`<Outlet />`** ở giữa và **`Footer`** ở dưới.

| URL | Trang | Component |
| :--- | :--- | :--- |
| `/` | Trang chủ | `HomePage` |
| `/products/:id` | Chi tiết sản phẩm (+ Sản phẩm tương tự) | `ProductDetailPage` |
| `/category/:name` | Sản phẩm theo danh mục (BTVN 1) | `CategoryPage` |
| `/cart` | Giỏ hàng (+ nút Xóa hết - BTVN 3) | `CartPage` |
| `/about` | Giới thiệu | `AboutPage` |
| `*` | Không tìm thấy (404) | `NotFoundPage` |

```mermaid
flowchart TD
    Layout["Layout (Header + Outlet + Footer)"]
    Layout --> Home["/ — HomePage (Trang chủ)"]
    Layout --> Detail["/products/:id — ProductDetailPage (Chi tiết sản phẩm)"]
    Layout --> Category["/category/:name — CategoryPage (Theo danh mục)"]
    Layout --> Cart["/cart — CartPage (Giỏ hàng)"]
    Layout --> About["/about — AboutPage (Giới thiệu)"]
    Layout --> NotFound["* — NotFoundPage (404)"]
```
