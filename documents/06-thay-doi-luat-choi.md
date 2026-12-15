# Thay đổi luật chơi (15/12/2026)

Đây là những luật mới trong code, chưa có trong tab "Nội dung và luật chơi" của Claude Doc. Nhóm cập nhật lại tab đó nếu đồng ý. Mọi con số nằm trong `data/song-an-game-data.json`, phần `rules`.

## Chỉ số

- **Hồi phục mỗi tháng:** đầu tháng "cuối tuần ngủ bù", Sức khỏe +8 (`hoi_phuc_moi_thang`)
- **Chỉ số dưới 20 giờ có hệ quả thật** (`chi_so_thap`):
  - Công việc dưới 20: sếp trừ 15% lương tháng sau
  - Gia đình dưới 20: ba má không cho vay nữa, ví âm thì phải làm thêm ban đêm
  - Sức khỏe dưới 20: nằm viện lâu hơn, viện phí +30%

## Ưu đãi khi chọn trụ cột

Ưu đãi giờ ghi ngay trên nút lựa chọn (`uu_dai_tru_cot`):

| Trụ cột | Ưu đãi |
| --- | --- |
| Sức khỏe | Sức khỏe chỉ bị trừ một nửa, **và viện phí tháng đó giảm 30%** (mới) |
| Tiền bạc | Ví âm cuối tháng thì nợ giảm 30% |
| Công việc | Nghỉ ốm không bị trừ Công việc |
| Gia đình | Có người nhà chăm, Công việc không bị trừ, Gia đình +5 |

Viện phí giảm hoặc tăng chỉ áp dụng cho biến cố của chính người chơi, không áp dụng cho con hay ba.

## Chi phí sinh hoạt, bối cảnh có con

Chồng/vợ cùng gánh tiền nhà và tiền con, nên phần của người chơi giảm:

| Mục | Cũ | Mới |
| --- | --- | --- |
| Nhà ở | 22% | 21% |
| Du lịch, concert | 5% | 4% |
| Con cái | 27% | 21% |

Lý do: trước đây người có con, lương 12 triệu, đã mua Song An từ Tháng 0 vẫn âm 6-9 triệu cuối năm (100% lượt mô phỏng). Giờ trung bình dư 3-5 triệu, còn không mua thì âm khoảng 42 triệu.

## Danh hiệu cuối năm: 2 phần

Mỗi người nhận **1 danh hiệu theo cách chơi** và **1 huy hiệu tiền bạc**. Trước đây chỉ có 1 danh hiệu, và nó gần như chỉ phụ thuộc vào việc có mua Song An hay không.

Danh hiệu theo cách chơi (`danh_hieu`, xét theo thứ tự, gặp cái đúng đầu tiên thì lấy):

1. Workaholic bó bột: Công việc từ 80, Sức khỏe dưới 30
2. Thánh cân bằng (mới): cả 4 chỉ số từ 50
3. Con ngoan quốc dân: Gia đình từ 80 và chọn Gia đình nhiều nhất
4. Thánh healthy (mới): chọn Sức khỏe nhiều nhất, Sức khỏe từ 50
5. Nhân viên của năm (mới): chọn Công việc nhiều nhất, Công việc từ 80
6. Kế toán đời mình (mới): chọn Tiền bạc nhiều nhất
7. Pin yếu 1% (mới): Sức khỏe dưới 20
8. Người sống sót 2026: mặc định

Huy hiệu tiền bạc (`huy_hieu_tien`):

1. Chiến thần ting ting: Song An trả từ 5 lần
2. Người lớn tự lo: có Song An, ví cuối năm dương
3. Con nợ quốc dân: ví âm từ 3 tháng
4. Đại gia viện phí: tự trả viện phí trên 15 triệu
5. Ví còn thở (mới): mặc định

Câu chữ của các danh hiệu mới là bản nháp, nhóm sửa lại cho hợp giọng.

## Kết quả mô phỏng sau khi đổi

Chạy `node tools/simulate.js`:

- Người chơi chọn ngẫu nhiên: Sức khỏe cuối năm trung bình khoảng 25 (trước đây 0); cả 8 danh hiệu đều xuất hiện
- Chọn Sức khỏe cả năm: Sức khỏe 88, nhưng Công việc về 0 và bị trừ lương
- Song An vẫn là khác biệt lớn nhất: độc thân lương 12 triệu, có Song An dư khoảng 9 triệu, không mua âm khoảng 40 triệu
