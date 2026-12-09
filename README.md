# Character Archive

Kho lưu trữ **Character Definition** nhiều nhân vật dạng tĩnh, tối ưu sẵn đường dẫn tương đối để triển khai trực tiếp trên **GitHub Pages** (`username.github.io/ten-repo/`).

## Cấu trúc thư mục

```text
/
├── index.html                   # Trang mục lục liệt kê danh sách các nhân vật dạng card
├── assets/
│   ├── base.css                 # Layout, font chữ, responsive và hiệu ứng dùng chung
│   ├── base.js                  # Script dùng chung (smooth details, opening switcher, music player)
│   └── themes/
│       ├── dark-rose.css        # Bảng màu & độ bo góc Dark Rose (Wine Pink)
│       └── lavender.css         # Bảng màu & độ bo góc Lavender
├── chars/
│   ├── _template/
│   │   └── index.html           # File mẫu sạch có comment hướng dẫn để nhân bản nhanh
│   └── sample-char/
│       ├── index.html           # Nhân vật mẫu để preview ngay
│       └── images/cover.svg     # Ảnh minh họa mẫu
└── README.md
```

## Cách thêm nhân vật mới (3 bước)

### Bước 1: Nhân bản thư mục mẫu
Sao chép thư mục `chars/_template/` và đổi tên thành slug của nhân vật mới (viết thường, không dấu, dùng dấu `-` thay dấu cách):

```bash
cp -r chars/_template chars/ten-nhan-vat
```

### Bước 2: Chỉnh sửa nội dung & chọn theme
Mở `chars/ten-nhan-vat/index.html`:
- **Đổi theme**: giữ lại 1 trong 2 dòng `<link>` tới `assets/themes/lavender.css` hoặc `assets/themes/dark-rose.css`.
- **Thêm ảnh**: đặt ảnh vào `chars/ten-nhan-vat/images/` (ví dụ `images/char.jpg`) và cập nhật `src` của thẻ `<img>`.
- **Thêm nhạc nền (tùy chọn)**: đặt file `.mp3` vào `chars/ten-nhan-vat/music/` và điền vào `data-src="music/song.mp3"` trên `#player`. Nếu để `data-src=""`, thanh nhạc vẫn chạy hiệu ứng trang trí khi bấm Play.
- **Điền nội dung**: sửa tên, Personality, Opening (copy thêm `<div class="opening">` nếu có nhiều mở đầu), NPCs và Card links.

### Bước 3: Thêm card vào trang mục lục
Mở `index.html` ở thư mục gốc, copy khối card mẫu đã comment sẵn bên trong `<section class="char-grid">` và cập nhật đường dẫn `href="chars/ten-nhan-vat/index.html"`, ảnh bìa, tên và mô tả ngắn. Bộ đếm số nhân vật ở đầu trang sẽ tự động cập nhật.

## Tạo thêm theme mới

Tạo một file CSS mới trong `assets/themes/` (ví dụ `assets/themes/mint.css`) dựa trên `lavender.css` hoặc `dark-rose.css`, chỉnh các biến màu trong `:root` (Light Mode) và `@media (prefers-color-scheme: dark)` (Dark Mode), rồi trỏ thẻ `<link>` của nhân vật tới file đó.

## Triển khai lên GitHub Pages

1. Push toàn bộ mã nguồn lên repository GitHub của bạn (nhánh `main`).
2. Vào **Settings → Pages** của repository.
3. Trong mục **Build and deployment**, chọn **Source: Deploy from a branch**, chọn nhánh `main` và thư mục `/ (root)`, rồi nhấn **Save**.
4. Sau 1–2 phút, trang web sẽ hoạt động tại `https://<username>.github.io/<ten-repo>/`.

> Toàn bộ liên kết CSS, JS, ảnh và trang nhân vật đều sử dụng đường dẫn tương đối nên hoạt động chính xác ngay cả khi chạy dưới đường dẫn con `/ten-repo/`.
