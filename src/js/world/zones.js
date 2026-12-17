// Vị trí các khu trong thành phố và nơi nhân vật đứng khi tới
//   center: tâm khu, stand: điểm tới (vòng vàng), yaw: hướng nhìn khi tới, outside: điểm đứng ngoài cửa

const ZONES = {
  nha:       { name: "Nhà",          center: [-26, -17], stand: [-28.5, -14], yaw: 0,       outside: [-27.5, -8], arriveText: "Về tới nhà" },
  cong_ty:   { name: "Công ty",      center: [26, -18],  stand: [26, -14.5],  yaw: 0,       arriveText: "Vào văn phòng" },
  mall:      { name: "Vincom", center: [-23, 21], stand: [-23, 15.5], yaw: Math.PI, arriveText: "Vào Vincom" },
  que:       { name: "Quê",          center: [-58, -18], stand: [-58, -20.5], yaw: 0,       arriveText: "Về quê rồi" },
  benh_vien: { name: "Bệnh viện",    center: [26, 20],   stand: [26, 15.5],   yaw: Math.PI, arriveText: "Tới bệnh viện" },
  benh_vien_tu: { name: "Bệnh viện quốc tế", center: [-60, 28], stand: [-60, 19.5], yaw: Math.PI, arriveText: "Tới bệnh viện quốc tế" },
};

/** Chỗ nhân vật đứng ở màn mở đầu và tạo nhân vật: bãi trống giữa Vincom và bệnh viện, camera xoay quanh không đụng tường */
const PREVIEW_SPOT = [0, 20];

/** Ba phòng trong bệnh viện */
const HOSPITAL_ROOMS = {
  // đứng lùi ra hành lang một chút để thấy cả phòng, không bị biển trên cửa che
  kham: { name: "Phòng khám",       stand: [18.8, 20.2],  yaw: Math.PI - 0.3 },
  xq:   { name: "Phòng X-quang",    stand: [25.75, 20.2], yaw: Math.PI },
  mo:   { name: "Phòng phẫu thuật", stand: [33.25, 20.2], yaw: Math.PI },
};

/** Bệnh viện tư: ra quầy bảo lãnh trước, rồi vào phòng khám VIP hoặc nội trú */
const PRIVATE_ROOMS = {
  kham: { name: "Phòng khám VIP (BV quốc tế)", stand: [-62.5, 29.6], yaw: Math.PI },
  xq:   { name: "Phòng khám VIP (BV quốc tế)", stand: [-62.5, 29.6], yaw: Math.PI },
  mo:   { name: "Phòng nội trú (BV quốc tế)",  stand: [-55, 29.6],   yaw: Math.PI },
};

/** Biến cố nào vào phòng nào */
const EVENT_ROOM = {
  nga_thang: "xq", phao_chuoi: "xq", ke_do: "xq", be_nga_cau_truot: "xq", trac_mat_ca: "xq", trac_co_chan: "xq",
  dau_bung_cap: "kham", dao_roc_giay: "kham", dam_vat_nhon: "kham", sot_xuat_huyet: "kham",
  ba_mo_soi_mat: "mo", nga_xe: "mo", ung_thu_tuyen_giap: "mo",
  // kịch bản bổ sung
  rach_cam_hoa_hong: "kham", sua_dot: "kham", sup_o_ga: "kham", ong_dot: "kham", bong_dau_mo: "kham",
  thoat_vi_dia_dem: "xq", rach_co_dui: "xq", truot_cau_thang: "xq", ba_te_cay_buoi: "mo", be_hoc_xuong_ca: "kham",
  dut_gan_ngon_cai: "mo", viem_ruot_thua: "mo", soi_than: "mo", soi_tui_mat: "mo", ung_thu_dai_trang_som: "mo",
};

/** Câu chuyện mỗi tháng diễn ra ở khu nào (chỉ số 1..12) */
const MONTH_ZONE = [null, "que", "mall", "cong_ty", "cong_ty", "nha", "cong_ty", "nha", "que", "cong_ty", "cong_ty", "cong_ty", "cong_ty"];

function zoneForMonth(month) {
  if (hasKids() && month === 6) return "mall";   // 1/6: dẫn bé đi khu vui chơi
  return MONTH_ZONE[month] || "nha";
}

/** Giới hạn bản đồ */
const MAP_BOUNDS = { minX: -74, maxX: 46, minZ: -38, maxZ: 38 };
