<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Shop Badge · Góc Nhỏ

Giao diện cửa hàng mẫu với giỏ hàng lưu trong trình duyệt.


## Demo

<p align="center"><img src="docs/images/overview.svg" width="880" alt="Shop Badge · Góc Nhỏ"></p>

Minh họa chức năng, không phải ảnh chụp ứng dụng.

[Mở demo / xem bản phát hành](https://duongdvh.github.io/shop-badge/)

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống và cài đặt](#yêu-cầu-hệ-thống-và-cài-đặt)
- [Cách dùng](#cách-dùng)
- [Cấu hình và biến môi trường](#cấu-hình-và-biến-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Kiểm thử](#kiểm-thử)
- [Lộ trình](#lộ-trình)
- [Đóng góp](#đóng-góp)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Giấy phép và liên hệ](#giấy-phép-và-liên-hệ)

## Giới thiệu

Mẫu frontend cho người học HTML/CSS/JS hoặc thử nghiệm giao diện cửa hàng.

## Tính năng chính

- Danh sách 3 sản phẩm mẫu với giá VND.
- Thêm, tăng/giảm, xóa giỏ hàng; tính tổng tức thời.
- Giữ giỏ hàng khi tải lại và responsive.

## Công nghệ sử dụng

HTML, CSS, JavaScript, localStorage.

## Yêu cầu hệ thống và cài đặt

Cần trình duyệt hiện đại. Không cần npm hoặc build. Để thử qua HTTP cục bộ, cài Git và Python 3 rồi chạy:

```bash
git clone https://github.com/duongdvh/shop-badge.git
cd shop-badge
python -m http.server 8080
```

Mở http://localhost:8080/. Windows có thể dùng `py -m http.server 8080`.

## Cách dùng

Chọn sản phẩm, bấm thêm và điều chỉnh số lượng trong giỏ.

## Cấu hình và biến môi trường

Sửa mảng `products` trong `app.js` (giá nguyên VND, ví dụ `189000`). Chỉnh `styles.css` và `index.html` nếu cần.

## Cấu trúc thư mục

- `index.html`
- `styles.css`
- `app.js`
- `.github/workflows/deploy-pages.yml`

## Kiểm thử

Mở giao diện trên desktop và điện thoại, thực hiện luồng chính, kiểm tra console và đường dẫn tệp.

## Lộ trình

[CẦN BỔ SUNG] — lộ trình chính thức chưa xác nhận.

## Đóng góp

Hướng dẫn `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Mở issue hoặc PR, giữ phạm vi nhỏ, kiểm tra thay đổi, không commit token hoặc dữ liệu riêng tư.

## Câu hỏi thường gặp

**Có thanh toán hoặc gửi đơn hàng không?** Không. Đây là bản mẫu frontend, không có máy chủ hay cổng thanh toán.

## Giấy phép và liên hệ

Xem điều khoản và phạm vi trong [LICENSE hiện có](LICENSE). Tài liệu này không thay đổi giấy phép hoặc quyền đối với tài nguyên.

Chủ repo / liên hệ: [@duongdvh](https://github.com/duongdvh). Báo lỗi tại [Issues](https://github.com/duongdvh/shop-badge/issues).

**Tài liệu chi tiết trước lần chuẩn hóa:** [README.md](https://github.com/duongdvh/shop-badge/blob/86c7681560bb7f088df1d98e2c5043c3d5ff5403/README.md). Giữ liên kết để tra cứu hướng dẫn nâng cao và quy tắc cũ; kiểm tra lại nếu mã nguồn thay đổi.
