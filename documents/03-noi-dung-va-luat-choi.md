# Nội dung và luật chơi

Tab này là nội dung để đưa vào game: luật chơi, 12 tháng biến cố, kho xui rủi, danh hiệu và lời thoại chị An. Toàn bộ cũng có trong file song-an-game-data.json (cùng cấu trúc) để đưa thẳng vào công cụ vibe code. Số viện phí là minh họa; BHYT và Song An tính theo công thức ở tab Requirement.

## Luật chơi

### Bắt đầu

- Ví tiền ban đầu 2.000.000đ, 4 chỉ số đều 50/100, tuổi mặc định 26
- Tháng 0: Sau khi tạo nhân vật: nhận lương tháng đầu, có Thẻ BHYT từ công ty, mở được mục Bảo hiểm. Không có biến cố
- Lương 12 triệu: random 10-15 triệu mỗi tháng. Lương 20 triệu: random 18-23 triệu. Lương 5 triệu: màn troll rồi quay lại chọn lương

### Một tháng diễn ra thế nào

1. Bảng lương: lương random, trừ nợ tháng trước nếu có, trừ khoản xui rủi
2. Kịch bản tháng theo bối cảnh, người chơi chọn 1 trong 3 lựa chọn. Mỗi lựa chọn gắn 1 trụ cột
3. Biến cố luôn xảy ra, dù chọn gì. Nếu có viện phí: chọn nơi điều trị rồi xem hóa đơn
4. Tổng kết cuối tháng: chi phí sinh hoạt theo % lương, viện phí tự trả, số dư sang tháng sau, 1 thẻ kiến thức

### Trụ cột đã chọn giúp vượt biến cố

- Tháng này chọn Sức khỏe: Sức khỏe bị trừ do biến cố giảm một nửa
- Tháng này chọn Tiền bạc: lựa chọn thường kèm tiền cộng vào ví; nếu ví âm cuối tháng thì được giảm 30% khoản nợ (quỹ dự phòng)
- Tháng này chọn Công việc: không bị trừ Công việc khi xin nghỉ vì biến cố
- Tháng này chọn Gia đình: có người nhà vào chăm, Công việc không bị trừ, Gia đình +5

### Chỉ số và ví âm

- Chỉ số từ 0 đến 100. Dưới 20 thì chị An nhắc, không có game over
- Ví âm: Số âm chuyển thành dòng Trả nợ tháng trước. Người chơi chọn Vay bố mẹ (Gia đình -10) hoặc Làm thêm ban đêm (Sức khỏe -10, tháng sau lương +1.000.000đ)

### Bảo hiểm

- Mục Bảo hiểm luôn mở được từ thanh trạng thái, kể cả ở Tháng 0. Game không chào mời ở đầu game
- Song An: 1 trong 4 gói, phí theo tuổi đã nhập, trừ thẳng vào ví, hiệu lực 12 tháng của game
- Thời gian chờ: Mua ở tháng m thì tai nạn được trả từ tháng m, bệnh thông thường từ m+2, hiểm nghèo từ m+4
- Song An trả khi: Bệnh viện công, đưa Thẻ BHYT, đúng người có thẻ, đã qua thời gian chờ, không thuộc loại trừ, còn hạn mức
- Thẻ Toàn Diện: phí 4.500.000đ/năm, trả 80% tổng chi phí ở bệnh viện tư, không dùng ở bệnh viện công
- Con dưới 18 tuổi không mua được Song An; con dưới 6 tuổi có BHYT trả 100% phần trong danh mục
- Mua cho ba má (Could): ba 56 tuổi, má 54 tuổi, Gói 1 là 2.034.500đ/người

### Nơi điều trị

- Bệnh viện công đúng tuyến: luôn có
- Bệnh viện trung ương trái tuyến: chỉ với biến cố nằm viện; BHYT trả 40% mức hưởng
- Bệnh viện tư: tổng chi phí nhân 1,6; BHYT và Song An không trả; Toàn Diện trả 80%
- Ngoại trú: bạn trả trước, 2 ngày sau Song An chuyển tiền về (ting ting). Nội trú: Song An bảo lãnh viện phí

### Chi phí sinh hoạt theo % lương

| Mục | Chưa có con | Đã có con |
| --- | --- | --- |
| Ăn uống | 25% | 20% |
| Nhà ở | 25% | 22% |
| Di chuyển | 8% | 6% |
| Du lịch, concert | 12% | 5% |
| Con cái | - | 27% |
| Còn dư | 30% | 20% |

Mỗi mục dao động ngẫu nhiên ±2 điểm % mỗi tháng. Tháng 1 (Tết), tháng 4 (đi biển), tháng 12 (concert cuối năm): du lịch, concert tăng lên 18-20%.

## 12 tháng biến cố

### Tháng 1: Dọn nhà Tết

- Chưa có con: Mẹ tuyên bố: "Năm mới quạt trần phải sáng như gương". Cả nhà ai cũng bận, chỉ còn bạn đang nằm lướt TikTok
- Đã có con: Về quê ăn Tết, bà nội tuyên bố quạt trần phải sáng bóng trước khi con cháu về đông đủ. Bé thì chạy quanh, chồng/vợ thì đang bận rửa xe

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Leo thang lau quạt cho cả nhà vui | Gia đình | Gia đình +10 |
| Khởi động 10 phút rồi mới leo | Sức khỏe | Sức khỏe +10 |
| Vừa lau vừa ôm laptop duyệt KV Tết | Công việc | Công việc +10 |

**Biến cố:** Lau tới cánh quạt cuối cùng thì thang rung, bạn đáp đất bằng cổ chân. Bong gân, đi cà nhắc vào viện. Loại: Tai nạn. Chỉ số: Sức khỏe -10, Công việc -5 Hóa đơn đúng tuyến: tổng 1.600.000đ, BHYT trả 1.040.000đ, Song An trả 490.000đ, bạn trả 70.000đ. Không có Song An: bạn trả 560.000đ

Thẻ kiến thức: Tai nạn không có thời gian chờ: mua Song An hôm qua thì hôm nay vẫn được trả

### Tháng 2: Valentine cay xé lưỡi

- Chưa có con: Crush rủ đi ăn lẩu cay cấp 7. Bạn gật đầu cái rụp vì "cay mấy cũng chơi"
- Đã có con: Gửi con cho ông bà, hai vợ chồng quay lại quán lẩu cay hồi mới hẹn hò. Ông chủ hỏi: "Vẫn cấp 7 như xưa hả?"

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Ăn hết nồi để giữ hình tượng | Gia đình | Gia đình +10, Sức khỏe -5 |
| Gọi thêm sữa đậu, ăn chậm thôi | Sức khỏe | Sức khỏe +10 |
| Chia bill rõ ràng, tiết kiệm cho tháng sau | Tiền bạc | Tiền bạc +10, Ví +500.000đ |

**Biến cố:** 2 giờ sáng, bụng biểu tình dữ dội. Cấp cứu, truyền dịch, nằm viện 2 ngày vì viêm dạ dày cấp. Loại: Bệnh thông thường, nằm viện. Chỉ số: Sức khỏe -15, Công việc -5 Hóa đơn đúng tuyến: tổng 2.500.000đ, BHYT trả 1.600.000đ, Song An trả 760.000đ, bạn trả 140.000đ. Không có Song An: bạn trả 900.000đ

Thẻ kiến thức: Bệnh thông thường cần 30 ngày chờ. Mua từ Tháng 0 thì tới Tháng 2 là đã được trả

### Tháng 3: 8/3 gói quà xuyên đêm

- Chưa có con: Agency báo trễ, team Marketing phải tự gói 200 phần quà 8/3 trong một đêm
- Đã có con: Agency báo trễ, team phải tự gói 200 phần quà 8/3. Bé ở nhà gọi video hỏi: "Bao giờ mẹ/bố về?"

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Ở lại gói tới sáng, sếp phải nhớ mặt | Công việc | Công việc +15, Sức khỏe -5 |
| Gói tới 11 giờ rồi về ngủ | Sức khỏe | Sức khỏe +10 |
| Mang quà về nhà gói cùng cả nhà | Gia đình | Gia đình +10 |

**Biến cố:** 3 giờ sáng, dao rọc giấy trượt tay. Khâu 4 mũi, quà vẫn đẹp. Loại: Tai nạn. Chỉ số: Sức khỏe -10, Công việc -5 Hóa đơn đúng tuyến: tổng 1.150.000đ, BHYT trả 680.000đ, Song An trả 405.000đ, bạn trả 65.000đ. Không có Song An: bạn trả 470.000đ

Thẻ kiến thức: Song An trả cả tai nạn lúc đang làm việc, miễn là bạn đi bệnh viện công và đưa Thẻ BHYT

### Tháng 4: 30/4 đi biển

- Chưa có con: Cả phòng đi biển. Ai cũng ép bạn ngồi đầu phao chuối "cho video đẹp"
- Đã có con: Cả nhà đi biển cùng công ty. Bé đòi xem bạn ngồi đầu phao chuối, cả team cổ vũ "cho video đẹp"

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Ngồi đầu phao, sống ảo tới bến | Công việc | Công việc +10 |
| Đòi đi lặn bình dưỡng khí cho ngầu | Sức khỏe | Sức khỏe +5, Bẫy: Song An không trả |
| Ở trên bờ trông đồ, xây lâu đài cát với cả nhà | Gia đình | Gia đình +10 |

**Biến cố:** Phao lật, mặt bạn đập vào đầu đồng nghiệp. Rạn xương mũi, video thì viral. Loại: Tai nạn. Chỉ số: Sức khỏe -15, Công việc -5 Hóa đơn đúng tuyến: tổng 4.100.000đ, BHYT trả 2.560.000đ, Song An trả 1.400.000đ, bạn trả 140.000đ. Không có Song An: bạn trả 1.540.000đ Bẫy: Bạn bị thương lúc lặn có bình dưỡng khí. Đây là thể thao mạo hiểm, Song An không trả

Thẻ kiến thức: Thể thao mạo hiểm như lặn có bình dưỡng khí, leo núi có dây nằm trong danh sách loại trừ

### Tháng 5: Sale 5.5

- Chưa có con: 0 giờ, bạn chốt đơn kệ sách "siêu rẻ" và tự tin không cần đọc hướng dẫn lắp
- Đã có con: 0 giờ, bạn chốt đơn kệ đồ chơi cho bé, tự tin lắp trong 15 phút không cần đọc hướng dẫn

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Lắp luôn cho nóng | Gia đình | Gia đình +5 |
| Tiền sale bỏ heo đất | Tiền bạc | Tiền bạc +10, Ví +700.000đ |
| Gọi đồng nghiệp sang lắp cùng, bao trà sữa | Công việc | Công việc +10, Ví -100.000đ |

**Biến cố:** Vừa lắp xong, kệ đổ đúng lúc bạn quay lưng. Nứt xương ngón chân. Loại: Tai nạn. Chỉ số: Sức khỏe -15, Công việc -5 Hóa đơn đúng tuyến: tổng 2.800.000đ, BHYT trả 1.840.000đ, Song An trả 880.000đ, bạn trả 80.000đ. Không có Song An: bạn trả 960.000đ

Thẻ kiến thức: Có Song An thì tiền tiết kiệm nhờ sale vẫn còn nguyên, không phải nhường cho viện phí

### Tháng 6: 1/6 và đầu mùa mưa

- Chưa có con: Đường ngập tới đầu gối, bạn quyết lội vì "hôm nay họp với sếp lớn"
- Đã có con: 1/6, bé đòi đi khu vui chơi vì "bạn cùng lớp đi rồi"

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Lội nước tới công ty đúng giờ | Công việc | Công việc +10 |
| Đặt xe, chịu trễ 15 phút | Sức khỏe | Sức khỏe +10, Ví -150.000đ |
| Xin họp online, ở nhà với gia đình | Gia đình | Gia đình +10 |

Lựa chọn riêng cho Đã có con:

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Dẫn bé đi luôn cho bé vui | Gia đình | Gia đình +15 |
| Hứa cuối tuần đi, giờ đi làm đã | Công việc | Công việc +10, Gia đình -5 |
| Cả nhà đi bộ công viên cho khỏe | Sức khỏe | Sức khỏe +10 |

**Biến cố:** Dưới nước có miếng tôn. Đứt chân, khâu 5 mũi và tiêm uốn ván. Loại: Tai nạn. Chỉ số: Sức khỏe -10, Công việc -5 Hóa đơn đúng tuyến: tổng 1.700.000đ, BHYT trả 960.000đ, Song An trả 610.000đ, bạn trả 130.000đ. Không có Song An: bạn trả 740.000đ Đã có con: Bé ngã cầu trượt, gãy tay phải bó bột. Bạn xin nghỉ đưa bé đi tái khám (Công việc -5). BHYT trẻ em trả 3.600.000đ, phần ngoài danh mục nhà mình tự trả 1.000.000đ. Song An không áp dụng cho con

Thẻ kiến thức: Bé dưới 6 tuổi được BHYT trả 100% phần trong danh mục. Song An dành cho người từ 18 tuổi, để giữ ví khi chính bố mẹ ốm

### Tháng 7: Cao điểm mùa mưa

- Chưa có con: Cả văn phòng bôi kem chống muỗi, riêng bạn chê "mùi nồng quá"
- Đã có con: Cả nhà bôi kem chống muỗi, riêng bạn chê "dính tay" rồi ôm bé ngủ

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Kệ, muỗi không chọn mình đâu | Công việc | Công việc +10 |
| Gọi mẹ lên ở cùng ít hôm | Gia đình | Gia đình +10 |
| Mua thêm mùng, dọn sạch nhà | Sức khỏe | Sức khỏe +10, Ví -200.000đ |

**Biến cố:** Muỗi chọn đúng bạn. Sốt xuất huyết, nhập viện 5 ngày. Loại: Bệnh thông thường, nằm viện. Chỉ số: Sức khỏe -25, Công việc -10 Hóa đơn đúng tuyến: tổng 8.000.000đ, BHYT trả 4.800.000đ, Song An trả 2.350.000đ, bạn trả 850.000đ. Không có Song An: bạn trả 3.200.000đ

Thẻ kiến thức: Nằm viện thì Song An bảo lãnh viện phí, bạn không phải ứng tiền trước

### Tháng 8: Vu Lan về quê

- Chưa có con: Về quê mùa Vu Lan, ba khoe: "Dạo này hay đau bụng mà ba chịu được"
- Đã có con: Dẫn bé về thăm ông bà. Ông khoe: "Dạo này hay đau bụng mà ông chịu được"

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Chở ba đi khám ngay hôm nay | Gia đình | Gia đình +15 |
| Mua quà Vu Lan xịn cho ba má | Tiền bạc | Gia đình +10, Ví -1.000.000đ |
| Xin nghỉ thêm 2 ngày ở với ba má | Công việc | Gia đình +10, Công việc -5 |

**Biến cố:** Ba phải mổ sỏi mật. Bạn góp một nửa phần viện phí mà ba phải tự trả. Loại: Bệnh thông thường của ba (có thể là bệnh có sẵn), nằm viện. Chỉ số: Công việc -5, Gia đình -5 Hóa đơn của ba (đúng tuyến): tổng 30.000.000đ, BHYT trả 16.800.000đ, phần còn lại 13.200.000đ nếu ba chưa có Song An, 3.300.000đ nếu ba đã có. Bạn góp 50%: 6.600.000đ hoặc 1.650.000đ. Song An chỉ trả nếu đã mua cho ba ít nhất 2 tháng trước (trước khi có triệu chứng). Mua tháng này thì là bệnh có sẵn, không trả

Thẻ kiến thức: Mua cho bố mẹ lúc bố mẹ còn khỏe. Song An chỉ nhận tham gia mới tới 60 tuổi

### Tháng 9: Trung thu và cao điểm campaign

- Chưa có con: Client đổi brief lần thứ 7 lúc 11 giờ đêm, deadline vẫn 9 giờ sáng
- Đã có con: Client đổi brief lần thứ 7 lúc 11 giờ đêm, bé thì đòi làm lồng đèn cùng

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Thức trắng, phóng xe cho kịp họp | Công việc | Công việc +15, Bẫy: Song An không trả |
| Ngủ 5 tiếng, đi xe công nghệ | Sức khỏe | Sức khỏe +10, Ví -120.000đ |
| Làm lồng đèn với bé rồi mới làm brief | Gia đình | Gia đình +10 |

**Biến cố:** Sáng lờ đờ, bạn ngã xe ngay trước cổng công ty. Gãy xương đòn, nằm viện 3 ngày. Loại: Tai nạn, nằm viện. Chỉ số: Sức khỏe -25, Công việc -10 Hóa đơn đúng tuyến: tổng 9.200.000đ, BHYT trả 5.840.000đ, Song An trả 3.080.000đ, bạn trả 280.000đ. Không có Song An: bạn trả 3.360.000đ Bẫy: Camera ghi lại bạn vượt đèn đỏ. Vi phạm luật giao thông nên Song An không trả

Thẻ kiến thức: Vượt đèn đỏ, không đội mũ bảo hiểm, không có bằng lái là những bẫy làm mất quyền lợi tai nạn

### Tháng 10: 20/10 flashmob

- Chưa có con: Team nam tập flashmob tặng chị em, bạn bị xếp đứng giữa vì "nhảy đều nhất"
- Đã có con: Team tập flashmob 20/10, bạn đứng giữa. Bé ở nhà tập theo để cổ vũ

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Tập 3 đêm liền cho thật đều | Công việc | Công việc +15 |
| Khởi động kỹ trước khi diễn | Sức khỏe | Sức khỏe +10 |
| Rủ cả nhà ra xem diễn | Gia đình | Gia đình +10 |

**Biến cố:** Xoay vòng quá nhiệt, trặc mắt cá ngay trên sân khấu. Video vẫn viral nội bộ. Loại: Tai nạn. Chỉ số: Sức khỏe -10, Công việc +5 Hóa đơn đúng tuyến: tổng 1.400.000đ, BHYT trả 880.000đ, Song An trả 450.000đ, bạn trả 70.000đ. Không có Song An: bạn trả 520.000đ

Thẻ kiến thức: Song An không giới hạn số lần đi viện trong năm, chỉ cần còn hạn mức

### Tháng 11: Team building cuối năm

- Chưa có con: Công ty tổ chức leo núi, sếp hứa ai lên đỉnh trước được thưởng nóng
- Đã có con: Công ty tổ chức leo núi cho cả gia đình nhân viên, sếp hứa thưởng nóng cho nhà lên đỉnh trước

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Chạy hết tốc lực giành thưởng | Tiền bạc | Tiền bạc +10, Ví +1.000.000đ |
| Đi chậm, chụp ảnh cho cả team | Công việc | Công việc +10 |
| Đi cùng người nhà, ai mệt thì nghỉ | Gia đình | Gia đình +10 |

**Biến cố:** Chạy xuống dốc để check-in, trặc khớp cổ chân, bó bột 2 tuần. Loại: Tai nạn. Chỉ số: Sức khỏe -15, Công việc -5 Hóa đơn đúng tuyến: tổng 2.200.000đ, BHYT trả 1.440.000đ, Song An trả 680.000đ, bạn trả 80.000đ. Không có Song An: bạn trả 760.000đ

Thẻ kiến thức: Leo núi do công ty tổ chức không tính là thể thao mạo hiểm. Tự đi leo núi có dây thì không được trả

### Tháng 12: Khám sức khỏe cuối năm

- Chưa có con: Công ty đưa cả phòng đi khám tổng quát. Bạn định trốn nhưng bị chị HR "bắt tận tay"
- Đã có con: Công ty đưa cả phòng đi khám tổng quát. Bạn định trốn để đón bé nhưng bị chị HR "bắt tận tay"

| Lựa chọn | Trụ cột | Hiệu ứng |
| --- | --- | --- |
| Khám đủ hết các mục | Sức khỏe | Sức khỏe +10 |
| Khám nhanh để về chạy báo cáo năm | Công việc | Công việc +10 |
| Rủ ba má đi khám cùng | Gia đình | Gia đình +10, Ví -800.000đ |

**Biến cố:** Siêu âm phát hiện u tuyến giáp, sinh thiết ra ung thư giai đoạn sớm. Bác sĩ nói phát hiện sớm nên tiên lượng tốt. Loại: Bệnh hiểm nghèo, nằm viện. Chỉ số: Sức khỏe -25, Công việc -10 Hóa đơn đúng tuyến: tổng 100.000.000đ, BHYT trả 45.600.000đ, Song An trả 38.200.000đ, bạn trả 16.200.000đ. Không có Song An: bạn trả 54.400.000đ

Thẻ kiến thức: Bệnh hiểm nghèo cần 90 ngày chờ: phải mua chậm nhất Tháng 8 thì Tháng 12 mới được trả. Gói 1 có hạn mức 200 triệu cho 160 bệnh hiểm nghèo

## Kho xui rủi

| # | Khoản trừ | Số tiền |
| --- | --- | --- |
| xr01 | Đánh rơi AirPods xuống cống lúc đang họp online | 350.000đ |
| xr02 | Bị phạt nguội vì quên bật xi nhan | 400.000đ |
| xr03 | Mua nhầm vé concert giả trên group | 1.200.000đ |
| xr04 | Điện thoại rơi vỡ màn vì quay story | 1.500.000đ |
| xr05 | Chuyển khoản nhầm cho người lạ, đòi mãi không được | 500.000đ |
| xr06 | Đám cưới đồng nghiệp rơi đúng tuần cuối tháng | 500.000đ |
| xr07 | Xe hết xăng giữa cầu, phải gọi cứu hộ | 250.000đ |
| xr08 | Lỡ tay đặt 5 ly trà sữa thay vì 1 | 200.000đ |
| xr09 | Quên hủy gói thử miễn phí của app nghe nhạc | 180.000đ |
| xr10 | Mất dép ở chùa, mua đôi mới | 150.000đ |
| xr11 | Sinh nhật sếp, cả team góp quà | 300.000đ |
| xr12 | Thú cưng nhà hàng xóm cắn rách balo, bạn đền ngược vì giẫm đuôi nó | 350.000đ |
| xr13 | Laptop đổ cà phê, thay bàn phím | 900.000đ |
| xr14 | Tiền điện tháng nóng tăng gấp đôi | 600.000đ |
| xr15 | Bạn thân mượn tiền "mai trả", mai chưa tới | 1.000.000đ |

Mỗi tháng bốc 1 khoản (30% cơ hội bốc 2), không lặp lại trong một lượt chơi. Tháng 0 không bốc.

## Danh hiệu cuối năm

Xét từ trên xuống, lấy danh hiệu đầu tiên thỏa điều kiện.

| Danh hiệu | Điều kiện | Câu hiện ra |
| --- | --- | --- |
| Chiến thần ting ting | Song An đã chi trả từ 5 lần trở lên | Điện thoại bạn "ting ting" nhiều hơn tin nhắn crush |
| Người lớn tự lo | Có Song An từ Tháng 0 và ví cuối năm dương | Năm nay vũ trụ quăng 12 biến cố, bạn vẫn còn tiền đi Tết |
| Con nợ quốc dân | Ví âm từ 3 tháng trở lên | Ba má, đồng nghiệp, bạn thân đều đã từng là chủ nợ của bạn |
| Đại gia viện phí | Tổng viện phí tự trả trên 15.000.000đ | Bạn đã tài trợ cho bệnh viện một khoản đủ đi Đà Lạt 3 lần |
| Workaholic bó bột | Công việc từ 80 và Sức khỏe dưới 30 | KPI xanh, cổ chân tím |
| Con ngoan quốc dân | Gia đình từ 80 | Ba má khoe bạn với cả xóm |
| Người sống sót 2026 | Mặc định | Một năm đủ vị: cay, đau, viral và vẫn đứng vững |

## Lời thoại chị An

Chữ trong ngoặc nhọn là số game tự điền.

| Lúc nào | Câu thoại |
| --- | --- |
| Mở game | Hi, chị là An, trợ lý tài chính trong app. Có gì cứ bấm vào chị nha |
| Song An trả ngoại trú | Ting ting! Song An vừa trả {song\_an}. Phần của bạn chỉ còn {ban\_tra} |
| Song An bảo lãnh nội trú | Song An bảo lãnh viện phí rồi nha, bạn chỉ cần trả {ban\_tra} lúc xuất viện |
| Chưa có Song An | Hóa đơn này nếu có Song An, bạn chỉ trả {ban\_tra\_neu\_co}. Phí Gói 1 tuổi bạn là {phi}/năm thôi |
| Thẻ đang chờ | Thẻ còn trong thời gian chờ, tới Tháng {thang\_hieu\_luc} mới trả loại này. Mua lúc khỏe là chuẩn bài |
| Chọn bệnh viện tư | Bệnh viện tư thì Song An không trả nha, chỉ bệnh viện công có Thẻ BHYT thôi |
| Chọn trái tuyến | Trái tuyến thì BHYT trả ít hơn, Song An vẫn trả theo tỷ lệ trái tuyến |
| Dính bẫy loại trừ | Ca này nằm trong danh sách loại trừ, Song An không trả được. Chị nói thật cho bạn biết trước |
| Ba mua sau khi có triệu chứng | Ba đã có triệu chứng trước khi mua nên tính là bệnh có sẵn. Mua cho má ngay lúc má còn khỏe nha |
| Ví âm | Ví âm rồi nè. Chọn vay ba má hay làm thêm ban đêm đây? |
| Chỉ số dưới 20 | {chi\_so} của bạn đang dưới 20, tháng sau để ý chút nha |
| Biến cố của con | Bé dưới 6 tuổi có BHYT trả 100% phần trong danh mục. Phần ngoài danh mục thì nhà mình tự lo |
| Màn tổng kết năm | Một năm qua bạn đã trả {tu\_tra} viện phí. {cau\_song\_an} |
| Tổng kết, có Song An | Song An đã gánh giúp bạn {song\_an\_tong} |
| Tổng kết, chưa có Song An | Nếu có Song An từ Tháng 0, bạn đã giữ lại được {tiet\_kiem} |

## Mini game "Song An có trả không?" (Could)

| Tình huống | Đáp án | Giải thích |
| --- | --- | --- |
| Ngã xe vì vượt đèn đỏ, Song An có trả không? | Không | Vi phạm luật giao thông bị loại trừ |
| Sốt xuất huyết nằm viện công, đã mua 3 tháng, có trả không? | Có | Đã qua 30 ngày chờ |
| Mổ ruột thừa ở bệnh viện tư, có trả không? | Không | Song An chỉ áp dụng bệnh viện công có BHYT |
| Mất ngủ vì deadline, đi khám có trả không? | Không | Stress, mất ngủ bị loại trừ |
| Nằm khoa dịch vụ của bệnh viện công, có trả không? | Có | Khoa dịch vụ, khoa yêu cầu của bệnh viện công vẫn được trả |
