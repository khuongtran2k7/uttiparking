# UTT Parking — Hệ thống Quản lý Bãi đỗ xe Thông minh

Bộ mã nguồn giao diện web tĩnh (HTML, CSS, JavaScript) cho dự án **UTT Parking** tại Trường Đại học Công nghệ Giao thông Vận tải (UTT).

## Cấu trúc thư mục
- `index.html` & `home.css`: Trang giới thiệu tổng quan (Landing Page) + thanh điều hướng & chỉ số chỗ trống/biểu phí trực tiếp.
- `checkin-checkout.html`: Mô phỏng làn vào/ra xe, quét thẻ RFID, nhận diện biển số (OCR + sửa tay + lý do sửa tay), đối chiếu vào/ra, cảnh báo lệch biển số, tính phí & in vé/biên lai, quản lý thẻ RFID và nhật ký vào/ra.
- `map.html`: Sơ đồ bãi đỗ Khu A & Khu B theo thời gian thực, lọc trạng thái/khu vực, gợi ý ô trống gần cổng và chuyển trạng thái ô (Trống / Đặt trước / Bảo trì).
- `tickets.html`: Đăng ký vé tháng, duyệt/từ chối/gia hạn, tự động đồng bộ thẻ RFID sang `checkin-checkout.html`, in biên lai và xuất CSV.
- `vehicles.html`: Tra cứu danh sách phương tiện và thẻ RFID của sinh viên/cán bộ.
- `reports.html`: Thống kê & biểu đồ doanh thu theo ngày và theo loại xe, lọc thời gian, in báo cáo và xuất CSV.
- `settings.html`: Cấu hình biểu phí, phụ thu qua đêm, thời gian miễn phí đầu giờ, sức chứa khu vực, mã PIN Admin, danh sách đen (Blacklist) và sao lưu/khôi phục JSON.
- `nguoidung.html`: Hướng dẫn sử dụng, FAQ, khu vực tải lên video dành cho Admin (khi mở khóa PIN), biểu mẫu khảo sát/báo lỗi và bảng tổng hợp đánh giá dành cho Admin.
- `index.css` & `search.js`: Giao diện dùng chung (Sáng/Tối), tìm kiếm nhanh chức năng & dữ liệu (phím tắt `/` hoặc `Ctrl/Cmd + K`).

## Cách chạy
Mở trực tiếp file `index.html` bằng trình duyệt web (Chrome, Edge, Firefox...) hoặc chạy qua Live Server trong VS Code. Dữ liệu được lưu cục bộ trên trình duyệt qua `localStorage`.
