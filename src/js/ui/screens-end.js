// Màn tổng kết năm và mini game "Song An có trả không?"

Screens.yearEnd = () => {
  const t = state.totals;
  const title = pickTitle();
  const card = state.insurance.songAn;
  const packageIndex = card ? card.packageIndex : 0;
  const closing = t.songAnPaid > 0
    ? fillTemplate(LINES.cau_co_song_an, { song_an_tong: formatVnd(t.songAnPaid) })
    : fillTemplate(LINES.cau_chua_co, { tiet_kiem: formatVnd(t.missedSavings) });
  const finalWallet = state.debt ? `Nợ ${formatVnd(state.debt)}` : formatVnd(state.wallet);

  showCard(`<div class="title-card"><div class="muted" style="color:#10201f">Danh hiệu của ${escapeHtml(state.name)}</div>
      <div class="title-name">${escapeHtml(title.name)}</div><div>${escapeHtml(title.text)}</div></div>
    ${moneyRow("Tổng thu cả năm", formatVnd(t.income))}
    ${moneyRow("Chi sinh hoạt", formatVnd(t.living))}
    ${moneyRow("Xui rủi", formatVnd(t.badLuck))}
    ${moneyRow("Viện phí tự trả", formatVnd(t.medical), "negative")}
    ${moneyRow("Song An đã trả", formatVnd(t.songAnPaid), "positive")}
    ${t.songAnPaid === 0 ? moneyRow("Lẽ ra đã tiết kiệm được", formatVnd(t.missedSavings)) : ""}
    ${moneyRow("Ví cuối năm", finalWallet, state.debt ? "negative" : "")}
    ${moneyRow("So với Thẻ Toàn Diện", `Phí ${formatVnd(TOAN_DIEN.fee)} so với Song An ${SONG_AN_PACKAGES[packageIndex].name} ${formatVnd(premiumFor(state.age, packageIndex))}`)}
    <div class="stats" style="margin-top:12px">${Object.entries(PILLARS).map(([k, label]) => `<div class="stat">${label} <b style="background:none;display:inline">${state.stats[k]}</b></div>`).join("")}</div>
    ${assistantSays(escapeHtml(fillTemplate(LINES.ket_thuc, { tu_tra: formatVnd(t.medical), cau_song_an: closing })))}
    <a class="btn" href="${PRODUCT_URL}" target="_blank" rel="noopener">Xem phí Song An<small>Mở trang sản phẩm trên techcombank.com</small></a>
    <button class="btn secondary" id="quiz">Mini game: Song An có trả không?</button>
    <button class="btn secondary" id="again">Chơi lại</button>`);
  onClick("#again", startNewGame);
  onClick("#quiz", () => { state.quiz = { index: 0, score: 0 }; goTo("quiz"); });
};

Screens.quiz = () => {
  const questions = DATA.mini_game;
  const { index, score } = state.quiz;

  if (index >= questions.length) {
    showCard(`<h2>Bạn đúng ${score}/${questions.length} câu</h2>
      <p>${score >= 4 ? "Hiểu Song An còn hơn cả chị An." : "Chơi lại một vòng là thuộc bài liền."}</p>
      <button class="btn" id="back">Về màn tổng kết</button>`);
    return onClick("#back", () => goTo("yearEnd"));
  }

  const q = questions[index];
  showCard(`<span class="tag">Câu ${index + 1}/${questions.length}</span><h2>${escapeHtml(q.q)}</h2>
    <div id="quiz-result"></div>
    <button class="btn" data-answer="yes">Có trả</button>
    <button class="btn secondary" data-answer="no">Không trả</button>`);
  onClick("[data-answer]", (btn) => {
    const correct = (btn.dataset.answer === "yes") === q.a;
    if (correct) state.quiz.score++;
    $$("[data-answer]").forEach((b) => b.remove());
    $("#quiz-result").innerHTML = `<div class="${correct ? "payout" : "knowledge"}">${correct ? "Chuẩn!" : "Chưa đúng."} ${escapeHtml(q.giai_thich)}</div>
      <button class="btn" id="next-question">Câu tiếp</button>`;
    onClick("#next-question", () => { state.quiz.index++; goTo("quiz"); });
  });
};
