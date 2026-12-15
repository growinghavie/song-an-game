// Vị trí các khu trong thành phố và nơi nhân vật đứng khi tới
//   center: tâm khu, stand: điểm tới (vòng vàng), yaw: hướng nhìn khi tới, outside: điểm đứng ngoài cửa

const ZONES = {
  nha:       { name: "Nhà",          center: [-26, -17], stand: [-28.5, -14], yaw: 0,       outside: [-27.5, -8], arriveText: "Về tới nhà" },
  cong_ty:   { name: "Công ty",      center: [26, -18],  stand: [26, -14.5],  yaw: 0,       arriveText: "Vào văn phòng" },
  mall:      { name: "Mall giải trí", center: [-24, 20], stand: [-24, 13],    yaw: Math.PI, arriveText: "Tới mall" },
  que:       { name: "Quê",          center: [-58, -18], stand: [-58, -20.5], yaw: 0,       arriveText: "Về quê rồi" },
  benh_vien: { name: "Bệnh viện",    center: [26, 20],   stand: [26, 15.5],   yaw: Math.PI, arriveText: "Tới bệnh viện" },
};

/** Ba phòng trong bệnh viện */
const HOSPITAL_ROOMS = {
  kham: { name: "Phòng khám",       stand: [18.8, 18.4],  yaw: Math.PI - 0.35 },
  xq:   { name: "Phòng X-quang",    stand: [25.75, 18.4], yaw: Math.PI },
  mo:   { name: "Phòng phẫu thuật", stand: [33.25, 18.4], yaw: Math.PI },
};

/** Biến cố nào vào phòng nào */
const EVENT_ROOM = {
  nga_thang: "xq", phao_chuoi: "xq", ke_do: "xq", be_nga_cau_truot: "xq", trac_mat_ca: "xq", trac_co_chan: "xq",
  dau_bung_cap: "kham", dao_roc_giay: "kham", dam_vat_nhon: "kham", sot_xuat_huyet: "kham",
  ba_mo_soi_mat: "mo", nga_xe: "mo", ung_thu_tuyen_giap: "mo",
};

/** Câu chuyện mỗi tháng diễn ra ở khu nào (chỉ số 1..12) */
const MONTH_ZONE = [null, "que", "mall", "cong_ty", "cong_ty", "nha", "cong_ty", "nha", "que", "cong_ty", "cong_ty", "cong_ty", "cong_ty"];

function zoneForMonth(month) {
  if (hasKids() && month === 6) return "mall";   // 1/6: dẫn bé đi khu vui chơi
  return MONTH_ZONE[month] || "nha";
}

/** Giới hạn bản đồ */
const MAP_BOUNDS = { minX: -74, maxX: 46, minZ: -38, maxZ: 38 };
