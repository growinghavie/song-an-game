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
   "12": {
    "min": 10000000,
    "max": 15000000,
    "buoc": 100000
   },
   "20": {
    "min": 18000000,
    "max": 23000000,
    "buoc": 100000
   },
   "5": "troll"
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
  "sinh_hoat_ghi_chu": "Bối cảnh có con: chồng/vợ cùng gánh tiền nhà và tiền con, nên phần của bạn thấp hơn"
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
     "label": "Leo thang lau quạt cho cả nhà vui",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     }
    },
    {
     "label": "Khởi động 10 phút rồi mới leo",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     }
    },
    {
     "label": "Vừa lau vừa ôm laptop duyệt KV Tết",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     }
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
    }
   },
   "card": "Tai nạn không có thời gian chờ: mua Song An hôm qua thì hôm nay vẫn được trả"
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
     "label": "Ăn hết nồi để giữ hình tượng",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10,
      "suc_khoe": -5
     }
    },
    {
     "label": "Gọi thêm sữa đậu, ăn chậm thôi",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     }
    },
    {
     "label": "Chia bill rõ ràng, tiết kiệm cho tháng sau",
     "pillar": "tien_bac",
     "effects": {
      "tien_bac": 10
     },
     "money": 500000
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
    }
   },
   "card": "Bệnh thông thường cần 30 ngày chờ. Mua từ Tháng 0 thì tới Tháng 2 là đã được trả"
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
     "label": "Ở lại gói tới sáng, sếp phải nhớ mặt",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 15,
      "suc_khoe": -5
     }
    },
    {
     "label": "Gói tới 11 giờ rồi về ngủ",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     }
    },
    {
     "label": "Mang quà về nhà gói cùng cả nhà",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     }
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
    }
   },
   "card": "Song An trả cả tai nạn lúc đang làm việc, miễn là bạn đi bệnh viện công và đưa Thẻ BHYT"
  },
  {
   "month": 4,
   "title": "30/4 đi biển",
   "scene": {
    "chua_co_con": "Cả phòng đi biển. Ai cũng ép bạn ngồi đầu phao chuối \"cho video đẹp\"",
    "da_co_con": "Cả nhà đi biển cùng công ty. Bé đòi xem bạn ngồi đầu phao chuối, cả team cổ vũ \"cho video đẹp\""
   },
   "choices": [
    {
     "label": "Ngồi đầu phao, sống ảo tới bến",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     }
    },
    {
     "label": "Đòi đi lặn bình dưỡng khí cho ngầu",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 5
     },
     "trap": "the_thao_mao_hiem"
    },
    {
     "label": "Ở trên bờ trông đồ, xây lâu đài cát với cả nhà",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     }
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
    }
   },
   "trap_text": "Bạn bị thương lúc lặn có bình dưỡng khí. Đây là thể thao mạo hiểm, Song An không trả",
   "card": "Thể thao mạo hiểm như lặn có bình dưỡng khí, leo núi có dây nằm trong danh sách loại trừ"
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
     "label": "Lắp luôn cho nóng",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 5
     }
    },
    {
     "label": "Tiền sale bỏ heo đất",
     "pillar": "tien_bac",
     "effects": {
      "tien_bac": 10
     },
     "money": 700000
    },
    {
     "label": "Gọi đồng nghiệp sang lắp cùng, bao trà sữa",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     },
     "money": -100000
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
    }
   },
   "card": "Có Song An thì tiền tiết kiệm nhờ sale vẫn còn nguyên, không phải nhường cho viện phí"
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
     "label": "Lội nước tới công ty đúng giờ",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     }
    },
    {
     "label": "Đặt xe, chịu trễ 15 phút",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "money": -150000
    },
    {
     "label": "Xin họp online, ở nhà với gia đình",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     }
    }
   ],
   "choices_da_co_con": [
    {
     "label": "Dẫn bé đi luôn cho bé vui",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 15
     }
    },
    {
     "label": "Hứa cuối tuần đi, giờ đi làm đã",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10,
      "gia_dinh": -5
     }
    },
    {
     "label": "Cả nhà đi bộ công viên cho khỏe",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     }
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
    }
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
    }
   },
   "card": "Bé dưới 6 tuổi được BHYT trả 100% phần trong danh mục. Song An dành cho người từ 18 tuổi, để giữ ví khi chính bố mẹ ốm"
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
     "label": "Kệ, muỗi không chọn mình đâu",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     }
    },
    {
     "label": "Gọi mẹ lên ở cùng ít hôm",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     }
    },
    {
     "label": "Mua thêm mùng, dọn sạch nhà",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "money": -200000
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
    }
   },
   "card": "Nằm viện thì Song An bảo lãnh viện phí, bạn không phải ứng tiền trước"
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
     "label": "Chở ba đi khám ngay hôm nay",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 15
     }
    },
    {
     "label": "Mua quà Vu Lan xịn cho ba má",
     "pillar": "tien_bac",
     "effects": {
      "gia_dinh": 10
     },
     "money": -1000000
    },
    {
     "label": "Xin nghỉ thêm 2 ngày ở với ba má",
     "pillar": "cong_viec",
     "effects": {
      "gia_dinh": 10,
      "cong_viec": -5
     }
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
    }
   },
   "rule": "Song An chỉ trả nếu đã mua cho ba ít nhất 2 tháng trước (trước khi có triệu chứng). Mua tháng này thì là bệnh có sẵn, không trả",
   "card": "Mua cho bố mẹ lúc bố mẹ còn khỏe. Song An chỉ nhận tham gia mới tới 60 tuổi"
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
     "label": "Thức trắng, phóng xe cho kịp họp",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 15
     },
     "trap": "vuot_den_do"
    },
    {
     "label": "Ngủ 5 tiếng, đi xe công nghệ",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     },
     "money": -120000
    },
    {
     "label": "Làm lồng đèn với bé rồi mới làm brief",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     }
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
    }
   },
   "trap_text": "Camera ghi lại bạn vượt đèn đỏ. Vi phạm luật giao thông nên Song An không trả",
   "card": "Vượt đèn đỏ, không đội mũ bảo hiểm, không có bằng lái là những bẫy làm mất quyền lợi tai nạn"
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
     "label": "Tập 3 đêm liền cho thật đều",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 15
     }
    },
    {
     "label": "Khởi động kỹ trước khi diễn",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     }
    },
    {
     "label": "Rủ cả nhà ra xem diễn",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     }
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
    }
   },
   "card": "Song An không giới hạn số lần đi viện trong năm, chỉ cần còn hạn mức"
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
     "label": "Chạy hết tốc lực giành thưởng",
     "pillar": "tien_bac",
     "effects": {
      "tien_bac": 10
     },
     "money": 1000000
    },
    {
     "label": "Đi chậm, chụp ảnh cho cả team",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     }
    },
    {
     "label": "Đi cùng người nhà, ai mệt thì nghỉ",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     }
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
    }
   },
   "card": "Leo núi do công ty tổ chức không tính là thể thao mạo hiểm. Tự đi leo núi có dây thì không được trả"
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
     "label": "Khám đủ hết các mục",
     "pillar": "suc_khoe",
     "effects": {
      "suc_khoe": 10
     }
    },
    {
     "label": "Khám nhanh để về chạy báo cáo năm",
     "pillar": "cong_viec",
     "effects": {
      "cong_viec": 10
     }
    },
    {
     "label": "Rủ ba má đi khám cùng",
     "pillar": "gia_dinh",
     "effects": {
      "gia_dinh": 10
     },
     "money": -800000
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
    }
   },
   "card": "Bệnh hiểm nghèo cần 90 ngày chờ: phải mua chậm nhất Tháng 8 thì Tháng 12 mới được trả. Gói 1 có hạn mức 200 triệu cho 160 bệnh hiểm nghèo"
  }
 ],
 "xui_rui": [
  {
   "id": "xr01",
   "text": "Đánh rơi AirPods xuống cống lúc đang họp online",
   "amount": 350000
  },
  {
   "id": "xr02",
   "text": "Bị phạt nguội vì quên bật xi nhan",
   "amount": 400000
  },
  {
   "id": "xr03",
   "text": "Mua nhầm vé concert giả trên group",
   "amount": 1200000
  },
  {
   "id": "xr04",
   "text": "Điện thoại rơi vỡ màn vì quay story",
   "amount": 1500000
  },
  {
   "id": "xr05",
   "text": "Chuyển khoản nhầm cho người lạ, đòi mãi không được",
   "amount": 500000
  },
  {
   "id": "xr06",
   "text": "Đám cưới đồng nghiệp rơi đúng tuần cuối tháng",
   "amount": 500000
  },
  {
   "id": "xr07",
   "text": "Xe hết xăng giữa cầu, phải gọi cứu hộ",
   "amount": 250000
  },
  {
   "id": "xr08",
   "text": "Lỡ tay đặt 5 ly trà sữa thay vì 1",
   "amount": 200000
  },
  {
   "id": "xr09",
   "text": "Quên hủy gói thử miễn phí của app nghe nhạc",
   "amount": 180000
  },
  {
   "id": "xr10",
   "text": "Mất dép ở chùa, mua đôi mới",
   "amount": 150000
  },
  {
   "id": "xr11",
   "text": "Sinh nhật sếp, cả team góp quà",
   "amount": 300000
  },
  {
   "id": "xr12",
   "text": "Thú cưng nhà hàng xóm cắn rách balo, bạn đền ngược vì giẫm đuôi nó",
   "amount": 350000
  },
  {
   "id": "xr13",
   "text": "Laptop đổ cà phê, thay bàn phím",
   "amount": 900000
  },
  {
   "id": "xr14",
   "text": "Tiền điện tháng nóng tăng gấp đôi",
   "amount": 600000
  },
  {
   "id": "xr15",
   "text": "Bạn thân mượn tiền \"mai trả\", mai chưa tới",
   "amount": 1000000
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
