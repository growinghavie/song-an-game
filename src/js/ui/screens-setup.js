// Màn mở đầu, tạo nhân vật, nhánh troll lương 5 triệu, Tháng 0

const LANDLORD_ART = `<svg viewBox="0 0 320 120" width="100%" aria-hidden="true">
  <rect width="320" height="120" rx="16" fill="#ffe2d6"/>
  <circle cx="90" cy="60" r="22" fill="#10201f"/><rect x="72" y="80" width="36" height="30" rx="8" fill="#10201f"/>
  <circle cx="230" cy="58" r="24" fill="#ff5a3c"/><rect x="210" y="80" width="40" height="30" rx="8" fill="#ff5a3c"/>
  <path d="M150 50h40M150 62h30M150 74h40" stroke="#ff5a3c" stroke-width="5" stroke-linecap="round"/></svg>`;

Screens.intro = () => {
  const saved = loadSavedState();
  const resume = canResume(saved);
  showCard(`<span class="tag">Nhập vai</span>
    <h1 class="intro-title">MỘT NĂM ĐI LÀM</h1>
    <p>Bạn nhập vai "nô lệ tư bản" phải đi làm 12 tháng: nhận lương đều đặn, giữ ví tiền cẩn thận, chăm sóc sức khỏe, vun vén gia đình và các mối quan hệ tốt đẹp.</p>
    <button class="btn" id="play">Chơi</button>
    ${resume ? `<button class="btn secondary" id="resume">Chơi tiếp Tháng ${saved.month}</button>` : ""}
    ${DISCLAIMER_HTML}`);
  onClick("#play", startNewGame);
  if (resume) onClick("#resume", () => { state = saved; rebuildHero(); goTo(state.screen); });
};

/** Nút chọn kiểu chip, `field` là tên thuộc tính trong state */
const chip = (field, value, label) =>
  `<button class="chip" data-field="${field}" data-value="${escapeHtml(value)}" aria-pressed="${String(state[field]) === String(value)}">${escapeHtml(label)}</button>`;

// ---------- Tạo nhân vật kiểu tủ đồ: tên ở trên, nhân vật xem trước trên bản đồ, các tab lựa chọn bên dưới ----------

const LOOK_SWATCHES = {
  skin: [0xf6d3b3, 0xf1c19d, 0xd9a477, 0xb07a4f, 0x7a4e2d],
  hair: [0x10201f, 0x3a2a20, 0x7a4a2a, 0xb5651d, 0x6b3fa0],
  shirt: [0x1f7a8c, 0xff5a3c, 0xffffff, 0x17a673, 0xffd23f, 0x2f6fd6, 0xf472b6, 0x10201f],
  pants: [0x2b3a4a, 0x10201f, 0x8b6b4a, 0x5b7fa6, 0xdedede],
};
const AGE_PRESETS = [22, 26, 30, 35, 45, 55];
const SALARY_PRESETS = [8, 12, 15, 20, 30];

const SETUP_TABS = [
  { id: "ban", icon: "user", label: "Bạn" },
  { id: "gia_dinh", icon: "house", label: "Gia đình" },
  { id: "cong_viec", icon: "briefcase", label: "Công ty" },
  { id: "luong", icon: "banknote", label: "Lương" },
  { id: "ngoai_hinh", icon: "shirt", label: "Ngoại hình" },
];

/** Ô lựa chọn trong lưới, giống ô đồ trong game thay đồ */
const tile = (attrs, selected, inner) =>
  `<button class="setup-tile ${selected ? "selected" : ""}" ${attrs}>${inner}</button>`;

/** Nội dung từng tab */
const SETUP_TAB_CONTENT = {
  ban: () => `
    <div class="setup-label">Giới tính</div>
    <div class="setup-grid">
      ${tile(`data-set="gender" data-value="${GENDER.MALE}"`, state.gender === GENDER.MALE, `${icon("user", 26)}<span>Nam</span>`)}
      ${tile(`data-set="gender" data-value="${GENDER.FEMALE}"`, state.gender === GENDER.FEMALE, `${icon("user", 26)}<span>Nữ</span>`)}
    </div>
    <div class="setup-label">Tuổi (18 đến 60)</div>
    <div class="age-stepper">
      <button class="round-btn" data-age-step="-1" aria-label="Bớt 1 tuổi">${icon("minus", 18)}</button>
      <b id="age-value">${state.age}</b>
      <button class="round-btn" data-age-step="1" aria-label="Thêm 1 tuổi">${icon("plus", 18)}</button>
    </div>
    <div class="setup-grid small">${AGE_PRESETS.map((a) => tile(`data-set="age" data-value="${a}"`, state.age === a, `<span>${a}</span>`)).join("")}</div>`,

  gia_dinh: () => `
    <div class="setup-grid">
      ${tile(`data-set="family" data-value="${FAMILY.SINGLE}"`, state.family === FAMILY.SINGLE, `${icon("heart", 26)}<span>Chưa có con</span><small>Ở trọ, đi xe máy</small>`)}
      ${tile(`data-set="family" data-value="${FAMILY.PARENT}"`, state.family === FAMILY.PARENT, `${icon("baby", 26)}<span>Đã có con</span><small>Bé 2 tuổi đi nhà trẻ</small>`)}
    </div>`,

  cong_viec: () => `
    <div class="setup-grid">${COMPANIES.map((c) => tile(`data-set="company" data-value="${escapeHtml(c)}"`, state.company === c, `${icon("briefcase", 22)}<span>${escapeHtml(c)}</span>`)).join("")}</div>`,

  luong: () => `
    <div class="setup-label">Lương mỗi tháng (triệu đồng)</div>
    <input id="salary" type="number" inputmode="decimal" min="1" max="${RULES.luong.toi_da / 1e6}" step="0.5" value="${state.salary / 1e6}">
    <div class="muted" id="salary-error"></div>
    <div class="setup-grid small">${SALARY_PRESETS.map((v) => tile(`data-set="salary" data-value="${v * 1e6}"`, state.salary === v * 1e6, `<span>${v}tr</span>`)).join("")}</div>`,

  ngoai_hinh: () => Object.entries({ skin: "Màu da", hair: "Tóc", shirt: "Áo", pants: "Quần" }).map(([part, label]) => `
    <div class="setup-label">${label}</div>
    <div class="swatches">${LOOK_SWATCHES[part].map((color) => {
      const hex = "#" + color.toString(16).padStart(6, "0");
      return `<button class="swatch ${state.look[part] === color ? "selected" : ""}" data-look="${part}" data-color="${color}" style="background:${hex}" aria-label="${label} ${hex}"></button>`;
    }).join("")}</div>`).join(""),
};

/** Chọn ngẫu nhiên toàn bộ nhân vật */
function randomizeCharacter() {
  state.gender = pickRandom([GENDER.MALE, GENDER.FEMALE]);
  state.family = pickRandom([FAMILY.SINGLE, FAMILY.PARENT]);
  state.age = Math.round(randomBetween(20, 45));
  state.company = pickRandom(COMPANIES);
  state.salary = pickRandom(SALARY_PRESETS) * 1e6;
  state.look = Object.fromEntries(Object.entries(LOOK_SWATCHES).map(([part, colors]) => [part, pickRandom(colors)]));
  state.name = "";
  state.name = defaultName();
}

Screens.setup = () => {
  const tab = state.setupTab || "ban";
  showCard(`
    <div class="setup-top">
      <label class="name-card">${icon("pencil", 16)}<input id="name" maxlength="20" placeholder="Đặt tên nhân vật" value="${escapeHtml(state.name)}"></label>
      <button class="round-btn labeled" id="random">${icon("shuffle", 18)}<small>Ngẫu nhiên</small></button>
      <button class="round-btn labeled ok" id="start">${icon("check", 20)}<small>OK</small></button>
    </div>
    <div class="setup-summary">${escapeHtml(state.gender === GENDER.FEMALE ? "Nữ" : "Nam")} · ${state.age} tuổi · ${hasKids() ? "Có con" : "Độc thân"} · ${escapeHtml(state.company)} · ${formatVnd(state.salary)}</div>
    <div class="setup-tabs" role="tablist">${SETUP_TABS.map((t) =>
      `<button role="tab" class="setup-tab ${t.id === tab ? "active" : ""}" data-tab="${t.id}" aria-selected="${t.id === tab}">${icon(t.icon, 20)}<small>${t.label}</small></button>`).join("")}</div>
    <div class="setup-panel">${SETUP_TAB_CONTENT[tab]()}</div>`, "setup-sheet");

  const rerender = () => { state.name = $("#name").value.trim(); goTo("setup"); };
  onClick("[data-tab]", (btn) => { state.setupTab = btn.dataset.tab; rerender(); });
  onClick("[data-set]", (btn) => {
    const field = btn.dataset.set;
    state[field] = ["age", "salary"].includes(field) ? Number(btn.dataset.value) : btn.dataset.value;
    if (field === "company") updateCompanySign();
    rebuildHero();
    rerender();
  });
  onClick("[data-age-step]", (btn) => {
    state.age = Math.max(18, Math.min(60, state.age + Number(btn.dataset.ageStep)));
    rebuildHero();
    rerender();
  });
  onClick("[data-look]", (btn) => {
    state.look = { ...state.look, [btn.dataset.look]: Number(btn.dataset.color) };
    rebuildHero();
    rerender();
  });
  onClick("#random", () => { randomizeCharacter(); rebuildHero(); updateCompanySign(); goTo("setup"); });
  const salaryInput = $("#salary");
  if (salaryInput) salaryInput.addEventListener("change", () => {
    const salary = Math.round(parseFloat(salaryInput.value) * 1e6);
    if (salary > 0 && salary <= RULES.luong.toi_da) { state.salary = salary; rerender(); }
    else $("#salary-error").textContent = "Nhập lương theo triệu đồng, ví dụ 12 hoặc 15.5";
  });

  onClick("#start", () => {
    state.name = $("#name").value.trim() || defaultName();
    rebuildHero();
    goTo(state.salary < RULES.luong.duoi_muc_nay_la_troll ? "troll" : "month0");
  });
};

Screens.troll = () => {
  showCard(`${LANDLORD_ART}
    <h2 style="margin-top:14px">Chủ nhà đang rượt bạn</h2>
    <p>Lương ${formatVnd(state.salary)}, tiền nhà 4 triệu, ăn mì gói tới tháng thứ 3 thì bạn đã nợ 12 tháng tiền nhà. Chủ nhà cầm chổi đứng trước cửa.</p>
    <p><b>Bạn cần nâng cao thu nhập trước đã.</b></p>
    <button class="btn" id="back">Chọn lại mức lương</button>`);
  onClick("#back", () => { state.salary = RULES.luong.mac_dinh; state.setupTab = "luong"; goTo("setup"); });
};

/** Thẻ BHYT dạng hình thẻ, hiện như công ty vừa phát */
function bhytCardHtml() {
  return `<div class="bhyt-card">
    <div class="bhyt-head"><span class="bhyt-logo">${icon("shield-check", 22)}</span><div><b>THẺ BẢO HIỂM Y TẾ</b><small>Bản minh họa trong game</small></div></div>
    <div class="bhyt-name">${escapeHtml(state.name.toUpperCase())}</div>
    <div class="bhyt-row"><span>Đơn vị</span><b>${escapeHtml(state.company)}</b></div>
    <div class="bhyt-row"><span>Nơi khám ban đầu</span><b>Bệnh viện quận</b></div>
    <div class="bhyt-row"><span>Giá trị sử dụng</span><b>01/01 - 31/12</b></div>
  </div>`;
}

// Tháng 0 chia 2 popup: (1) công ty phát Thẻ BHYT, (2) hỏi có muốn mua thêm bảo hiểm sức khỏe không
Screens.month0 = () => {
  if (!state.month0Step || state.month0Step === 1) {
    // công ty phát thẻ: thẻ BHYT nảy lên giữa màn hình như nhận vật phẩm
    showCard("", "empty");
    showItemPopup({
      title: `${escapeHtml(state.company)} phát cho bạn`,
      itemHtml: bhytCardHtml(),
      caption: "Thẻ BHYT, công ty đóng 100%",
      button: "Nhận thẻ",
      glow: "gold",
      onClose: () => { state.month0Step = 2; goTo("month0"); },
    });
    return;
  }

  // bước 2: hai thẻ bảo hiểm nảy lên giữa màn hình, chạm thẻ nào thì chọn thẻ đó
  const start = () => { state.month0Step = 1; state.month = 1; goTo("payslip"); };
  showCard("", "empty");
  showItemPopup({
    title: `${escapeHtml(state.name)} có muốn mua Bảo hiểm sức khỏe không?`,
    itemHtml: `<div class="offer-cards">
      <button class="offer-pick" data-pick="song_an">${offerSongAnCard()}</button>
      <button class="offer-pick" data-pick="toan_dien">${offerToanDienCard()}</button>
    </div>`,
    caption: `Ví đang có ${formatVnd(state.wallet)} · phí theo tuổi ${state.age}`,
    extraHtml: `<div id="offer-detail" class="offer-detail"></div>`,
    button: "Để sau, vào Tháng 1",
    glow: "blue",
    onClose: start,
  });
  $("#item-popup").classList.add("two-cards");
  let pick = "song_an";
  let pkgIndex = SONG_AN_PACKAGES.findIndex((_, i) => premiumFor(state.age, i) <= state.wallet);
  if (pkgIndex < 0) pkgIndex = 0;

  const renderDetail = () => {
    document.querySelectorAll(".offer-pick").forEach((el) => el.classList.toggle("picked", el.dataset.pick === pick));
    const box = $("#offer-detail");
    if (pick === "song_an") {
      const price = premiumFor(state.age, pkgIndex);
      box.innerHTML = `<div class="pkg-chips">${SONG_AN_PACKAGES.map((pkg, i) => {
        const p = premiumFor(state.age, i);
        return `<button class="pkg-chip ${i === pkgIndex ? "on" : ""}" data-pkg="${i}" ${p > state.wallet ? "disabled" : ""}>
          <b>${pkg.name}</b><small>${formatVnd(p)}</small></button>`;
      }).join("")}</div>
        ${buyLine(price, `Mua Song An ${SONG_AN_PACKAGES[pkgIndex].name}`)}`;
      onClick("[data-pkg]", (btn) => { pkgIndex = Number(btn.dataset.pkg); renderDetail(); });
    } else {
      box.innerHTML = `<p class="offer-note">Trả ${Math.round(TOAN_DIEN.rate * 100)}% viện phí bệnh viện tư, có quầy bảo lãnh trực tiếp: khỏi ứng tiền</p>
        ${buyLine(TOAN_DIEN.fee, "Mua Toàn Diện")}`;
    }
    onClick("#offer-buy", buy);
  };

  const buyLine = (price, label) => price > state.wallet
    ? `<button class="btn offer-buy" disabled>Ví còn thiếu ${formatVnd(price - state.wallet)}</button>
       <p class="offer-note">Để dành tiền, mua sau ở nút Bảo hiểm</p>`
    : `<button class="btn offer-buy" id="offer-buy">${label} · ${formatVnd(price)}</button>`;

  const buy = () => {
    const layer = $("#item-popup");
    layer.hidden = true; layer.innerHTML = ""; layer.classList.remove("two-cards");
    let price, cardHtml;
    if (pick === "song_an") { price = premiumFor(state.age, pkgIndex); buySongAn(pkgIndex); cardHtml = songAnCardHtml(pkgIndex); }
    else { price = TOAN_DIEN.fee; buyToanDien(); cardHtml = toanDienCardHtml(); }
    renderHud();                       // tiền bay khỏi ví ngay lúc thẻ hiện ra
    celebrate();
    showItemPopup({
      title: "Mua thành công!",
      itemHtml: cardHtml,
      caption: `Phí ${formatVnd(price)}/năm đã trừ vào ví`,
      button: "Vào Tháng 1",
      glow: pick === "song_an" ? "blue" : "purple",
      onClose: start,
    });
  };

  onClick("[data-pick]", (btn) => { pick = btn.dataset.pick; renderDetail(); });
  renderDetail();
};

/** Thẻ chào mua (gọn hơn thẻ đã mua): tên sản phẩm, logo, 2 dòng quyền lợi, giá từ */
function offerSongAnCard() {
  const cheapest = premiumFor(state.age, 0);
  return `<div class="ins-card song-an-card offer">
    <div class="ins-card-head">${icon("shield-check", 18)}<b>SONG AN</b>${techcomLogoHtml()}</div>
    <div class="ins-card-pkg">Bảo hiểm sức khỏe Song An</div>
    <div class="bhyt-row"><span>Dùng ở</span><b>Bệnh viện công</b></div>
    <div class="bhyt-row"><span>Phí từ</span><b>${formatVnd(cheapest)}/năm</b></div>
  </div>`;
}

function offerToanDienCard() {
  return `<div class="ins-card toan-dien-card offer">
    <div class="ins-card-head">${icon("gem", 18)}<b>TOÀN DIỆN</b>${techcomLogoHtml()}</div>
    <div class="ins-card-pkg">Bảo hiểm sức khỏe Toàn Diện</div>
    <div class="bhyt-row"><span>Dùng ở</span><b>Bệnh viện tư · bảo lãnh</b></div>
    <div class="bhyt-row"><span>Phí</span><b>${formatVnd(TOAN_DIEN.fee)}/năm</b></div>
  </div>`;
}
