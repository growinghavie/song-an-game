# Requirement: web demo game Song An

Tài liệu này mô tả yêu cầu để vibe code bản demo web của game, dùng khi thuyết trình trên lớp: 20-30 người chơi cùng lúc trên điện thoại của mình, mỗi lượt chơi tối đa 5 phút. Nội dung kịch bản (lịch biến cố, kho khoản trừ, bảng chi phí sinh hoạt) lấy từ tab Kịch bản.

## Giả định đã chọn

Nhóm sửa lại nếu khác:

- Web tĩnh, không backend, không đăng nhập. Mỗi người chơi trên máy của mình, nên 20-30 người cùng lúc không cần server
- Ưu tiên giao diện điện thoại (người nghe quét mã QR trên slide), vẫn chạy tốt trên laptop
- Người chơi nhập tuổi từ 18 đến 60, đúng điều kiện tham gia mới của Song An. Tuổi chỉ dùng để tính phí, không phụ thuộc bối cảnh có con hay chưa
- Bán đủ 4 gói Song An theo brochure. Mỗi gói gồm cả quyền lợi bệnh hiểm nghèo và quyền lợi bệnh thông thường, tai nạn, không tách riêng
- Song An chỉ nhận người từ 18 tuổi, nên con của nhân vật không mua được Song An. Biến cố của con chỉ có BHYT chi trả
- BHYT của nhân vật có mức hưởng 80% (nhóm người lao động), con dưới 6 tuổi mức hưởng 100%. Chi tiết cách tính ở phần Dữ liệu và công thức
- Game không mô phỏng 3 câu hỏi sức khỏe khi mua
- Thẻ Toàn Diện: phí 4.500.000đ/năm, trả 80% chi phí ở bệnh viện tư
- Toàn bộ số liệu viện phí trong game là minh họa
- Không có bảng xếp hạng chung cả lớp vì cần backend, để ở mức tùy chọn

Lưu ý: brochure và Quy tắc 99/2026/QĐ-TCGIns khác nhau ở độ tuổi (Quy tắc nhận từ 15 ngày tuổi) và cách chia gói. Game theo brochure, vì đây là sản phẩm đang bán.

## Luồng màn hình

1. Màn mở đầu: tên game, nút "Chơi"
2. Tạo nhân vật, khoảng 30 giây: chọn bối cảnh, nhập tuổi, chọn công ty, chọn mức lương, đặt tên
3. 12 tháng, mỗi tháng khoảng 20 giây: Bảng lương → Kịch bản tháng → Chọn hành động → Biến cố và hóa đơn → Tổng kết tháng
4. Màn tổng kết năm và nút kêu gọi hành động

## Bảng requirement

| ID | Nhóm | Yêu cầu | Tiêu chí chấp nhận | Ưu tiên |
| --- | --- | --- | --- | --- |
| R01 | Nền tảng | Web tĩnh (HTML/CSS/JS hoặc React), host miễn phí (Vercel, Netlify hoặc GitHub Pages) | Mở bằng một đường link, không cần cài đặt hay đăng nhập | Must |
| R02 | Nền tảng | Chạy mượt cho 20-30 người cùng lúc | Không gọi server khi chơi; toàn bộ logic chạy trên trình duyệt | Must |
| R03 | Nền tảng | Giao diện ưu tiên điện thoại | Hiển thị đúng trên màn hình rộng 360px trở lên; nút bấm đủ lớn để chạm bằng ngón cái | Must |
| R04 | Nền tảng | Nội dung tách ra file dữ liệu riêng (JSON) | Nhóm sửa câu thoại, số tiền, biểu phí, biến cố mà không phải sửa code | Must |
| R05 | Nền tảng | Lưu tạm tiến độ trong trình duyệt | Tải lại trang thì chơi tiếp được tháng đang dở | Should |
| R06 | Thời lượng | Mỗi lượt chơi tối đa 5 phút | Mỗi màn tối đa 3 nút và 3 dòng chữ; luôn có nút "Tiếp"; hiệu ứng chuyển cảnh dưới 1 giây | Must |
| R07 | Tạo nhân vật | Chọn bối cảnh: Chưa có con hoặc Đã có con | Bối cảnh quyết định kịch bản tháng và khoản chi cho con | Must |
| R08 | Tạo nhân vật | Nhập tuổi | Nhận số từ 18 đến 60, mặc định 26; báo lỗi nhẹ nếu ngoài khoảng. Tuổi độc lập với bối cảnh, chỉ dùng để tra biểu phí Song An | Must |
| R09 | Tạo nhân vật | Chọn nơi làm việc trong 6 công ty: Pizza 4P's, Kalama Coffee, Bia Lague, UEH, Mise en scène, Hảo Hảo | Tên công ty hiện ở bảng lương và trong một số câu thoại | Must |
| R10 | Tạo nhân vật | Chọn mức lương 5, 12 hoặc 20 triệu | 5 triệu: màn troll chủ nhà rượt đòi tiền nhà, rồi quay lại màn chọn lương. 12 triệu: lương random 10-15 triệu. 20 triệu: random 18-23 triệu | Must |
| R11 | Tạo nhân vật | Đặt tên nhân vật | Có tên gợi ý sẵn, bỏ trống vẫn chơi được | Should |
| R12 | Thanh trạng thái | Luôn hiện Ví tiền, tháng hiện tại (x/12) và 4 chỉ số Tiền bạc, Công việc, Sức khỏe, Gia đình | Chỉ số dạng thanh 0-100, bắt đầu ở 50; có hiệu ứng khi tăng giảm | Must |
| R13 | Tháng | Bảng lương đầu tháng | Hiện lương random, dòng "Trả nợ tháng trước" nếu có, và 1-2 khoản trừ xui rủi bốc ngẫu nhiên từ kho, không lặp lại trong cùng một lượt chơi | Must |
| R14 | Tháng | Kịch bản tháng | 2-3 câu dựng bối cảnh theo Lịch biến cố 12 tháng, đúng bối cảnh đã chọn | Must |
| R15 | Tháng | Chọn hành động | 2-3 nút, mỗi nút gắn một trụ cột; chọn xong mới hiện diễn biến tiếp theo và biến cố tương ứng | Must |
| R16 | Tháng | Biến cố luôn xảy ra | Tháng nào cũng có biến cố; câu chữ hài hước lấy từ file dữ liệu | Must |
| R17 | Tháng | Chọn nơi điều trị khi biến cố có viện phí | 3 nút: "Bệnh viện công đúng tuyến", "Bệnh viện trung ương trái tuyến" (chỉ hiện với biến cố nội trú), "Bệnh viện tư" | Must |
| R18 | Tháng | Màn hóa đơn | Tách 2 cột Chi phí y tế và Thuốc giống brochure; mỗi cột hiện Tổng → BHYT trả → Bảo hiểm sức khỏe trả → Bạn trả, tính theo công thức bên dưới | Must |
| R19 | Song An | Xuất hiện tinh tế ở hóa đơn | Nếu chưa có thẻ hoặc thẻ đang chờ: hiện thêm dòng nhỏ "Nếu có Song An, bạn chỉ trả X". Nếu được chi trả: thông báo "ting ting" tiền về sau 2 ngày, hoặc "Đã bảo lãnh viện phí" với ca nội trú. Không nhắc Song An ở các màn khác | Must |
| R20 | Song An | Mục Bảo hiểm trong app của nhân vật | Mở được bất kỳ lúc nào từ thanh trạng thái; chọn 1 trong 4 gói Song An với phí theo tuổi đã nhập; hoặc mua Thẻ Toàn Diện; phí trừ thẳng vào ví; không mua được nếu ví không đủ tiền | Must |
| R21 | Song An | Trạng thái thẻ | Thẻ hiện gói đã mua, hạn mức còn lại của từng quyền lợi, trạng thái "Đang trong thời gian chờ" và tháng bắt đầu có hiệu lực cho từng loại (tai nạn, bệnh thông thường, bệnh hiểm nghèo) | Must |
| R22 | Song An | Biến cố của con | Con không mua được Song An (dưới 18 tuổi). Hóa đơn của con chỉ có BHYT trả với mức hưởng 100%; phần ngoài danh mục BHYT gia đình tự trả | Must |
| R23 | Song An | Mua cho bố mẹ | Cho phép mua thêm Song An cho bố hoặc mẹ nếu tuổi từ 18 đến 60, phí theo tuổi của bố mẹ | Could |
| R24 | Trợ lý | Chị An ở góc màn hình | Chỉ nói 1 câu ở màn hóa đơn có viện phí và ở thẻ kiến thức; có nút đóng | Must |
| R25 | Tháng | Tổng kết cuối tháng | Hiện chi phí sinh hoạt theo % lương (ăn uống, nhà ở, di chuyển, du lịch và concert, con cái), viện phí tự trả, số dư cộng dồn sang tháng sau, và 1 thẻ kiến thức | Must |
| R26 | Tháng | Xử lý ví âm | Số âm thành dòng nợ ở bảng lương tháng sau; người chơi chọn "Vay bố mẹ" (Gia đình -10) hoặc "Làm thêm ban đêm" (Sức khỏe -10) | Must |
| R27 | Kết thúc | Màn tổng kết năm | Hiện tổng thu, tổng chi, viện phí tự trả, số tiền Song An đã trả (hoặc "lẽ ra đã tiết kiệm được" nếu không mua), so sánh nếu dùng Thẻ Toàn Diện, 4 chỉ số cuối cùng và một danh hiệu vui | Must |
| R28 | Kết thúc | Nút kêu gọi hành động | Nút "Xem phí Song An" mở trang sản phẩm trên techcombank.com; nút "Chơi lại" | Must |
| R29 | Kết thúc | Thẻ tổng kết để chia sẻ | Lưu được thành ảnh, kiểu "Năm nay mình đã tiết kiệm X triệu nhờ Song An" | Could |
| R30 | Kết thúc | Mini game "Song An có trả không?" | Quẹt trái phải 5 tình huống, hiện đáp án ngay | Could |
| R31 | Pháp lý | Dòng ghi chú | Ở màn mở đầu và tổng kết: "Game demo phục vụ học tập. Số liệu viện phí minh họa. Quyền lợi và biểu phí theo brochure Bảo hiểm sức khỏe Song An và Quy tắc 99/2026/QĐ-TCGIns" | Must |
| R32 | Thuyết trình | Mã QR vào game | Có trang hoặc ảnh QR để đưa lên slide | Should |
| R33 | Âm thanh | Tiếng "ting ting" khi được chi trả | Mặc định tắt, có nút bật | Could |
| R34 | Xếp hạng | Bảng xếp hạng cả lớp | Cần backend nhẹ (ví dụ Firebase), chỉ làm nếu còn thời gian | Could |

## Dữ liệu và công thức

### 4 gói Song An

Lấy từ brochure Bảo hiểm sức khỏe Song An. Áp dụng tại bệnh viện công (gồm khoa dịch vụ, khoa yêu cầu), khi người được bảo hiểm dùng thẻ BHYT và được BHYT trả một phần. Hạn mức tính theo năm, đơn vị đồng.

| Gói | Hạn mức bệnh hiểm nghèo (160 bệnh) | Hạn mức bệnh thông thường và tai nạn |
| --- | --- | --- |
| Gói 1 | 200.000.000 | 50.000.000 |
| Gói 2 | 500.000.000 | 50.000.000 |
| Gói 3 | 1.000.000.000 | 50.000.000 |
| Gói 4 | 2.000.000.000 | 100.000.000 |

### Biểu phí theo tuổi

Đơn vị đồng/năm. Tham gia mới từ 18 đến 60 tuổi; nhóm 61-65 tuổi chỉ dành cho tái tục, game không dùng.

| Độ tuổi | Gói 1 | Gói 2 | Gói 3 | Gói 4 |
| --- | --- | --- | --- | --- |
| 18 tuổi | 498.500 | 1.146.500 | 2.226.500 | 4.453.000 |
| 19-30 tuổi | 627.500 | 1.443.500 | 2.803.500 | 5.607.000 |
| 31-40 tuổi | 717.500 | 1.650.500 | 3.205.500 | 6.411.000 |
| 41-50 tuổi | 971.000 | 2.234.000 | 4.339.000 | 8.678.000 |
| 51-60 tuổi | 2.034.500 | 4.680.500 | 9.090.500 | 18.181.000 |
| 61-65 tuổi (tái tục) | 2.110.500 | 4.855.500 | 9.430.500 | 18.861.000 |

### Thời gian chờ quy ra tháng

| Loại biến cố | Song An trả từ | Hạn mức dùng |
| --- | --- | --- |
| Tai nạn | Cùng tháng mua | Bệnh thông thường và tai nạn |
| Bệnh thông thường | Tháng mua + 2 | Bệnh thông thường và tai nạn |
| Ung thư, bệnh hiểm nghèo | Tháng mua + 4 | Bệnh hiểm nghèo |

### Cách BHYT đồng chi trả

Tóm tắt quy định BHYT đang áp dụng, rút gọn cho game:

- **Mức hưởng của nhân vật: 80%** chi phí trong phạm vi BHYT, áp dụng cho nhóm đối tượng khác như người lao động ([BHXH Việt Nam](https://baohiemxahoi.gov.vn/content/tintuc/lists/news/Attachments/26762/CV%202275.pdf)). Phần 20% còn lại là phần "cùng chi trả"
- **Con dưới 6 tuổi: 100%** ([Luật Minh Khuê](https://luatminhkhue.vn/cac-doi-tuong-duoc-bhyt-chi-tra-100-chi-phi-kham-chua-benh-nam-2026.aspx))
- **Một lần khám dưới 379.500đ** (15% lương cơ sở 2.530.000đ): BHYT trả 100% ([Thư viện Pháp luật](https://thuvienphapluat.vn/hoi-dap-phap-luat/chinh-sach-moi-ve-y-te-hieu-luc-tu-172026-chi-tiet-the-nao-138095950.html))
- **Đúng tuyến** (đúng nơi đăng ký, cấp cứu, chuyển tuyến hợp lệ): BHYT trả mức hưởng nhân với phần chi phí trong danh mục BHYT
- **Trái tuyến, nội trú tại bệnh viện cấp chuyên sâu** (tuyến trung ương cũ): BHYT trả 40% mức hưởng; nội trú tại cấp cơ bản (tuyến tỉnh cũ) vẫn hưởng 100% mức hưởng ([Báo Lào Cai](https://baolaocai.vn/muc-huong-bhyt-cung-tuyen-trai-tuyen-theo-quy-dinh-moi-nhat-nam-2026-post895378.html))
- **Trái tuyến, ngoại trú tại cấp cơ bản:** BHYT trả 50% × mức hưởng ([Cổng TT Hà Tĩnh](https://hatinh.gov.vn/vi/page/du-lich/bai-viet/tu-1-7-kham-trai-tuyen-o-nhieu-benh-vien-trung-uong-duoc-bhyt-tra-50)). Game chưa dùng trường hợp này
- **Thuốc và dịch vụ ngoài danh mục BHYT:** BHYT không trả

### Công thức hóa đơn

Mỗi biến cố có viện phí khai báo 2 nhóm chi phí giống brochure: Chi phí y tế (khám, xét nghiệm, chẩn đoán hình ảnh, giường, phẫu thuật, điều trị, hóa trị, xạ trị) và Thuốc. Mỗi nhóm có: tổng chi phí, phần trong danh mục BHYT, và phần hợp lệ thuộc phạm vi Song An (thuốc hợp lệ gồm cả thuốc ngoài danh mục BHYT).

1. Tính tỷ lệ BHYT r: đúng tuyến r = 80% (con dưới 6 tuổi 100%); tổng chi phí trong danh mục dưới 379.500đ thì r = 100%; trái tuyến nội trú bệnh viện trung ương thì r = 40% × mức hưởng
2. BHYT trả = r × phần trong danh mục BHYT, tính riêng cho Chi phí y tế và cho Thuốc
3. Song An, đúng tuyến: Chi phí y tế trả 100% × (phần hợp lệ - BHYT đã trả); Thuốc trả 50% × (phần hợp lệ - BHYT đã trả)
4. Song An, trái tuyến: phần hợp lệ của Chi phí y tế chỉ gồm các khoản đã được BHYT trả một phần. Chi phí y tế trả tỷ lệ mức hưởng BHYT trái tuyến (40%) × phần còn lại; Thuốc trả 50% × 40% × phần còn lại
5. Song An chỉ trả khi: có thẻ cho đúng người bị biến cố, đã qua thời gian chờ, đi bệnh viện công có Thẻ BHYT, không thuộc loại trừ, còn hạn mức đúng loại (bệnh hiểm nghèo, hoặc bệnh thông thường và tai nạn)
6. Bệnh viện tư: game coi là không dùng BHYT, nên BHYT và Song An đều trả 0; Thẻ Toàn Diện (nếu có) trả 80% tổng chi phí
7. Bạn trả = tổng chi phí - BHYT - Song An - Toàn Diện, trừ vào Ví tiền
8. Dòng "Nếu có Song An" tính lại bước 3 hoặc 4 như thể đã mua Gói 1 từ Tháng 0

**Kiểm tra công thức bằng ca minh họa trong brochure** (suy thận mạn tính, nội trú, tổng 281,9 triệu):

| Khoản | Đúng tuyến: Chi phí y tế | Đúng tuyến: Thuốc | Trái tuyến: Chi phí y tế | Trái tuyến: Thuốc |
| --- | --- | --- | --- | --- |
| Tổng chi phí | 158,9 triệu | 123 triệu | 158,9 triệu | 123 triệu |
| Phần hợp lệ | 147,7 triệu | 123 triệu | 86,3 triệu | 123 triệu |
| BHYT trả | 57,9 triệu | 74,7 triệu | 28,9 triệu | 37,3 triệu |
| Song An trả | 89,9 triệu (100%) | 24,2 triệu (50%) | 22,9 triệu (40%) | 17,1 triệu (50% × 40%) |
| Khách hàng tự trả | 11,2 triệu | 24,2 triệu | 107 triệu | 68,6 triệu |

**Kiểm tra bằng một ca nhỏ trong game** (bong gân, đúng tuyến, số liệu minh họa): Chi phí y tế 1.300.000đ (trong danh mục 1.100.000đ, hợp lệ 1.300.000đ) và Thuốc 300.000đ (trong danh mục 200.000đ, hợp lệ 300.000đ). BHYT trả 880.000đ + 160.000đ. Song An trả 420.000đ + 70.000đ. Bạn trả 70.000đ.

### Cấu trúc dữ liệu gợi ý

```json
{
  "month": 1,
  "title": "Dọn nhà Tết",
  "scene": {
    "chua_co_con": "Mẹ tuyên bố quạt trần phải sáng như gương...",
    "da_co_con": "..."
  },
  "choices": [
    { "label": "Leo thang lau quạt", "pillar": "gia_dinh", "effects": { "gia_dinh": 10 }, "event": "nga_thang" },
    { "label": "Thuê dịch vụ dọn nhà", "pillar": "tien_bac", "effects": { "tien_bac": -5 }, "event": "tho_don_lam_vo_binh" }
  ]
}
```

```json
{
  "id": "nga_thang",
  "text": "Trèo thang lau quạt, ngã bong gân cổ chân",
  "type": "tai_nan",
  "benefit": "thong_thuong_tai_nan",
  "patient": "self",
  "inpatient": false,
  "costs": {
    "yte_tong": 1300000, "yte_trong_danh_muc": 1100000, "yte_hop_le": 1300000,
    "thuoc_tong": 300000, "thuoc_trong_danh_muc": 200000, "thuoc_hop_le": 300000
  },
  "excluded": null,
  "statEffects": { "suc_khoe": -15, "cong_viec": -5 },
  "assistantLine": "Tai nạn là Song An trả ngay từ ngày đầu đó nha",
  "knowledgeCard": "BHYT trả 80%, phần còn lại bạn tự lo"
}
```

```json
{
  "songAnPackages": [
    { "id": "goi_1", "hiemNgheo": 200000000, "thongThuongTaiNan": 50000000 },
    { "id": "goi_2", "hiemNgheo": 500000000, "thongThuongTaiNan": 50000000 },
    { "id": "goi_3", "hiemNgheo": 1000000000, "thongThuongTaiNan": 50000000 },
    { "id": "goi_4", "hiemNgheo": 2000000000, "thongThuongTaiNan": 100000000 }
  ],
  "premiums": {
    "18": [498500, 1146500, 2226500, 4453000],
    "19-30": [627500, 1443500, 2803500, 5607000],
    "31-40": [717500, 1650500, 3205500, 6411000],
    "41-50": [971000, 2234000, 4339000, 8678000],
    "51-60": [2034500, 4680500, 9090500, 18181000]
  }
}
```

### Nội dung nhóm cần chuẩn bị trước khi code

- [ ] 12 kịch bản tháng cho 2 bối cảnh, lấy từ Lịch biến cố 12 tháng
- [ ] 2-3 lựa chọn mỗi tháng, mỗi lựa chọn có trụ cột, hiệu ứng chỉ số và biến cố
- [ ] Danh sách biến cố kèm số tiền viện phí, loại và cờ loại trừ
- [ ] Kho khoản trừ xui rủi và bảng % chi phí sinh hoạt theo tháng
- [ ] Câu thoại của chị An và thẻ kiến thức (viết giọng GenZ)
- [ ] Danh hiệu vui cho màn tổng kết năm
- [ ] Logo, màu sắc và hình minh họa nhân vật

## Ngoài phạm vi

- Thanh toán thật hoặc kết nối với app Techcombank
- Đăng nhập, tài khoản, lưu dữ liệu lên server
- Phiên bản nhiều ngôn ngữ

## Prompt gợi ý để vibe code

> Hãy xây dựng một web game tĩnh bằng React (Vite), giao diện ưu tiên điện thoại, tiếng Việt, theo bảng requirement R01-R34 và phần Dữ liệu và công thức ở trên. Toàn bộ nội dung kịch bản để trong các file JSON tách riêng. Làm trước các yêu cầu Must, sau đó mới tới Should và Could. Không dùng backend. Mỗi màn tối đa 3 nút và 3 dòng chữ để một lượt chơi 12 tháng xong trong 5 phút.
