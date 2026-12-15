// Mô phỏng nhiều lượt chơi để kiểm tra cân bằng game (chỉ chạy logic, không cần trình duyệt)
//
//   python3 build.py        (để có src/js/data/game-data.js mới nhất)
//   node tools/simulate.js  [số lượt mỗi tổ hợp, mặc định 200]
//
// Giả định: luôn đi viện công đúng tuyến, mua Song An Gói 1 ở Tháng 0, âm tiền thì vay ba má

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RUNS = Number(process.argv[2]) || 200;
const SRC = path.join(__dirname, "..", "src", "js");
const FILES = [
  "data/game-data.js", "core/utils.js", "core/config.js", "core/state.js",
  "game/content.js", "game/insurance.js", "game/month.js",
];

const context = {
  console, Math, JSON,
  matchMedia: () => ({ matches: false }),
  localStorage: { setItem() {}, getItem() { return null; } },
  document: {},
};
vm.createContext(context);
vm.runInContext(FILES.map((f) => fs.readFileSync(path.join(SRC, f), "utf8")).join("\n"), context);

vm.runInContext(`
function playOneYear({ family, salaryTier, insurance, policy }) {
  state = createState();
  Object.assign(state, { family, salaryTier, age: 26, month: 0 });
  if (insurance !== "none") buySongAn(0);
  if (insurance === "songAn+dad") buySongAnForDad();
  state.month = 1;

  for (let m = 1; m <= 12; m++) {
    startMonth();
    const month = currentMonthData();
    const choices = choicesFor(month);
    const choice = policy === "random"
      ? choices[Math.floor(Math.random() * choices.length)]
      : choices.find((c) => c.pillar === policy) || choices[0];
    applyChoice(choice);
    const event = eventFor(month);
    applyEventEffects(event);
    if (event.costs) resolveBill(event, ROUTE.PUBLIC);
    closeMonth();
    if (state.thisMonth.debtOwed) handleDebt("borrow");
    advanceMonth();
  }
  return { stats: { ...state.stats }, net: state.wallet - state.debt, inDebt: state.debt > 0, title: pickTitle().name + " | " + pickMoneyBadge().name };
}
`, context);

const average = (list, pick) => Math.round(list.reduce((sum, item) => sum + pick(item), 0) / list.length);
const rows = [];
for (const family of ["chua_co_con", "da_co_con"])
  for (const salaryTier of ["12", "20"])
    for (const insurance of ["none", "songAn", "songAn+dad"])
      for (const policy of ["random", "tien_bac", "cong_viec", "suc_khoe", "gia_dinh"]) {
        const results = Array.from({ length: RUNS }, () => context.playOneYear({ family, salaryTier, insurance, policy }));
        const titles = {};
        results.forEach((r) => (titles[r.title] = (titles[r.title] || 0) + 1));
        rows.push({
          "Bối cảnh": family, "Lương": salaryTier, "Bảo hiểm": insurance, "Chọn": policy,
          "Tiền": average(results, (r) => r.stats.tien_bac),
          "Việc": average(results, (r) => r.stats.cong_viec),
          "Khỏe": average(results, (r) => r.stats.suc_khoe),
          "Nhà": average(results, (r) => r.stats.gia_dinh),
          "% nợ": Math.round((100 * results.filter((r) => r.inDebt).length) / RUNS),
          "Cuối năm (tr)": Math.round(average(results, (r) => r.net) / 1e6),
          "Danh hiệu": Object.entries(titles).map(([t, n]) => `${t} ${Math.round((100 * n) / RUNS)}%`).join(", "),
        });
      }
console.table(rows);
