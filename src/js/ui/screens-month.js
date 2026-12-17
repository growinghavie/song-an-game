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

    <button class="btn" id="next">Xem tháng này có gì</button>`);
  onClick("#next", () => goTo("walk"));
};

Screens.walk = () => {
  if (!world.ready) return goTo("scene");                     // máy không chạy được 3D thì bỏ qua bước đi bộ
  const month = currentMonthData();
  const zone = zoneForMonth(state.month);
  setWalkGoal(zone, () => { if (state.screen === "walk") goTo("scene"); });
  // chỉ một dòng nhỏ: tới nơi thì câu hỏi của tháng mới hiện lên
  showCard(`<div class="mini-row"><span class="tag">Tháng ${month.month}</span>
    <b>Đi tới ${ZONES[zone].name}</b>
    <button class="btn secondary mini-btn" id="teleport">${icon("navigation", 16)}Tự đi tới</button></div>`, "mini");
  onClick("#teleport", (btn) => {
    // nhân vật tự chạy tới nơi trên bản đồ; tới nơi checkGoal sẽ mở câu hỏi của tháng
    if (startAutoWalk(zone)) {
      btn.disabled = true;
      btn.innerHTML = `${icon("navigation", 16)}Đang đi…`;
    } else {
      clearWalkGoal(); teleportToZone(zone); goTo("scene");
    }
  });
};

/** Một dòng chỉ số dưới mỗi lựa chọn: "Gia đình +10 · Sức khỏe -5 · +500.000đ" */
function effectChips(choice) {
  const chips = Object.entries(choice.effects || {}).map(([stat, value]) =>
    `<span class="fx-chip ${value < 0 ? "down" : `stat-${stat}`}">${PILLARS[stat]} ${value > 0 ? "+" : ""}${value}</span>`);
  if (choice.money) chips.push(`<span class="fx-chip ${choice.money < 0 ? "down" : "stat-tien_bac"}">${choice.money > 0 ? "+" : "-"}${formatVnd(Math.abs(choice.money))}</span>`);
  return `<span class="fx-chips">${chips.join("")}</span>`;
}

Screens.scene = () => {
  const month = currentMonthData();
  const choices = choicesFor(month);
  showCard(`<span class="tag">Tháng ${month.month}</span>
    <h2>${escapeHtml(month.title)}</h2>
    <p>${escapeHtml(personalize(month.scene[state.family]))}</p>
    <p class="muted choice-prompt">Tháng này bạn ưu tiên gì?</p>
    ${choices.map((c, i) => `<button class="btn secondary choice pillar-${c.pillar}" data-choice="${i}"><span class="choice-icon">${icon(PILLAR_ICONS[c.pillar], 20)}</span><span class="choice-text">${escapeHtml(c.label)}${effectChips(c)}</span></button>`).join("")}`);
  onClick("[data-choice]", (btn) => {
    const choice = choices[Number(btn.dataset.choice)];
    applyChoice(choice);
    // nhân vật diễn lựa chọn (leo thang, gõ phím...) rồi biến cố bắt buộc ập tới, xong mới hiện popup
    if (!world.ready) return goTo("event");
    state.thisMonth.cutsceneDone = false;
    $$("[data-choice]").forEach((b) => (b.disabled = b !== btn));
    btn.classList.add("picked");
    toast(choice.label);
    if (world.firstPerson) { world.firstPerson = false; renderHud(); } // cảnh diễn cần thấy nhân vật
    const event = eventFor(currentMonthData());
    setTimeout(() => {
      $("#story").classList.add("cutscene-hidden");
      runCutscene(cutsceneForChoice(choice, event), () => {
        $("#story").classList.remove("cutscene-hidden");
        state.thisMonth.cutsceneDone = true;
        goTo("event");
      });
    }, 350);
  });
};

function hospitalOptions(event) {
  const option = (route, iconName, label, note, primary = false) =>
    `<button class="btn option ${primary ? "" : "secondary"}" data-route="${route}"><span class="choice-icon">${icon(iconName, 20)}</span><span class="choice-text">${label}${note ? `<small>${note}</small>` : ""}</span></button>`;
  if (event.patient !== "self") return option(ROUTE.PUBLIC, "hospital", "Vào bệnh viện công đúng tuyến", "", true);
  return option(ROUTE.PUBLIC, "hospital", "Bệnh viện công đúng tuyến", "Đưa Thẻ BHYT", true)
    + (event.inpatient ? option(ROUTE.OFF_ROUTE, "building-2", "Bệnh viện trung ương trái tuyến", "BHYT chỉ trả 40% mức hưởng") : "")
    + option(ROUTE.PRIVATE, "gem", "Bệnh viện tư", state.insurance.toanDien
      ? "Nhanh, đẹp, giá gấp 1,6 lần · Bảo hiểm toàn diện trả 80%"
      : "Nhanh, đẹp, giá gấp 1,6 lần · cần bảo hiểm sức khỏe toàn diện");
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

  // bước 1: chuyện gì xảy ra (nhân vật đang diễn trên bản đồ); bước 2: chọn bệnh viện
  if (!state.thisMonth.eventSeen) {
    showCard(`<span class="tag">Biến cố</span>
      <h2>${event.patient === "parent" ? "Cuộc gọi từ quê" : "Vũ trụ ra tay"}</h2>
      <p>${escapeHtml(event.text)}</p>${trapNote}<p>${effects}</p>
      <button class="btn" id="next">${event.patient === "self" ? "Đi khám" : "Đưa đi viện"}</button>`);
    onClick("#next", () => { state.thisMonth.eventSeen = true; goTo("event"); });
    return;
  }
  showCard(`<span class="tag">Biến cố</span><h2>Đi viện ở đâu?</h2>
    ${costFactorNote(state.thisMonth.costFactor)}${hospitalOptions(event)}`);
  onClick("[data-route]", (btn) => { state.thisMonth.route = btn.dataset.route; goTo("bill"); });
};

const BILL_TITLES = { self: "Viện phí của bạn", child: "Viện phí của bé", parent: "Viện phí của ba" };

/**
 * Bệnh viện tư: Song An không dùng được, đây là chỗ giới thiệu Bảo hiểm sức khỏe toàn diện.
 * Có thẻ rồi thì báo đã trả bao nhiêu; chưa có thì cho xem quyền lợi và mua ngay cho các lần sau.
 */
function toanDienNote(bill) {
  const insurerPaid = sumBy(bill.columns, (c) => c.insurer);
  if (insurerPaid > 0) {
    return `<div class="payout">${icon("shield-check", 20)}Bảo hiểm sức khỏe toàn diện trả ${formatVnd(insurerPaid)} (80%)</div>`;
  }
  const total = sumBy(bill.columns, (c) => c.total);
  const owned = state.insurance.toanDien;
  return `<div class="offer-card">
    <div class="offer-head">${icon("gem", 18)}<b>Bảo hiểm sức khỏe toàn diện</b></div>
    <p>Đi bệnh viện tư mà vẫn được trả <b>${Math.round(TOAN_DIEN.rate * 100)}% viện phí</b>, có quầy bảo lãnh nên khỏi ứng tiền.</p>
    <p class="muted">${owned ? `Bạn đã mua ở Tháng ${owned.month}, đang trong thời gian chờ.` : `Phí ${formatVnd(TOAN_DIEN.fee)}/năm. Dùng cho bệnh viện tư; bệnh viện công thì Song An rẻ hơn nhiều.`}</p>
    ${owned ? "" : buyButton("data-buy-toan-dien-here", "Mua bảo hiểm toàn diện cho các lần sau", TOAN_DIEN.fee, "secondary")}
  </div>`;
}

/** Hóa đơn dạng tờ giấy cuộn: từng dòng hiện lần lượt, cuối cùng đóng dấu */
function receiptHtml(event, bill) {
  const sum = (key) => sumBy(bill.columns, (c) => c[key]);
  const insurerPaid = sum("insurer");
  const insurerName = bill.isPrivate ? "BHSK Toàn Diện trả" : "Song An trả";
  const lines = [
    ["Tổng viện phí", sum("total"), ""],
    ["BHYT trả", -sum("bhyt"), "minus"],
    [insurerName, -insurerPaid, "minus"],
  ].filter(([, amount], i) => i === 0 || amount !== 0);
  const share = event.patient === "parent" ? DAD.contributionShare : 1;
  const youLabel = event.patient === "parent" ? "BẠN GÓP (MỘT NỬA)" : "BẠN TRẢ";
  const product = bill.isPrivate ? "BHSK TOÀN DIỆN" : "BHSK SONG AN";

  // khối "Bạn trả" + con dấu tiết kiệm (như hóa đơn ví điện tử)
  let was = 0, stamp;
  if (insurerPaid > 0) {
    const saved = insurerPaid * share;
    was = bill.youPay + saved;
    stamp = `<div class="save-stamp ${bill.isPrivate ? "purple" : ""}"><small>${product} ĐÃ GIÚP BẠN TIẾT KIỆM</small><b>-${formatVnd(saved)}</b></div>`;
  } else if (bill.missed > 0 && !state.insurance.songAn) {
    stamp = `<div class="save-stamp ghost"><small>NẾU CÓ BHSK SONG AN, BẠN CHỈ CẦN TRẢ</small><b>${formatVnd(bill.youPay - bill.missed)}</b>
      <small>TIẾT KIỆM ĐƯỢC THÊM <em>${formatVnd(bill.missed)}</em></small></div>`;
  } else if (bill.isPrivate && bill.youPay > 0) {
    const ifPay = Math.round(sum("total") * (1 - TOAN_DIEN.rate));
    stamp = `<div class="save-stamp ghost purple"><small>NẾU CÓ BHSK TOÀN DIỆN, BẠN CHỈ CẦN TRẢ</small><b>${formatVnd(ifPay)}</b>
      <small>TIẾT KIỆM ĐƯỢC THÊM <em>${formatVnd(bill.youPay - ifPay)}</em></small></div>`;
  } else if (bill.youPay === 0) {
    stamp = `<div class="save-stamp"><small>BHYT ĐÃ TRẢ HẾT</small><b>0đ</b></div>`;
  } else {
    stamp = `<div class="save-stamp red"><b>TỰ TRẢ</b></div>`;
  }
  const delay = 0.25 + lines.length * 0.3;
  return `<div class="receipt">
    <div class="receipt-head">${icon("hospital", 22)}<div><b>${bill.isPrivate ? "BỆNH VIỆN TƯ" : "BỆNH VIỆN CÔNG"}</b><small>${BILL_TITLES[event.patient]}</small></div></div>
    ${lines.map(([label, amount, kind], i) => `<div class="receipt-line ${kind}" style="animation-delay:${0.25 + i * 0.3}s">
      <span>${label}</span><b>${amount < 0 ? "-" : ""}${formatVnd(Math.abs(amount))}</b></div>`).join("")}
    <div class="you-pay" style="animation-delay:${delay}s">
      <span>${youLabel}</span>
      <div>${was > bill.youPay ? `<s>${formatVnd(was)}</s>` : ""}<b>${formatVnd(bill.youPay)}</b></div>
    </div>
    <div class="save-stamp-wrap" style="animation-delay:${delay + 0.35}s">${stamp}</div>
  </div>`;
}

Screens.bill = () => {
  const event = eventFor(currentMonthData());
  const m = state.thisMonth;
  if (!m.bill) {
    m.walletBeforeBill = state.wallet;          // ví vẫn hiện số cũ tới khi bấm Thanh toán
    m.bill = resolveBill(event, m.route);
  }
  const bill = m.bill;
  const showMissed = bill.missed > 0 && !state.insurance.songAn;
  const insurerPaid = sumBy(bill.columns, (c) => c.insurer);
  showCard("", "empty");

  const extra = [
    bill.isPrivate && !insurerPaid ? toanDienNote(bill) : "",
    !bill.isPrivate && !showMissed && !bill.payout ? `<p class="item-popup-caption">${escapeHtml(bill.line)}</p>` : "",
  ].join("");
  const caption = bill.payout && !bill.isPrivate
    ? (event.inpatient ? "Song An bảo lãnh, bạn không phải ứng tiền" : "Ting ting! 2 ngày sau Song An chuyển tiền về ví")
    : bill.isPrivate && insurerPaid ? "Quầy bảo lãnh trực tiếp trả giúp bạn" : "";

  showItemPopup({
    title: "Hóa đơn viện phí",
    itemHtml: receiptHtml(event, bill),
    caption,
    extraHtml: extra,
    button: bill.youPay > 0 ? `Thanh toán ${formatVnd(bill.youPay)}` : "Xong",
    glow: insurerPaid > 0 ? (bill.isPrivate ? "purple" : "blue") : "red",
    onClose: () => {
      m.billPaid = true;
      renderHud();                               // tiền bay khỏi ví
      if (bill.payout) setTimeout(celebrate, 200);
      saveState();
      setTimeout(() => goTo("summary"), 900);
    },
  });
  // mua Bảo hiểm toàn diện ngay trên hóa đơn viện tư
  onClick("[data-buy-toan-dien-here]", (btn) => {
    buyToanDien();
    m.walletBeforeBill -= TOAN_DIEN.fee;
    btn.replaceWith(Object.assign(document.createElement("p"), { className: "muted", textContent: "Đã mua. Thẻ dùng được cho lần sau, sau thời gian chờ." }));
    renderHud();
    saveState();
  });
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
    ${moneyRow("Sinh hoạt", "-" + formatVnd(livingTotal))}
    ${moneyRow("Viện phí tự trả", "-" + formatVnd(m.bill ? m.bill.youPay : 0))}
    ${moneyRow("<b>Còn lại trong ví</b>", m.debtOwed ? `Nợ ${formatVnd(m.debtOwed)}` : formatVnd(state.wallet), m.debtOwed ? "negative" : "positive")}
    <details class="bill-details"><summary>Chi tiết sinh hoạt</summary>
      ${m.living.map((item) => moneyRow(`${item.label} (${item.percent}% lương)`, formatVnd(item.amount))).join("")}</details>
    <div class="knowledge">${icon("lightbulb", 16)}<span>${escapeHtml(eventFor(currentMonthData()).card)}</span></div>
    ${lowStat ? assistantSays(escapeHtml(fillTemplate(LINES.chi_so_thap, { chi_so: PILLARS[lowStat] }))) : ""}
    ${Object.keys(PILLARS).filter((k) => isLow(k) && LOW_STAT[k]).map((k) => `<div class="knowledge bad">${icon("triangle-alert", 16)}${escapeHtml(LOW_STAT[k].ghi_chu)}</div>`).join("")}
    ${actions}`);

  const next = () => goTo(advanceMonth() ? "yearEnd" : "payslip");
  onClick("[data-debt]", (btn) => { handleDebt(btn.dataset.debt); next(); });
  onClick("#next", next);
};
