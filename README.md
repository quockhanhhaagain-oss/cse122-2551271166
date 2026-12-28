# CSE122 — Bài tập thực hành

## Giới thiệu

Kho bài tập môn CSE122 của sinh viên Hà Quốc Khánh. Mỗi bài được tổ chức trong thư mục riêng, mở bằng `index.html` và dùng đường dẫn tương đối đến CSS, JavaScript, cùng ảnh của bài.

## Thông tin sinh viên

* **Họ và tên:** Hà Quốc Khánh
* **Mã sinh viên:** 2551271166
* **Lớp:** 67ANM1

---

## Danh sách phát Video báo cáo (YouTube)

* **Bài thực hành Quá trình (`CSE122_BTQT_2551271166`):** https://www.youtube.com/playlist?list=PLIKL89oLoLLI

## Công nghệ

- HTML5 ngữ nghĩa, CSS3, JavaScript hiện đại.
- Bootstrap `6.0.0-alpha.2` cho các bài 25–30; CSS và JavaScript được nạp từ jsDelivr, trong đó JavaScript dùng ES modules.
- Ảnh của mỗi bài nằm trong thư mục `images/` của bài đó; mã nguồn không cần cài thư viện npm.

## Cấu trúc thư mục

```text
cse122-2551271166/
├── ex01/ … ex24/          # Các bài thực hành HTML, CSS và JavaScript
├── ex25/                  # Navbar, Drawer, Hero và lưới Card
├── ex26/                  # Form đăng ký và kiểm tra dữ liệu
├── ex27/                  # Card, Dialog và Accordion
├── ex28/                  # Carousel và các Tab thông tin
├── ex29/                  # Bảng kết quả, Badge và phân trang
├── ex30/                  # Admin Dashboard, KPI và tiến độ chương
├── docs/screenshots/      # Ảnh chụp giao diện desktop và mobile
├── .gitignore
├── package.json
└── README.md
```

Mỗi bài 25–30 có `index.html` và `css/style.css`; bài 25, 27, 28 có thêm `images/`, bài 26 có `js/script.js`. Bài 29 và 30 không cần ảnh hoặc tệp JavaScript riêng.

## Chạy trên máy

1. Cài Node.js và npm nếu máy chưa có.
2. Mở terminal tại thư mục gốc của kho mã và chạy:

   ```bash
   npm run serve
   ```

3. Mở bài cần xem, ví dụ [bài 25](http://127.0.0.1:5500/ex25/) hoặc [bảng điều khiển bài 30](http://127.0.0.1:5500/ex30/).

Lệnh `serve` sử dụng gói tĩnh `serve@14.2.8` qua `npx`, chỉ mở máy chủ trên `127.0.0.1:5500`. Lần chạy đầu cần kết nối mạng để tải gói; trình duyệt cũng cần mạng để lấy Bootstrap CSS/JS từ CDN.

## Bài 25–30

- **Bài 25:** Thanh Navbar đổi thành Drawer trên màn hình hẹp, ba thẻ điểm đến có chiều cao ảnh đồng nhất.
- **Bài 26:** Biểu mẫu CLB kiểm tra tên, mã sinh viên và email; khi hợp lệ sẽ hiện thông báo, nút nhập lại khôi phục giá trị ban đầu.
- **Bài 27:** Ba thẻ điểm đến mở Dialog có nội dung riêng; Accordion chỉ cho phép mở một mục tại một thời điểm. Thời lượng và giá trong Dialog là thông tin minh họa cho giao diện.
- **Bài 28:** Carousel hỗ trợ nút, phím mũi tên và các chỉ mục; ba Tab đổi phần giới thiệu, lịch trình và chi phí.
- **Bài 29:** Bảng có năm dòng dữ liệu mẫu và cuộn ngang riêng trên màn hình hẹp. Các liên kết phân trang cập nhật trang được chọn và trạng thái nút trước/sau; do chỉ có một trang dữ liệu mẫu, chúng chưa tải thêm danh sách sinh viên.
- **Bài 30:** Chọn mục trên thanh bên để xem số sinh viên, tình hình nộp bài và tiến độ từng chương. Từ 768 px, bốn thẻ thống kê nằm trên cùng một hàng. Trên màn hình hẹp hơn, mỗi thẻ chiếm một hàng. Nút **+ Thêm bài tập** mở hộp thoại minh họa, không lưu dữ liệu.

## Ảnh giao diện

Ảnh dưới đây được chụp từ các trang chạy cục bộ ở kích thước desktop và mobile.

### Bài 25 — Trang du lịch

| Desktop | Mobile |
| --- | --- |
| ![Bài 25 trên desktop](docs/screenshots/ex25-desktop.png) | ![Bài 25 trên mobile](docs/screenshots/ex25-mobile.png) |

### Bài 26 — Đăng ký câu lạc bộ

| Desktop | Mobile |
| --- | --- |
| ![Bài 26 trên desktop](docs/screenshots/ex26-desktop.png) | ![Bài 26 trên mobile](docs/screenshots/ex26-mobile.png) |

### Bài 27 — Danh lam thắng cảnh

| Desktop | Mobile |
| --- | --- |
| ![Bài 27 trên desktop](docs/screenshots/ex27-desktop.png) | ![Bài 27 trên mobile](docs/screenshots/ex27-mobile.png) |

### Bài 28 — Carousel và Tab

| Desktop | Mobile |
| --- | --- |
| ![Bài 28 trên desktop](docs/screenshots/ex28-desktop.png) | ![Bài 28 trên mobile](docs/screenshots/ex28-mobile.png) |

### Bài 29 — Kết quả học tập

| Desktop | Mobile |
| --- | --- |
| ![Bài 29 trên desktop](docs/screenshots/ex29-desktop.png) | ![Bài 29 trên mobile](docs/screenshots/ex29-mobile.png) |

### Bài 30 — Admin Dashboard

| Desktop | Mobile |
| --- | --- |
| ![Bài 30 trên desktop](docs/screenshots/ex30-desktop.png) | ![Bài 30 trên mobile](docs/screenshots/ex30-mobile.png) |

## Tác giả và liên hệ

Hà Quốc Khánh · [GitHub @quockhanhhaagain-oss](https://github.com/quockhanhhaagain-oss)
