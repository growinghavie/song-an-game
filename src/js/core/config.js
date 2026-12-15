// Hằng số của game. Nội dung câu chuyện nằm ở data/song-an-game-data.json

const DATA = GAME_DATA;              // sinh ra từ JSON bởi build.py
const MONTHS = DATA.months;          // 12 tháng biến cố
const RULES = DATA.rules;            // lương, chi phí sinh hoạt, luật bảo hiểm
const LINES = DATA.chi_an;           // lời thoại chị An

const STORAGE_KEY = "songan-game-v2";
const PRODUCT_URL = "https://techcombank.com/khach-hang-ca-nhan/bao-hiem/bao-hiem-suc-khoe/bao-hiem-suc-khoe-song-an";

const COMPANIES = ["Pizza 4P's", "Kalama Coffee", "Bia Lague", "UEH", "Mise en scène", "Hảo Hảo"];

const FAMILY = { SINGLE: "chua_co_con", PARENT: "da_co_con" };
const GENDER = { MALE: "nam", FEMALE: "nu" };

/** 4 trụ cột cuộc sống, cũng là 4 chỉ số trên HUD */
const PILLARS = {
  tien_bac: "Tiền bạc",
  cong_viec: "Công việc",
  suc_khoe: "Sức khỏe",
  gia_dinh: "Gia đình",
};

// ---------- Song An (theo brochure) ----------
const SONG_AN_PACKAGES = [
  { name: "Gói 1", criticalLimit: 200e6, commonLimit: 50e6 },
  { name: "Gói 2", criticalLimit: 500e6, commonLimit: 50e6 },
  { name: "Gói 3", criticalLimit: 1e9, commonLimit: 50e6 },
  { name: "Gói 4", criticalLimit: 2e9, commonLimit: 100e6 },
];
/** Phí năm theo nhóm tuổi, mỗi mảng là Gói 1..4 */
const SONG_AN_PREMIUMS = {
  "18": [498500, 1146500, 2226500, 4453000],
  "19-30": [627500, 1443500, 2803500, 5607000],
  "31-40": [717500, 1650500, 3205500, 6411000],
  "41-50": [971000, 2234000, 4339000, 8678000],
  "51-60": [2034500, 4680500, 9090500, 18181000],
};
/** Số tháng chờ trước khi được trả, theo loại biến cố */
const WAIT_MONTHS = { tai_nan: 0, hiem_ngheo: 4, default: 2 };
/** Tỷ lệ Song An trả phần BHYT chưa trả */
const SONG_AN_RATE = { medical: 1, drug: 0.5, offRouteMedical: 0.4, offRouteDrug: 0.2 };

// ---------- BHYT ----------
const BHYT = { rate: 0.8, childRate: 1, smallVisitLimit: 379500, offRouteFactor: 0.4 };

// ---------- Thẻ Toàn Diện, bệnh viện tư, mua cho ba ----------
const TOAN_DIEN = { fee: 4_500_000, rate: 0.8 };
const PRIVATE_PRICE_FACTOR = 1.6;
const DAD = { age: 56, commonLimit: 50e6, contributionShare: 0.5 };

/** Nơi điều trị người chơi chọn */
const ROUTE = { PUBLIC: "dung", OFF_ROUTE: "trai", PRIVATE: "tu" };

const NIGHT_SHIFT_BONUS = 1_000_000;
const SAVINGS_DEBT_RELIEF = 0.7; // chọn Tiền bạc trong tháng: nợ chỉ còn 70%
const MONTHLY_RECOVERY = RULES.hoi_phuc_moi_thang;   // Sức khỏe hồi lại đầu mỗi tháng
const PILLAR_PERKS = RULES.uu_dai_tru_cot;           // ưu đãi khi chọn từng trụ cột
const LOW_STAT = RULES.chi_so_thap;                  // hệ quả khi chỉ số dưới ngưỡng
const isLow = (stat) => state.stats[stat] < LOW_STAT.muc;
