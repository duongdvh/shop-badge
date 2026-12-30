<p align="right"><a href="./README.md"><img src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge" alt="Tiếng Việt"></a> <a href="./README.en.md"><img src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge" alt="English"></a></p>

# Shop Badge · Góc Nhỏ
<p align="center"><strong>Giao diện cửa hàng responsive và giỏ hàng trên trình duyệt.</strong></p>

<p align="center">[Mở website](https://duongdvh.github.io/shop-badge/) · [GitHub](https://github.com/duongdvh/shop-badge)</p>

<p align="center"><img src="docs/images/overview.svg" alt="Shop Badge · Góc Nhỏ — minh họa tính năng" width="880"></p>

<p align="center"><sub>Hình minh họa chức năng, không phải ảnh chụp ứng dụng.</sub></p>

| Điểm nổi bật | Mô tả |
|---|---|
| 01 | Giỏ hàng và giá VNĐ |
| 02 | Responsive trên di động |
| 03 | HTML, CSS và JavaScript thuần |

---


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


## Quy tắc đặt tên và commit

Những điểm bên dưới ghi nhận cấu trúc hiện có và đề xuất cách thống nhất cho thay đổi mới; không yêu cầu đổi tên tệp hoặc sửa commit cũ.

### Đặt tên

- Giữ các điểm vào `index.html`, `app.js`, `styles.css`; với thành phần web mới, ưu tiên biến/hàm JavaScript `camelCase` và `id`/class HTML-CSS `kebab-case`.
- Với tệp/thư mục mới, ưu tiên tên mô tả rõ, chữ thường và gạch ngang khi phù hợp với loại dự án; không áp dụng máy móc cho tên framework, file Python hoặc những tên đã có. Đường dẫn phân biệt chữ hoa/thường; khi đổi tên cần sửa mọi tham chiếu.
- Nhánh mới có thể đặt theo mục đích như `feat/mo-ta-ngan` hoặc `fix/mo-ta-ngan`; giữ nguyên nhánh mặc định hiện tại.

### Commit

Lịch sử có sử dụng tiền tố kiểu `feat:`, `fix:`, `docs:`. Với commit mới, ưu tiên `loại: mô tả ngắn` bằng tiếng Anh, ví dụ `feat: add image preview`, `fix: handle empty state`, `docs: clarify setup`. Lịch sử cũ không bắt buộc cùng một kiểu.

- Chỉ đưa một nhóm thay đổi liên quan vào mỗi commit; kiểm tra `git status`, `git diff`, phần đã chọn bằng `git diff --cached` và chạy kiểm tra phù hợp trước khi commit.
- Không commit mật khẩu, token, `.env` thật, dữ liệu riêng tư hoặc file sinh không cần thiết. Khi dùng mã/tài nguyên bên ngoài, kiểm tra giấy phép, giữ thông báo bản quyền và ghi nguồn theo yêu cầu.
- Nếu có đồng tác giả thật sự, chỉ thêm `Co-authored-by: Tên <email>` khi thông tin chính xác và được đồng ý; không sửa tác giả hay viết lại lịch sử đã chia sẻ.
- Trên GitHub dùng **Commit changes…**; trên máy có thể chọn tệp bằng `git add <đường-dẫn>`, xem `git diff --cached`, rồi dùng `git commit -m "Mô tả thay đổi"`. Đẩy lên nhánh đã chọn và tạo pull request khi cần xem lại.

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


## Naming and commit conventions

These notes describe the current structure and suggest a consistent approach for new changes; existing file names and history are not automatically renamed or rewritten.

### Naming

- Keep the `index.html`, `app.js`, and `styles.css` entry points. Prefer JavaScript `camelCase` and kebab-case for new HTML IDs/CSS classes.
- Prefer descriptive names for new files and folders; use lowercase kebab-case where appropriate, without overriding framework conventions or existing Python/module names. Paths are case-sensitive; update references if a rename is necessary.
- New branch names may describe their purpose, e.g. `feat/short-description` or `fix/short-description`; keep the existing default branch.

### Commits

Some existing commits use Conventional Commits prefixes. For new work, prefer `type: short description`, e.g. `feat: add image preview`, `fix: handle empty state`, `docs: clarify setup`. Do not rewrite existing history.

- Keep each commit focused; inspect `git status`, `git diff`, and `git diff --cached`, then run the checks relevant to the change.
- Never commit secrets, real `.env` files, private data, or unnecessary generated files. Check third-party licenses and retain required notices and attribution.
- Add a `Co-authored-by: Name <email>` trailer only for a real consenting co-author; do not rewrite shared history. On GitHub use **Commit changes…**, or stage specific files and use `git commit -m "Describe the change"`.

</details>
