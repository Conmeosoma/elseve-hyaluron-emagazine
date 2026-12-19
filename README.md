# Gốc dầu, ngọn khô

eMagazine tiếng Việt cho học phần XDSPTT về L'Oréal Paris Elseve Hyaluron Pure 72H. Dự án dùng HTML, CSS và JavaScript thuần.

## Chạy cục bộ

```powershell
python -m http.server 4178 --bind 127.0.0.1
```

Mở `http://127.0.0.1:4178/`. Có thể dùng `npx serve .` nếu máy có Node.js.

## Cập nhật trước khi nộp

| Nội dung | Vị trí |
|---|---|
| Văn bản và thông tin nhóm | `index.html`. Tìm comment `SINH VIÊN SỬA LẠI VĂN BẢN Ở ĐÂY` và sửa từng chương. Điền họ tên, MSSV, lớp trong footer. |
| Logo chính thức | Nếu có logo được phép sử dụng, thay phần chữ Elseve trong liên kết `.topbar .wordmark`. Lưu tệp trong `assets/media/` và đặt `width`, `height`, `alt`. |
| Tư liệu và ảnh tự chụp | Bộ ảnh 05–09 đã được lấy từ tab «ảnh» của hồ sơ. Khe 06–08 là ảnh nhóm tự chụp, khe 05 và 09 là tư liệu thương hiệu. Khi đổi ảnh, cập nhật alt, chú thích và mảng `IMAGE_CREDITS` trong `assets/js/main.js`. |
| Bản ghi âm | Lưu bản thu 30–45 giây tại `assets/audio/voice-note.mp3`. Đặt `VOICE_URL = 'assets/audio/voice-note.mp3'` trong `assets/js/main.js`. Bản chép lời đã có sẵn dưới player. |
| Analytics | Thay `GA_ID` bằng Measurement ID của nhóm. ID mẫu giữ GA tắt. Trang chỉ phân loại các giá trị `utm_source` Facebook và TikTok, không chuyển chuỗi truy vấn gốc vào `page_location`. |
| Form góp ý và sản phẩm | Điền các URL HTTPS vào `FEEDBACK_FORM_URL` và `PRODUCT_URL`. Chọn trang chính thức đúng dòng sản phẩm. |
| Chia sẻ | Điền URL công khai vào `SHARE_URL` và thêm `og:url`. Thay `og:image` và `twitter:image` bằng URL HTTPS tuyệt đối của `assets/media/anh-01-og.jpg` (1200×630). |

Ảnh WebP hiện có đều dưới 300 KB mỗi tệp. Khi thay ảnh, cập nhật đủ các kích thước đã liệt kê trong `srcset` và giữ danh sách preload của bìa khớp với `srcset`. Giữ tỷ lệ hoặc sửa thuộc tính kích thước tương ứng. Sau khi phát hành, đổi phiên bản URL ở `src` và `srcset` để tránh đọc lại tệp cũ trong cache.

## Đưa lên Vercel

1. Đẩy repo này lên GitHub.
2. Trong Vercel, chọn **Add New → Project** và import repo.
3. Đặt **Framework Preset** là **Other**, **Root Directory** là gốc dự án. Để trống **Build Command**. Dự án phục vụ `index.html` và `assets/` ngay tại gốc.
4. Bấm **Deploy** trong Vercel. Sau khi có URL, cập nhật metadata chia sẻ và `SHARE_URL` rồi kiểm tra bằng bản preview hoặc trang đã xuất bản.

Quy tắc cache cho ảnh và audio nằm trong `vercel.json`. [Tài liệu cấu hình Vercel](https://vercel.com/docs/project-configuration)

## Kiểm thử cục bộ

Lighthouse Mobile đo trên máy cục bộ đạt **95 Performance, 100 Accessibility, 100 SEO**. Chrome kiểm tra bố cục và điều hướng tại 13 kích thước từ 320 đến 1920 px. Playwright kiểm tra 390×844 và 1440×900, thao tác bàn phím, thanh cân bằng, tám lựa chọn minigame và chia sẻ qua clipboard. Axe không phát hiện vi phạm trong nhóm quy tắc WCAG 2.1 AA đã chạy.

Kiểm tra cấu hình dùng ghi âm, link đích và GA4 giả lập để xác minh luồng phát, tua, các sự kiện và việc loại bỏ query khỏi URL gửi đi. Báo cáo Lighthouse và ảnh chụp nằm trong thư mục bàn giao `elseve-hyaluron-emagazine-qa/fauline` cạnh repo.

## Nguồn lực

- [Quyết định thiết kế và câu lệnh tạo ảnh](DESIGN.md).
- [Danh sách ảnh do nhóm cung cấp](https://docs.google.com/document/d/14WpOIkZpITT7xouenCNFfN2g9hrkC0ouxgjsOtbANrQ/edit?tab=t.x8efjqkqbpxf) và [bảng nguồn ảnh đang sử dụng](DESIGN.md#nguồn-ảnh-đang-sử-dụng).
- DM Sans, Manrope và Noto Sans được lấy từ Google Fonts, lưu cục bộ kèm giấy phép OFL trong `assets/fonts/`.
- Bản chép lời và số liệu khảo sát theo brief học tập. Khi thay bằng trải nghiệm hoặc nguồn ảnh thật, cập nhật phần khai báo ở cuối trang.
