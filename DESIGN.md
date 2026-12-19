# Quyết định thiết kế

Phạm vi được xác nhận là một eMagazine học tập tiếng Việt cho người đi làm đô thị. Bài viết có bìa, ba chương, kết, minigame và CTA, dùng HTML/CSS/JS tĩnh trong một repo riêng. Ưu tiên màn hình 390 px, thao tác bàn phím, hình ảnh riêng và bàn giao Vercel.

## Giao diện hiện tại

Bố cục tham khảo [Fauline — Botanical Skincare Website](https://www.behance.net/gallery/259237743/Fauline-Botanical-Skincare-Website) của Vladyslav Obukhov. Bản Elseve dùng nền trắng ngà, xanh ô liu, ảnh bo góc và thanh điều hướng trong mờ. Trên máy tính, chữ Elseve trải ngang hai khung ảnh. Từ 760 px trở xuống, chân dung và tiêu đề xếp dọc. Menu thu gọn ở độ rộng tối đa 900 px.

- DM Sans dùng cho chữ Elseve. Manrope dùng cho tiêu đề tiếng Việt và Noto Sans cho nội dung. Các phông chữ được lưu cục bộ.
- Ảnh lá đọng sương do ImageGen tạo riêng cho phần bìa và nền các khối khảo sát. Ảnh sản phẩm ở mục lục dùng lại ảnh 06.
- Các chương giữ thứ tự đọc và các chức năng của bản eMagazine đầu tiên. Hiệu ứng cuộn tôn trọng tùy chọn giảm chuyển động. Thanh cân bằng, trình phát và minigame hỗ trợ bàn phím.
- GA4, ghi âm và các liên kết cuối bài được bật theo cấu hình trong `assets/js/main.js`.

## Ảnh minh họa

ImageGen tích hợp tạo năm ảnh cho bản dựng ban đầu. Ảnh 01 và 04 vẫn dùng trên website. Các ảnh 02, 03, 05–10 hiện theo bộ tư liệu do nhóm gửi. Bản WebP nằm tại `assets/media/`. Quote card 11 được dựng bằng gradient, hình và chữ.

- **anh-01** — Photorealistic portrait 4:5 magazine cover photo for a premium Vietnamese beauty editorial on hair balance. Timeless and refined warm lilac studio with directional sunlight from right, soft lavender air and a translucent violet optical ripple with a pale bright top right to leave room for a logo. One Vietnamese young urban professional woman, mid twenties, dark extra long naturally glossy straight windswept hair flowing across lower center and right, in an ivory minimalist satin top, relaxed direct gaze, expressive, personality, realistic skin, waist-up, face at upper third, camera angle normal. Layered backdrop with subtle violet and champagne reflections. Modern high-end beauty editorial, 85mm photo, art directed, portrait fills central 70% to survive landscape crop. No text, no brand, no product package, no watermarks.
- **anh-02** — Cinematic wide 16:9 documentary photo as a full-screen magazine chapter break: a young Vietnamese woman office worker seen from behind on a motorbike wearing a lilac gray helmet and white sleeveless blouse in Ho Chi Minh City at rush hour golden hour, long black hair visible below helmet, surrounding scooters and soft urban buildings, believable Vietnam, balanced dusk purples and warm sunlight, crisp natural photograph, no readable signage, no text no logos. Main helmet and hair centered vertically and horizontally for mobile cropping.
- **anh-03** — Editorial photograph 4:3, close detail of a matte lilac open-face motorcycle helmet and canvas commuter tote placed by a window in Ho Chi Minh City, golden sunset on helmet, lavender gray shadows, tactile brushed surfaces, subtle realistic film grain, no people, no product text or logos, authentic documentary magazine art direction, main objects centered.
- **anh-04** — Editorial portrait photo 4:3 for Vietnamese lifestyle magazine, Vietnamese woman age 26 with long glossy black hair from side and back at minimalist office desk, hand lightly touching ends of her hair, daylight and airy pale lilac cool air-conditioned office with linen blazer, blurred monitor and glass office window, attractive clean photograph, head and hair centrally framed, no typography or logos.
- **anh-10** — Editorial portrait photograph 3:2 for Vietnamese beauty magazine, naturally glossy long dark hair of a young Vietnamese woman from the side and back, fingers gently smoothing through clean dry ends near sunlit window, ivory sweater, luminous lavender hues and gentle champagne light, texture and strands visible, no artificial ads, no packaging or text, balanced center framing.

## Nguồn ảnh đang sử dụng

| Vị trí | Nguồn |
| --- | --- |
| 01, 04 | Ảnh minh họa tạo bằng ImageGen. |
| 02 | [Cuvii / Unsplash](https://unsplash.com/photos/motorcycles-waiting-at-a-busy-city-intersection-QgpeNMlFfq8), ảnh dòng xe máy tại giao lộ ở TP.HCM. |
| 03 | [Unsplash](https://images.unsplash.com/photo-1744625345646-12e303baf862), ảnh người đội mũ bảo hiểm trên xe máy đỏ. |
| 05, 09 | Tư liệu hình ảnh đính kèm trong hồ sơ nhóm, ghi nguồn [L'Oréal Paris Singapore](https://www.loreal-paris.com.sg/elseve/hyaluron/pure-72h-purifying-shampoo-620ml). |
| 06–08 | Ảnh tự chụp của nhóm, lấy từ [tab ảnh của hồ sơ](https://docs.google.com/document/d/14WpOIkZpITT7xouenCNFfN2g9hrkC0ouxgjsOtbANrQ/edit?tab=t.x8efjqkqbpxf). |
| 10 | [Unsplash](https://images.unsplash.com/photo-1610290314162-c9659b7de9fa), chân dung minh họa. |
| 11 | Quote card dựng cho eMagazine. |

Nguồn ảnh bìa được ghi ở cuối trang. Các ảnh trong bài có chú thích riêng. Vị trí 04 dùng ảnh từ bản dựng ban đầu vì các lựa chọn trong hồ sơ là ảnh Unsplash+.
