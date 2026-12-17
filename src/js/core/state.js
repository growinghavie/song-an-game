// Trạng thái của một lượt chơi, lưu vào trình duyệt để tải lại trang vẫn chơi tiếp

let state = null;
let soundOn = false;

function createState() {
  return {
    screen: "intro",
    // nhân vật
    family: FAMILY.SINGLE,
    gender: GENDER.MALE,
    age: 26,
    company: COMPANIES[0],
    salary: RULES.luong.mac_dinh,
    look: {},                         // màu da, tóc, áo, quần người chơi chọn (để trống = màu mặc định)   // lương người chơi tự điền (đồng/tháng)
    name: "",
    // tiến độ
    month: 0,
    wallet: RULES.start.vi_tien,
    stats: { tien_bac: 50, cong_viec: 50, suc_khoe: 50, gia_dinh: 50 },
    debt: 0,          // nợ chuyển sang tháng sau
    nightBonus: 0,    // tiền làm thêm ban đêm nhận tháng sau
    // bảo hiểm đã mua: { packageIndex, month } hoặc { month }
    insurance: { songAn: null, toanDien: null, dad: null },
    usedLimit: { common: 0, critical: 0, dad: 0 },
    // số liệu cả năm cho màn tổng kết
    totals: {
      income: 0, living: 0, badLuck: 0, medical: 0,
      songAnPaid: 0, songAnClaims: 0, missedSavings: 0, negativeMonths: 0,
      pillarPicks: { tien_bac: 0, cong_viec: 0, suc_khoe: 0, gia_dinh: 0 },
    },
    usedBadLuck: [],
    thisMonth: {},    // mọi thứ đã xảy ra trong tháng hiện tại
  };
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* trình duyệt chặn lưu */ }
}

function loadSavedState() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) { return null; }
}

/** Có lượt chơi dở để chơi tiếp không */
function canResume(saved) {
  return !!(saved && saved.screen && !["intro", "yearEnd"].includes(saved.screen));
}
