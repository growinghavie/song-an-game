// Màn mở đầu, tạo nhân vật, nhánh troll lương 5 triệu, Tháng 0

const INTRO_ART = `<svg viewBox="0 0 320 150" width="100%" aria-hidden="true">
  <rect width="320" height="150" rx="18" fill="#ffd23f"/>
  <rect x="118" y="18" width="84" height="124" rx="14" fill="#10201f"/><rect x="125" y="30" width="70" height="98" rx="8" fill="#fff"/>
  <rect x="132" y="40" width="56" height="30" rx="6" fill="#ff5a3c"/>
  <text x="160" y="60" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">Ví</text>
  <rect x="132" y="78" width="40" height="6" rx="3" fill="#17a673"/><rect x="132" y="90" width="50" height="6" rx="3" fill="#0f3b3a"/>
  <rect x="132" y="102" width="30" height="6" rx="3" fill="#ff5a3c"/>
  <circle cx="62" cy="76" r="30" fill="#ff5a3c"/><text x="62" y="83" font-size="20" font-weight="800" fill="#fff" text-anchor="middle">12</text>
  <text x="62" y="120" font-size="12" font-weight="700" fill="#10201f" text-anchor="middle">tháng</text>
  <path d="M240 50l12 22 24 4-18 16 4 24-22-12-22 12 4-24-18-16 24-4z" fill="#fff"/></svg>`;

const LANDLORD_ART = `<svg viewBox="0 0 320 120" width="100%" aria-hidden="true">
  <rect width="320" height="120" rx="16" fill="#ffe2d6"/>
  <circle cx="90" cy="60" r="22" fill="#10201f"/><rect x="72" y="80" width="36" height="30" rx="8" fill="#10201f"/>
  <circle cx="230" cy="58" r="24" fill="#ff5a3c"/><rect x="210" y="80" width="40" height="30" rx="8" fill="#ff5a3c"/>
  <path d="M150 50h40M150 62h30M150 74h40" stroke="#ff5a3c" stroke-width="5" stroke-linecap="round"/></svg>`;

Screens.intro = () => {
  const saved = loadSavedState();
  const resume = canResume(saved);
  showCard(`${INTRO_ART}
    <h1 style="margin-top:16px">Một năm đi làm</h1>
    <p>Bạn là nhân viên Marketing. 12 tháng, tháng nào vũ trụ cũng ép bạn dính một biến cố. Giữ ví, giữ sức khỏe, giữ cả sếp lẫn ba má. Khoảng 5 phút.</p>
    <button class="btn" id="play">Chơi</button>
    ${resume ? `<button class="btn secondary" id="resume">Chơi tiếp Tháng ${saved.month}</button>` : ""}
    ${DISCLAIMER_HTML}`);
  onClick("#play", startNewGame);
  if (resume) onClick("#resume", () => { state = saved; rebuildHero(); goTo(state.screen); });
};

/** Nút chọn kiểu chip, `field` là tên thuộc tính trong state */
const chip = (field, value, label) =>
  `<button class="chip" data-field="${field}" data-value="${escapeHtml(value)}" aria-pressed="${String(state[field]) === String(value)}">${escapeHtml(label)}</button>`;

Screens.setup = () => {
  showCard(`<h2>Tạo nhân vật</h2>
    <label>Giới tính</label><div class="chips">${chip("gender", GENDER.MALE, "Nam")}${chip("gender", GENDER.FEMALE, "Nữ")}</div>
    <label>Bối cảnh</label><div class="chips">${chip("family", FAMILY.SINGLE, "Chưa có con")}${chip("family", FAMILY.PARENT, "Đã có con")}</div>
    <label for="age">Tuổi (18 đến 60)</label>
    <input id="age" type="number" inputmode="numeric" min="18" max="60" value="${state.age}"><div class="muted" id="age-error"></div>
    <label>Nơi làm việc</label><div class="chips">${COMPANIES.map((c) => chip("company", c, c)).join("")}</div>
    <label>Mức lương</label><div class="chips">${chip("salaryTier", "5", "5 triệu")}${chip("salaryTier", "12", "12 triệu")}${chip("salaryTier", "20", "20 triệu")}</div>
    <label for="name">Tên nhân vật</label><input id="name" maxlength="20" placeholder="Ví dụ: Minh" value="${escapeHtml(state.name)}">
    <button class="btn" id="start">Vào game</button>`);

  // chọn chip: cập nhật state và xem trước nhân vật ngay trên bản đồ
  onClick(".chip", (btn) => {
    const field = btn.dataset.field;
    state[field] = btn.dataset.value;
    $$(`[data-field=${field}]`).forEach((other) => other.setAttribute("aria-pressed", other === btn));
    if (field === "gender") rebuildHero();
    if (field === "company") updateCompanySign();
  });
  $("#age").addEventListener("input", () => {
    const age = parseInt($("#age").value, 10);
    if (age >= 18 && age <= 60) { state.age = age; rebuildHero(); }
  });

  onClick("#start", () => {
    const age = parseInt($("#age").value, 10);
    if (!(age >= 18 && age <= 60)) {
      $("#age-error").textContent = "Song An nhận người từ 18 đến 60 tuổi, nhập lại giúp mình nha";
      return;
    }
    state.age = age;
    state.name = $("#name").value.trim() || defaultName();
    rebuildHero();
    goTo(state.salaryTier === "5" ? "troll" : "month0");
  });
};

Screens.troll = () => {
  showCard(`${LANDLORD_ART}
    <h2 style="margin-top:14px">Chủ nhà đang rượt bạn</h2>
    <p>Lương 5 triệu, tiền nhà 4 triệu, ăn mì gói tới tháng thứ 3 thì bạn đã nợ 12 tháng tiền nhà. Chủ nhà cầm chổi đứng trước cửa.</p>
    <p><b>Bạn cần nâng cao thu nhập trước đã.</b></p>
    <button class="btn" id="back">Chọn lại mức lương</button>`);
  onClick("#back", () => { state.salaryTier = "12"; goTo("setup"); });
};

Screens.month0 = () => {
  const family = hasKids()
    ? personalize("Bạn có chồng/vợ và một bé 2 tuổi vừa đi nhà trẻ.")
    : "Độc thân, ở trọ, đi làm bằng xe máy.";
  showCard(`<span class="tag">Tháng 0</span>
    <h2>Chào ${escapeHtml(state.name)}, nhân viên Marketing tại ${escapeHtml(state.company)}</h2>
    <p>${family} Trong ví có ${formatVnd(state.wallet)} tiền tiết kiệm. Lương sẽ về đầu mỗi tháng, khoảng ${state.salaryTier} triệu.</p>
    <div class="knowledge">${icon("shield-check", 16)}Phòng nhân sự vừa gửi Thẻ BHYT do công ty đóng. Thẻ đã nằm trong ví của bạn.</div>
    ${assistantSays(LINES.chao)}
    <button class="btn" id="next">Bắt đầu Tháng 1</button>`);
  onClick("#next", () => { state.month = 1; goTo("payslip"); });
};
