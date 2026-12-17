// Bảng "Bảo hiểm": xem thẻ, mua Song An, Thẻ Toàn Diện, mua cho ba

function coverageStatus(card, waitMonths) {
  const from = card.month + waitMonths;
  if (state.month >= from) return "Có hiệu lực";
  return waitMonths ? `Đang trong thời gian chờ, từ Tháng ${from}` : `Từ Tháng ${from}`;
}

function ownedSongAnHtml(card) {
  const pkg = SONG_AN_PACKAGES[card.packageIndex];
  return `<div class="package owned"><span class="tag">Đã có</span><br><b>Song An ${pkg.name}</b>
    <div class="muted">Mua ở Tháng ${card.month}</div>
    ${moneyRow("Tai nạn", coverageStatus(card, WAIT_MONTHS.tai_nan))}
    ${moneyRow("Bệnh thông thường", coverageStatus(card, WAIT_MONTHS.default))}
    ${moneyRow("Bệnh hiểm nghèo", coverageStatus(card, WAIT_MONTHS.hiem_ngheo))}
    ${moneyRow("Hạn mức thường, tai nạn còn", formatVnd(pkg.commonLimit - state.usedLimit.common))}
    ${moneyRow("Hạn mức hiểm nghèo còn", formatVnd(pkg.criticalLimit - state.usedLimit.critical))}</div>`;
}

/** Nút mua: không đủ tiền thì khóa và ghi rõ còn thiếu bao nhiêu */
function buyButton(attribute, label, price, className = "") {
  const missing = price - state.wallet;
  return missing > 0
    ? `<button class="btn ${className}" ${attribute} disabled>${label}<small>Ví còn thiếu ${formatVnd(missing)}</small></button>`
    : `<button class="btn ${className}" ${attribute}>${label}<small>Trừ ${formatVnd(price)} từ ví</small></button>`;
}

function songAnOffersHtml() {
  const intro = `<p><b>Song An</b>: dùng ở bệnh viện công kèm Thẻ BHYT, kể cả khoa dịch vụ. Trả 100% chi phí y tế và 50% tiền thuốc mà BHYT chưa trả. Phí theo tuổi ${state.age}:</p>`;
  return intro + SONG_AN_PACKAGES.map((pkg, i) => {
    const price = premiumFor(state.age, i);
    return `<div class="package"><b>Song An ${pkg.name}</b> · ${formatVnd(price)}/năm
      <div class="muted">Hiểm nghèo ${formatVnd(pkg.criticalLimit)} · Thường và tai nạn ${formatVnd(pkg.commonLimit)}</div>
      ${buyButton(`data-buy-song-an="${i}"`, `Mua ${pkg.name}`, price)}</div>`;
  }).join("");
}

function toanDienHtml() {
  const card = state.insurance.toanDien;
  const action = card
    ? `<span class="tag">Đã có từ Tháng ${card.month}</span>`
    : buyButton("data-buy-toan-dien", "Mua Thẻ Toàn Diện", TOAN_DIEN.fee, "secondary");
  return `<div class="package"><b>Thẻ Toàn Diện</b> · ${formatVnd(TOAN_DIEN.fee)}/năm
    <div class="muted">Trả 80% chi phí ở bệnh viện tư. Không dùng ở bệnh viện công.</div>${action}</div>`;
}

function dadHtml() {
  const card = state.insurance.dad, price = premiumFor(DAD.age, 0);
  const action = card
    ? `<span class="tag">Đã mua ở Tháng ${card.month}</span>`
    : buyButton("data-buy-dad", "Mua cho ba", price, "secondary");
  return `<div class="package"><b>Song An cho ba</b> (${DAD.age} tuổi) · ${formatVnd(price)}/năm, Gói 1
    <div class="muted">Mua lúc ba còn khỏe. Bệnh đã có triệu chứng trước khi mua là bệnh có sẵn, không được trả.</div>${action}</div>`;
}

function renderInsurancePanel(message) {
  const songAn = state.insurance.songAn;
  $("#insurance-content").innerHTML = `
    ${message ? `<div class="payout">${escapeHtml(message)}</div>` : ""}
    <div class="sheet-head"><h2>Bảo hiểm của bạn</h2><span class="sheet-wallet">Ví ${formatVnd(state.wallet)}</span></div>
    <p class="muted">Thẻ BHYT do công ty đóng: đang dùng. Mua thêm thì phí trừ thẳng vào ví, hiệu lực 12 tháng.</p>
    ${songAn ? ownedSongAnHtml(songAn) : songAnOffersHtml()}
    ${toanDienHtml()}
    ${dadHtml()}
    <p class="muted">Con dưới 18 tuổi không mua được Song An. Bé dưới 6 tuổi có BHYT trả 100% phần trong danh mục.</p>
    <label style="display:flex;gap:10px;align-items:center;font-weight:500">
      <input type="checkbox" id="sound-toggle" style="width:22px;min-height:22px" ${soundOn ? "checked" : ""}> Bật tiếng "ting ting"</label>
    <button class="btn secondary" id="insurance-close">Đóng</button>`;
}

function openInsurancePanel() {
  renderInsurancePanel();
  $("#insurance-sheet").classList.add("open");
}

function afterPurchase(message) {
  saveState();
  renderHud();
  renderInsurancePanel(message);
}

/** Đóng bảng bảo hiểm, cho thẻ vừa mua nảy lên giữa màn hình, tiền bay khỏi ví */
function showPurchasePopup(cardHtml, price, glow = "blue") {
  $("#insurance-sheet").classList.remove("open");
  showItemPopup({ title: "Mua thành công!", itemHtml: cardHtml, caption: `Phí ${formatVnd(price)}/năm đã trừ vào ví`, button: "Tuyệt", glow });
}

function bindInsurancePanel() {
  $("#hud-insurance").onclick = openInsurancePanel;
  $("#insurance-sheet").addEventListener("click", (e) => {
    const t = e.target;
    if (t.id === "insurance-sheet" || t.id === "insurance-close") return $("#insurance-sheet").classList.remove("open");
    if (t.id === "sound-toggle") return (soundOn = t.checked);
    if (t.dataset.buySongAn != null) {
      const index = Number(t.dataset.buySongAn);
      const price = premiumFor(state.age, index);
      buySongAn(index);
      afterPurchase("Đã mua Song An " + SONG_AN_PACKAGES[index].name);
      showPurchasePopup(songAnCardHtml(index), price);
    } else if (t.hasAttribute("data-buy-toan-dien")) {
      buyToanDien();
      afterPurchase("Đã mua Thẻ Toàn Diện");
      showPurchasePopup(toanDienCardHtml(), TOAN_DIEN.fee, "purple");
    } else if (t.hasAttribute("data-buy-dad")) {
      buySongAnForDad();
      afterPurchase("Đã mua Song An cho ba");
    }
  });
}
