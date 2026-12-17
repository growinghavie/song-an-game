// Màn tổng kết năm và mini game "Song An có trả không?"

Screens.yearEnd = () => {
  const t = state.totals;
  const title = pickTitle();
  const badge = pickMoneyBadge();
  const card = state.insurance.songAn;
  const packageIndex = card ? card.packageIndex : 0;
  const closing = t.songAnPaid > 0
    ? fillTemplate(LINES.cau_co_song_an, { song_an_tong: formatVnd(t.songAnPaid) })
    : fillTemplate(LINES.cau_chua_co, { tiet_kiem: formatVnd(t.missedSavings) });
  const finalWallet = state.debt ? `Nợ ${formatVnd(state.debt)}` : formatVnd(state.wallet);

  setTimeout(() => celebrate(true), 300);
  showCard(`<div class="title-card"><div class="title-trophy">${icon("trophy", 28)}</div><div class="title-label">Danh hiệu của ${escapeHtml(state.name)}</div>
      <div class="title-name">${escapeHtml(title.name)}</div><div>${escapeHtml(title.text)}</div>
      <div class="money-badge">${icon("hand-coins", 16)}<b>${escapeHtml(badge.name)}</b><span>${escapeHtml(badge.text)}</span></div></div>
    ${moneyRow("Tổng thu cả năm", formatVnd(t.income))}
    ${moneyRow("Chi sinh hoạt", formatVnd(t.living))}
    ${moneyRow("Xui rủi", formatVnd(t.badLuck))}
    ${moneyRow("Viện phí tự trả", formatVnd(t.medical), "negative")}
    ${moneyRow("Song An đã trả", formatVnd(t.songAnPaid), "positive")}
    ${t.songAnPaid === 0 ? moneyRow("Lẽ ra đã tiết kiệm được", formatVnd(t.missedSavings)) : ""}
    ${moneyRow("Ví cuối năm", finalWallet, state.debt ? "negative" : "")}
    <h3 class="section-title">Phí một năm</h3>
    ${moneyRow(`Song An ${SONG_AN_PACKAGES[packageIndex].name} <span class="muted">(viện công + BHYT)</span>`, formatVnd(premiumFor(state.age, packageIndex)), "positive")}
    ${moneyRow(`Thẻ Toàn Diện <span class="muted">(chỉ viện tư)</span>`, formatVnd(TOAN_DIEN.fee))}
    <h3 class="section-title">Chỉ số cuối năm</h3>
    <div class="final-stats">${Object.entries(PILLARS).map(([k, label]) => `<div class="final-stat pillar-${k}">${icon(PILLAR_ICONS[k], 18)}<b>${state.stats[k]}</b><span>${label}</span></div>`).join("")}</div>
    ${assistantSays(escapeHtml(fillTemplate(LINES.ket_thuc, { tu_tra: formatVnd(t.medical), cau_song_an: closing })))}
    <button class="btn secondary" id="share">Lưu thẻ tổng kết để khoe</button>
    <div id="share-area"></div>
    <a class="btn" href="${PRODUCT_URL}" target="_blank" rel="noopener">Xem phí Song An<small>Mở trang sản phẩm trên techcombank.com</small></a>
    <button class="btn secondary" id="again">Chơi lại</button>
    ${DISCLAIMER_HTML}`);
  onClick("#again", startNewGame);
  onClick("#share", (btn) => { btn.remove(); showShareCard(title, badge); });
};
