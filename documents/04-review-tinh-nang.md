# Rà soát tính năng so với Requirement

Ngày rà soát: 15/12/2026. Đối chiếu bảng requirement R01-R34 (`02-requirement.md`) và luật chơi (`03-noi-dung-va-luat-choi.md`) với code trong `src/`

Ký hiệu: ✅ đã có · 🟡 có nhưng khác yêu cầu · ❌ chưa làm

## Bảng requirement

| ID | Yêu cầu | Ưu tiên | Trạng thái | Code / ghi chú |
| --- | --- | --- | --- | --- |
| R01 | Web tĩnh, mở bằng một link | Must | ✅ | Một file `index.html`, đang chạy ở link artifact. Muốn dùng GitHub Pages thì bật Pages cho repo |
| R02 | 20-30 người cùng lúc, không gọi server | Must | ✅ | Toàn bộ logic chạy trên trình duyệt |
| R03 | Ưu tiên điện thoại, từ 360px | Must | ✅ | `css/layout.css` (@media 820px), đã test 360x740. Thế giới 3D vẫn chạy, bảng truyện nằm dưới |
| R04 | Nội dung tách file JSON | Must | ✅ | `data/song-an-game-data.json`, hằng số luật ở `core/config.js` |
| R05 | Lưu tiến độ, tải lại chơi tiếp | Should | ✅ | `core/state.js` (localStorage), nút "Chơi tiếp" ở màn mở đầu |
| R06 | Tối đa 5 phút, mỗi màn tối đa 3 nút | Must | 🟡 | Đi bộ 3D làm lượt chơi dài hơn; có nút "Dịch chuyển nhanh" để bỏ qua đi bộ |
| R07 | Chọn bối cảnh có con / chưa có con | Must | ✅ | `screens-setup.js` |
| R08 | Nhập tuổi 18-60, mặc định 26, báo lỗi nhẹ | Must | ✅ | `screens-setup.js` |
| R09 | 6 công ty | Must | ✅ | `core/config.js` COMPANIES, tên hiện ở bảng lương và biển công ty 3D |
| R10 | Lương 5 / 12 / 20 triệu, màn troll | Must | ✅ | `screens-setup.js` Screens.troll, `game/month.js` startMonth |
| R11 | Đặt tên, có tên gợi ý | Should | ✅ | `game/content.js` defaultName |
| R12 | HUD: ví, tháng, 4 chỉ số 0-100 có hiệu ứng | Must | ✅ | `ui/dom.js` renderHud, thanh có transition |
| R13 | Bảng lương: nợ tháng trước, 1-2 khoản xui rủi không lặp | Must | ✅ | `game/month.js` startMonth |
| R14 | Kịch bản tháng theo bối cảnh | Must | ✅ | `game/content.js` |
| R15 | 2-3 lựa chọn gắn trụ cột | Must | ✅ | `screens-month.js` Screens.scene |
| R16 | Tháng nào cũng có biến cố | Must | ✅ | `game/content.js` eventFor |
| R17 | Chọn nơi điều trị, trái tuyến chỉ với nội trú | Must | ✅ | `screens-month.js` routeButtons |
| R18 | Hóa đơn 2 cột Chi phí y tế / Thuốc | Must | ✅ | `game/insurance.js` calculateBill, `screens-month.js` Screens.bill |
| R19 | Song An xuất hiện tinh tế ở hóa đơn | Must | ✅ | Dòng "Nếu có Song An…", "Ting ting 2 ngày sau" (ngoại trú), "Đã bảo lãnh" (nội trú) |
| R20 | Mục Bảo hiểm: 4 gói theo tuổi, Toàn Diện, không đủ tiền thì không mua | Must | ✅ | `ui/insurance-panel.js` |
| R21 | Trạng thái thẻ: hạn mức còn, thời gian chờ từng loại | Must | ✅ | `insurance-panel.js` ownedSongAnHtml |
| R22 | Biến cố của con chỉ BHYT 100% | Must | ✅ | `game/month.js` childBill |
| R23 | Mua Song An cho bố mẹ | Could | 🟡 | Chỉ có "Mua cho ba" (56 tuổi) vì biến cố tháng 8 là của ba. Chưa có má (54 tuổi) |
| R24 | Chị An chỉ nói ở hóa đơn và thẻ kiến thức, có nút đóng | Must | ✅ | Đã thêm nút × (lần rà soát này). Chị An còn nói ở màn tổng kết tháng khi chỉ số dưới 20 và ở cuối năm, theo luật chơi |
| R25 | Tổng kết tháng: sinh hoạt %, viện phí, số dư, thẻ kiến thức | Must | ✅ | `game/month.js` closeMonth (±2 điểm %, tháng 1/4/12 du lịch tăng) |
| R26 | Ví âm: Vay ba má / Làm thêm ban đêm | Must | ✅ | `game/month.js` handleDebt |
| R27 | Tổng kết năm | Must | ✅ | `screens-end.js` Screens.yearEnd |
| R28 | Nút "Xem phí Song An" và "Chơi lại" | Must | ✅ | `screens-end.js` |
| R29 | Thẻ tổng kết lưu thành ảnh | Could | ✅ | Đã thêm (lần rà soát này): `ui/share-card.js`, nút "Lưu thẻ tổng kết để khoe" |
| R30 | Mini game quẹt trái phải 5 tình huống | Could | ✅ | Đã thêm quẹt thẻ (lần rà soát này), vẫn giữ 2 nút bấm |
| R31 | Dòng ghi chú pháp lý | Must | ✅ | Luôn hiện ở góc màn hình, kể cả màn mở đầu và tổng kết |
| R32 | Mã QR vào game | Should | ✅ | Đã thêm `documents/qr-vao-game.png` (lần rà soát này), trỏ tới link artifact |
| R33 | Tiếng "ting ting", mặc định tắt | Could | ✅ | Công tắc trong mục Bảo hiểm |
| R34 | Bảng xếp hạng cả lớp | Could | ❌ | Cần backend (Firebase). Chưa làm |

## Luật chơi (tab Nội dung và luật chơi)

| Luật | Trạng thái | Ghi chú |
| --- | --- | --- |
| Ví đầu 2.000.000đ, 4 chỉ số 50 | ✅ | Đọc từ JSON (rules.start) |
| Tháng 0: lương đầu, Thẻ BHYT, không biến cố | ✅ | Screens.month0 |
| Chọn Sức khỏe: trừ Sức khỏe giảm một nửa | ✅ | applyEventEffects |
| Chọn Tiền bạc: ví âm thì nợ giảm 30% | ✅ | closeMonth, SAVINGS_DEBT_RELIEF |
| Chọn Công việc: không trừ Công việc | ✅ | applyEventEffects |
| Chọn Gia đình: không trừ Công việc, Gia đình +5 | ✅ | applyEventEffects |
| Chỉ số dưới 20 thì chị An nhắc, không game over | ✅ | Screens.summary |
| Làm thêm ban đêm: tháng sau lương +1.000.000đ | ✅ | NIGHT_SHIFT_BONUS |
| Thời gian chờ m / m+2 / m+4 | ✅ | WAIT_MONTHS |
| Bệnh viện tư ×1,6, Toàn Diện trả 80% | ✅ | privateBill |
| Ba 56 tuổi, bạn góp 50% | ✅ | dadBill |
| Má 54 tuổi | ❌ | Xem R23 |

## Còn lại nếu nhóm muốn làm thêm

- R34 bảng xếp hạng: cần Firebase hoặc Google Sheet làm backend
- R23 mua cho má: chỉ có ý nghĩa nếu thêm một biến cố của má
- R06 thời lượng: nên bấm giờ thử một lượt chơi trên điện thoại. Nếu quá 5 phút thì đặt bước đi bộ là tùy chọn
- QR đang trỏ tới link artifact. Nếu chuyển sang GitHub Pages thì tạo lại QR với link mới
