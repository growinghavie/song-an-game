// Các mảnh giao diện dùng chung: HUD, thẻ câu chuyện, chị An, thông báo, âm thanh

const SCREENS_WITHOUT_HUD = ["intro", "setup", "troll"];

const ASSISTANT_AVATAR = `<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="20" cy="20" r="20" fill="#ff5a3c"/><circle cx="20" cy="16" r="7" fill="#ffe2d6"/>
  <path d="M8 34c2-7 7-10 12-10s10 3 12 10" fill="#ffe2d6"/>
  <path d="M12 15c0-6 4-9 8-9s9 3 9 9c-2-3-5-4-9-4s-6 2-8 4z" fill="#10201f"/></svg>`;

/** Khung lời thoại của chị An. `html` phải đã được escape nếu đến từ dữ liệu */
const assistantSays = (html) => `<div class="assistant">${ASSISTANT_AVATAR}<div><b>Chị An</b><br>${html}</div>
  <button class="assistant-close" aria-label="Đóng lời nhắn của chị An">×</button></div>`;

const moneyRow = (label, amount, className = "") =>
  `<div class="row"><span>${label}</span><span class="${className}">${amount}</span></div>`;

function renderHud() {
  const visible = !SCREENS_WITHOUT_HUD.includes(state.screen);
  $("#hud").hidden = !visible;
  $("#controls-help").hidden = !visible;
  $("#crosshair").hidden = !visible || !world.firstPerson;
  if (!visible) return;

  $("#hud-wallet").textContent = formatVnd(state.wallet);
  $("#hud-wallet").style.color = state.wallet < 0 ? "#ff9c88" : "#fff";
  $("#hud-month").textContent = state.month === 0 ? "Tháng 0" : `Tháng ${state.month}/12`;
  $("#hud-stats").innerHTML = Object.entries(PILLARS)
    .map(([key, label]) => `<div class="stat">${label} ${state.stats[key]}<i><b style="width:${state.stats[key]}%"></b></i></div>`)
    .join("");
}

/** Hiện một thẻ mới trong bảng câu chuyện */
function showCard(html) {
  saveState();
  renderHud();
  $("#story-body").innerHTML = `<div class="card">${html}</div>`;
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
