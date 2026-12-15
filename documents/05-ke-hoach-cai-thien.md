# Đánh giá game và kế hoạch cải thiện

Ngày: 15/12/2026. Mục tiêu của game: trong buổi thuyết trình, 20-30 bạn cùng lớp chơi trên điện thoại khoảng 5 phút. Chơi xong, người chơi phải tự rút ra: "Có Song An thì viện phí nhẹ hơn hẳn, mà phí lại rẻ".

## Cách đánh giá

- Chơi thử toàn bộ game trên màn hình máy tính 1440px và điện thoại 375px
- Chạy mô phỏng 200 lượt chơi cho mỗi tổ hợp: bối cảnh × mức lương × có/không mua Song An × cách chọn trụ cột. Mô phỏng chạy thẳng phần logic game (`src/js/game`), không qua giao diện
- Đối chiếu với requirement (xem `04-review-tinh-nang.md`)

## Điểm mạnh

- Thông điệp Song An rất rõ khi người chơi đã mua: không mua thì cuối năm âm 38-55 triệu, mua Gói 1 (627.500đ) thì dư 6-12 triệu
- Hóa đơn tính đúng công thức brochure. Dòng "Nếu có Song An, bạn chỉ trả…" nhắc khéo mà không bán hàng lộ liễu
- Thế giới 3D có cá tính, hợp chất GenZ của đề bài
- Nội dung nằm trong file JSON, nhóm sửa câu chữ được mà không cần đụng code

## Vấn đề tìm thấy

Mức độ: 🔴 ảnh hưởng trực tiếp tới buổi thuyết trình · 🟠 làm game kém hay · 🟡 nên sửa

| # | Mức | Vấn đề | Bằng chứng |
| --- | --- | --- | --- |
| 1 | 🔴 | **Người chơi có thể không bao giờ mở mục Bảo hiểm.** Song An chỉ mua được qua nút nhỏ trên thanh trạng thái, và game không nhắc. Ai không bấm thì cả năm không có Song An | Không mua thì 100% lượt chơi kết thúc âm tiền. Thông điệp vẫn tới, nhưng ở dạng "lẽ ra" ở cuối, không phải trải nghiệm được bảo vệ |
| 2 | 🔴 | **Chưa chắc chơi xong trong 5 phút.** Mỗi tháng có 6 màn (bảng lương → đi bộ → kịch bản → biến cố → hóa đơn → tổng kết), cả năm 72 màn, chưa tính thời gian đi bộ 3D | Ước tính 6-8 phút. Chưa bấm giờ trên điện thoại thật |
| 3 | 🔴 | **Chưa thử trên điện thoại thật và Wi-Fi lớp.** 3D chạy bằng three.js tải từ CDN (khoảng 600KB), font tải từ Google. Máy Android yếu có thể giật, và 30 máy cùng tải một lúc trên Wi-Fi trường có thể chậm | Mới test trên trình duyệt giả lập |
| 4 | 🟠 | **Sức khỏe gần như luôn về 0.** Chỉ khi tháng nào cũng chọn Sức khỏe thì mới giữ được khoảng 35-40, nhưng lúc đó Công việc lại về 0 | Mô phỏng: Sức khỏe cuối năm trung bình 0 ở mọi cách chơi khác |
| 5 | 🟠 | **Danh hiệu cuối năm gần như cố định.** Mỗi tổ hợp chỉ ra đúng 1 danh hiệu: có Song An là "Chiến thần ting ting", độc thân không mua là "Đại gia viện phí", có con không mua là "Con nợ quốc dân". 4/7 danh hiệu gần như không bao giờ xuất hiện | Mô phỏng 200 lượt/tổ hợp |
| 6 | 🟠 | **Lựa chọn hằng tháng ít tác động.** Biến cố giống nhau dù chọn gì. Lựa chọn chỉ đổi chỉ số, mà chỉ số không ảnh hưởng tiền hay kết cục. Người chơi khó thấy lựa chọn của mình có ý nghĩa | Đọc code: `eventFor(month)` chỉ phụ thuộc tháng |
| 7 | 🟠 | **Bối cảnh có con, lương 12 triệu: có Song An vẫn âm 6-9 triệu cuối năm.** Có thể làm người chơi nghĩ "mua cũng vậy" | Mô phỏng: 100% lượt có nợ, dù đã mua Song An từ Tháng 0 |
| 8 | 🟡 | **Hóa đơn nhiều số.** Bảng 2 cột × 4 dòng khó đọc trong khoảng 20 giây trên điện thoại | Chơi thử |
| 9 | 🟡 | Luật ưu đãi theo trụ cột (ví dụ chọn Sức khỏe thì biến cố trừ Sức khỏe một nửa) không hiện ra ở đâu, người chơi không biết | Đọc code |
| 10 | 🟡 | Góc camera đôi khi dí sát tường khi vào phòng (ví dụ trong nhà ở quê) | Ảnh chụp màn hình |
| 11 | 🟡 | Chưa có test tự động cho công thức hóa đơn. Sửa số liệu dễ làm sai mà không biết | Đọc code |
| 12 | 🟡 | Link artifact Claude: bạn bè mở link không tải được ảnh thẻ tổng kết (phải nhấn giữ ảnh). GitHub Pages không bị giới hạn này | Giới hạn của trang artifact |

## Kế hoạch

### Giai đoạn 1: Trước buổi thuyết trình (bắt buộc)

| Việc | Giải quyết | Công sức | Xong khi |
| --- | --- | --- | --- |
| 1.1 Sau hóa đơn đầu tiên không có Song An, chị An mời mở mục Bảo hiểm một lần (một nút "Xem bảo hiểm", không ép mua). HUD làm nút Bảo hiểm nhấp nháy nhẹ tới khi người chơi mở lần đầu | #1 | Nhỏ | Người chơi thử đều thấy mục Bảo hiểm trước Tháng 3 |
| 1.2 Thêm chế độ "Thuyết trình": bỏ bước đi bộ (tự dịch chuyển), gộp Bảng lương vào Kịch bản tháng, gộp Tổng kết vào Hóa đơn. Còn 3 màn/tháng | #2 | Vừa | Bấm giờ trên điện thoại: một lượt chơi dưới 5 phút |
| 1.3 Đóng gói three.js vào chung `index.html`, dùng font hệ thống làm dự phòng. Bật GitHub Pages, tạo lại mã QR với link Pages | #3, #12 | Nhỏ | Mở được khi chặn CDN; QR mới trỏ tới Pages |
| 1.4 Thử trên 3-5 điện thoại thật (ít nhất 1 máy Android tầm trung). Nếu giật thì giảm chi tiết 3D (tắt mưa, giảm cây, đèn) hoặc tự chuyển sang chế độ 2D | #3 | Nhỏ | Không giật rõ, không treo trên máy yếu nhất |
| 1.5 Viết test cho 2 ca kiểm tra có sẵn trong requirement (bong gân, suy thận trong brochure) | #11 | Nhỏ | `node test.js` chạy qua |

### Giai đoạn 2: Làm game hay hơn (nên làm)

| Việc | Giải quyết | Công sức |
| --- | --- | --- |
| 2.1 Cân bằng lại chỉ số: giảm mức trừ Sức khỏe ở biến cố, thêm hồi phục nhỏ mỗi tháng (ví dụ +5 khi không ốm). Mục tiêu: cuối năm các chỉ số trải từ 20 đến 90 tùy cách chơi | #4 | Nhỏ (chỉ sửa JSON) |
| 2.2 Viết lại điều kiện danh hiệu theo kết quả cân bằng mới, thêm vài danh hiệu theo trụ cột chọn nhiều nhất. Mục tiêu: mỗi danh hiệu xuất hiện ở ít nhất 5% lượt chơi | #5 | Nhỏ |
| 2.3 Cho lựa chọn có hệ quả thật: lựa chọn có thể đổi mức độ biến cố (chọn Sức khỏe thì nhẹ hơn, viện phí thấp hơn). Chỉ số thấp có hệ quả: Công việc dưới 20 thì bị trừ lương, Gia đình dưới 20 thì không vay ba má được | #6 | Vừa |
| 2.4 Bối cảnh có con: tăng lương hoặc giảm % sinh hoạt để người có Song An kết thúc năm không âm | #7 | Nhỏ (JSON) |
| 2.5 Hóa đơn hiện trước một con số lớn "Bạn trả X" cùng thanh tỷ lệ BHYT / Song An / Bạn. Bảng 2 cột thu lại, bấm "Xem chi tiết" mới mở | #8 | Nhỏ |
| 2.6 Ghi ưu đãi ngay trên nút lựa chọn, ví dụ "Sức khỏe · biến cố trừ ít hơn" | #9 | Nhỏ |
| 2.7 Sửa camera: lùi camera ra khi dính tường, đặt sẵn góc nhìn cho từng phòng | #10 | Vừa |

### Giai đoạn 3: Nếu còn thời gian (tùy chọn)

- **Bảng xếp hạng cả lớp (R34)**, làm nhẹ bằng Google Sheet: cuối game gửi tên, danh hiệu và số tiền tiết kiệm; một trang chiếu lên màn hình lớp
- **Màn so sánh cuối năm**: đặt 2 cột cạnh nhau "Năm của bạn" và "Nếu có Song An từ Tháng 0", để người không mua thấy ngay khác biệt
- **Âm thanh nền và hiệu ứng**: nhạc lo-fi nhỏ, tiếng xe cấp cứu, mặc định tắt
- **Phân tích nhanh cho phần thuyết trình**: đếm số người mua Song An, mua tháng mấy (cần cùng backend với bảng xếp hạng)

## Câu hỏi cho nhóm

- Ưu tiên trải nghiệm 3D (đi lại khám phá) hay tốc độ (xong trong 5 phút)? Chế độ "Thuyết trình" ở mục 1.2 giữ được cả hai, nhưng cần chọn chế độ mặc định khi quét QR
- Có muốn làm bảng xếp hạng không? Nếu có, cần một Google Sheet của nhóm
