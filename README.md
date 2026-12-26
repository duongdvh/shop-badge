# Shop Badge · Góc Nhỏ

**A clean, responsive storefront built with vanilla HTML, CSS, and JavaScript. | Cửa hàng gọn nhẹ, tương thích điện thoại, làm bằng HTML, CSS và JavaScript thuần.**

**Live site / Trang trực tuyến:** [https://duongdvh.github.io/shop-badge/](https://duongdvh.github.io/shop-badge/)

**Author / Tác giả:** [Hai Duong (@duongdvh)](https://github.com/duongdvh)

<details open>
<summary><strong>🇻🇳 VN · Giới thiệu và hướng dẫn sử dụng</strong></summary>

## Giới thiệu

Góc Nhỏ là giao diện cửa hàng mẫu bằng HTML, CSS và JavaScript thuần. Trang có danh sách sản phẩm, giá VNĐ và giỏ hàng cập nhật tức thì. Không cần cài thư viện hoặc chạy bước build.

## Mở trang

- **Trực tuyến:** [Mở Góc Nhỏ](https://duongdvh.github.io/shop-badge/).
- **Trên máy tính:** tải hoặc clone repository, rồi mở `index.html` bằng trình duyệt. Có thể dùng VS Code với Live Server.

## Tính năng

- Ba sản phẩm mẫu, giá hiển thị bằng VNĐ.
- Thêm, tăng, giảm hoặc xóa món trong giỏ; số lượng và tạm tính cập nhật ngay.
- Giỏ hàng được lưu trong bộ nhớ trình duyệt và khôi phục khi tải lại trang.
- Giao diện responsive cho điện thoại và màn hình lớn.
- Tên, mô tả, giá sản phẩm có thể chỉnh sửa trong `app.js`.

Đây là giao diện mẫu phía trình duyệt. Trang chưa gửi đơn, xử lý thanh toán hoặc lưu dữ liệu trên máy chủ.

## Tùy chỉnh

Sửa mảng `products` trong `app.js` để đổi tên, loại, giá và hình minh họa. Giá là số nguyên VNĐ, ví dụ `189000`. Chỉnh giao diện trong `styles.css` và nội dung trang trong `index.html`.

## Tệp dự án

| Tệp | Vai trò |
|---|---|
| `index.html` | Khung cửa hàng và khu vực giỏ hàng |
| `styles.css` | Giao diện responsive |
| `app.js` | Sản phẩm, giỏ hàng và lưu trữ cục bộ |
| `.github/workflows/deploy-pages.yml` | Tự động xuất bản GitHub Pages |

</details>

<details>
<summary><strong>🇬🇧 EN · English guide</strong></summary>

## About

Góc Nhỏ is a sample storefront built with vanilla HTML, CSS, and JavaScript. It lists products with VND prices and provides a live shopping cart. No package installation or build step is required.

## Open the site

- **Online:** [Visit Góc Nhỏ](https://duongdvh.github.io/shop-badge/).
- **Locally:** download or clone this repository and open `index.html` in a browser. You can also use VS Code with Live Server.

## Features

- Three sample products with VND prices.
- Add, increase, decrease, or remove cart items; quantity and subtotal update immediately.
- Cart contents persist in browser storage across reloads.
- Responsive layout for mobile and desktop.
- Product names, descriptions, and prices can be edited in `app.js`.

This is a browser-only storefront sample. It does not submit orders, process payments, or store data on a server.

## Customize

Edit the `products` array in `app.js` to change product names, categories, prices, and illustrations. Prices are integer VND amounts, such as `189000`. Adjust the layout in `styles.css` and page content in `index.html`.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Storefront structure and cart area |
| `styles.css` | Responsive presentation |
| `app.js` | Products, cart behavior, and local persistence |
| `.github/workflows/deploy-pages.yml` | Automatic GitHub Pages publishing |

</details>
