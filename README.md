# Shop Badge · Cửa hàng nhỏ

**A clean, responsive storefront built with vanilla HTML, CSS, and JavaScript. | Cửa hàng gọn nhẹ, tương thích điện thoại, làm bằng HTML, CSS và JavaScript thuần.**

**Author / Tác giả:** [Hai Duong (@duongdvh)](https://github.com/duongdvh)

**Open the page / Mở trang:** Open `index.html` in a browser. For an online preview, enable GitHub Pages from the `main` branch and repository root; the expected address is [duongdvh.github.io/shop-badge](https://duongdvh.github.io/shop-badge/).

<details open>
<summary><strong>🇻🇳 VN · Giới thiệu và hướng dẫn sử dụng</strong></summary>

## Giới thiệu

Shop Badge là một trang cửa hàng nhỏ, tối giản và responsive. Trang hiển thị sản phẩm mẫu bằng VNĐ; khách có thể thêm món vào giỏ và xem số lượng cùng tạm tính được cập nhật tức thì.

Dự án chỉ dùng HTML, CSS và JavaScript thuần. Không cần tài khoản, backend, cài thư viện hay bước build.

## Mở trang

1. Tải hoặc clone repository.
2. Mở `index.html` bằng trình duyệt, hoặc mở thư mục bằng VS Code và chạy Live Server.
3. Chọn **Thêm vào giỏ** trên một sản phẩm để cập nhật số lượng, tạm tính và thông báo.

Để xem trực tuyến, vào **Settings → Pages**, chọn **Deploy from a branch**, branch `main`, thư mục `/(root)`, rồi lưu. Sau khi GitHub Pages xuất bản, trang sẽ ở [duongdvh.github.io/shop-badge](https://duongdvh.github.io/shop-badge/).

## Tính năng

- Ba sản phẩm mẫu, tên và giá bằng VNĐ.
- Giỏ hàng cập nhật số lượng và tạm tính ngay khi thêm sản phẩm.
- Phản hồi trực quan trên nút và thông báo thêm vào giỏ.
- Bố cục responsive cho điện thoại và màn hình lớn.
- Giá và dữ liệu sản phẩm dễ chỉnh sửa trong JavaScript.

Giỏ hàng hiện lưu trong bộ nhớ của trang; tải lại trang sẽ bắt đầu giỏ mới. Đây là giao diện mẫu, chưa có thanh toán hoặc lưu đơn hàng.

## Tùy chỉnh sản phẩm

Mở `app.js` và chỉnh mảng `products`. Mỗi sản phẩm có `id`, `name`, `category`, `price`, `art` và `symbol`. Giá là số nguyên theo VNĐ, ví dụ `189000`.

Đổi màu và bố cục trong `styles.css`. Sửa tiêu đề, hướng dẫn và phần ghi chú trong `index.html`.

## Cấu trúc

| Tệp | Vai trò |
|---|---|
| `index.html` | Nội dung cửa hàng, khu vực giỏ hàng và ngôn ngữ |
| `styles.css` | Giao diện responsive, thẻ sản phẩm và trạng thái tương tác |
| `app.js` | Danh sách sản phẩm, định dạng giá và trạng thái giỏ hàng |

## Công nghệ

HTML5, CSS3 và JavaScript thuần. Phông chữ tùy chọn được tải từ Google Fonts; nếu không có mạng, trình duyệt dùng phông chữ dự phòng.

## Liên kết

- [Mã nguồn trên GitHub](https://github.com/duongdvh/shop-badge)
- [Hồ sơ của Hai Duong](https://github.com/duongdvh)

</details>

<details>
<summary><strong>🇬🇧 EN · English guide</strong></summary>

## About

Shop Badge is a small, responsive storefront built with vanilla HTML, CSS, and JavaScript. It lists sample products in Vietnamese đồng and updates cart quantity and subtotal as items are added.

There is no account, backend, package installation, or build step.

## Open the page

1. Download or clone the repository.
2. Open `index.html` in a browser, or open the folder in VS Code and use Live Server.
3. Select **Thêm vào giỏ** on a product to update the cart count, subtotal, and confirmation message.

For an online preview, open **Settings → Pages**, choose **Deploy from a branch**, select branch `main` and folder `/(root)`, then save. After GitHub Pages publishes it, the site will be available at [duongdvh.github.io/shop-badge](https://duongdvh.github.io/shop-badge/).

## Features

- Three sample products with VND prices.
- Instant cart quantity and subtotal updates.
- Button feedback and an add-to-cart confirmation.
- Responsive layout for mobile and desktop.
- Product data and prices are easy to customize in JavaScript.

The cart currently lives in page memory, so reloading starts a fresh cart. This is a storefront UI sample; it does not process payments or save orders.

## Customize products

Edit the `products` array in `app.js`. Each item has an `id`, `name`, `category`, `price`, `art`, and `symbol`. Set `price` as a whole number of VND, such as `189000`.

Adjust colors and layout in `styles.css`. Change page copy, instructions, and cart notes in `index.html`.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Storefront content, cart area, and language guide |
| `styles.css` | Responsive styling, product cards, and interaction states |
| `app.js` | Product list, price formatting, and cart state |

## Technology

HTML5, CSS3, and vanilla JavaScript. The optional fonts load from Google Fonts; the browser uses fallback fonts when offline.

## Links

- [Source code on GitHub](https://github.com/duongdvh/shop-badge)
- [Hai Duong's profile](https://github.com/duongdvh)

</details>
