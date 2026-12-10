# Character Definitions

Kho lưu trữ **Character Definition** nhiều nhân vật dùng chung CSS/JS trên **GitHub Pages**. Mỗi nhân vật hoạt động độc lập theo link riêng (`chars/<ten-nhan-vat>/`), không hiển thị trang mục lục tổng hợp.

## Cấu trúc thư mục

```text
/
├── index.html                   # Trang tối giản ở link gốc (tránh GitHub Pages hiển thị README.md)
├── assets/
│   ├── base.css                 # Layout, font chữ, responsive và hiệu ứng dùng chung
│   ├── base.js                  # Script dùng chung (smooth details, opening switcher, music player)
│   └── themes/
│       ├── lavender.css         # Tím oải hương dịu + nhấn hồng dâu
│       ├── dark-rose.css        # Hồng rượu vang / Dark Rose đậm chất kịch tính
│       ├── blush-pink.css       # Hồng phấn pastel dịu nhẹ (#F4CED0 ở Dark Mode)
│       ├── midnight-blue.css    # Xanh đêm sâu / Băng lạnh hiện đại
│       └── sage-forest.css      # Xanh rêu / Xô thơm cổ điển (giấy ngà & rêu trầm)
├── chars/
│   ├── _template/
│   │   └── index.html           # File mẫu sạch có comment hướng dẫn để nhân bản nhanh
│   ├── marcus-rousseau/         # Nhân vật độc lập
│   ├── sample-blush/            # Sample minh họa theme blush-pink.css
│   ├── sample-midnight/         # Sample minh họa theme midnight-blue.css
│   └── sample-sage/             # Sample minh họa theme sage-forest.css
└── README.md
```

## Danh sách theme có sẵn (`assets/themes/`)

Tất cả theme đều hỗ trợ đầy đủ **Light Mode** và **Dark Mode** tự động theo thiết bị (`prefers-color-scheme: dark`), tối ưu độ tương phản dễ đọc trên điện thoại:

| File theme | Phong cách | Phù hợp cho |
| :--- | :--- | :--- |
| `lavender.css` | Tím oải hương nhẹ + nhấn hồng mâm xôi | Nhân vật ngọt ngào, nhẹ nhàng, đời thường |
| `dark-rose.css` | Hồng rượu vang / Wine Pink trầm ấm | Nhân vật kịch tính, gothic, lãng mạn u buồn |
| `blush-pink.css` | Hồng phấn pastel dịu nhẹ (`#F4CED0`) trên nền kem / nâu hồng tối | Nhân vật dịu dàng, lãng mạn, aesthetic mềm mại |
| `midnight-blue.css` | Xanh đêm sâu kết hợp xanh băng / lam lạnh | Nhân vật bí ẩn, hiện đại, lạnh lùng, trinh thám |
| `sage-forest.css` | Xanh xô thơm kết hợp giấy ngà (Light) & rêu trầm (Dark) | Không khí cổ điển, vintage, fantasy nhẹ, học thuật |

## Cách thêm nhân vật mới (2 bước)

### Bước 1: Nhân bản thư mục mẫu
Sao chép thư mục `chars/_template/` và đổi tên thành slug của nhân vật mới (viết thường, không dấu, dùng dấu `-` thay dấu cách):

```bash
cp -r chars/_template chars/ten-nhan-vat
```

### Bước 2: Chỉnh sửa nội dung & đẩy lên nhánh `main`
Mở `chars/ten-nhan-vat/index.html`:
- **Đổi theme**: bỏ comment 1 trong 5 dòng `<link>` tới file theme trong `assets/themes/` (xem bảng trên).
- **Thêm ảnh**: đặt ảnh vào `chars/ten-nhan-vat/images/` (ví dụ `images/char.jpg`) và cập nhật `src` của thẻ `<img>`.
- **Thêm nhạc nền (tùy chọn)**: đặt file `.mp3` vào `chars/ten-nhan-vat/music/` và điền vào `data-src="music/song.mp3"` trên `#player`. Nếu để `data-src=""`, thanh nhạc vẫn chạy hiệu ứng trang trí khi bấm Play.
- **Điền nội dung**: sửa tên, Personality, Opening (copy thêm `<div class="opening">` nếu có nhiều mở đầu), NPCs và Card links.

Sau khi commit và push lên nhánh `main`, GitHub Pages sẽ tự động cập nhật sau khoảng 1 phút.

## Cách ghép link riêng cho từng nhân vật

Mỗi thư mục nằm trong `chars/` sẽ có đường dẫn truy cập riêng theo mẫu:

```text
https://<username>.github.io/<ten-repo>/chars/<ten-nhan-vat>/
```

Ví dụ với repo hiện tại:
- `https://cleelwyn-beep.github.io/char-definitions/chars/marcus-rousseau/`
- `https://cleelwyn-beep.github.io/char-definitions/chars/sample-blush/`
- `https://cleelwyn-beep.github.io/char-definitions/chars/sample-midnight/`
- `https://cleelwyn-beep.github.io/char-definitions/chars/sample-sage/`
- Khi tạo thêm `chars/ten-bot-moi/index.html`, link riêng sẽ là: `https://cleelwyn-beep.github.io/char-definitions/chars/ten-bot-moi/`

## Tạo thêm theme mới

Tạo một file CSS mới trong `assets/themes/` (ví dụ `assets/themes/amber-gold.css`) dựa trên bất kỳ file theme nào có sẵn, chỉnh các biến màu trong `:root` (Light Mode) và `@media (prefers-color-scheme: dark)` (Dark Mode), rồi trỏ thẻ `<link>` của nhân vật tới file đó.
