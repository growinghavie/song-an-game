// Luật chơi của một tháng: lương, lựa chọn, biến cố, hóa đơn, chi tiêu, nợ.
// File này chỉ đổi state, không đụng tới giao diện.

// ---------- 1. Bảng lương ----------
function startMonth() {
  // lương tự điền, mỗi tháng dao động một chút (thưởng, OT, trừ phép)
  const { dao_dong_phan_tram: swing, buoc: step } = RULES.luong;
  const baseSalary = Math.round((state.salary * (1 + randomBetween(-swing, swing) / 100)) / step) * step;
  // Công việc quá thấp: sếp trừ lương
  const salaryCut = isLow("cong_viec") ? Math.round((baseSalary * LOW_STAT.cong_viec.tru_luong_phan_tram) / 100) : 0;
  const salary = baseSalary - salaryCut;

  // bốc 1 khoản xui rủi (30% cơ hội bốc 2), không lặp trong một lượt chơi
  const pool = DATA.xui_rui.filter((item) => !state.usedBadLuck.includes(item.id));
  const count = Math.random() < 0.3 ? 2 : 1;
  const badLuck = [];
  for (let i = 0; i < count && pool.length; i++) {
    badLuck.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  badLuck.forEach((item) => state.usedBadLuck.push(item.id));
  const badLuckTotal = sumBy(badLuck, (item) => item.amount);

  const eventIndex = Math.floor(Math.random() * eventsFor(currentMonthData()).length); // bốc kịch bản biến cố
  state.thisMonth = { month: state.month, eventIndex, salary, salaryCut, badLuck, debtPaid: state.debt, nightBonus: state.nightBonus };
  // ngủ bù cuối tuần: Sức khỏe hồi lại một chút
  for (const stat in MONTHLY_RECOVERY) {
    if (stat in state.stats) state.stats[stat] = clampStat(state.stats[stat] + MONTHLY_RECOVERY[stat]);
  }
  state.wallet += salary + state.nightBonus - state.debt - badLuckTotal;
  state.totals.income += salary + state.nightBonus;
  state.totals.badLuck += badLuckTotal;
  state.debt = 0;
  state.nightBonus = 0;
}

// ---------- 2. Lựa chọn đầu tháng ----------
function applyChoice(choice) {
  for (const stat in choice.effects) state.stats[stat] = clampStat(state.stats[stat] + choice.effects[stat]);
  if (choice.money) {
    state.wallet += choice.money;
    if (choice.money > 0) state.totals.income += choice.money;
  }
  state.thisMonth.pillar = choice.pillar;
  state.thisMonth.night = !!choice.night;
  state.totals.pillarPicks[choice.pillar]++;
  state.thisMonth.trap = choice.trap || null;
  state.thisMonth.choiceEvent = choice.event ? { id: choice.event, text: choice.event_text || null } : null;
}

// ---------- 3. Biến cố: trừ chỉ số, trụ cột đã chọn giúp giảm thiệt hại ----------
function applyEventEffects(event) {
  const pillar = state.thisMonth.pillar;
  const delta = { ...event.statEffects };
  if (delta.suc_khoe < 0 && pillar === "suc_khoe") delta.suc_khoe = Math.round(delta.suc_khoe / 2);
  if (delta.cong_viec < 0 && (pillar === "cong_viec" || pillar === "gia_dinh")) delta.cong_viec = 0;
  if (pillar === "gia_dinh") delta.gia_dinh = (delta.gia_dinh || 0) + 5;
  for (const stat in delta) state.stats[stat] = clampStat(state.stats[stat] + delta[stat]);
  state.thisMonth.statDelta = delta;
}

// ---------- 4. Hóa đơn viện phí ----------
/**
 * Hệ số nhân viện phí của chính người chơi trong tháng này:
 * chọn Sức khỏe thì bệnh nhẹ hơn (×0,7), Sức khỏe dưới 20 thì nằm viện lâu hơn (×1,3)
 */
function costFactorFor(event) {
  if (event.patient !== "self") return 1;
  let factor = 1;
  if (state.thisMonth.pillar === "suc_khoe") factor *= PILLAR_PERKS.suc_khoe.he_so_vien_phi;
  if (isLow("suc_khoe")) factor *= LOW_STAT.suc_khoe.he_so_vien_phi;
  return factor;
}

function scaleCosts(costs, factor) {
  const scaled = {};
  for (const key in costs) scaled[key] = Math.round((costs[key] * factor) / 1000) * 1000;
  return scaled;
}

/** Trả về { columns, isPrivate, youPay, paid, line, payout, missed } và cập nhật ví, tổng kết */
function resolveBill(event, route) {
  // hệ số được chốt một lần lúc vào viện, không đổi khi tải lại trang
  if (state.thisMonth.costFactor === undefined) state.thisMonth.costFactor = costFactorFor(event);
  if (state.thisMonth.costFactor !== 1) event = { ...event, costs: scaleCosts(event.costs, state.thisMonth.costFactor) };
  let result;
  if (event.patient === "child") result = childBill(event);
  else if (event.patient === "parent") result = dadBill(event);
  else if (route === ROUTE.PRIVATE) result = privateBill(event);
  else result = publicBill(event, route);

  const youPay = billTotal(result.bill, "patient") * (event.patient === "parent" ? DAD.contributionShare : 1);
  state.wallet -= youPay;
  state.totals.medical += youPay;
  state.totals.songAnPaid += result.paid;
  if (result.paid > 0) state.totals.songAnClaims++;
  state.totals.missedSavings += result.missed;

  return { ...result.bill, youPay, paid: result.paid, line: result.line, payout: result.paid > 0, missed: result.missed };
}

/** Bé dưới 6 tuổi: chỉ BHYT trả 100% phần trong danh mục */
function childBill(event) {
  return { bill: calculateBill(event.costs, { isChild: true }), paid: 0, missed: 0, line: LINES.con };
}

/** Ba nằm viện: chỉ được Song An trả nếu đã mua cho ba ít nhất 2 tháng trước */
function dadBill(event) {
  const card = state.insurance.dad;
  const covered = card && state.month >= card.month + waitMonthsFor(event.type);
  const bill = calculateBill(event.costs, { songAn: covered, limit: DAD.commonLimit - state.usedLimit.dad });
  if (covered) {
    const paid = billTotal(bill, "insurer");
    state.usedLimit.dad += paid;
    return { bill, paid, missed: 0, line: fillTemplate(LINES.bao_lanh, { ban_tra: formatVnd(billTotal(bill, "patient") * DAD.contributionShare) }) };
  }
  const ifCovered = calculateBill(event.costs, { songAn: true });
  const line = card
    ? LINES.bo_me_co_san
    : `Nếu ba có Song An từ trước khi đau bụng, phần bạn góp chỉ còn ${formatVnd(billTotal(ifCovered, "patient") * DAD.contributionShare)}. Phí Gói 1 cho ba là ${formatVnd(premiumFor(DAD.age, 0))}/năm.`;
  return { bill, paid: 0, missed: billTotal(ifCovered, "insurer") * DAD.contributionShare, line };
}

/** Ca loại trừ: chọn phải bẫy (thể thao mạo hiểm, vượt đèn đỏ) hoặc biến cố thuộc danh sách loại trừ (stress, mất ngủ) */
const isExcluded = (event) => !!(state.thisMonth.trap || event.excluded);

/** Bệnh viện tư: Song An không trả, Thẻ Toàn Diện trả 80% nếu có */
function privateBill(event) {
  const toanDien = isCovered(state.insurance.toanDien, event.type, state.month) && !isExcluded(event);
  const bill = calculateBill(event.costs, { route: ROUTE.PRIVATE, toanDien });
  return { bill, paid: 0, missed: 0, line: LINES.benh_vien_tu + (toanDien ? " Thẻ Toàn Diện đã trả 80%." : "") };
}

/** Bệnh viện công đúng tuyến hoặc trái tuyến */
function publicBill(event, route) {
  const card = state.insurance.songAn;
  const covered = isCovered(card, event.type, state.month) && !isExcluded(event);
  const limitKey = event.benefit === "hiem_ngheo" ? "critical" : "common";
  const limit = card ? SONG_AN_PACKAGES[card.packageIndex][limitKey + "Limit"] - state.usedLimit[limitKey] : 0;
  const bill = calculateBill(event.costs, { route, songAn: covered, limit });

  if (covered) {
    const paid = billTotal(bill, "insurer");
    state.usedLimit[limitKey] += paid;
    let line = fillTemplate(event.inpatient ? LINES.bao_lanh : LINES.duoc_tra, {
      song_an: formatVnd(paid), ban_tra: formatVnd(billTotal(bill, "patient")),
    });
    if (route === ROUTE.OFF_ROUTE) line += " " + LINES.trai_tuyen;
    return { bill, paid, missed: 0, line };
  }

  // chưa được trả: tính thử "nếu có Song An" để hiện dòng nhắc nhẹ
  if (isExcluded(event)) return { bill, paid: 0, missed: 0, line: LINES.loai_tru };
  const ifCovered = calculateBill(event.costs, { route, songAn: true });
  const line = card
    ? fillTemplate(LINES.dang_cho, { thang_hieu_luc: card.month + waitMonthsFor(event.type) })
    : fillTemplate(LINES.chua_co, { ban_tra_neu_co: formatVnd(billTotal(ifCovered, "patient")), phi: formatVnd(premiumFor(state.age, 0)) });
  return { bill, paid: 0, missed: billTotal(ifCovered, "insurer"), line };
}

// ---------- 5. Cuối tháng: chi phí sinh hoạt theo % lương ----------
const LIVING_LABELS = {
  an_uong: "Ăn uống", nha_o: "Nhà ở", di_chuyen: "Di chuyển", du_lich_concert: "Du lịch, concert", con_cai: "Con cái",
};

function closeMonth() {
  const month = state.thisMonth;
  const percents = { ...RULES.sinh_hoat_phan_tram[state.family] };
  const special = RULES.thang_dac_biet[String(state.month)];
  if (special) percents.du_lich_concert = special.du_lich_concert;

  month.living = Object.keys(percents).map((key) => {
    const percent = Math.max(1, percents[key] + Math.round(randomBetween(-2, 2)));
    return { label: LIVING_LABELS[key], percent, amount: Math.round((month.salary * percent) / 100 / 1000) * 1000 };
  });
  const livingTotal = sumBy(month.living, (item) => item.amount);
  state.wallet -= livingTotal;
  state.totals.living += livingTotal;

  // ví âm: chuyển thành nợ tháng sau
  if (state.wallet < 0) {
    state.totals.negativeMonths++;
    let owed = -state.wallet;
    if (month.pillar === "tien_bac") owed = Math.round(owed * SAVINGS_DEBT_RELIEF);
    month.debtOwed = owed;
    state.wallet = 0;
  }
}

/** Người chơi chọn cách lo khoản nợ: "borrow" (vay ba má) hoặc "nightShift" (làm thêm) */
const canBorrow = () => !isLow("gia_dinh");

function handleDebt(option) {
  if (option === "borrow" && canBorrow()) state.stats.gia_dinh = clampStat(state.stats.gia_dinh - 10);
  else {
    state.stats.suc_khoe = clampStat(state.stats.suc_khoe - 10);
    state.nightBonus = NIGHT_SHIFT_BONUS;
  }
}

/** Sang tháng mới, trả về true nếu đã hết năm */
function advanceMonth() {
  state.debt = state.thisMonth.debtOwed || 0;
  if (state.month >= 12) return true;
  state.month++;
  return false;
}

// ---------- 6. Danh hiệu cuối năm ----------
// Mỗi người nhận 2 thứ: danh hiệu theo cách chơi, và huy hiệu theo chuyện tiền bạc.
// Điều kiện xét theo thứ tự, gặp cái đầu tiên đúng thì lấy.

/** Trụ cột được chọn nhiều nhất trong năm */
function favouritePillar() {
  const picks = state.totals.pillarPicks;
  return Object.keys(picks).reduce((best, key) => (picks[key] > picks[best] ? key : best));
}

function pickTitle() {
  const s = state.stats, fav = favouritePillar();
  const earned = {
    workaholic_bo_bot: s.cong_viec >= 80 && s.suc_khoe < 30,
    chua_lanh_nhan: Object.values(s).every((v) => v >= 50),
    con_ngoan: s.gia_dinh >= 80 && fav === "gia_dinh",
    thanh_healthy: fav === "suc_khoe" && s.suc_khoe >= 50,
    nhan_vien_xuat_sac: fav === "cong_viec" && s.cong_viec >= 80,
    ke_toan_doi_minh: fav === "tien_bac",
    pin_yeu: s.suc_khoe < 20,
    nguoi_song_sot: true,
  };
  return DATA.danh_hieu.find((title) => earned[title.id]);
}

function pickMoneyBadge() {
  const t = state.totals, songAn = state.insurance.songAn;
  const earned = {
    chien_than_ting_ting: t.songAnClaims >= 5,
    nguoi_lon_tu_lo: songAn && state.wallet > 0 && !state.debt,
    con_no_quoc_dan: t.negativeMonths >= 3,
    dai_gia_vien_phi: t.medical > 15e6,
    vi_con_tho: true,
  };
  return DATA.huy_hieu_tien.find((badge) => earned[badge.id]);
}
