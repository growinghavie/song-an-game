// Các mảnh giao diện dùng chung: HUD, thẻ câu chuyện, chị An, thông báo, âm thanh

const SCREENS_WITHOUT_HUD = ["intro", "troll"];   // màn tạo nhân vật vẫn hiện HUD để thấy 4 chỉ số

const ASSISTANT_AVATAR = `<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="20" cy="20" r="20" fill="#1a8cff"/><circle cx="20" cy="16" r="7" fill="#ffe2d6"/>
  <path d="M8 34c2-7 7-10 12-10s10 3 12 10" fill="#ffe2d6"/>
  <path d="M12 15c0-6 4-9 8-9s9 3 9 9c-2-3-5-4-9-4s-6 2-8 4z" fill="#10201f"/></svg>`;

/** Khung lời thoại của chị An. `html` phải đã được escape nếu đến từ dữ liệu */
const assistantSays = (html) => `<div class="assistant">${ASSISTANT_AVATAR}<div><b>Chị An</b><br>${html}</div>
  <button class="assistant-close" aria-label="Đóng lời nhắn của chị An">×</button></div>`;

/** Ghi chú pháp lý, hiện ở màn mở đầu và tổng kết năm (R31) */
const DISCLAIMER_HTML = `<p class="disclaimer">Game demo phục vụ học tập. Số liệu viện phí minh họa. Quyền lợi và biểu phí theo brochure Bảo hiểm sức khỏe Song An và Quy tắc 99/2026/QĐ-TCGIns.</p>`;

const moneyRow = (label, amount, className = "") =>
  `<div class="row"><span>${label}</span><span class="${className}">${amount}</span></div>`;

/** Icon cho 4 trụ cột, dùng ở HUD, nút lựa chọn, tổng kết năm */
const PILLAR_ICONS = { tien_bac: "coins", cong_viec: "briefcase", suc_khoe: "heart-pulse", gia_dinh: "house-plus" };

/** Pháo giấy khi được bảo hiểm trả tiền hoặc nhận danh hiệu (canvas-confetti) */
function celebrate(big = false) {
  if (typeof confetti !== "function" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#1a8cff", "#38bdf8", "#ffd23f", "#17a673", "#ffffff"];
  if (big) {
    confetti({ particleCount: 140, spread: 100, origin: { x: 0.8, y: 0.35 }, colors, zIndex: 20 });
    setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { x: 0.6, y: 0.3 }, colors, zIndex: 20 }), 350);
  } else {
    confetti({ particleCount: 60, spread: 70, origin: { x: 0.8, y: 0.5 }, colors, zIndex: 20, scalar: 0.8 });
  }
}

// ---------- Ví tiền: mỗi lần đổi thì số chạy dần, tiền +/- bay ra, đồng xu bay vào hoặc ra khỏi ví ----------
let shownWallet = null;

/** Số tiền ví đang hiển thị. Lúc hóa đơn chưa bấm "Thanh toán" thì vẫn hiện số trước khi trả */
function walletToShow() {
  const m = state.thisMonth;
  if (state.screen === "bill" && m && m.bill && !m.billPaid && m.walletBeforeBill !== undefined) return m.walletBeforeBill;
  return state.wallet;
}

function updateWalletDisplay() {
  const el = $("#hud-wallet");
  const target = walletToShow();
  el.style.color = target < 0 ? "#ff9c88" : "#fff";
  if (shownWallet === null || world.preview) {
    shownWallet = target;
    el.textContent = formatVnd(target);
    return;
  }
  if (target === shownWallet) return;
  const from = shownWallet, delta = target - from;
  shownWallet = target;
  floatMoney(delta);
  flyCoins(delta > 0);
  vibrate(delta > 0 ? 15 : 35);
  const box = $("#hud .hud-wallet-box");
  box.classList.remove("gain", "loss");
  void box.offsetWidth;
  box.classList.add(delta > 0 ? "gain" : "loss");
  const start = performance.now(), duration = 800;
  const step = (now) => {
    const p = Math.min(1, (now - start) / duration), eased = 1 - Math.pow(1 - p, 3);
    el.textContent = formatVnd(Math.round(from + delta * eased));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Số "+1.000.000đ" / "-627.500đ" bay ra cạnh ví rồi mờ dần */
function floatMoney(delta) {
  const rect = $("#hud-wallet").getBoundingClientRect();
  const tag = document.createElement("div");
  tag.className = `money-float ${delta > 0 ? "gain" : "loss"}`;
  tag.textContent = (delta > 0 ? "+" : "-") + formatVnd(Math.abs(delta));
  tag.style.left = `${rect.left}px`;
  tag.style.top = `${rect.bottom + 4}px`;
  document.body.appendChild(tag);
  setTimeout(() => tag.remove(), 1600);
}

/** Đồng xu bay từ giữa màn hình vào ví (được tiền) hoặc từ ví ra (mất tiền) */
function flyCoins(gain) {
  const wallet = $("#hud-wallet-icon").getBoundingClientRect();
  const wx = wallet.left + wallet.width / 2, wy = wallet.top + wallet.height / 2;
  const cx = innerWidth / 2, cy = innerHeight * 0.45;
  for (let i = 0; i < 7; i++) {
    const coin = document.createElement("div");
    coin.className = "fly-coin";
    const [x0, y0, x1, y1] = gain ? [cx, cy, wx, wy] : [wx, wy, cx + (i - 3) * 22, cy + 60];
    coin.style.left = `${x0}px`;
    coin.style.top = `${y0}px`;
    document.body.appendChild(coin);
    setTimeout(() => {
      coin.style.transform = `translate(${x1 - x0}px, ${y1 - y0}px) scale(${gain ? 0.6 : 1})`;
      coin.style.opacity = gain ? "1" : "0";
    }, 30 + i * 70);
    setTimeout(() => coin.remove(), 1200 + i * 70);
  }
}

function renderHud() {
  const visible = !SCREENS_WITHOUT_HUD.includes(state.screen);
  $("#hud").hidden = !visible;
  $("#controls-help").hidden = !visible || isTouchDevice() || world.preview;
  $("#touch-controls").hidden = !visible || !world.ready || world.preview; // màn tạo nhân vật không cần đi lại
  $("#crosshair").hidden = !visible || !world.firstPerson;
  if (!visible) return;

  updateWalletDisplay();
  $("#hud-month").innerHTML = `<span>${state.month === 0 ? "Tháng 0" : `Tháng ${state.month}/12`}</span>
    <span class="month-track">${Array.from({ length: 12 }, (_, i) => `<i class="${i < state.month ? "done" : ""}"></i>`).join("")}</span>`;
  renderStats();
}

/** Vẽ 4 thanh chỉ số một lần, sau đó chỉ cập nhật để thanh trượt mượt và hiện +/- khi đổi */
let shownStats = null;
function renderStats() {
  const box = $("#hud-stats");
  if (!box.children.length) {
    box.innerHTML = Object.entries(PILLARS).map(([key, label]) =>
      `<div class="stat stat-${key}">${icon(PILLAR_ICONS[key], 13)}<span class="stat-label">${label}</span> <span class="stat-value"></span><em class="stat-delta"></em><i><b></b></i></div>`).join("");
  }
  for (const key of Object.keys(PILLARS)) {
    const el = box.querySelector(`.stat-${key}`), value = state.stats[key];
    el.querySelector(".stat-value").textContent = value;
    el.querySelector("b").style.width = `${value}%`;
    el.classList.toggle("low", value < 20);
    const diff = shownStats ? value - shownStats[key] : 0;
    if (diff) {
      const delta = el.querySelector(".stat-delta");
      delta.textContent = diff > 0 ? `+${diff}` : diff;
      delta.className = `stat-delta ${diff > 0 ? "up" : "down"}`;
      void delta.offsetWidth; // chạy lại animation
      delta.classList.add("show");
    }
  }
  shownStats = { ...state.stats };
}

/** Màu nhấn và icon của nhãn đầu thẻ, theo từng màn */
const SCREEN_STYLE = {
  month0: ["month", "calendar-days"],
  payslip: ["money", "banknote"],
  walk: ["map", "navigation"],
  scene: ["month", "calendar-days"],
  event: ["danger", "siren"],
  bill: ["bill", "receipt-text"],
  summary: ["summary", "piggy-bank"],
  yearEnd: ["gold", "trophy"],
};

/** Hiện một thẻ mới trong bảng câu chuyện */
function showCard(html, variant = "") {
  saveState();
  renderHud();
  const [tone, tagIcon] = SCREEN_STYLE[state.screen] || ["default", ""];
  // nhãn đầu tiên của thẻ được gắn icon của màn
  html = html.replace('<span class="tag">', `<span class="tag">${icon(tagIcon, 14)}`);
  $("#story-body").innerHTML = `<div class="card tone-${tone} ${variant}">${html}</div>`;
  $("#story-body").scrollTop = 0;
  setStoryCollapsed(false);
}

function setStoryCollapsed(collapsed) {
  $("#story").classList.toggle("collapsed", collapsed);
  $("#story-toggle").textContent = collapsed ? "Mở bảng" : "Thu gọn";
}

/** Gắn sự kiện click cho mọi phần tử khớp selector trong thẻ hiện tại */
function onClick(selector, handler) {
  $$(selector).forEach((el) => (el.onclick = () => handler(el)));
}

function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.style.opacity = 1;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (el.style.opacity = 0), 2800);
}

function flashHurt() {
  const el = $("#hurt-flash");
  el.style.opacity = 0.55;
  setTimeout(() => (el.style.opacity = 0), 350);
}

/** Tiếng "ting ting" khi bảo hiểm chuyển tiền */
function playPayoutSound() {
  if (!soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [1320, 1760].forEach((freq, i) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain(), at = ctx.currentTime + i * 0.15;
      osc.frequency.value = freq;
      osc.connect(gain); gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0.2, at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.3);
      osc.start(at); osc.stop(at + 0.3);
    });
  } catch (e) { /* trình duyệt chặn âm thanh */ }
}
