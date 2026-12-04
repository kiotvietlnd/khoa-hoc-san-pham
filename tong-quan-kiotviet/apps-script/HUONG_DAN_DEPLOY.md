# Hướng dẫn kích hoạt Google Apps Script cho Q&A Tổng quan KiotViet

Google Sheet Database đã được tạo sẵn tại:
- **URL Google Sheet:** https://docs.google.com/spreadsheets/d/1RK4w7p-kbuNbtCLcXfCO0rwEmIOGSVIzIU6ENTgbOWM/edit
- **Tên Tab dữ liệu:** `QA` (cột `A:I`)

## Bước 1: Dán mã Apps Script
1. Mở link Google Sheet ở trên (bằng tài khoản `kiotvietlnd@gmail.com`).
2. Trên thanh menu, chọn **Tiện ích mở rộng (Extensions)** → **Apps Script**.
3. Xóa toàn bộ code mặc định trong file `Code.gs`.
4. Copy toàn bộ nội dung file `apps-script/Code.gs` trong thư mục này dán vào.
5. *(Tùy chọn đổi mã PIN Giảng viên)*:
   - Mặc định mã PIN là `2026`.
   - Để đổi PIN bảo mật hơn mà không lộ trên GitHub, trong Apps Script vào **Cài đặt dự án (Project Settings)** → **Thuộc tính tập lệnh (Script Properties)** → Thêm thuộc tính `ADMIN_PIN` với giá trị PIN bạn muốn (hoặc sửa trực tiếp `ADMIN_PIN_DEFAULT` trong `Code.gs`).
6. Nhấn **Lưu (Ctrl + S)**.

## Bước 2: Triển khai thành Web App
1. Bấm nút **Triển khai (Deploy)** ở góc trên bên phải → **Tùy chọn triển khai mới (New deployment)**.
2. Ở mục Chọn loại (Select type - biểu tượng bánh răng), chọn **Ứng dụng web (Web app)**.
3. Điền cấu hình:
   - **Mô tả:** `API Q&A Tổng quan KiotViet v1`
   - **Thực thi dưới dạng (Execute as):** `Tôi (Me - kiotvietlnd@gmail.com)`
   - **Ai có quyền truy cập (Who has access):** `Bất kỳ ai (Anyone)` *(cần chọn Anyone để học viên và giảng viên truy cập từ GitHub Pages không bị chặn đăng nhập)*
4. Bấm **Triển khai (Deploy)** → **Ủy quyền truy cập (Authorize access)** → Chọn tài khoản `kiotvietlnd@gmail.com` → **Nâng cao (Advanced)** → **Đi tới ... (không an toàn)** → **Cho phép (Allow)**.
5. Copy đường dẫn **Web App URL** có dạng `https://script.google.com/macros/s/.../exec`.

## Bước 3: Gắn URL vào Web
Mở file `config.js` trong thư mục `tong-quan-kiotviet/` và dán URL vừa copy vào biến `GAS_WEBHOOK_URL`:
```js
GAS_WEBHOOK_URL: 'https://script.google.com/macros/s/AKfycb.../exec'
```
Sau đó commit & push lại lên GitHub (`.\sync-repo.ps1 -Repo khoa-hoc-san-pham -Message "Cau hinh GAS URL Q&A"`).
