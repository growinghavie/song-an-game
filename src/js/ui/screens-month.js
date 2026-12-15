// Các màn trong một tháng: bảng lương -> đi tới nơi -> lựa chọn -> biến cố -> hóa đơn -> tổng kết

Screens.payslip = () => {
  if (state.thisMonth.month !== state.month) startMonth();   // chỉ tính lương một lần mỗi tháng
  const m = state.thisMonth;
  showCard(`<span class="tag">Bảng lương Tháng ${state.month}</span>
    <h2>${escapeHtml(state.company)} vừa chuyển lương</h2>
    ${moneyRow("Lương tháng này", "+" + formatVnd(m.salary), "positive")}
    ${m.salaryCut ? moneyRow("Sếp trừ KPI vì Công việc dưới 20", "-" + formatVnd(m.salaryCut), "negative") : ""}
    ${m.nightBonus ? moneyRow("Tiền làm thêm ban đêm", "+" + formatVnd(m.nightBonus), "positive") : ""}
    ${m.debtPaid ? moneyRow("Trả nợ tháng trước", "-" + formatVnd(m.debtPaid), "negative") : ""}
    ${m.badLuck.map((item) => moneyRow(escapeHtml(item.text), "-" + formatVnd(item.amount), "negative")).join("")}
    <p class="muted">Cuối tuần ngủ bù: Sức khỏe +${MONTHLY_RECOVERY.suc_khoe}</p>
    <button class="btn" id="next">Xem tháng này có gì</button>`);
  onClick("#next", () => goTo("walk"));
};

Screens.walk = () => {
  if (!world.ready) return goTo("scene");                     // máy không chạy được 3D thì bỏ qua bước đi bộ
  const month = currentMonthData();
  const zone = zoneForMonth(state.month);
  setWalkGoal(zone, () => { if (state.screen === "walk") goTo("scene"); });
  showCard(`<span class="tag">Tháng ${month.month}: ${escapeHtml(month.title)}</span>
    <h2>Đi tới ${ZONES[zone].name}</h2>
    <p>Theo mũi tên vàng trên bản đồ. Tới nơi là câu chuyện tháng này bắt đầu.</p>
    <p class="muted">${isTouchDevice() ? "Kéo cần tròn bên trái để đi (đẩy hết cỡ là chạy), kéo màn hình để nhìn quanh." : "W A S D để đi, kéo chuột để nhìn, giữ Shift để chạy."}</p>
    <button class="btn secondary" id="teleport">Dịch chuyển nhanh tới ${ZONES[zone].name}</button>`);
  onClick("#teleport", () => { clearWalkGoal(); teleportToZone(zone); goTo("scene"); });
};

Screens.scene = () => {
  const month = currentMonthData();
  const choices = choicesFor(month);
  showCard(`<span class="tag">Tháng ${month.month}</span>
    <h2>${escapeHtml(month.title)}</h2>
    <p>${escapeHtml(personalize(month.scene[state.family]))}</p>
    <p class="muted choice-prompt">Tháng này bạn ưu tiên gì?</p>
    ${choices.map((c, i) => `<button class="btn secondary choice pillar-${c.pillar}" data-choice="${i}"><span class="choice-icon">${icon(PILLAR_ICONS[c.pillar], 20)}</span><span class="choice-text">${escapeHtml(c.label)}<span class="pillar-chip">${PILLARS[c.pillar]} · ${PILLAR_PERKS[c.pillar].nut}</span></span></button>`).join("")}`);
  onClick("[data-choice]", (btn) => { applyChoice(choices[Number(btn.dataset.choice)]); goTo("event"); });
};

function hospitalOptions(event) {
  const option = (route, iconName, label, note, primary = false) =>
    `<button class="btn option ${primary ? "" : "secondary"}" data-route="${route}"><span class="choice-icon">${icon(iconName, 20)}</span><span class="choice-text">${label}${note ? `<small>${note}</small>` : ""}</span></button>`;
  if (event.patient !== "self") return option(ROUTE.PUBLIC, "hospital", "Vào bệnh viện công đúng tuyến", "", true);
  return option(ROUTE.PUBLIC, "hospital", "Bệnh viện công đúng tuyến", "Đưa Thẻ BHYT", true)
    + (event.inpatient ? option(ROUTE.OFF_ROUTE, "building-2", "Bệnh viện trung ương trái tuyến", "BHYT chỉ trả 40% mức hưởng") : "")
    + option(ROUTE.PRIVATE, "gem", "Bệnh viện tư", "Nhanh, đẹp, giá gấp 1,6 lần");
}

/** Giải thích vì sao viện phí tháng này nhẹ hơn hoặc nặng hơn */
function costFactorNote(factor) {
  if (factor < 1) return `<div class="knowledge good">${icon("sparkles", 16)}Nhờ chọn Sức khỏe nên bệnh nhẹ hơn: viện phí -${Math.round((1 - factor) * 100)}%</div>`;
  if (factor > 1) return `<div class="knowledge bad">${icon("triangle-alert", 16)}Sức khỏe dưới 20 nên nằm viện lâu hơn: viện phí +${Math.round((factor - 1) * 100)}%</div>`;
  return "";
}

Screens.event = () => {
  const month = currentMonthData();
  const event = eventFor(month);
  if (!state.thisMonth.statDelta) applyEventEffects(event);
  if (state.thisMonth.costFactor === undefined) state.thisMonth.costFactor = costFactorFor(event);
  const delta = state.thisMonth.statDelta;
  const effects = Object.keys(delta).filter((k) => delta[k])
    .map((k) => `<span class="${delta[k] < 0 ? "negative" : "positive"}">${PILLARS[k]} ${delta[k] > 0 ? "+" : ""}${delta[k]}</span>`)
    .join(" · ");
  const trapNote = state.thisMonth.trap && month.trap_text ? `<div class="knowledge bad">${icon("ban", 16)}${escapeHtml(month.trap_text)}</div>` : "";

  showCard(`<span class="tag">Biến cố</span>
    <h2>${event.patient === "parent" ? "Cuộc gọi từ quê" : "Vũ trụ ra tay"}</h2>
    <p>${escapeHtml(event.text)}</p>${trapNote}<p>${effects}</p>${costFactorNote(state.thisMonth.costFactor)}
    <p class="muted">Đi viện ở đâu?</p>${hospitalOptions(event)}`);
  onClick("[data-route]", (btn) => { state.thisMonth.route = btn.dataset.route; goTo("bill"); });
};

const BILL_TITLES = { self: "Viện phí của bạn", child: "Viện phí của bé", parent: "Viện phí của ba" };

Screens.bill = () => {
  const event = eventFor(currentMonthData());
  if (!state.thisMonth.bill) {
    state.thisMonth.bill = resolveBill(event, state.thisMonth.route);
    if (state.thisMonth.bill.payout) {
      setTimeout(playPayoutSound, 300);
      setTimeout(() => celebrate(), 250);
    }
  }
  const bill = state.thisMonth.bill;
  const [medical, drug] = bill.columns;
  const rows = [
    ["Tổng chi phí", "total"],
    ["BHYT trả", "bhyt"],
    [(bill.isPrivate ? "Thẻ Toàn Diện" : "Bảo hiểm sức khỏe") + " trả", "insurer"],
    ["Còn phải trả", "patient"],
  ];
  const payoutNote = bill.payout
    ? `<div class="payout">${icon("shield-check", 20)}${event.inpatient ? "Đã bảo lãnh viện phí" : "Ting ting! 2 ngày sau tiền về ví"} · Song An trả ${formatVnd(bill.paid)}</div>`
    : "";

  const total = sumBy(bill.columns, (c) => c.total);
  const parts = [
    ["BHYT", sumBy(bill.columns, (c) => c.bhyt), "bhyt"],
    [bill.isPrivate ? "Toàn Diện" : "Song An", sumBy(bill.columns, (c) => c.insurer), "insurer"],
    ["Bạn", sumBy(bill.columns, (c) => c.patient), "you"],
  ].filter(([, amount]) => amount > 0);

  showCard(`<span class="tag">Hóa đơn</span><h2>${BILL_TITLES[event.patient]}</h2>
    <div class="bill-total"><span>Tổng viện phí</span><b>${formatVnd(total)}</b></div>
    <div class="bill-bar" role="img" aria-label="Ai trả bao nhiêu">
      ${parts.map(([, amount, key]) => `<i class="part-${key}" style="flex:${amount}"></i>`).join("")}</div>
    <div class="bill-legend">${parts.map(([label, amount, key]) => `<span><i class="part-${key}"></i>${label} ${formatVnd(amount)}</span>`).join("")}</div>
    <div class="bill-pay"><span>Trừ vào ví của bạn</span><b class="negative">-${formatVnd(bill.youPay)}</b></div>
    ${bill.missed > 0 ? `<p class="bill-missed">Nếu có Song An, bạn chỉ trả <b>${formatVnd(bill.youPay - bill.missed)}</b></p>` : ""}
    ${payoutNote}
    <details class="bill-details"><summary>Xem chi tiết hóa đơn</summary>
    <table><thead><tr><th></th><th>Chi phí y tế</th><th>Thuốc</th></tr></thead><tbody>
      ${rows.map(([label, key]) => `<tr class="${key === "patient" ? "total" : ""}"><td>${label}</td><td>${formatVnd(medical[key])}</td><td>${formatVnd(drug[key])}</td></tr>`).join("")}
    </tbody></table></details>
    ${event.patient === "parent" ? `<p class="muted">Bạn góp một nửa phần ba phải trả.</p>` : ""}
    ${assistantSays(escapeHtml(bill.line))}
    <button class="btn" id="next">Tổng kết tháng</button>`);
  onClick("#next", () => goTo("summary"));
};

Screens.summary = () => {
  const m = state.thisMonth;
  if (!m.living) closeMonth();
  const livingTotal = sumBy(m.living, (item) => item.amount);
  const lowStat = Object.keys(PILLARS).find((k) => state.stats[k] < 20);
  const nextLabel = state.month < 12 ? `Sang Tháng ${state.month + 1}` : "Xem tổng kết năm";

  const actions = m.debtOwed
    ? `${assistantSays(LINES.vi_am)}
       ${canBorrow()
         ? `<button class="btn option" data-debt="borrow"><span class="choice-icon">${icon("users", 20)}</span><span class="choice-text">Vay ba má<small>Gia đình -10</small></span></button>`
         : `<button class="btn option" disabled><span class="choice-icon">${icon("ban", 20)}</span><span class="choice-text">Vay ba má<small>Gia đình dưới 20, ba má không cho vay nữa</small></span></button>`}
       <button class="btn option secondary" data-debt="nightShift"><span class="choice-icon">${icon("moon", 20)}</span><span class="choice-text">Làm thêm ban đêm<small>Sức khỏe -10, tháng sau +${formatVnd(NIGHT_SHIFT_BONUS)}</small></span></button>`
    : `<button class="btn" id="next">${nextLabel}</button>`;

  showCard(`<span class="tag">Tổng kết Tháng ${state.month}</span><h2>Tiền đi đâu hết rồi?</h2>
    ${m.living.map((item) => moneyRow(`${item.label} (${item.percent}% lương)`, formatVnd(item.amount))).join("")}
    ${moneyRow("Viện phí tự trả", formatVnd(m.bill ? m.bill.youPay : 0))}
    ${moneyRow("<b>Sinh hoạt tháng này</b>", formatVnd(livingTotal))}
    ${moneyRow("<b>Số dư sang tháng sau</b>", m.debtOwed ? `Nợ ${formatVnd(m.debtOwed)}` : formatVnd(state.wallet), m.debtOwed ? "negative" : "")}
    <div class="knowledge">${icon("lightbulb", 16)}<span>${escapeHtml(eventFor(currentMonthData()).card)}</span></div>
    ${lowStat ? assistantSays(escapeHtml(fillTemplate(LINES.chi_so_thap, { chi_so: PILLARS[lowStat] }))) : ""}
    ${Object.keys(PILLARS).filter((k) => isLow(k) && LOW_STAT[k]).map((k) => `<div class="knowledge bad">${icon("triangle-alert", 16)}${escapeHtml(LOW_STAT[k].ghi_chu)}</div>`).join("")}
    ${actions}`);

  const next = () => goTo(advanceMonth() ? "yearEnd" : "payslip");
  onClick("[data-debt]", (btn) => { handleDebt(btn.dataset.debt); next(); });
  onClick("#next", next);
};
