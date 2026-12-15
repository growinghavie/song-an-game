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
    <button class="btn secondary" id="quiz">Mini game: Song An có trả không?</button>
    <button class="btn secondary" id="again">Chơi lại</button>
    ${DISCLAIMER_HTML}`);
  onClick("#again", startNewGame);
  onClick("#share", (btn) => { btn.remove(); showShareCard(title, badge); });
  onClick("#quiz", () => { state.quiz = { index: 0, score: 0, order: pickQuizQuestions() }; goTo("quiz"); });
};

/** Bốc ngẫu nhiên vài câu trong kho mini game, mỗi lần chơi một bộ khác */
function pickQuizQuestions() {
  const order = DATA.mini_game.map((_, i) => i).sort(() => Math.random() - 0.5);
  return order.slice(0, RULES.mini_game_so_cau);
}

Screens.quiz = () => {
  const questions = state.quiz.order.map((i) => DATA.mini_game[i]);
  const { index, score } = state.quiz;

  if (index >= questions.length) {
    showCard(`<h2>Bạn đúng ${score}/${questions.length} câu</h2>
      <p>${score >= 4 ? "Hiểu Song An còn hơn cả chị An." : "Chơi lại một vòng là thuộc bài liền."}</p>
      <button class="btn" id="back">Về màn tổng kết</button>`);
    return onClick("#back", () => goTo("yearEnd"));
  }

  const q = questions[index];
  showCard(`<span class="tag">Câu ${index + 1}/${questions.length}</span>
    <div class="swipe-card" id="swipe-card"><h2>${escapeHtml(q.q)}</h2>
      <div class="swipe-hint muted" id="swipe-hint"><span>← Quẹt trái: Không trả</span><span>Quẹt phải: Có trả →</span></div></div>
    <div id="quiz-result"></div>
    <button class="btn" data-answer="yes">Có trả</button>
    <button class="btn secondary" data-answer="no">Không trả</button>`);

  const answer = (saysYes) => {
    if (!$("[data-answer]")) return; // đã trả lời rồi
    const correct = saysYes === q.a;
    if (correct) state.quiz.score++;
    $$("[data-answer]").forEach((b) => b.remove());
    $("#swipe-hint").remove();
    $("#quiz-result").innerHTML = `<div class="${correct ? "payout" : "knowledge"}">${correct ? "Chuẩn!" : "Chưa đúng."} ${escapeHtml(q.giai_thich)}</div>
      <button class="btn" id="next-question">Câu tiếp</button>`;
    onClick("#next-question", () => { state.quiz.index++; goTo("quiz"); });
  };
  onClick("[data-answer]", (btn) => answer(btn.dataset.answer === "yes"));
  bindSwipe($("#swipe-card"), answer);
};

/** Quẹt thẻ sang phải (true) hoặc trái (false), quá 80px thì tính là trả lời */
function bindSwipe(card, onSwipe) {
  let startX = null;
  card.addEventListener("pointerdown", (e) => { startX = e.clientX; card.setPointerCapture(e.pointerId); });
  card.addEventListener("pointermove", (e) => {
    if (startX !== null) card.style.transform = `translateX(${e.clientX - startX}px) rotate(${(e.clientX - startX) / 30}deg)`;
  });
  card.addEventListener("pointerup", (e) => {
    const dx = e.clientX - startX;
    startX = null;
    card.style.transform = "";
    if (Math.abs(dx) > 80) onSwipe(dx > 0);
  });
}
