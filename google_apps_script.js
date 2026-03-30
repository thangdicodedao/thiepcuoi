// Mã Google Apps Script dành riêng cho form RSVP Thiệp cưới.
//
// HƯỚNG DẪN TRIỂN KHAI VÀO GOOGLE SHEETS:
// 1. Mở file Google Sheets của bạn.
// 2. Bấm vào menu: Tiện ích mở rộng > Apps Script.
// 3. Xoá mã cũ mặc định và Dán trọn vẹn toàn bộ đoạn mã này vào.
// 4. Lưu file lại (Nhấn Ctrl + S hoặc nút đĩa mềm).
// 5. Bấm cái nút xanh bự: Deploy (Triển khai) > New deployment (Triển khai mới).
// 6. Nhấn vào icon bánh răng cài đặt, chọn kiểu "Web app" (Ứng dụng Web).
// 7. Dưới cùng mục Who has access (Ai có quyền truy cập): BẮT BUỘC ĐỔI THÀNH "Anyone" (Bất kỳ ai). 
// 8. Bấm Deploy (Triển khai), duyệt các quyền bằng tài khoản Google của bạn (bấm Advanced -> Go to project).
// 9. Copy lấy cái đường dẫn Deployment ID (bắt đầu bằng https://script.google.com/macros/s/..../exec).
// 10. Quay lại project code, dán URL đó vào biến SCRIPT_URL ở dòng thứ 7 trong file `src/components/RSVP.tsx`.

function doPost(e) {
  try {
    // Kết nối với Spreadsheet hiện tại đang chứa mã code này
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var param = e.parameter;
    
    // Lấy thời điểm form được khách ấn gửi lên
    var timestamp = new Date();
    
    // LẮNG NGHE VÀ LẤY VỀ CÁC TRƯỜNG DỮ LIỆU TỪ MÃ FRONTEND (RSVP.tsx)
    var name = param.name || "";
    var attendance = param.attendance || "Chưa xác định";
    var guestCount = param.guestCount || "1"; // Đã lấy cột dữ liệu Số lượng khách tham dự
    var guestOf = param.guestOf || "Không rõ";
    
    // --- LẬP DÀN Ý CÁC CỘT THEO THỨ TỰ ---
    // Cột 1 (A): Thời gian
    // Cột 2 (B): Tên Khách Mời
    // Cột 3 (C): Trạng thái (Sẽ đến/Không thể đến/Chưa chắc chắn)
    // Cột 4 (D): Số lượng người đi cùng
    // Cột 5 (E): Mời Khách Của Ai (Nhà Trai/Nhà Gái)
    var rowData = [
      timestamp, 
      name, 
      attendance, 
      guestCount, 
      guestOf
    ];
    
    // Chèn toàn bộ các thông tin kia xuống dòng trống kế tiếp của Bảng
    sheet.appendRow(rowData);
    
    // Báo "Đã gửi!" cho Website hiểu là thành công để tắt icon xoay vòng (loading)
    return ContentService
      .createTextOutput(JSON.stringify({ "status": "success", "message": "Ghi thông tin khách mời thành công!" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Phòng khi đứt gánh giữa đường thì ghi lại lỗi hệ thống
    return ContentService
      .createTextOutput(JSON.stringify({ "status": "error", "message": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
