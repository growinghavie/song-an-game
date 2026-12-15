# Đánh giá game và kế hoạch cải thiện

Bản 2, 15/12/2026. Đã rà lại bản 1: sửa thứ tự ưu tiên, bỏ chỗ mâu thuẫn với requirement, thêm cách đo kết quả. Xem mục "Thay đổi so với bản 1" ở cuối.

Mục tiêu của game: trong buổi thuyết trình, 20-30 bạn cùng lớp chơi trên điện thoại khoảng 5 phút. Chơi xong, người chơi phải tự rút ra: "Có Song An thì viện phí nhẹ hơn hẳn, mà phí lại rẻ".

## Cách đánh giá

- Chơi thử toàn bộ game trên màn hình máy tính 1440px và điện thoại 375px
- Chạy mô phỏng 200 lượt chơi cho mỗi tổ hợp: bối cảnh × mức lương × có/không mua Song An × cách chọn trụ cột (`tools/simulate.js`). Mô phỏng chạy thẳng logic game, luôn đi viện công đúng tuyến, mua Song An ở Tháng 0 và vay ba má khi âm tiền, nên kết quả là trường hợp "chơi chuẩn", chưa phải cách người thật chơi
- Đối chiếu với requirement (`04-review-tinh-nang.md`)

## Điểm mạnh

- Thông điệp Song An rất rõ khi người chơi đã mua: độc thân không mua thì cuối năm âm 11-38 triệu, mua Gói 1 (627.500đ) thì dư 10-40 triệu
- Hóa đơn tính đúng công thức brochure. Dòng "Nếu có Song An, bạn chỉ trả…" nhắc khéo mà không bán hàng lộ liễu
- Thế giới 3D có cá tính, hợp chất GenZ của đề bài
- Nội dung nằm trong file JSON, nhóm sửa câu chữ được mà không cần đụng code

## Vấn đề tìm thấy

Mức độ: 🔴 ảnh hưởng trực tiếp tới thông điệp hoặc buổi thuyết trình · 🟠 làm game kém hay · 🟡 nên sửa

| # | Mức | Vấn đề | Bằng chứng |
| --- | --- | --- | --- |
| 1 | 🔴 | **Bối cảnh có con, lương 12 triệu: có Song An vẫn âm 6-9 triệu cuối năm.** Người chơi dễ nghĩ "mua cũng vậy", đi ngược thông điệp | Mô phỏng: 100% lượt có nợ dù đã mua từ Tháng 0. Lương 20 triệu thì hết |
| 2 | 🔴 | **Người chơi có thể không bao giờ mở mục Bảo hiểm.** Nút nhỏ trên thanh trạng thái, game không giới thiệu nút này | Chưa đo. Cần đo khi chơi thử với người thật |
| 3 | 🔴 | **Chưa biết một lượt chơi mất bao lâu.** Mỗi tháng có 6 màn, cả năm 72 màn, cộng thời gian đi bộ 3D | Ước tính 6-8 phút, chưa bấm giờ |
| 4 | 🔴 | **Chưa thử trên điện thoại thật và Wi-Fi lớp.** three.js (603KB) và font tải từ internet. 30 máy tải cùng lúc hoặc máy yếu có thể chậm | Mới test trên trình duyệt giả lập |
| 5 | 🟠 | **Sức khỏe gần như luôn về 0.** Chỉ giữ được khoảng 35-40 nếu tháng nào cũng chọn Sức khỏe, nhưng lúc đó Công việc về 0 | Mô phỏng |
| 6 | 🟠 | **Danh hiệu gần như cố định.** Mỗi tổ hợp ra đúng 1 danh hiệu, 4/7 danh hiệu gần như không xuất hiện. Cả lớp nhận danh hiệu giống nhau | Mô phỏng |
| 7 | 🟠 | **Lựa chọn hằng tháng ít tác động.** Biến cố giống nhau dù chọn gì; chỉ số không ảnh hưởng tiền hay kết cục | Đọc code (`eventFor(month)`) |
| 8 | 🟡 | Hóa đơn nhiều số: bảng 2 cột × 4 dòng khó đọc nhanh trên điện thoại | Chơi thử |
| 9 | 🟡 | Ưu đãi theo trụ cột (ví dụ chọn Sức khỏe thì biến cố trừ Sức khỏe một nửa) không hiện ra ở đâu | Đọc code |
| 10 | 🟡 | Camera đôi khi dí sát tường khi vào phòng | Ảnh chụp màn hình |
| 11 | 🟡 | Chưa có test tự động cho công thức hóa đơn | Đọc code |
| 12 | 🟡 | Mở bằng link artifact Claude thì không tải được ảnh thẻ tổng kết (phải nhấn giữ ảnh). GitHub Pages không bị giới hạn này | Giới hạn của trang artifact |

## Kế hoạch

Nguyên tắc: đo trước, sửa sau. Sửa xong bước nào thì chạy lại mô phỏng và chơi thử một lượt.

### Bước 0: Chuẩn bị (trước mọi việc khác)

| Việc | Xong khi |
| --- | --- |
| 0.1 Push repo lên GitHub, để repo public, bật GitHub Pages | Mở được `https://tanphuc0612.github.io/song-an-game/` |
| 0.2 Chơi thử với 3-5 người chưa biết game, trên điện thoại của họ. Ghi lại: thời gian một lượt, có mở mục Bảo hiểm không và ở tháng mấy, chỗ nào bị kẹt, máy nào giật | Có bảng số liệu cho 3-5 lượt |

Kết quả bước 0.2 quyết định có cần làm 1.2 và 1.3 hay không.

### Giai đoạn 1: Trước buổi thuyết trình (bắt buộc)

| Việc | Giải quyết | Công sức | Xong khi |
| --- | --- | --- | --- |
| 1.1 Bối cảnh có con: tăng lương hoặc giảm % sinh hoạt (chỉ sửa JSON) | #1 | Nhỏ | Mô phỏng: có con + Song An + lương 12 triệu kết thúc năm không âm |
| 1.2 Ở Tháng 0, chị An giới thiệu thanh trạng thái, trong đó có nút Bảo hiểm ("app của bạn có mục Bảo hiểm, Thẻ BHYT nằm ở đó"). Không nhắc tên Song An, không mời mua, để giữ đúng R19 và yêu cầu "không chào mời ở đầu game". Chỉ làm nếu bước 0.2 cho thấy người chơi không tìm ra nút | #2 | Nhỏ | Người chơi thử đều mở mục Bảo hiểm ít nhất một lần |
| 1.3 Chế độ "Thuyết trình": tự dịch chuyển thay vì đi bộ, gộp Bảng lương vào Kịch bản tháng, gộp Tổng kết vào Hóa đơn, còn 3 màn/tháng. Chỉ làm nếu bước 0.2 đo được trên 5 phút | #3 | Vừa | Một lượt chơi dưới 5 phút trên điện thoại |
| 1.4 Đóng gói three.js vào `index.html`, có font dự phòng. Tạo lại QR với link GitHub Pages | #4, #12 | Nhỏ | Vẫn chơi được khi chặn CDN; QR mở Pages |
| 1.5 Máy nào giật ở bước 0.2: giảm chi tiết 3D (tắt mưa, bớt cây và đèn). Nếu vẫn giật: thêm nút "Chơi không 3D" (game đã tự chạy không 3D khi máy không hỗ trợ WebGL, chỉ cần cho chọn tay) | #4 | Nhỏ | Không giật rõ trên máy yếu nhất |
| 1.6 Test tự động cho 2 ca có sẵn trong requirement: bong gân, suy thận trong brochure | #11 | Nhỏ | `node tools/test.js` chạy qua |

### Giai đoạn 2: Làm game hay hơn (nên làm)

| Việc | Giải quyết | Công sức | Xong khi |
| --- | --- | --- | --- |
| 2.1 Cân bằng chỉ số: giảm mức trừ Sức khỏe ở biến cố, thêm hồi phục nhỏ mỗi tháng (JSON) | #5 | Nhỏ | Mô phỏng: chỉ số cuối năm trải từ 20 đến 90 tùy cách chơi |
| 2.2 Viết lại điều kiện danh hiệu theo kết quả 2.1, thêm danh hiệu theo trụ cột chọn nhiều nhất | #6 | Nhỏ | Mô phỏng: mỗi danh hiệu xuất hiện ở ít nhất 5% lượt |
| 2.3 Lựa chọn có hệ quả: biến cố vẫn luôn xảy ra (đúng luật chơi), nhưng lựa chọn đổi mức độ nhẹ hay nặng. Chỉ số thấp có hệ quả: Công việc dưới 20 thì trừ lương, Gia đình dưới 20 thì không vay ba má được. Mỗi mức độ cần bộ số viện phí riêng trong JSON | #7 | Vừa | Hai lượt chọn khác nhau ra số tiền cuối năm khác nhau rõ |
| 2.4 Hóa đơn hiện trước con số to "Bạn trả X" cùng thanh tỷ lệ BHYT / Song An / Bạn. Bảng 2 cột thu gọn, bấm "Xem chi tiết" mới mở | #8 | Nhỏ | Đọc được trong 5 giây |
| 2.5 Ghi ưu đãi ngay trên nút lựa chọn, ví dụ "Sức khỏe · biến cố trừ ít hơn" | #9 | Nhỏ | |
| 2.6 Camera: lùi lại khi dính tường, đặt sẵn góc nhìn cho từng phòng | #10 | Vừa | Không còn cảnh dí tường trong 12 tháng |

### Giai đoạn 3: Nếu còn thời gian (tùy chọn)

- Bảng xếp hạng cả lớp (R34) bằng Google Sheet: cuối game gửi tên, danh hiệu, số tiền tiết kiệm; một trang chiếu lên màn hình lớp. Cùng nguồn dữ liệu này cho biết bao nhiêu người mua Song An, mua tháng mấy, dùng được trong phần kết bài thuyết trình
- Màn so sánh cuối năm: 2 cột "Năm của bạn" và "Nếu có Song An từ Tháng 0"
- Nhạc nền và hiệu ứng âm thanh, mặc định tắt

## Rủi ro cần để ý

- Đổi số liệu (1.1, 2.1, 2.3) có thể làm câu chữ trong JSON và tài liệu kịch bản lệch nhau. Sửa xong cần cập nhật lại `03-noi-dung-va-luat-choi.md`
- 2.3 đụng vào công thức hóa đơn nên phải làm sau 1.6 (có test)
- Chế độ Thuyết trình (1.3) chỉ là đường đi khác trên cùng một bộ màn hình. Không tách thành bản game riêng để khỏi phải sửa hai nơi

## Câu hỏi cho nhóm

- Ngày thuyết trình là khi nào? Ngày này quyết định làm được tới giai đoạn nào
- Khi quét QR, mở chế độ 3D khám phá hay chế độ Thuyết trình?
- Ai trong nhóm đứng ra chơi thử bước 0.2?
- Có làm bảng xếp hạng không? Nếu có, cần một Google Sheet của nhóm

## Thay đổi so với bản 1

- **Bỏ ý "chị An mời mở Bảo hiểm sau hóa đơn đầu tiên"**: ý này trái R19 ("Không nhắc Song An ở các màn khác") và trái yêu cầu không chào mời. Thay bằng giới thiệu thanh trạng thái ở Tháng 0, và chỉ làm khi có số liệu cho thấy cần
- **Đưa vấn đề "có con + Song An vẫn âm tiền" lên đầu, làm ở Giai đoạn 1**: lỗi này đi ngược thông điệp chính, mà sửa chỉ mất vài dòng JSON
- **Thêm Bước 0, đo trước rồi mới sửa**: thời gian chơi và chuyện tìm ra nút Bảo hiểm ở bản 1 chỉ là ước tính. Chế độ Thuyết trình tốn công nhất nên chỉ làm khi đo thấy quá 5 phút
- **Sửa mô tả "chuyển sang 2D"**: game không có bản 2D, chỉ có chế độ không 3D khi máy không hỗ trợ WebGL
- **Sửa số "âm 38-55 triệu / dư 6-12 triệu" ở phần Điểm mạnh**: số đúng phụ thuộc bối cảnh và mức lương; đã ghi lại cho độc thân
- **Ghi rõ giới hạn của mô phỏng** (luôn đúng tuyến, mua ở Tháng 0)
- **Thêm thứ tự phụ thuộc, rủi ro, tiêu chí "xong khi" cho từng việc**. Lưu script mô phỏng vào `tools/simulate.js` để chạy lại sau mỗi lần cân bằng
