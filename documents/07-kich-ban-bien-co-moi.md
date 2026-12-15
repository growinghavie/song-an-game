# Kịch bản biến cố mới

Ngày 15/12/2026. Mỗi tháng giờ có 3 kịch bản biến cố: kịch bản gốc và 2 kịch bản mới. Đầu mỗi tháng (lúc phát lương) game bốc ngẫu nhiên một kịch bản, nên mỗi lượt chơi gặp một bộ biến cố khác nhau.

- Lựa chọn có bẫy (lặn bình dưỡng khí ở Tháng 4, phóng xe vượt đèn đỏ ở Tháng 9) luôn dẫn tới kịch bản gốc, vì câu bẫy viết cho kịch bản đó
- Bối cảnh có con: Tháng 6 bốc trong 3 kịch bản của bé
- Tháng 8 luôn là biến cố của ba, bốc trong 3 kịch bản
- Mỗi kịch bản có thẻ kiến thức riêng, hiện ở màn tổng kết tháng
- Số viện phí là minh họa. Toàn bộ nằm trong data/song-an-game-data.json: months[].events_extra và months[].events_da_co_con_extra

Mỗi kịch bản mới được chọn để dạy một điểm khác nhau về Song An: tai nạn không chờ, bệnh thông thường chờ 30 ngày, thuốc trả 50%, ngoại trú và nội trú, tiểu phẫu, chụp MRI, tai nạn của ba, ca loại trừ (stress, mất ngủ).

## Tháng 1: Dọn nhà Tết

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Lau tới cánh quạt cuối cùng thì thang rung, bạn đáp đất bằng cổ chân. Bong gân, đi cà nhắc vào viện | Bạn | Tai nạn (trả ngay) | Không | 1.600.000đ | Tai nạn không có thời gian chờ: mua Song An hôm qua thì hôm nay vẫn được trả |
| Mới | Chiên bánh chưng cho giòn, chảo dầu bắn thẳng lên tay. Bỏng độ 2, băng gạc cả tuần | Bạn | Tai nạn (trả ngay) | Không | 1.300.000đ | Bỏng trong lúc nấu ăn vẫn là tai nạn: Song An trả từ ngày đầu tiên |
| Mới | Nem chua để qua đêm vẫn ăn vì tiếc. Cả đêm chạy giữa giường và toilet, sáng phải đi truyền dịch | Bạn | Bệnh thông thường (chờ 30 ngày) | Không | 1.150.000đ | Ngộ độc là bệnh thông thường, cần 30 ngày chờ. Mua từ Tháng 0 thì tới Tháng 2 mới được trả |

## Tháng 2: Valentine cay xé lưỡi

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | 2 giờ sáng, bụng biểu tình dữ dội. Cấp cứu, truyền dịch, nằm viện 2 ngày vì viêm dạ dày cấp | Bạn | Bệnh thông thường (chờ 30 ngày) | Có | 2.500.000đ | Bệnh thông thường cần 30 ngày chờ. Mua từ Tháng 0 thì tới Tháng 2 là đã được trả |
| Mới | Buffet hải sản Valentine, 30 phút sau mặt sưng như bánh bao. Dị ứng, cấp cứu tiêm thuốc | Bạn | Bệnh thông thường (chờ 30 ngày) | Không | 1.500.000đ | Cấp cứu rồi về trong ngày vẫn được trả: bạn trả trước, Song An chuyển tiền sau 2 ngày |
| Mới | Ôm bó hoa 99 bông chạy cho kịp giờ hẹn, vấp bậc thềm nhà hàng. Rách cằm, khâu 6 mũi | Bạn | Tai nạn (trả ngay) | Không | 1.200.000đ | Tai nạn ngoài đường hay trong nhà hàng đều được trả, miễn là đi viện công và đưa Thẻ BHYT |

## Tháng 3: 8/3 gói quà xuyên đêm

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | 3 giờ sáng, dao rọc giấy trượt tay. Khâu 4 mũi, quà vẫn đẹp | Bạn | Tai nạn (trả ngay) | Không | 1.150.000đ | Song An trả cả tai nạn lúc đang làm việc, miễn là bạn đi bệnh viện công và đưa Thẻ BHYT |
| Mới | Thức 3 đêm liền gói quà, sáng ra mất tiếng, sốt 39 độ. Viêm phế quản, uống kháng sinh 7 ngày | Bạn | Bệnh thông thường (chờ 30 ngày) | Không | 1.300.000đ | Tiền thuốc Song An trả 50% phần BHYT chưa trả, kể cả thuốc ngoài danh mục BHYT |
| Mới | Ngồi gói quà 6 tiếng không đứng dậy, sáng ra lưng cứng như khúc gỗ. Chụp MRI: thoát vị đĩa đệm | Bạn | Bệnh thông thường (chờ 30 ngày) | Không | 3.500.000đ | Chụp MRI, xét nghiệm, chẩn đoán hình ảnh đều nằm trong phần chi phí y tế Song An trả 100% |

## Tháng 4: 30/4 đi biển

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Phao lật, mặt bạn đập vào đầu đồng nghiệp. Rạn xương mũi, video thì viral | Bạn | Tai nạn (trả ngay) | Không | 4.100.000đ | Thể thao mạo hiểm như lặn có bình dưỡng khí, leo núi có dây nằm trong danh sách loại trừ |
| Mới | Bơi ra xa khoe body mới tập, bị sứa đốt kín bắp chân. Cả team phải dìu vào trạm y tế | Bạn | Tai nạn (trả ngay) | Không | 1.000.000đ | Sứa đốt khi tắm biển là tai nạn thường, không phải thể thao mạo hiểm |
| Mới | Ốc hút ven biển ngon quá, tối đó cả team thay nhau vào toilet. Bạn nặng nhất, nằm viện 2 ngày | Bạn | Bệnh thông thường (chờ 30 ngày) | Có | 2.800.000đ | Nằm viện thì Song An bảo lãnh, bạn không phải ứng trước tiền viện phí |

## Tháng 5: Sale 5.5

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Vừa lắp xong, kệ đổ đúng lúc bạn quay lưng. Nứt xương ngón chân | Bạn | Tai nạn (trả ngay) | Không | 2.800.000đ | Có Song An thì tiền tiết kiệm nhờ sale vẫn còn nguyên, không phải nhường cho viện phí |
| Mới | Canh sale 3 đêm liền, mắt đỏ như thỏ. Viêm kết mạc, nhỏ thuốc 1 tuần | Bạn | Bệnh thông thường (chờ 30 ngày) | Không | 750.000đ | Khám ngoại trú dưới 379.500đ thì BHYT trả 100%. Hóa đơn nhỏ thì Song An lo phần thuốc |
| Mới | Mở 14 hộp hàng bằng chìa khóa xe, hộp thứ 15 thì bằng tay. Đứt gân ngón cái, phải tiểu phẫu | Bạn | Tai nạn (trả ngay) | Không | 3.500.000đ | Tiểu phẫu ngoại trú vẫn được trả, không cần phải nằm viện |

## Tháng 6: 1/6 và đầu mùa mưa

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Dưới nước có miếng tôn. Đứt chân, khâu 5 mũi và tiêm uốn ván | Bạn | Tai nạn (trả ngay) | Không | 1.700.000đ | Bé dưới 6 tuổi được BHYT trả 100% phần trong danh mục. Song An dành cho người từ 18 tuổi, để giữ ví khi chính bố mẹ ốm |
| Mới | Dầm mưa về nhà, tối sốt cao, ho không ngừng. Viêm phổi, nằm viện 3 ngày | Bạn | Bệnh thông thường (chờ 30 ngày) | Có | 5.700.000đ | Mùa mưa là mùa viêm phổi, sốt xuất huyết. Mua Song An trước mùa mưa 30 ngày là vừa đẹp |
| Mới | Đường ngập, xe sụp ổ gà không thấy đáy. Trầy nửa người, rách khuỷu tay khâu 7 mũi | Bạn | Tai nạn (trả ngay) | Không | 1.900.000đ | Tai nạn giao thông vẫn được trả nếu bạn không vi phạm luật: đội mũ bảo hiểm, có bằng lái |
| Gốc (có con) | Bé ngã cầu trượt, gãy tay phải bó bột. Bạn xin nghỉ đưa bé đi tái khám | Bé | Tai nạn (trả ngay) | Không | 4.600.000đ | Bé dưới 6 tuổi được BHYT trả 100% phần trong danh mục. Song An dành cho người từ 18 tuổi, để giữ ví khi chính bố mẹ ốm |
| Mới (có con) | Bé bị tay chân miệng, sốt cao 3 ngày, phải nằm viện theo dõi. Bạn xin nghỉ cả tuần | Bé | Bệnh thông thường (chờ 30 ngày) | Có | 4.300.000đ | Bé dưới 6 tuổi được BHYT trả 100% phần trong danh mục. Phần ngoài danh mục thì gia đình tự lo |
| Mới (có con) | Bé ăn vội, hóc xương cá. Nội soi gắp ra trong 10 phút, cả nhà hết hồn | Bé | Tai nạn (trả ngay) | Không | 2.000.000đ | Song An nhận người từ 18 tuổi. Muốn giữ ví khi con ốm thì giữ sức khỏe và quỹ dự phòng cho bố mẹ |

## Tháng 7: Cao điểm mùa mưa

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Muỗi chọn đúng bạn. Sốt xuất huyết, nhập viện 5 ngày | Bạn | Bệnh thông thường (chờ 30 ngày) | Có | 8.000.000đ | Nằm viện thì Song An bảo lãnh viện phí, bạn không phải ứng tiền trước |
| Mới | Đau quặn bụng phải giữa buổi họp. Viêm ruột thừa, mổ nội soi cấp cứu | Bạn | Bệnh thông thường (chờ 30 ngày) | Có | 10.500.000đ | Mổ cấp cứu ở bệnh viện công: Song An bảo lãnh, bạn chỉ trả phần còn lại lúc xuất viện |
| Mới | Cầu thang công ty ướt mưa, bạn trượt liền 5 bậc. Rạn xương cổ tay, bó bột, nằm viện 2 ngày | Bạn | Tai nạn (trả ngay) | Có | 6.300.000đ | Tai nạn ở nơi làm việc cũng được trả như tai nạn ở nhà |

## Tháng 8: Vu Lan về quê

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Ba phải mổ sỏi mật. Bạn góp một nửa phần viện phí mà ba phải tự trả | Ba | Bệnh (ba) | Có | 30.000.000đ | Mua cho bố mẹ lúc bố mẹ còn khỏe. Song An chỉ nhận tham gia mới tới 60 tuổi |
| Mới | Ba trèo cây hái bưởi cúng rằm, té gãy cổ tay. Mổ đặt nẹp, nằm viện 3 ngày | Ba | Tai nạn (trả ngay) | Có | 21.000.000đ | Tai nạn không có thời gian chờ: mua cho ba hôm trước thì hôm sau té vẫn được trả |
| Mới | Ba ho cả tháng không chịu đi khám, tới khi khó thở mới chịu nhập viện. Viêm phổi, nằm 7 ngày | Ba | Bệnh thông thường (chờ 30 ngày) | Có | 20.000.000đ | Bố mẹ trên 50 tuổi phí cao hơn, nhưng một lần nằm viện đã đủ trả phí cả năm |

## Tháng 9: Trung thu và cao điểm campaign

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Sáng lờ đờ, bạn ngã xe ngay trước cổng công ty. Gãy xương đòn, nằm viện 3 ngày | Bạn | Tai nạn (trả ngay) | Có | 9.200.000đ | Vượt đèn đỏ, không đội mũ bảo hiểm, không có bằng lái là những bẫy làm mất quyền lợi tai nạn |
| Mới | Chạy 3 campaign cùng lúc, bạn ngất ngay trong phòng họp. Rối loạn điện giải, truyền dịch, nằm viện 2 ngày | Bạn | Bệnh thông thường (chờ 30 ngày) | Có | 4.100.000đ | Song An trả bệnh vì làm việc quá sức như mọi bệnh thông thường khác, nếu đã qua 30 ngày chờ |
| Mới | Ba tuần ngủ 3 tiếng mỗi đêm, tim đập nhanh, đầu đau như búa bổ. Bác sĩ kết luận: rối loạn giấc ngủ do stress | Bạn | Bệnh thông thường (chờ 30 ngày) · **Loại trừ** | Không | 2.300.000đ | Stress, mất ngủ nằm trong danh sách loại trừ của Song An. Ngủ đủ giấc là gói bảo hiểm rẻ nhất |

## Tháng 10: 20/10 flashmob

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Xoay vòng quá nhiệt, trặc mắt cá ngay trên sân khấu. Video vẫn viral nội bộ | Bạn | Tai nạn (trả ngay) | Không | 1.400.000đ | Song An không giới hạn số lần đi viện trong năm, chỉ cần còn hạn mức |
| Mới | Tập flashmob 2 tuần liền, tới buổi diễn thì đùi kêu "tách". Rách cơ đùi, chụp MRI và vật lý trị liệu | Bạn | Tai nạn (trả ngay) | Không | 3.600.000đ | Vật lý trị liệu sau tai nạn nằm trong chi phí điều trị Song An trả |
| Mới | Mặc đồ mascot hoa hồng nhảy giữa trưa, bạn say nắng ngất xỉu. Cấp cứu, truyền dịch | Bạn | Bệnh thông thường (chờ 30 ngày) | Không | 1.600.000đ | Mỗi lần đi viện đều được trả, không giới hạn số lần, chỉ cần còn hạn mức |

## Tháng 11: Team building cuối năm

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Chạy xuống dốc để check-in, trặc khớp cổ chân, bó bột 2 tuần | Bạn | Tai nạn (trả ngay) | Không | 2.200.000đ | Leo núi do công ty tổ chức không tính là thể thao mạo hiểm. Tự đi leo núi có dây thì không được trả |
| Mới | Tổ ong trên cây check-in không thích bị chụp. 7 vết đốt, sưng mặt, cấp cứu chống sốc | Bạn | Tai nạn (trả ngay) | Không | 2.000.000đ | Côn trùng đốt khi đi chơi là tai nạn, được trả từ ngày đầu |
| Mới | Cả chuyến đi uống chưa tới 1 lít nước. Chiều về đau quặn hông: sỏi thận, phải tán sỏi | Bạn | Bệnh thông thường (chờ 30 ngày) | Không | 6.800.000đ | Tán sỏi ngoại trú vẫn được trả. Uống đủ 2 lít nước thì khỏi cần tán |

## Tháng 12: Khám sức khỏe cuối năm

| | Kịch bản | Ai | Loại | Nằm viện | Tổng viện phí | Thẻ kiến thức |
| --- | --- | --- | --- | --- | --- | --- |
| Gốc | Siêu âm phát hiện u tuyến giáp, sinh thiết ra ung thư giai đoạn sớm. Bác sĩ nói phát hiện sớm nên tiên lượng tốt | Bạn | Hiểm nghèo (chờ 90 ngày) | Có | 100.000.000đ | Bệnh hiểm nghèo cần 90 ngày chờ: phải mua chậm nhất Tháng 8 thì Tháng 12 mới được trả. Gói 1 có hạn mức 200 triệu cho 160 bệnh hiểm nghèo |
| Mới | Nội soi tầm soát thấy polyp, sinh thiết ra ung thư đại tràng giai đoạn rất sớm. Mổ nội soi là xong, bác sĩ nói may mà đi khám | Bạn | Hiểm nghèo (chờ 90 ngày) | Có | 75.000.000đ | Bệnh hiểm nghèo cần 90 ngày chờ: phải mua chậm nhất Tháng 8 thì Tháng 12 mới được trả |
| Mới | Khám tổng quát phát hiện sỏi túi mật to 2cm. Bác sĩ khuyên mổ nội soi luôn cho yên tâm đón Tết | Bạn | Bệnh thông thường (chờ 30 ngày) | Có | 18.500.000đ | Khám sức khỏe định kỳ giúp phát hiện sớm. Phát hiện sớm thì mổ nhẹ, tiền cũng nhẹ |

## Kho xui rủi

Thêm 10 khoản, kho giờ có 25 khoản (mỗi tháng bốc 1-2, không lặp trong một lượt chơi):

- Mua nhầm vé concert giả trên group: 1.200.000đ
- Điện thoại rơi vỡ màn hình đúng lúc đang livestream: 1.800.000đ
- Quên hủy gói app tập gym, bị trừ tiền 3 tháng: 450.000đ
- Chuyển khoản nhầm cho người lạ, đòi lại được một nửa: 500.000đ
- Xe xẹp lốp, thủng săm 2 lần trong tuần: 250.000đ
- Đám cưới đồng nghiệp rơi đúng 3 cái một tháng: 1.500.000đ
- Máy lạnh phòng trọ hỏng, thợ báo thay block: 1.600.000đ
- Order trà sữa 3 ly cho cả team vì thua kèo: 210.000đ
- Mưa to, giày mới ngâm nước, phải mua đôi khác: 600.000đ
- Bị tag vào group mua chung, ngại quá nên chốt đơn: 380.000đ

## Mini game "Song An có trả không?"

Thêm 6 câu, kho giờ có 11 câu. Mỗi lần chơi bốc ngẫu nhiên 5 câu:

- Bị sứa đốt khi tắm biển, hôm qua mới mua Song An. Có trả không? → **Có**. Tai nạn không có thời gian chờ
- Phát hiện ung thư 2 tháng sau khi mua, có trả không? → **Không**. Bệnh hiểm nghèo cần 90 ngày chờ
- Bé 4 tuổi nhập viện, mua Song An cho bé được không? → **Không**. Song An nhận người từ 18 đến 60 tuổi
- Lặn biển có bình dưỡng khí bị thương, có trả không? → **Không**. Thể thao mạo hiểm bị loại trừ
- Nằm viện trái tuyến ở bệnh viện trung ương, Song An có trả không? → **Có**. Vẫn trả, theo tỷ lệ trái tuyến
- Thuốc ngoài danh mục BHYT theo đơn bác sĩ, Song An có trả không? → **Có**. Song An trả 50% tiền thuốc hợp lệ, kể cả thuốc ngoài danh mục BHYT

## Cần nhóm kiểm tra

- Câu chữ các kịch bản mới là bản nháp, nhóm sửa cho hợp giọng GenZ
- Ca "rối loạn giấc ngủ do stress" (Tháng 9) dựa trên loại trừ stress, mất ngủ đã ghi trong mini game. Nhóm đối chiếu lại với Quy tắc 99/2026/QĐ-TCGIns trước khi thuyết trình
- Các bệnh trong nhóm hiểm nghèo mới chỉ dùng ung thư giai đoạn sớm, chắc chắn nằm trong 160 bệnh. Muốn thêm bệnh khác (đột quỵ, nhồi máu cơ tim) thì kiểm tra danh sách trong Quy tắc trước
