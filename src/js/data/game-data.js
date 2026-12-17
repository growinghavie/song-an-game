// File sinh tự động từ data/song-an-game-data.json bởi build.py. Đừng sửa tay.
const GAME_DATA = {
 "rules": {
  "start": {
   "vi_tien": 2000000,
   "chi_so": {
    "tien_bac": 50,
    "cong_viec": 50,
    "suc_khoe": 50,
    "gia_dinh": 50
   },
   "tuoi_mac_dinh": 26
  },
  "luong": {
   "mac_dinh": 12000000,
   "duoi_muc_nay_la_troll": 5000000,
   "toi_da": 200000000,
   "dao_dong_phan_tram": 8,
   "buoc": 100000,
   "ghi_chu": "Người chơi tự điền lương. Mỗi tháng lương dao động ±8% (thưởng, OT, trừ phép). Dưới 5 triệu thì vào màn troll chủ nhà"
  },
  "sinh_hoat_phan_tram": {
   "chua_co_con": {
    "an_uong": 25,
    "nha_o": 25,
    "di_chuyen": 8,
    "du_lich_concert": 12
   },
   "da_co_con": {
    "an_uong": 20,
    "nha_o": 21,
    "di_chuyen": 6,
    "du_lich_concert": 4,
    "con_cai": 21
   }
  },
  "sinh_hoat_nhieu": {
   "cach": "Mỗi mục cộng ngẫu nhiên -2 đến +2 điểm % mỗi tháng"
  },
  "thang_dac_biet": {
   "1": {
    "du_lich_concert": 20,
    "ghi_chu": "Tết: lì xì, về quê"
   },
   "4": {
    "du_lich_concert": 18,
    "ghi_chu": "Đi biển 30/4"
   },
   "12": {
    "du_lich_concert": 18,
    "ghi_chu": "Concert cuối năm"
   }
  },
  "tru_cot": {
   "suc_khoe": "Tháng này chọn Sức khỏe: Sức khỏe bị trừ do biến cố giảm một nửa",
   "tien_bac": "Tháng này chọn Tiền bạc: lựa chọn thường kèm tiền cộng vào ví; nếu ví âm cuối tháng thì được giảm 30% khoản nợ (quỹ dự phòng)",
   "cong_viec": "Tháng này chọn Công việc: không bị trừ Công việc khi xin nghỉ vì biến cố",
   "gia_dinh": "Tháng này chọn Gia đình: có người nhà vào chăm, Công việc không bị trừ, Gia đình +5"
  },
  "chi_so": {
   "min": 0,
   "max": 100,
   "muc_canh_bao": 20,
   "canh_bao": "Chỉ số dưới 20 thì chị An nhắc 1 câu, không có game over"
  },
  "vi_am": {
   "game_over": false,
   "cach": "Số âm chuyển thành dòng Trả nợ tháng trước. Người chơi chọn Vay bố mẹ (Gia đình -10) hoặc Làm thêm ban đêm (Sức khỏe -10, tháng sau lương +1.000.000đ)"
  },
  "bao_hiem": {
   "mo_menu": "Mục Bảo hiểm luôn mở được từ thanh trạng thái, kể cả ở Tháng 0. Game không chào mời ở đầu game",
   "song_an": {
    "goi": "1 trong 4 gói, phí theo tuổi đã nhập, trừ thẳng vào ví, hiệu lực 12 tháng của game",
    "cho": {
     "tai_nan": 0,
     "benh_thong_thuong": 2,
     "hiem_ngheo": 4
    },
    "cho_ghi_chu": "Mua ở tháng m thì tai nạn được trả từ tháng m, bệnh thông thường từ m+2, hiểm nghèo từ m+4",
    "dieu_kien": "Bệnh viện công, đưa Thẻ BHYT, đúng người có thẻ, đã qua thời gian chờ, không thuộc loại trừ, còn hạn mức",
    "mua_cho_bo_me": "Could: mua thêm cho ba hoặc má (tuổi mặc định ba 56, má 54), Gói 1 tuổi 51-60 là 2.034.500đ/người"
   },
   "toan_dien": {
    "phi": 4500000,
    "tra": "80% tổng chi phí ở bệnh viện tư, không dùng ở bệnh viện công",
    "cho": "Như Song An"
   },
   "khong_ap_dung_cho_con": "Con dưới 18 tuổi không mua được Song An"
  },
  "noi_dieu_tri": {
   "dung_tuyen": "Bệnh viện công đúng tuyến: luôn có",
   "trai_tuyen": "Bệnh viện trung ương trái tuyến: chỉ hiện với biến cố nội trú. BHYT 40% mức hưởng, Song An trả theo công thức trái tuyến",
   "benh_vien_tu": "Bệnh viện tư: tổng chi phí x1,6; BHYT và Song An trả 0; Toàn Diện trả 80%"
  },
  "chi_tra": {
   "ngoai_tru": "Bạn trả trước toàn bộ phần BHYT không trả, 2 ngày sau Song An chuyển tiền về ví: ting ting",
   "noi_tru": "Song An bảo lãnh viện phí, bạn chỉ trả phần còn lại khi xuất viện"
  },
  "thang_0": "Sau khi tạo nhân vật: nhận lương tháng đầu, có Thẻ BHYT từ công ty, mở được mục Bảo hiểm. Không có biến cố",
  "xui_rui_cach": "Mỗi tháng bốc 1 khoản (30% cơ hội bốc 2), không lặp trong một lượt chơi. Tháng 0 không bốc",
  "danh_hieu_cach": "Xét theo thứ tự từ trên xuống, lấy danh hiệu đầu tiên thỏa điều kiện",
  "hoi_phuc_moi_thang": {
   "suc_khoe": 8,
   "ghi_chu": "Đầu mỗi tháng ngủ bù cuối tuần, Sức khỏe hồi lại một chút"
  },
  "uu_dai_tru_cot": {
   "suc_khoe": {
    "nut": "Biến cố nhẹ hơn, viện phí -30%",
    "he_so_vien_phi": 0.7,
    "ghi_chu": "Khỏe sẵn nên bệnh nhẹ hơn: Sức khỏe chỉ bị trừ một nửa, viện phí giảm 30%"
   },
   "tien_bac": {
    "nut": "Có quỹ dự phòng, nợ -30%"
   },
   "cong_viec": {
    "nut": "Nghỉ ốm không bị trừ điểm"
   },
   "gia_dinh": {
    "nut": "Có người nhà chăm, Gia đình +5"
   }
  },
  "chi_so_thap": {
   "muc": 20,
   "cong_viec": {
    "tru_luong_phan_tram": 15,
    "ghi_chu": "Công việc dưới 20: sếp trừ 15% lương tháng sau"
   },
   "gia_dinh": {
    "khong_vay_duoc": true,
    "ghi_chu": "Gia đình dưới 20: ba má không cho vay nữa, phải làm thêm ban đêm"
   },
   "suc_khoe": {
    "he_so_vien_phi": 1.3,
    "ghi_chu": "Sức khỏe dưới 20: cơ thể yếu, nằm viện lâu hơn, viện phí +30%"
   }
  },
  "sinh_hoat_ghi_chu": "Bối cảnh có con: chồng/vợ cùng gánh tiền nhà và tiền con, nên phần của bạn thấp hơn",
  "mini_game_so_cau": 5,
  "canh_dien_ghi_chu": "Mỗi lựa chọn có anim (danh sách động tác nhân vật diễn, xem src/js/world/cutscene.js) và night (true = chuyển trời sang ban đêm). Biến cố có thể ghi fx (te_dung, om_bung, sot, dut_tay, ngat, goi_tu_que, be_te, tin_du); không ghi thì game tự chọn theo loại biến cố"
 },
 "months": [
  {
   "month": 1,
   "title": "Dọn nhà Tết",
   "scene": {
    "chua_co_con": "Mẹ tuyên bố: \"Năm mới quạt trần phải sáng như gương\". Cả nhà ai cũng bận, chỉ còn bạn đang nằm lướt TikTok",
    "da_co_con": "Về quê ăn Tết, bà nội tuyên bố quạt trần phải sáng bóng trước khi con cháu về đông đủ. Bé thì chạy quanh, chồng/vợ thì đang bận rửa xe"
   },
   "choices": [
    {
     "label": "Leo thang lau quạt",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "anim": [
      "leo_thang"
     ],
     "event": "nga_thang"
    },
    {
     "label": "Khởi động rồi mới leo",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "anim": [
      "khoi_dong",
      "leo_thang"
     ],
     "event": "nga_thang",
     "event_text": "Khởi động kỹ nên lúc thang rung bạn kịp nhảy xuống, nhưng vẫn trật cổ chân. Đi cà nhắc vào viện"
    },
    {
     "label": "Vừa lau vừa làm việc",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     },
     "anim": [
      "go_laptop",
      "leo_thang"
     ],
     "event": "nga_thang",
     "event_text": "Mắt dán vô laptop, chân bước hụt bậc thang. Trật cổ chân, đi cà nhắc vào viện"
    }
   ],
   "event": {
    "id": "nga_thang",
    "text": "Lau tới cánh quạt cuối cùng thì thang rung, bạn đáp đất bằng cổ chân. Bong gân, đi cà nhắc vào viện",
    "type": "tai_nan",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": false,
    "severity": "nhe",
    "costs": {
     "yte_tong": 1300000,
     "yte_trong_danh_muc": 1100000,
     "yte_hop_le": 1300000,
     "thuoc_tong": 300000,
     "thuoc_trong_danh_muc": 200000,
     "thuoc_hop_le": 300000
    },
    "statEffects": {
     "suc_khoe": -10,
     "cong_viec": -5
    },
    "waitMonths": 0,
    "preview_dung_tuyen": {
     "tong": 1600000,
     "bhyt": 1040000,
     "song_an": 490000,
     "ban_tra": 70000,
     "khong_song_an": 560000
    },
    "preview_benh_vien_tu": {
     "tong": 2560000,
     "toan_dien": 2048000,
     "ban_tra": 512000,
     "khong_bao_hiem": 2560000
    },
    "card": "Tai nạn không có thời gian chờ: mua Song An hôm qua thì hôm nay vẫn được trả"
   },
   "card": "Tai nạn không có thời gian chờ: mua Song An hôm qua thì hôm nay vẫn được trả",
   "events_extra": [
    {
     "id": "bong_dau_mo",
     "text": "Chiên bánh chưng cho giòn, chảo dầu bắn thẳng lên tay. Bỏng độ 2, băng gạc cả tuần",
     "type": "tai_nan",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 900000,
      "yte_trong_danh_muc": 700000,
      "yte_hop_le": 900000,
      "thuoc_tong": 400000,
      "thuoc_trong_danh_muc": 250000,
      "thuoc_hop_le": 400000
     },
     "statEffects": {
      "suc_khoe": -10,
      "cong_viec": -5
     },
     "waitMonths": 0,
     "card": "Bỏng trong lúc nấu ăn vẫn là tai nạn: Song An trả từ ngày đầu tiên"
    },
    {
     "id": "ngo_doc_nem_chua",
     "text": "Nem chua để qua đêm vẫn ăn vì tiếc. Cả đêm chạy giữa giường và toilet, sáng phải đi truyền dịch",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 800000,
      "yte_trong_danh_muc": 650000,
      "yte_hop_le": 800000,
      "thuoc_tong": 350000,
      "thuoc_trong_danh_muc": 200000,
      "thuoc_hop_le": 350000
     },
     "statEffects": {
      "suc_khoe": -10,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Ngộ độc là bệnh thông thường, cần 30 ngày chờ. Mua từ Tháng 0 thì tới Tháng 2 mới được trả"
    }
   ]
  },
  {
   "month": 2,
   "title": "Valentine cay xé lưỡi",
   "scene": {
    "chua_co_con": "Crush rủ đi ăn lẩu cay cấp 7. Bạn gật đầu cái rụp vì \"cay mấy cũng chơi\"",
    "da_co_con": "Gửi con cho ông bà, hai vợ chồng quay lại quán lẩu cay hồi mới hẹn hò. Ông chủ hỏi: \"Vẫn cấp 7 như xưa hả?\""
   },
   "choices": [
    {
     "label": "Ăn hết cả nồi",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10,
      "suc_khoe": -5
     },
     "anim": [
      "an_uong"
     ],
     "event": "dau_bung_cap",
     "event_text": "Ăn sạch nồi lẩu cấp 7. 2 giờ sáng bụng biểu tình dữ dội: viêm dạ dày cấp, truyền dịch, nằm viện 2 ngày"
    },
    {
     "label": "Ăn chậm, uống sữa đậu",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "anim": [
      "an_uong"
     ],
     "event": "di_ung_hai_san",
     "event_text": "Ăn chậm thưởng thức, gắp trúng con tôm trong nồi lẩu. 30 phút sau mặt sưng như bánh bao: dị ứng, cấp cứu tiêm thuốc"
    },
    {
     "label": "Chia đôi tiền bill",
     "pillar": "tien_bac",
     "effects": {
      "tien_bac": 10
     },
     "money": 500000,
     "anim": [
      "an_uong",
      "dem_tien"
     ],
     "event": "rach_cam_hoa_hong",
     "event_text": "Chia bill xong, ôm bó hoa chạy ra xe cho kịp, vấp bậc thềm nhà hàng. Rách cằm, khâu 6 mũi"
    }
   ],
   "event": {
    "id": "dau_bung_cap",
    "text": "2 giờ sáng, bụng biểu tình dữ dội. Cấp cứu, truyền dịch, nằm viện 2 ngày vì viêm dạ dày cấp",
    "type": "benh_thong_thuong",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": true,
    "severity": "vua",
    "costs": {
     "yte_tong": 1900000,
     "yte_trong_danh_muc": 1600000,
     "yte_hop_le": 1900000,
     "thuoc_tong": 600000,
     "thuoc_trong_danh_muc": 400000,
     "thuoc_hop_le": 600000
    },
    "statEffects": {
     "suc_khoe": -15,
     "cong_viec": -5
    },
    "waitMonths": 2,
    "preview_dung_tuyen": {
     "tong": 2500000,
     "bhyt": 1600000,
     "song_an": 760000,
     "ban_tra": 140000,
     "khong_song_an": 900000
    },
    "preview_trai_tuyen": {
     "tong": 2500000,
     "bhyt": 640000,
     "song_an": 529600,
     "ban_tra": 1330400,
     "khong_song_an": 1860000
    },
    "preview_benh_vien_tu": {
     "tong": 4000000,
     "toan_dien": 3200000,
     "ban_tra": 800000,
     "khong_bao_hiem": 4000000
    },
    "card": "Bệnh thông thường cần 30 ngày chờ. Mua từ Tháng 0 thì tới Tháng 2 là đã được trả"
   },
   "card": "Bệnh thông thường cần 30 ngày chờ. Mua từ Tháng 0 thì tới Tháng 2 là đã được trả",
   "events_extra": [
    {
     "id": "di_ung_hai_san",
     "text": "Buffet hải sản Valentine, 30 phút sau mặt sưng như bánh bao. Dị ứng, cấp cứu tiêm thuốc",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 1200000,
      "yte_trong_danh_muc": 1000000,
      "yte_hop_le": 1200000,
      "thuoc_tong": 300000,
      "thuoc_trong_danh_muc": 200000,
      "thuoc_hop_le": 300000
     },
     "statEffects": {
      "suc_khoe": -10,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Cấp cứu rồi về trong ngày vẫn được trả: bạn trả trước, Song An chuyển tiền sau 2 ngày"
    },
    {
     "id": "rach_cam_hoa_hong",
     "text": "Ôm bó hoa 99 bông chạy cho kịp giờ hẹn, vấp bậc thềm nhà hàng. Rách cằm, khâu 6 mũi",
     "type": "tai_nan",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 1000000,
      "yte_trong_danh_muc": 800000,
      "yte_hop_le": 1000000,
      "thuoc_tong": 200000,
      "thuoc_trong_danh_muc": 120000,
      "thuoc_hop_le": 200000
     },
     "statEffects": {
      "suc_khoe": -10,
      "gia_dinh": 5
     },
     "waitMonths": 0,
     "card": "Tai nạn ngoài đường hay trong nhà hàng đều được trả, miễn là đi viện công và đưa Thẻ BHYT"
    }
   ]
  },
  {
   "month": 3,
   "title": "8/3 gói quà xuyên đêm",
   "scene": {
    "chua_co_con": "Agency báo trễ, team Marketing phải tự gói 200 phần quà 8/3 trong một đêm",
    "da_co_con": "Agency báo trễ, team phải tự gói 200 phần quà 8/3. Bé ở nhà gọi video hỏi: \"Bao giờ mẹ/bố về?\""
   },
   "choices": [
    {
     "label": "Gói quà tới sáng",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 15,
      "suc_khoe": -5
     },
     "anim": [
      "goi_qua",
      "go_laptop"
     ],
     "night": true,
     "event": "dao_roc_giay"
    },
    {
     "label": "11 giờ về ngủ",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "anim": [
      "goi_qua"
     ],
     "event": "thoat_vi_dia_dem",
     "event_text": "Về ngủ lúc 11 giờ, nhưng đã ngồi gói 6 tiếng không đứng dậy. Sáng ra lưng cứng như khúc gỗ: thoát vị đĩa đệm"
    },
    {
     "label": "Mang quà về nhà gói",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "anim": [
      "goi_qua"
     ],
     "event": "viem_phe_quan",
     "event_text": "Mang quà về gói dưới quạt cả đêm, sáng ra mất tiếng, sốt 39 độ. Viêm phế quản, uống kháng sinh 7 ngày"
    }
   ],
   "event": {
    "id": "dao_roc_giay",
    "text": "3 giờ sáng, dao rọc giấy trượt tay. Khâu 4 mũi, quà vẫn đẹp",
    "type": "tai_nan",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": false,
    "severity": "nhe",
    "costs": {
     "yte_tong": 900000,
     "yte_trong_danh_muc": 700000,
     "yte_hop_le": 900000,
     "thuoc_tong": 250000,
     "thuoc_trong_danh_muc": 150000,
     "thuoc_hop_le": 250000
    },
    "statEffects": {
     "suc_khoe": -10,
     "cong_viec": -5
    },
    "waitMonths": 0,
    "preview_dung_tuyen": {
     "tong": 1150000,
     "bhyt": 680000,
     "song_an": 405000,
     "ban_tra": 65000,
     "khong_song_an": 470000
    },
    "preview_benh_vien_tu": {
     "tong": 1840000,
     "toan_dien": 1472000,
     "ban_tra": 368000,
     "khong_bao_hiem": 1840000
    },
    "card": "Song An trả cả tai nạn lúc đang làm việc, miễn là bạn đi bệnh viện công và đưa Thẻ BHYT"
   },
   "card": "Song An trả cả tai nạn lúc đang làm việc, miễn là bạn đi bệnh viện công và đưa Thẻ BHYT",
   "events_extra": [
    {
     "id": "viem_phe_quan",
     "text": "Thức 3 đêm liền gói quà, sáng ra mất tiếng, sốt 39 độ. Viêm phế quản, uống kháng sinh 7 ngày",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 600000,
      "yte_trong_danh_muc": 500000,
      "yte_hop_le": 600000,
      "thuoc_tong": 700000,
      "thuoc_trong_danh_muc": 350000,
      "thuoc_hop_le": 700000
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Tiền thuốc Song An trả 50% phần BHYT chưa trả, kể cả thuốc ngoài danh mục BHYT"
    },
    {
     "id": "thoat_vi_dia_dem",
     "text": "Ngồi gói quà 6 tiếng không đứng dậy, sáng ra lưng cứng như khúc gỗ. Chụp MRI: thoát vị đĩa đệm",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 3000000,
      "yte_trong_danh_muc": 2000000,
      "yte_hop_le": 3000000,
      "thuoc_tong": 500000,
      "thuoc_trong_danh_muc": 300000,
      "thuoc_hop_le": 500000
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Chụp MRI, xét nghiệm, chẩn đoán hình ảnh đều nằm trong phần chi phí y tế Song An trả 100%"
    }
   ]
  },
  {
   "month": 4,
   "title": "30/4 đi biển Vũng Tàu",
   "scene": {
    "chua_co_con": "Cả phòng đi biển Vũng Tàu. Ai cũng ép bạn ngồi đầu phao chuối \"cho video đẹp\"",
    "da_co_con": "Cả nhà đi biển Vũng Tàu cùng công ty. Bé đòi xem bạn ngồi đầu phao chuối, cả team cổ vũ \"cho video đẹp\""
   },
   "choices": [
    {
     "label": "Ngồi đầu phao chuối",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     },
     "anim": [
      "ngoi_phao"
     ],
     "event": "phao_chuoi"
    },
    {
     "label": "Đi lặn biển",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 5
     },
     "trap": "the_thao_mao_hiem",
     "anim": [
      "lan"
     ],
     "event": "phao_chuoi",
     "event_text": "Lặn bình dưỡng khí xuống quá nhanh, tai đau buốt, chảy máu mũi, phải vào viện"
    },
    {
     "label": "Xây lâu đài cát",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "anim": [
      "xay_cat"
     ],
     "event": "sua_dot",
     "event_text": "Xây lâu đài cát sát mép nước, sứa dạt vô bờ đốt kín bắp chân. Cả team phải dìu vào trạm y tế"
    }
   ],
   "event": {
    "id": "phao_chuoi",
    "text": "Phao lật, mặt bạn đập vào đầu đồng nghiệp. Rạn xương mũi, video thì viral",
    "type": "tai_nan",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": false,
    "severity": "vua",
    "costs": {
     "yte_tong": 3500000,
     "yte_trong_danh_muc": 2800000,
     "yte_hop_le": 3500000,
     "thuoc_tong": 600000,
     "thuoc_trong_danh_muc": 400000,
     "thuoc_hop_le": 600000
    },
    "statEffects": {
     "suc_khoe": -15,
     "cong_viec": -5
    },
    "waitMonths": 0,
    "preview_dung_tuyen": {
     "tong": 4100000,
     "bhyt": 2560000,
     "song_an": 1400000,
     "ban_tra": 140000,
     "khong_song_an": 1540000
    },
    "preview_benh_vien_tu": {
     "tong": 6560000,
     "toan_dien": 5248000,
     "ban_tra": 1312000,
     "khong_bao_hiem": 6560000
    },
    "card": "Thể thao mạo hiểm như lặn có bình dưỡng khí, leo núi có dây nằm trong danh sách loại trừ"
   },
   "trap_text": "Bạn bị thương lúc lặn có bình dưỡng khí. Đây là thể thao mạo hiểm, Song An không trả",
   "card": "Thể thao mạo hiểm như lặn có bình dưỡng khí, leo núi có dây nằm trong danh sách loại trừ",
   "events_extra": [
    {
     "id": "sua_dot",
     "text": "Bơi ra xa khoe body mới tập, bị sứa đốt kín bắp chân. Cả team phải dìu vào trạm y tế",
     "type": "tai_nan",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 700000,
      "yte_trong_danh_muc": 550000,
      "yte_hop_le": 700000,
      "thuoc_tong": 300000,
      "thuoc_trong_danh_muc": 200000,
      "thuoc_hop_le": 300000
     },
     "statEffects": {
      "suc_khoe": -10,
      "cong_viec": -5
     },
     "waitMonths": 0,
     "card": "Sứa đốt khi tắm biển là tai nạn thường, không phải thể thao mạo hiểm"
    },
    {
     "id": "ngo_doc_oc",
     "text": "Ốc hút ven biển ngon quá, tối đó cả team thay nhau vào toilet. Bạn nặng nhất, nằm viện 2 ngày",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": true,
     "costs": {
      "yte_tong": 2200000,
      "yte_trong_danh_muc": 1800000,
      "yte_hop_le": 2200000,
      "thuoc_tong": 600000,
      "thuoc_trong_danh_muc": 400000,
      "thuoc_hop_le": 600000
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Nằm viện thì Song An bảo lãnh, bạn không phải ứng trước tiền viện phí"
    }
   ]
  },
  {
   "month": 5,
   "title": "Sale 5.5",
   "scene": {
    "chua_co_con": "0 giờ, bạn chốt đơn kệ sách \"siêu rẻ\" và tự tin không cần đọc hướng dẫn lắp",
    "da_co_con": "0 giờ, bạn chốt đơn kệ đồ chơi cho bé, tự tin lắp trong 15 phút không cần đọc hướng dẫn"
   },
   "choices": [
    {
     "label": "Lắp liền cho nóng",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 5
     },
     "anim": [
      "lap_ke"
     ],
     "event": "ke_do"
    },
    {
     "label": "Bỏ tiền sale vô heo đất",
     "pillar": "tien_bac",
     "effects": {
      "tien_bac": 10
     },
     "money": 700000,
     "anim": [
      "dem_tien",
      "lap_ke"
     ],
     "event": "viem_ket_mac",
     "event_text": "Canh sale 3 đêm liền để có tiền bỏ heo, mắt đỏ như thỏ. Viêm kết mạc, nhỏ thuốc 1 tuần"
    },
    {
     "label": "Rủ đồng nghiệp lắp cùng",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     },
     "money": -100000,
     "anim": [
      "lap_ke"
     ],
     "event": "dut_gan_ngon_cai",
     "event_text": "Cả đám mở 15 hộp hàng bằng chìa khóa xe, tới hộp cuối bạn xé bằng tay. Đứt gân ngón cái, phải tiểu phẫu"
    }
   ],
   "event": {
    "id": "ke_do",
    "text": "Vừa lắp xong, kệ đổ đúng lúc bạn quay lưng. Nứt xương ngón chân",
    "type": "tai_nan",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": false,
    "severity": "vua",
    "costs": {
     "yte_tong": 2400000,
     "yte_trong_danh_muc": 2000000,
     "yte_hop_le": 2400000,
     "thuoc_tong": 400000,
     "thuoc_trong_danh_muc": 300000,
     "thuoc_hop_le": 400000
    },
    "statEffects": {
     "suc_khoe": -15,
     "cong_viec": -5
    },
    "waitMonths": 0,
    "preview_dung_tuyen": {
     "tong": 2800000,
     "bhyt": 1840000,
     "song_an": 880000,
     "ban_tra": 80000,
     "khong_song_an": 960000
    },
    "preview_benh_vien_tu": {
     "tong": 4480000,
     "toan_dien": 3584000,
     "ban_tra": 896000,
     "khong_bao_hiem": 4480000
    },
    "card": "Có Song An thì tiền tiết kiệm nhờ sale vẫn còn nguyên, không phải nhường cho viện phí"
   },
   "card": "Có Song An thì tiền tiết kiệm nhờ sale vẫn còn nguyên, không phải nhường cho viện phí",
   "events_extra": [
    {
     "id": "viem_ket_mac",
     "text": "Canh sale 3 đêm liền, mắt đỏ như thỏ. Viêm kết mạc, nhỏ thuốc 1 tuần",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 400000,
      "yte_trong_danh_muc": 350000,
      "yte_hop_le": 400000,
      "thuoc_tong": 350000,
      "thuoc_trong_danh_muc": 150000,
      "thuoc_hop_le": 350000
     },
     "statEffects": {
      "suc_khoe": -10,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Khám ngoại trú dưới 379.500đ thì BHYT trả 100%. Hóa đơn nhỏ thì Song An lo phần thuốc"
    },
    {
     "id": "dut_gan_ngon_cai",
     "text": "Mở 14 hộp hàng bằng chìa khóa xe, hộp thứ 15 thì bằng tay. Đứt gân ngón cái, phải tiểu phẫu",
     "type": "tai_nan",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 3000000,
      "yte_trong_danh_muc": 2400000,
      "yte_hop_le": 3000000,
      "thuoc_tong": 500000,
      "thuoc_trong_danh_muc": 300000,
      "thuoc_hop_le": 500000
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": -5
     },
     "waitMonths": 0,
     "card": "Tiểu phẫu ngoại trú vẫn được trả, không cần phải nằm viện"
    }
   ]
  },
  {
   "month": 6,
   "title": "1/6 và đầu mùa mưa",
   "scene": {
    "chua_co_con": "Đường ngập tới đầu gối, bạn quyết lội vì \"hôm nay họp với sếp lớn\"",
    "da_co_con": "1/6, bé đòi đi khu vui chơi vì \"bạn cùng lớp đi rồi\""
   },
   "choices": [
    {
     "label": "Lội nước đi làm",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     },
     "anim": [
      "loi_nuoc"
     ],
     "event": "dam_vat_nhon",
     "event_text": "Lội nước tới công ty, dưới nước có miếng tôn. Đứt chân, khâu 5 mũi và tiêm uốn ván"
    },
    {
     "label": "Đặt xe, đi trễ chút",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "money": -150000,
     "anim": [
      "dien_thoai"
     ],
     "event": "sup_o_ga",
     "event_text": "Xe chạy vô đoạn ngập, sụp ổ gà không thấy đáy, bạn văng xuống. Trầy nửa người, rách khuỷu tay khâu 7 mũi"
    },
    {
     "label": "Xin họp online ở nhà",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "anim": [
      "go_laptop"
     ],
     "event": "viem_phoi_nhe",
     "event_text": "Ở nhà họp online, nước tràn vô nhà, bạn lội dọn đồ cả buổi. Tối sốt cao, ho không ngừng: viêm phổi, nằm viện 3 ngày"
    }
   ],
   "choices_da_co_con": [
    {
     "label": "Dẫn bé đi chơi luôn",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 15
     },
     "event": "be_nga_cau_truot",
     "event_text": "Dẫn bé đi khu vui chơi, bé ngã cầu trượt gãy tay phải bó bột. Bạn xin nghỉ đưa bé đi tái khám"
    },
    {
     "label": "Hứa cuối tuần đi",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10,
      "gia_dinh": -5
     },
     "event": "be_tay_chan_mieng",
     "event_text": "Bé ở nhà chờ cuối tuần mà vẫn lây tay chân miệng từ lớp, sốt cao 3 ngày phải nằm viện. Bạn xin nghỉ cả tuần"
    },
    {
     "label": "Cả nhà đi bộ công viên",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "event": "be_hoc_xuong_ca",
     "event_text": "Đi bộ công viên về, cả nhà ăn cá kho, bé ăn vội hóc xương cá. Nội soi gắp ra trong 10 phút"
    }
   ],
   "event": {
    "id": "dam_vat_nhon",
    "text": "Dưới nước có miếng tôn. Đứt chân, khâu 5 mũi và tiêm uốn ván",
    "type": "tai_nan",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": false,
    "severity": "nhe",
    "costs": {
     "yte_tong": 1200000,
     "yte_trong_danh_muc": 900000,
     "yte_hop_le": 1200000,
     "thuoc_tong": 500000,
     "thuoc_trong_danh_muc": 300000,
     "thuoc_hop_le": 500000
    },
    "statEffects": {
     "suc_khoe": -10,
     "cong_viec": -5
    },
    "waitMonths": 0,
    "preview_dung_tuyen": {
     "tong": 1700000,
     "bhyt": 960000,
     "song_an": 610000,
     "ban_tra": 130000,
     "khong_song_an": 740000
    },
    "preview_benh_vien_tu": {
     "tong": 2720000,
     "toan_dien": 2176000,
     "ban_tra": 544000,
     "khong_bao_hiem": 2720000
    },
    "card": "Bé dưới 6 tuổi được BHYT trả 100% phần trong danh mục. Song An dành cho người từ 18 tuổi, để giữ ví khi chính bố mẹ ốm"
   },
   "event_da_co_con": {
    "id": "be_nga_cau_truot",
    "text": "Bé ngã cầu trượt, gãy tay phải bó bột. Bạn xin nghỉ đưa bé đi tái khám",
    "type": "tai_nan",
    "benefit": null,
    "patient": "child",
    "inpatient": false,
    "severity": "vua",
    "costs": {
     "yte_tong": 4000000,
     "yte_trong_danh_muc": 3200000,
     "yte_hop_le": 0,
     "thuoc_tong": 600000,
     "thuoc_trong_danh_muc": 400000,
     "thuoc_hop_le": 0
    },
    "statEffects": {
     "cong_viec": -5
    },
    "waitMonths": 0,
    "preview_dung_tuyen": {
     "tong": 4600000,
     "bhyt": 3600000,
     "song_an": 0,
     "ban_tra": 1000000,
     "khong_song_an": 1000000
    },
    "preview_benh_vien_tu": {
     "tong": 7360000,
     "toan_dien": 5888000,
     "ban_tra": 1472000,
     "khong_bao_hiem": 7360000
    },
    "card": "Bé dưới 6 tuổi được BHYT trả 100% phần trong danh mục. Song An dành cho người từ 18 tuổi, để giữ ví khi chính bố mẹ ốm"
   },
   "card": "Bé dưới 6 tuổi được BHYT trả 100% phần trong danh mục. Song An dành cho người từ 18 tuổi, để giữ ví khi chính bố mẹ ốm",
   "events_da_co_con_extra": [
    {
     "id": "be_tay_chan_mieng",
     "text": "Bé bị tay chân miệng, sốt cao 3 ngày, phải nằm viện theo dõi. Bạn xin nghỉ cả tuần",
     "type": "benh_thong_thuong",
     "benefit": null,
     "patient": "child",
     "inpatient": true,
     "costs": {
      "yte_tong": 3500000,
      "yte_trong_danh_muc": 2800000,
      "yte_hop_le": 0,
      "thuoc_tong": 800000,
      "thuoc_trong_danh_muc": 500000,
      "thuoc_hop_le": 0
     },
     "statEffects": {
      "cong_viec": -10
     },
     "waitMonths": 2,
     "card": "Bé dưới 6 tuổi được BHYT trả 100% phần trong danh mục. Phần ngoài danh mục thì gia đình tự lo"
    },
    {
     "id": "be_hoc_xuong_ca",
     "text": "Bé ăn vội, hóc xương cá. Nội soi gắp ra trong 10 phút, cả nhà hết hồn",
     "type": "tai_nan",
     "benefit": null,
     "patient": "child",
     "inpatient": false,
     "costs": {
      "yte_tong": 1800000,
      "yte_trong_danh_muc": 1400000,
      "yte_hop_le": 0,
      "thuoc_tong": 200000,
      "thuoc_trong_danh_muc": 150000,
      "thuoc_hop_le": 0
     },
     "statEffects": {
      "cong_viec": -5
     },
     "waitMonths": 0,
     "card": "Song An nhận người từ 18 tuổi. Muốn giữ ví khi con ốm thì giữ sức khỏe và quỹ dự phòng cho bố mẹ"
    }
   ],
   "events_extra": [
    {
     "id": "viem_phoi_nhe",
     "text": "Dầm mưa về nhà, tối sốt cao, ho không ngừng. Viêm phổi, nằm viện 3 ngày",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": true,
     "costs": {
      "yte_tong": 4500000,
      "yte_trong_danh_muc": 3600000,
      "yte_hop_le": 4200000,
      "thuoc_tong": 1200000,
      "thuoc_trong_danh_muc": 800000,
      "thuoc_hop_le": 1200000
     },
     "statEffects": {
      "suc_khoe": -20,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Mùa mưa là mùa viêm phổi, sốt xuất huyết. Mua Song An trước mùa mưa 30 ngày là vừa đẹp"
    },
    {
     "id": "sup_o_ga",
     "text": "Đường ngập, xe sụp ổ gà không thấy đáy. Trầy nửa người, rách khuỷu tay khâu 7 mũi",
     "type": "tai_nan",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 1500000,
      "yte_trong_danh_muc": 1200000,
      "yte_hop_le": 1500000,
      "thuoc_tong": 400000,
      "thuoc_trong_danh_muc": 250000,
      "thuoc_hop_le": 400000
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": -5
     },
     "waitMonths": 0,
     "card": "Tai nạn giao thông vẫn được trả nếu bạn không vi phạm luật: đội mũ bảo hiểm, có bằng lái"
    }
   ]
  },
  {
   "month": 7,
   "title": "Cao điểm mùa mưa",
   "scene": {
    "chua_co_con": "Cả văn phòng bôi kem chống muỗi, riêng bạn chê \"mùi nồng quá\"",
    "da_co_con": "Cả nhà bôi kem chống muỗi, riêng bạn chê \"dính tay\" rồi ôm bé ngủ"
   },
   "choices": [
    {
     "label": "Kệ muỗi",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     },
     "anim": [
      "go_laptop"
     ],
     "night": true,
     "event": "sot_xuat_huyet"
    },
    {
     "label": "Gọi mẹ lên ở cùng",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "anim": [
      "dien_thoai"
     ],
     "event": "viem_ruot_thua",
     "event_text": "Đang ăn cơm mẹ nấu thì đau quặn bụng phải, mẹ đưa đi viện liền. Viêm ruột thừa, mổ nội soi cấp cứu"
    },
    {
     "label": "Mua mùng, dọn nhà",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "money": -200000,
     "anim": [
      "quet_nha"
     ],
     "event": "truot_cau_thang",
     "event_text": "Lau nhà xong sàn còn ướt, bạn trượt chân té cầu thang. Rạn xương cổ tay, bó bột, nằm viện 2 ngày"
    }
   ],
   "event": {
    "id": "sot_xuat_huyet",
    "text": "Muỗi chọn đúng bạn. Sốt xuất huyết, nhập viện 5 ngày",
    "type": "benh_thong_thuong",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": true,
    "severity": "nang",
    "costs": {
     "yte_tong": 6500000,
     "yte_trong_danh_muc": 5000000,
     "yte_hop_le": 6000000,
     "thuoc_tong": 1500000,
     "thuoc_trong_danh_muc": 1000000,
     "thuoc_hop_le": 1500000
    },
    "statEffects": {
     "suc_khoe": -25,
     "cong_viec": -10
    },
    "waitMonths": 2,
    "preview_dung_tuyen": {
     "tong": 8000000,
     "bhyt": 4800000,
     "song_an": 2350000,
     "ban_tra": 850000,
     "khong_song_an": 3200000
    },
    "preview_trai_tuyen": {
     "tong": 8000000,
     "bhyt": 1920000,
     "song_an": 1596000,
     "ban_tra": 4484000,
     "khong_song_an": 6080000
    },
    "preview_benh_vien_tu": {
     "tong": 12800000,
     "toan_dien": 10240000,
     "ban_tra": 2560000,
     "khong_bao_hiem": 12800000
    },
    "card": "Nằm viện thì Song An bảo lãnh viện phí, bạn không phải ứng tiền trước"
   },
   "card": "Nằm viện thì Song An bảo lãnh viện phí, bạn không phải ứng tiền trước",
   "events_extra": [
    {
     "id": "viem_ruot_thua",
     "text": "Đau quặn bụng phải giữa buổi họp. Viêm ruột thừa, mổ nội soi cấp cứu",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": true,
     "costs": {
      "yte_tong": 9000000,
      "yte_trong_danh_muc": 6500000,
      "yte_hop_le": 8500000,
      "thuoc_tong": 1500000,
      "thuoc_trong_danh_muc": 1000000,
      "thuoc_hop_le": 1500000
     },
     "statEffects": {
      "suc_khoe": -25,
      "cong_viec": -10
     },
     "waitMonths": 2,
     "card": "Mổ cấp cứu ở bệnh viện công: Song An bảo lãnh, bạn chỉ trả phần còn lại lúc xuất viện"
    },
    {
     "id": "truot_cau_thang",
     "text": "Cầu thang công ty ướt mưa, bạn trượt liền 5 bậc. Rạn xương cổ tay, bó bột, nằm viện 2 ngày",
     "type": "tai_nan",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": true,
     "costs": {
      "yte_tong": 5500000,
      "yte_trong_danh_muc": 4500000,
      "yte_hop_le": 5500000,
      "thuoc_tong": 800000,
      "thuoc_trong_danh_muc": 500000,
      "thuoc_hop_le": 800000
     },
     "statEffects": {
      "suc_khoe": -20,
      "cong_viec": -10
     },
     "waitMonths": 0,
     "card": "Tai nạn ở nơi làm việc cũng được trả như tai nạn ở nhà"
    }
   ]
  },
  {
   "month": 8,
   "title": "Vu Lan về quê",
   "scene": {
    "chua_co_con": "Về quê mùa Vu Lan, ba khoe: \"Dạo này hay đau bụng mà ba chịu được\"",
    "da_co_con": "Dẫn bé về thăm ông bà. Ông khoe: \"Dạo này hay đau bụng mà ông chịu được\""
   },
   "choices": [
    {
     "label": "Chở ba đi khám",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 15
     },
     "anim": [
      "chay_xe"
     ],
     "event": "ba_mo_soi_mat",
     "event_text": "Chở ba đi khám, bác sĩ nói ba phải mổ sỏi mật. Bạn góp một nửa phần viện phí ba phải tự trả"
    },
    {
     "label": "Mua quà cho ba má",
     "pillar": "tien_bac",
     "effects": {
      "gia_dinh": 10
     },
     "money": -1000000,
     "anim": [
      "tang_qua"
     ],
     "event": "ba_te_cay_buoi"
    },
    {
     "label": "Ở quê thêm 2 ngày",
     "pillar": "cong_viec",
     "effects": {
      "gia_dinh": 10,
      "cong_viec": -5
     },
     "anim": [
      "om_ba_ma"
     ],
     "event": "ba_viem_phoi",
     "event_text": "Ở quê thêm mới thấy ba ho cả tháng không chịu đi khám. Tới khi khó thở mới chịu nhập viện: viêm phổi, nằm 7 ngày"
    }
   ],
   "event": {
    "id": "ba_mo_soi_mat",
    "text": "Ba phải mổ sỏi mật. Bạn góp một nửa phần viện phí mà ba phải tự trả",
    "type": "benh_co_san_hoac_thong_thuong",
    "benefit": "thong_thuong_tai_nan",
    "patient": "parent",
    "inpatient": true,
    "severity": "vua",
    "share": 0.5,
    "costs": {
     "yte_tong": 25000000,
     "yte_trong_danh_muc": 18000000,
     "yte_hop_le": 23000000,
     "thuoc_tong": 5000000,
     "thuoc_trong_danh_muc": 3000000,
     "thuoc_hop_le": 5000000
    },
    "statEffects": {
     "cong_viec": -5,
     "gia_dinh": -5
    },
    "waitMonths": 2,
    "preview_dung_tuyen": {
     "tong": 30000000,
     "bhyt": 16800000,
     "song_an": 9900000,
     "ban_tra": 3300000,
     "khong_song_an": 13200000
    },
    "preview_trai_tuyen": {
     "tong": 30000000,
     "bhyt": 6720000,
     "song_an": 5704000,
     "ban_tra": 17576000,
     "khong_song_an": 23280000
    },
    "preview_benh_vien_tu": {
     "tong": 48000000,
     "toan_dien": 38400000,
     "ban_tra": 9600000,
     "khong_bao_hiem": 48000000
    },
    "card": "Mua cho bố mẹ lúc bố mẹ còn khỏe. Song An chỉ nhận tham gia mới tới 60 tuổi"
   },
   "rule": "Song An chỉ trả nếu đã mua cho ba ít nhất 2 tháng trước (trước khi có triệu chứng). Mua tháng này thì là bệnh có sẵn, không trả",
   "card": "Mua cho bố mẹ lúc bố mẹ còn khỏe. Song An chỉ nhận tham gia mới tới 60 tuổi",
   "events_extra": [
    {
     "id": "ba_te_cay_buoi",
     "text": "Ba trèo cây hái bưởi cúng rằm, té gãy cổ tay. Mổ đặt nẹp, nằm viện 3 ngày",
     "type": "tai_nan",
     "benefit": "thong_thuong_tai_nan",
     "patient": "parent",
     "inpatient": true,
     "costs": {
      "yte_tong": 18000000,
      "yte_trong_danh_muc": 13000000,
      "yte_hop_le": 17000000,
      "thuoc_tong": 3000000,
      "thuoc_trong_danh_muc": 2000000,
      "thuoc_hop_le": 3000000
     },
     "statEffects": {
      "cong_viec": -5,
      "gia_dinh": -5
     },
     "waitMonths": 0,
     "card": "Tai nạn không có thời gian chờ: mua cho ba hôm trước thì hôm sau té vẫn được trả",
     "share": 0.5
    },
    {
     "id": "ba_viem_phoi",
     "text": "Ba ho cả tháng không chịu đi khám, tới khi khó thở mới chịu nhập viện. Viêm phổi, nằm 7 ngày",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "parent",
     "inpatient": true,
     "costs": {
      "yte_tong": 15000000,
      "yte_trong_danh_muc": 11000000,
      "yte_hop_le": 14000000,
      "thuoc_tong": 5000000,
      "thuoc_trong_danh_muc": 3000000,
      "thuoc_hop_le": 5000000
     },
     "statEffects": {
      "cong_viec": -5,
      "gia_dinh": -5
     },
     "waitMonths": 2,
     "card": "Bố mẹ trên 50 tuổi phí cao hơn, nhưng một lần nằm viện đã đủ trả phí cả năm",
     "share": 0.5
    }
   ]
  },
  {
   "month": 9,
   "title": "Trung thu và cao điểm campaign",
   "scene": {
    "chua_co_con": "Client đổi brief lần thứ 7 lúc 11 giờ đêm, deadline vẫn 9 giờ sáng",
    "da_co_con": "Client đổi brief lần thứ 7 lúc 11 giờ đêm, bé thì đòi làm lồng đèn cùng"
   },
   "choices": [
    {
     "label": "Thức trắng làm cho kịp",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 15
     },
     "trap": "vuot_den_do",
     "anim": [
      "go_laptop",
      "chay_xe"
     ],
     "night": true,
     "event": "nga_xe",
     "event_text": "Thức trắng làm xong, sáng lờ đờ phóng xe vượt đèn đỏ cho kịp họp, ngã xe trước cổng công ty. Gãy xương đòn, nằm viện 3 ngày"
    },
    {
     "label": "Ngủ đủ, đi xe công nghệ",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "money": -120000,
     "anim": [
      "ngu"
     ],
     "event": "kiet_suc_ngat",
     "event_text": "Ngủ đủ rồi nhưng ôm 3 campaign cùng lúc, bạn ngất ngay trong phòng họp. Rối loạn điện giải, truyền dịch, nằm viện 2 ngày"
    },
    {
     "label": "Làm lồng đèn với bé",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "anim": [
      "long_den",
      "go_laptop"
     ],
     "event": "roi_loan_giac_ngu",
     "event_text": "Làm lồng đèn xong mới ngồi làm brief tới sáng. Ba tuần ngủ 3 tiếng mỗi đêm, tim đập nhanh: rối loạn giấc ngủ do stress"
    }
   ],
   "event": {
    "id": "nga_xe",
    "text": "Sáng lờ đờ, bạn ngã xe ngay trước cổng công ty. Gãy xương đòn, nằm viện 3 ngày",
    "type": "tai_nan",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": true,
    "severity": "nang",
    "costs": {
     "yte_tong": 8000000,
     "yte_trong_danh_muc": 6500000,
     "yte_hop_le": 8000000,
     "thuoc_tong": 1200000,
     "thuoc_trong_danh_muc": 800000,
     "thuoc_hop_le": 1200000
    },
    "statEffects": {
     "suc_khoe": -25,
     "cong_viec": -10
    },
    "waitMonths": 0,
    "preview_dung_tuyen": {
     "tong": 9200000,
     "bhyt": 5840000,
     "song_an": 3080000,
     "ban_tra": 280000,
     "khong_song_an": 3360000
    },
    "preview_trai_tuyen": {
     "tong": 9200000,
     "bhyt": 2336000,
     "song_an": 1956800,
     "ban_tra": 4907200,
     "khong_song_an": 6864000
    },
    "preview_benh_vien_tu": {
     "tong": 14720000,
     "toan_dien": 11776000,
     "ban_tra": 2944000,
     "khong_bao_hiem": 14720000
    },
    "card": "Vượt đèn đỏ, không đội mũ bảo hiểm, không có bằng lái là những bẫy làm mất quyền lợi tai nạn"
   },
   "trap_text": "Camera ghi lại bạn vượt đèn đỏ. Vi phạm luật giao thông nên Song An không trả",
   "card": "Vượt đèn đỏ, không đội mũ bảo hiểm, không có bằng lái là những bẫy làm mất quyền lợi tai nạn",
   "events_extra": [
    {
     "id": "kiet_suc_ngat",
     "text": "Chạy 3 campaign cùng lúc, bạn ngất ngay trong phòng họp. Rối loạn điện giải, truyền dịch, nằm viện 2 ngày",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": true,
     "costs": {
      "yte_tong": 3200000,
      "yte_trong_danh_muc": 2600000,
      "yte_hop_le": 3000000,
      "thuoc_tong": 900000,
      "thuoc_trong_danh_muc": 600000,
      "thuoc_hop_le": 900000
     },
     "statEffects": {
      "suc_khoe": -20,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Song An trả bệnh vì làm việc quá sức như mọi bệnh thông thường khác, nếu đã qua 30 ngày chờ"
    },
    {
     "id": "roi_loan_giac_ngu",
     "text": "Ba tuần ngủ 3 tiếng mỗi đêm, tim đập nhanh, đầu đau như búa bổ. Bác sĩ kết luận: rối loạn giấc ngủ do stress",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 1500000,
      "yte_trong_danh_muc": 1000000,
      "yte_hop_le": 0,
      "thuoc_tong": 800000,
      "thuoc_trong_danh_muc": 300000,
      "thuoc_hop_le": 0
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Stress, mất ngủ nằm trong danh sách loại trừ của Song An. Ngủ đủ giấc là gói bảo hiểm rẻ nhất",
     "excluded": "stress_mat_ngu"
    }
   ]
  },
  {
   "month": 10,
   "title": "20/10 flashmob",
   "scene": {
    "chua_co_con": "Team nam tập flashmob tặng chị em, bạn bị xếp đứng giữa vì \"nhảy đều nhất\"",
    "da_co_con": "Team tập flashmob 20/10, bạn đứng giữa. Bé ở nhà tập theo để cổ vũ"
   },
   "choices": [
    {
     "label": "Tập 3 đêm liền",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 15
     },
     "anim": [
      "nhay"
     ],
     "night": true,
     "event": "rach_co_dui",
     "event_text": "Tập 3 đêm liền, tới buổi diễn thì đùi kêu \"tách\". Rách cơ đùi, chụp MRI và vật lý trị liệu"
    },
    {
     "label": "Khởi động kỹ rồi diễn",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "anim": [
      "khoi_dong",
      "nhay"
     ],
     "event": "trac_mat_ca",
     "event_text": "Khởi động kỹ rồi mà xoay vòng quá nhiệt, vẫn trặc mắt cá ngay trên sân khấu"
    },
    {
     "label": "Rủ cả nhà đi xem",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "anim": [
      "nhay"
     ],
     "event": "say_nang_mascot",
     "event_text": "Cả nhà đang quay video thì bạn, trong bộ đồ mascot giữa trưa, say nắng ngất xỉu. Cấp cứu, truyền dịch"
    }
   ],
   "event": {
    "id": "trac_mat_ca",
    "text": "Xoay vòng quá nhiệt, trặc mắt cá ngay trên sân khấu. Video vẫn viral nội bộ",
    "type": "tai_nan",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": false,
    "severity": "nhe",
    "costs": {
     "yte_tong": 1100000,
     "yte_trong_danh_muc": 900000,
     "yte_hop_le": 1100000,
     "thuoc_tong": 300000,
     "thuoc_trong_danh_muc": 200000,
     "thuoc_hop_le": 300000
    },
    "statEffects": {
     "suc_khoe": -10,
     "cong_viec": 5
    },
    "waitMonths": 0,
    "preview_dung_tuyen": {
     "tong": 1400000,
     "bhyt": 880000,
     "song_an": 450000,
     "ban_tra": 70000,
     "khong_song_an": 520000
    },
    "preview_benh_vien_tu": {
     "tong": 2240000,
     "toan_dien": 1792000,
     "ban_tra": 448000,
     "khong_bao_hiem": 2240000
    },
    "card": "Song An không giới hạn số lần đi viện trong năm, chỉ cần còn hạn mức"
   },
   "card": "Song An không giới hạn số lần đi viện trong năm, chỉ cần còn hạn mức",
   "events_extra": [
    {
     "id": "rach_co_dui",
     "text": "Tập flashmob 2 tuần liền, tới buổi diễn thì đùi kêu \"tách\". Rách cơ đùi, chụp MRI và vật lý trị liệu",
     "type": "tai_nan",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 3200000,
      "yte_trong_danh_muc": 2400000,
      "yte_hop_le": 3200000,
      "thuoc_tong": 400000,
      "thuoc_trong_danh_muc": 250000,
      "thuoc_hop_le": 400000
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": 5
     },
     "waitMonths": 0,
     "card": "Vật lý trị liệu sau tai nạn nằm trong chi phí điều trị Song An trả"
    },
    {
     "id": "say_nang_mascot",
     "text": "Mặc đồ mascot hoa hồng nhảy giữa trưa, bạn say nắng ngất xỉu. Cấp cứu, truyền dịch",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 1300000,
      "yte_trong_danh_muc": 1100000,
      "yte_hop_le": 1300000,
      "thuoc_tong": 300000,
      "thuoc_trong_danh_muc": 200000,
      "thuoc_hop_le": 300000
     },
     "statEffects": {
      "suc_khoe": -10,
      "cong_viec": 5
     },
     "waitMonths": 2,
     "card": "Mỗi lần đi viện đều được trả, không giới hạn số lần, chỉ cần còn hạn mức"
    }
   ]
  },
  {
   "month": 11,
   "title": "Team building cuối năm",
   "scene": {
    "chua_co_con": "Công ty tổ chức leo núi, sếp hứa ai lên đỉnh trước được thưởng nóng",
    "da_co_con": "Công ty tổ chức leo núi cho cả gia đình nhân viên, sếp hứa thưởng nóng cho nhà lên đỉnh trước"
   },
   "choices": [
    {
     "label": "Chạy hết sức giành thưởng",
     "pillar": "tien_bac",
     "effects": {
      "tien_bac": 10
     },
     "money": 1000000,
     "anim": [
      "chay_thi"
     ],
     "event": "trac_co_chan"
    },
    {
     "label": "Đi chậm, chụp ảnh",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     },
     "anim": [
      "chup_anh"
     ],
     "event": "ong_dot",
     "event_text": "Đi chậm chụp ảnh, đụng trúng tổ ong trên cây check-in. 7 vết đốt, sưng mặt, cấp cứu chống sốc"
    },
    {
     "label": "Đi cùng người nhà",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "anim": [
      "di_bo"
     ],
     "event": "soi_than",
     "event_text": "Lo chăm người nhà cả chuyến, bạn uống chưa tới 1 lít nước. Chiều về đau quặn hông: sỏi thận, phải tán sỏi"
    }
   ],
   "event": {
    "id": "trac_co_chan",
    "text": "Chạy xuống dốc để check-in, trặc khớp cổ chân, bó bột 2 tuần",
    "type": "tai_nan",
    "benefit": "thong_thuong_tai_nan",
    "patient": "self",
    "inpatient": false,
    "severity": "vua",
    "costs": {
     "yte_tong": 1800000,
     "yte_trong_danh_muc": 1500000,
     "yte_hop_le": 1800000,
     "thuoc_tong": 400000,
     "thuoc_trong_danh_muc": 300000,
     "thuoc_hop_le": 400000
    },
    "statEffects": {
     "suc_khoe": -15,
     "cong_viec": -5
    },
    "waitMonths": 0,
    "preview_dung_tuyen": {
     "tong": 2200000,
     "bhyt": 1440000,
     "song_an": 680000,
     "ban_tra": 80000,
     "khong_song_an": 760000
    },
    "preview_benh_vien_tu": {
     "tong": 3520000,
     "toan_dien": 2816000,
     "ban_tra": 704000,
     "khong_bao_hiem": 3520000
    },
    "card": "Leo núi do công ty tổ chức không tính là thể thao mạo hiểm. Tự đi leo núi có dây thì không được trả"
   },
   "card": "Leo núi do công ty tổ chức không tính là thể thao mạo hiểm. Tự đi leo núi có dây thì không được trả",
   "events_extra": [
    {
     "id": "ong_dot",
     "text": "Tổ ong trên cây check-in không thích bị chụp. 7 vết đốt, sưng mặt, cấp cứu chống sốc",
     "type": "tai_nan",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 1600000,
      "yte_trong_danh_muc": 1300000,
      "yte_hop_le": 1600000,
      "thuoc_tong": 400000,
      "thuoc_trong_danh_muc": 250000,
      "thuoc_hop_le": 400000
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": -5
     },
     "waitMonths": 0,
     "card": "Côn trùng đốt khi đi chơi là tai nạn, được trả từ ngày đầu"
    },
    {
     "id": "soi_than",
     "text": "Cả chuyến đi uống chưa tới 1 lít nước. Chiều về đau quặn hông: sỏi thận, phải tán sỏi",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": false,
     "costs": {
      "yte_tong": 6000000,
      "yte_trong_danh_muc": 4500000,
      "yte_hop_le": 5500000,
      "thuoc_tong": 800000,
      "thuoc_trong_danh_muc": 500000,
      "thuoc_hop_le": 800000
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Tán sỏi ngoại trú vẫn được trả. Uống đủ 2 lít nước thì khỏi cần tán"
    }
   ]
  },
  {
   "month": 12,
   "title": "Khám sức khỏe cuối năm",
   "scene": {
    "chua_co_con": "Công ty đưa cả phòng đi khám tổng quát. Bạn định trốn nhưng bị chị HR \"bắt tận tay\"",
    "da_co_con": "Công ty đưa cả phòng đi khám tổng quát. Bạn định trốn để đón bé nhưng bị chị HR \"bắt tận tay\""
   },
   "choices": [
    {
     "label": "Khám đủ các mục",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "anim": [
      "kham"
     ],
     "event": "ung_thu_tuyen_giap"
    },
    {
     "label": "Khám nhanh rồi về làm",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     },
     "anim": [
      "kham"
     ],
     "event": "soi_tui_mat",
     "event_text": "Khám nhanh, chỉ kịp siêu âm bụng thì thấy sỏi túi mật to 2cm. Bác sĩ khuyên mổ nội soi luôn cho yên tâm đón Tết"
    },
    {
     "label": "Rủ ba má khám cùng",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "money": -800000,
     "anim": [
      "kham"
     ],
     "event": "ung_thu_dai_trang_som",
     "event_text": "Đi cùng ba má nên bạn làm luôn nội soi. Thấy polyp, sinh thiết ra ung thư đại tràng giai đoạn rất sớm, mổ nội soi là xong"
    }
   ],
   "event": {
    "id": "ung_thu_tuyen_giap",
    "text": "Siêu âm phát hiện u tuyến giáp, sinh thiết ra ung thư giai đoạn sớm. Bác sĩ nói phát hiện sớm nên tiên lượng tốt",
    "type": "hiem_ngheo",
    "benefit": "hiem_ngheo",
    "patient": "self",
    "inpatient": true,
    "severity": "nang",
    "tone": "am_ap",
    "costs": {
     "yte_tong": 60000000,
     "yte_trong_danh_muc": 35000000,
     "yte_hop_le": 55000000,
     "thuoc_tong": 40000000,
     "thuoc_trong_danh_muc": 22000000,
     "thuoc_hop_le": 40000000
    },
    "statEffects": {
     "suc_khoe": -25,
     "cong_viec": -10
    },
    "waitMonths": 4,
    "preview_dung_tuyen": {
     "tong": 100000000,
     "bhyt": 45600000,
     "song_an": 38200000,
     "ban_tra": 16200000,
     "khong_song_an": 54400000
    },
    "preview_trai_tuyen": {
     "tong": 100000000,
     "bhyt": 18240000,
     "song_an": 16112000,
     "ban_tra": 65648000,
     "khong_song_an": 81760000
    },
    "preview_benh_vien_tu": {
     "tong": 160000000,
     "toan_dien": 128000000,
     "ban_tra": 32000000,
     "khong_bao_hiem": 160000000
    },
    "card": "Bệnh hiểm nghèo cần 90 ngày chờ: phải mua chậm nhất Tháng 8 thì Tháng 12 mới được trả. Gói 1 có hạn mức 200 triệu cho 160 bệnh hiểm nghèo"
   },
   "card": "Bệnh hiểm nghèo cần 90 ngày chờ: phải mua chậm nhất Tháng 8 thì Tháng 12 mới được trả. Gói 1 có hạn mức 200 triệu cho 160 bệnh hiểm nghèo",
   "events_extra": [
    {
     "id": "ung_thu_dai_trang_som",
     "text": "Nội soi tầm soát thấy polyp, sinh thiết ra ung thư đại tràng giai đoạn rất sớm. Mổ nội soi là xong, bác sĩ nói may mà đi khám",
     "type": "hiem_ngheo",
     "benefit": "hiem_ngheo",
     "patient": "self",
     "inpatient": true,
     "costs": {
      "yte_tong": 55000000,
      "yte_trong_danh_muc": 32000000,
      "yte_hop_le": 50000000,
      "thuoc_tong": 20000000,
      "thuoc_trong_danh_muc": 12000000,
      "thuoc_hop_le": 20000000
     },
     "statEffects": {
      "suc_khoe": -25,
      "cong_viec": -10
     },
     "waitMonths": 4,
     "card": "Bệnh hiểm nghèo cần 90 ngày chờ: phải mua chậm nhất Tháng 8 thì Tháng 12 mới được trả"
    },
    {
     "id": "soi_tui_mat",
     "text": "Khám tổng quát phát hiện sỏi túi mật to 2cm. Bác sĩ khuyên mổ nội soi luôn cho yên tâm đón Tết",
     "type": "benh_thong_thuong",
     "benefit": "thong_thuong_tai_nan",
     "patient": "self",
     "inpatient": true,
     "costs": {
      "yte_tong": 16000000,
      "yte_trong_danh_muc": 12000000,
      "yte_hop_le": 15000000,
      "thuoc_tong": 2500000,
      "thuoc_trong_danh_muc": 1500000,
      "thuoc_hop_le": 2500000
     },
     "statEffects": {
      "suc_khoe": -15,
      "cong_viec": -5
     },
     "waitMonths": 2,
     "card": "Khám sức khỏe định kỳ giúp phát hiện sớm. Phát hiện sớm thì mổ nhẹ, tiền cũng nhẹ"
    }
   ]
  }
 ],
 "xui_rui": [
  {
   "id": "xr01",
   "text": "Làm rơi tai nghe xuống cống",
   "amount": 500000
  },
  {
   "id": "xr02",
   "text": "Bị phạt nguội vì quên bật xi nhan ở vòng xoay Hàng Xanh",
   "amount": 400000
  },
  {
   "id": "xr03",
   "text": "Mua vé concert Anh Trai Say Hi giả trên group Facebook",
   "amount": 1200000
  },
  {
   "id": "xr04",
   "text": "Vừa quay TikTok vừa đi, rơi điện thoại vỡ màn",
   "amount": 1500000
  },
  {
   "id": "xr05",
   "text": "Chuyển khoản nhầm cho người lạ, đòi mãi không được",
   "amount": 500000
  },
  {
   "id": "xr06",
   "text": "Đám cưới chị đồng nghiệp phòng Kế toán rơi đúng tuần cuối tháng",
   "amount": 500000
  },
  {
   "id": "xr07",
   "text": "Xe hết xăng giữa cầu Sài Gòn, phải gọi cứu hộ",
   "amount": 250000
  },
  {
   "id": "xr08",
   "text": "Lỡ tay đặt 5 ly Phúc Long trên ShopeeFood thay vì 1",
   "amount": 300000
  },
  {
   "id": "xr09",
   "text": "Quên hủy gói dùng thử Spotify Premium, bị trừ tiền 3 tháng",
   "amount": 177000
  },
  {
   "id": "xr10",
   "text": "Mất dép ở chùa, mua đôi mới",
   "amount": 150000
  },
  {
   "id": "xr11",
   "text": "Sinh nhật sếp, cả team góp tiền mua bánh kem Tous les Jours",
   "amount": 300000
  },
  {
   "id": "xr12",
   "text": "Chó Corgi nhà hàng xóm cắn rách balo, bạn đền ngược vì giẫm đuôi nó",
   "amount": 350000
  },
  {
   "id": "xr13",
   "text": "Đổ ly Highlands lên laptop, thay bàn phím",
   "amount": 900000
  },
  {
   "id": "xr14",
   "text": "Tiền điện tháng nắng nóng tăng gấp đôi",
   "amount": 600000
  },
  {
   "id": "xr15",
   "text": "Bạn thân mượn 1 triệu \"mai trả\", mai chưa tới",
   "amount": 1000000
  },
  {
   "id": "xr16",
   "text": "Đặt tour Đà Lạt giá rẻ trên Facebook, tới ngày bị hủy, mất cọc",
   "amount": 1200000
  },
  {
   "id": "xr17",
   "text": "Rơi điện thoại vỡ màn đúng lúc đang livestream bán hàng",
   "amount": 1800000
  },
  {
   "id": "xr18",
   "text": "Quên hủy gia hạn thẻ CITYGYM, bị trừ thêm 1 tháng phí tập",
   "amount": 450000
  },
  {
   "id": "xr19",
   "text": "Chuyển khoản nhầm cho người lạ, đòi lại được một nửa",
   "amount": 500000
  },
  {
   "id": "xr20",
   "text": "Xe xẹp lốp 2 lần trong tuần trên đường Cộng Hòa",
   "amount": 250000
  },
  {
   "id": "xr21",
   "text": "3 đám cưới bạn đại học rơi vào cùng 1 tháng",
   "amount": 1500000
  },
  {
   "id": "xr22",
   "text": "Máy lạnh phòng trọ hỏng, thợ báo thay block",
   "amount": 1600000
  },
  {
   "id": "xr23",
   "text": "Thua kèo, bao cả team 3 ly trà sữa Phê La",
   "amount": 195000
  },
  {
   "id": "xr24",
   "text": "Mưa ngập đường Nguyễn Hữu Cảnh, giày mới ngâm nước, phải mua đôi khác",
   "amount": 600000
  },
  {
   "id": "xr25",
   "text": "Bị tag vào group mua chung mỹ phẩm trên Shopee, ngại quá nên chốt đơn",
   "amount": 380000
  }
 ],
 "danh_hieu": [
  {
   "id": "workaholic_bo_bot",
   "name": "Workaholic bó bột",
   "dieu_kien": "Công việc từ 80 và Sức khỏe dưới 30",
   "text": "KPI xanh, cổ chân tím"
  },
  {
   "id": "chua_lanh_nhan",
   "name": "Thánh cân bằng",
   "dieu_kien": "Cả 4 chỉ số từ 50 trở lên",
   "text": "Deadline có, gym có, về quê có, ví vẫn còn. Dạy lớp đi"
  },
  {
   "id": "con_ngoan",
   "name": "Con ngoan quốc dân",
   "dieu_kien": "Gia đình từ 80 và chọn Gia đình nhiều nhất",
   "text": "Ba má khoe bạn với cả xóm"
  },
  {
   "id": "thanh_healthy",
   "name": "Thánh healthy",
   "dieu_kien": "Chọn Sức khỏe nhiều nhất và Sức khỏe từ 50",
   "text": "Khởi động 10 phút trước cả khi leo thang lau quạt"
  },
  {
   "id": "nhan_vien_xuat_sac",
   "name": "Nhân viên của năm",
   "dieu_kien": "Chọn Công việc nhiều nhất và Công việc từ 80",
   "text": "Sếp đã thuộc lòng tên bạn, crush thì chưa"
  },
  {
   "id": "ke_toan_doi_minh",
   "name": "Kế toán đời mình",
   "dieu_kien": "Chọn Tiền bạc nhiều nhất",
   "text": "Từng đồng lương đều có file Excel riêng"
  },
  {
   "id": "pin_yeu",
   "name": "Pin yếu 1%",
   "dieu_kien": "Sức khỏe cuối năm dưới 20",
   "text": "Cơ thể đã gửi thông báo sạc pin 12 lần, bạn bấm \"để sau\" cả 12"
  },
  {
   "id": "nguoi_song_sot",
   "name": "Người sống sót 2026",
   "dieu_kien": "Mặc định",
   "text": "Một năm đủ vị: cay, đau, viral và vẫn đứng vững"
  }
 ],
 "chi_an": {
  "chao": "Hi, chị là An, trợ lý tài chính trong app. Có gì cứ bấm vào chị nha",
  "duoc_tra": "Ting ting! Song An vừa trả {song_an}. Phần của bạn chỉ còn {ban_tra}",
  "bao_lanh": "Song An bảo lãnh viện phí rồi nha, bạn chỉ cần trả {ban_tra} lúc xuất viện",
  "chua_co": "Hóa đơn này nếu có Song An, bạn chỉ trả {ban_tra_neu_co}. Phí Gói 1 tuổi bạn là {phi}/năm thôi",
  "dang_cho": "Thẻ còn trong thời gian chờ, tới Tháng {thang_hieu_luc} mới trả loại này. Mua lúc khỏe là chuẩn bài",
  "benh_vien_tu": "Bệnh viện tư thì Song An không trả nha, chỉ bệnh viện công có Thẻ BHYT thôi",
  "trai_tuyen": "Trái tuyến thì BHYT trả ít hơn, Song An vẫn trả theo tỷ lệ trái tuyến",
  "loai_tru": "Ca này nằm trong danh sách loại trừ, Song An không trả được. Chị nói thật cho bạn biết trước",
  "bo_me_co_san": "Ba đã có triệu chứng trước khi mua nên tính là bệnh có sẵn. Mua cho má ngay lúc má còn khỏe nha",
  "vi_am": "Ví âm rồi nè. Chọn vay ba má hay làm thêm ban đêm đây?",
  "chi_so_thap": "{chi_so} của bạn đang dưới 20, tháng sau để ý chút nha",
  "con": "Bé dưới 6 tuổi có BHYT trả 100% phần trong danh mục. Phần ngoài danh mục thì nhà mình tự lo",
  "ket_thuc": "Một năm qua bạn đã trả {tu_tra} viện phí. {cau_song_an}",
  "cau_co_song_an": "Song An đã gánh giúp bạn {song_an_tong}",
  "cau_chua_co": "Nếu có Song An từ Tháng 0, bạn đã giữ lại được {tiet_kiem}"
 },
 "mini_game": [
  {
   "q": "Ngã xe vì vượt đèn đỏ, Song An có trả không?",
   "a": false,
   "giai_thich": "Vi phạm luật giao thông bị loại trừ"
  },
  {
   "q": "Sốt xuất huyết nằm viện công, đã mua 3 tháng, có trả không?",
   "a": true,
   "giai_thich": "Đã qua 30 ngày chờ"
  },
  {
   "q": "Mổ ruột thừa ở bệnh viện tư, có trả không?",
   "a": false,
   "giai_thich": "Song An chỉ áp dụng bệnh viện công có BHYT"
  },
  {
   "q": "Mất ngủ vì deadline, đi khám có trả không?",
   "a": false,
   "giai_thich": "Stress, mất ngủ bị loại trừ"
  },
  {
   "q": "Nằm khoa dịch vụ của bệnh viện công, có trả không?",
   "a": true,
   "giai_thich": "Khoa dịch vụ, khoa yêu cầu của bệnh viện công vẫn được trả"
  },
  {
   "q": "Bị sứa đốt khi tắm biển, hôm qua mới mua Song An. Có trả không?",
   "a": true,
   "giai_thich": "Tai nạn không có thời gian chờ"
  },
  {
   "q": "Phát hiện ung thư 2 tháng sau khi mua, có trả không?",
   "a": false,
   "giai_thich": "Bệnh hiểm nghèo cần 90 ngày chờ"
  },
  {
   "q": "Bé 4 tuổi nhập viện, mua Song An cho bé được không?",
   "a": false,
   "giai_thich": "Song An nhận người từ 18 đến 60 tuổi"
  },
  {
   "q": "Lặn biển có bình dưỡng khí bị thương, có trả không?",
   "a": false,
   "giai_thich": "Thể thao mạo hiểm bị loại trừ"
  },
  {
   "q": "Nằm viện trái tuyến ở bệnh viện trung ương, Song An có trả không?",
   "a": true,
   "giai_thich": "Vẫn trả, theo tỷ lệ trái tuyến"
  },
  {
   "q": "Thuốc ngoài danh mục BHYT theo đơn bác sĩ, Song An có trả không?",
   "a": true,
   "giai_thich": "Song An trả 50% tiền thuốc hợp lệ, kể cả thuốc ngoài danh mục BHYT"
  }
 ],
 "huy_hieu_tien": [
  {
   "id": "chien_than_ting_ting",
   "name": "Chiến thần ting ting",
   "dieu_kien": "Song An đã chi trả từ 5 lần trở lên",
   "text": "Điện thoại bạn \"ting ting\" nhiều hơn tin nhắn crush"
  },
  {
   "id": "nguoi_lon_tu_lo",
   "name": "Người lớn tự lo",
   "dieu_kien": "Có Song An và ví cuối năm dương",
   "text": "Năm nay vũ trụ quăng 12 biến cố, bạn vẫn còn tiền đi Tết"
  },
  {
   "id": "con_no_quoc_dan",
   "name": "Con nợ quốc dân",
   "dieu_kien": "Ví âm từ 3 tháng trở lên",
   "text": "Ba má, đồng nghiệp, bạn thân đều đã từng là chủ nợ của bạn"
  },
  {
   "id": "dai_gia_vien_phi",
   "name": "Đại gia viện phí",
   "dieu_kien": "Tổng viện phí tự trả trên 15.000.000đ",
   "text": "Bạn đã tài trợ cho bệnh viện một khoản đủ đi Đà Lạt 3 lần"
  },
  {
   "id": "vi_con_tho",
   "name": "Ví còn thở",
   "dieu_kien": "Mặc định",
   "text": "Không giàu lên nhưng cũng chưa phải vay ai"
  }
 ]
};
