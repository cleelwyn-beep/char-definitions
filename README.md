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
│       ├── dark-rose.css        # Bảng màu & độ bo góc Dark Rose (Wine Pink)
│       └── lavender.css         # Bảng màu & độ bo góc Lavender
├── chars/
│   ├── _template/
│   │   └── index.html           # File mẫu sạch có comment hướng dẫn để nhân bản nhanh
│   └── marcus-rousseau/
│       ├── index.html           # Trang nhân vật độc lập
│       └── images/cover.svg     # Ảnh minh họa
└── README.md
```

## Cách thêm nhân vật mới (2 bước)

### Bước 1: Nhân bản thư mục mẫu
Sao chép thư mục `chars/_template/` và đổi tên thành slug của nhân vật mới (viết thường, không dấu, dùng dấu `-` thay dấu cách):

```bash
cp -r chars/_template chars/ten-nhan-vat
```

### Bước 2: Chỉnh sửa nội dung & đẩy lên nhánh `main`
Mở `chars/ten-nhan-vat/index.html`:
- **Đổi theme**: giữ lại 1 trong 2 dòng `<link>` tới `assets/themes/lavender.css` hoặc `assets/themes/dark-rose.css`.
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
- Khi tạo thêm `chars/ten-bot-moi/index.html`, link riêng sẽ là: `https://cleelwyn-beep.github.io/char-definitions/chars/ten-bot-moi/`

## Tạo thêm theme mới

Tạo một file CSS mới trong `assets/themes/` (ví dụ `assets/themes/mint.css`) dựa trên `lavender.css` hoặc `dark-rose.css`, chỉnh các biến màu trong `:root` (Light Mode) và `@media (prefers-color-scheme: dark)` (Dark Mode), rồi trỏ thẻ `<link>` của nhân vật tới file đó.
