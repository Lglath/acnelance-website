# Acnelance Website

Website tĩnh của Acnelance: trang chủ, cửa hàng, trang chi tiết 2 sản phẩm dòng Purifying (Bước 1 Nước tẩy trang, Bước 2 Sữa rửa mặt) và trang chính sách. Nút mua dẫn sang Shopee Mall / TikTok Shop; web không nhận đơn trực tiếp.

## Chạy tại máy

```sh
node scripts/build-site.mjs
python3 -m http.server 4173 --directory dist
```

Mở http://localhost:4173/

## Cập nhật nội dung: chỉ sửa `dist/catalog.mjs`

| Muốn đổi | Sửa ở đâu trong `catalog.mjs` |
|---|---|
| Link gian hàng Shopee Mall / TikTok Shop | `shops` |
| Giá 100 ml / 200 ml, link mua riêng từng dung tích | `products[].variants` |
| Ảnh sản phẩm (tối đa 10 ảnh) | `products[].image`, `products[].gallery` — đặt file trong `dist/assets/products/` |
| Công dụng, thành phần, INCI, cách dùng, cảnh báo, HSD | `products[]` |
| Giá và link combo | `combo` |
| Mã voucher trong popup | `voucher.codes` (popup tự bật khi có mã; xem thử bằng `?voucher=preview`) |
| Thông tin doanh nghiệp, link Bộ Công Thương | `company` |

Ô để trống thì web hiện "Đang cập nhật" hoặc "Sắp mở bán". Các chỗ còn thiếu được đánh dấu `TODO`.

Sau khi sửa, chạy lại:

```sh
node scripts/build-site.mjs
node --test tests/site.test.mjs
```

## Cấu trúc

- `dist/index.html`: nội dung trang chủ (Về Acnelance, Vấn đề về da, FAQ). Header, footer và khối sản phẩm được build chèn vào.
- `dist/views.mjs`: giao diện dùng chung (header, footer, thẻ sản phẩm, combo, trang sản phẩm, chính sách).
- `dist/shop.js`: tương tác (menu, chọn dung tích, ảnh, popup voucher). `dist/app.js`: hiệu ứng trang chủ.
- `dist/style.css`, `dist/commerce.css`, `dist/site.css`: giao diện. `site.css` là phần bổ sung 12/2026.
- `/gio-hang/`, `/thanh-toan/`, `/don-hang/` chuyển về `/cua-hang/` (đã bỏ giỏ hàng mẫu).

## Quy tắc nội dung

Theo Brand Guideline: không dùng "trị mụn", "điều trị", "sạch mụn", "trị thâm", "dược mỹ phẩm", "bác sĩ khuyên dùng", "lâm sàng", ảnh trước/sau, "sau X ngày"; không emoji; chỉ dùng họ màu xanh.
