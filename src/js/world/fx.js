// Hiệu ứng biến cố: tư thế nhân vật + rung camera + lớp màu phủ + chữ kiểu truyện tranh.
// Lớp phủ là HTML đặt trên canvas (#fx-layer), không đụng vào thế giới 3D.

const FX = {
  // té cái đùng: chậm hình, rung, lóe đỏ, chữ ĐÙNG
  te_dung: () => {
    world.slowmo = 0.5;
    playAction("fall");
    world.shake = 0.7;
    flashHurt();
    comic("ĐÙNG!", "red");
    vibrate([60, 40, 90]);
  },
  // đau bụng: màn hình ám xanh, giọt mồ hôi
  om_bung: () => {
    playAction("sick");
    tint("green");
    sweat();
    comic("Ọc ọc…", "green");
    vibrate(40);
  },
  // sốt: ám đỏ, nhiệt kế
  sot: () => {
    playAction("sick");
    tint("hot");
    comic("39,5°C", "red");
    sweat();
  },
  // đứt tay, bỏng, côn trùng: ôm tay
  dut_tay: () => {
    playAction("dau_tay");
    world.shake = 0.3;
    flashHurt();
    comic("Á!", "red");
    vibrate(50);
  },
  // kiệt sức: tối dần từ mép vào rồi gục
  ngat: () => {
    world.slowmo = 1;
    playAction("fall");
    tint("dark");
    comic("Xỉu…", "dark");
  },
  // ba gọi từ quê
  goi_tu_que: () => {
    playAction("phone");
    phoneCall("Ba đang gọi…");
    vibrate([200, 100, 200]);
  },
  // con bị té
  be_te: () => {
    if (world.kid) playAction("fall", { person: world.kid });
    world.shake = 0.3;
    comic("Oa oa!", "red");
    vibrate(60);
  },
  // tin dữ (bệnh hiểm nghèo): lạnh, chậm, im lặng
  tin_du: () => {
    playAction("sick");
    tint("cold");
    comic("…", "dark");
  },
};

function playFx(name, event) {
  clearFx();
  (FX[name] || FX.om_bung)(event);
}

/** Xóa lớp phủ khi sang màn khác (gọi trong syncWorldWithScreen) */
function clearFx() {
  const layer = $("#fx-layer");
  if (layer) layer.innerHTML = "";
}

function fxLayerAdd(html) {
  $("#fx-layer").insertAdjacentHTML("beforeend", html);
}

const comic = (text, tone) => fxLayerAdd(`<div class="fx-comic fx-${tone}">${escapeHtml(text)}</div>`);
const tint = (tone) => fxLayerAdd(`<div class="fx-tint fx-tint-${tone}"></div>`);
const phoneCall = (text) => fxLayerAdd(`<div class="fx-phone">${icon("phone", 22)}<b>${escapeHtml(text)}</b><small>Từ quê</small></div>`);
const sweat = () => fxLayerAdd(`<div class="fx-sweat">${"<i></i>".repeat(6)}</div>`);

/** Chuyển trời sang đêm (làm thâu đêm) hoặc về ngày */
function setNight(on) {
  world.night = on;
  applySkyPreset(on ? "night" : "clear");
  if (on) {
    fxLayerAdd(`<div class="fx-clock">${icon("moon", 16)}<b class="clock-from">22:00</b><span>→</span><b class="clock-to">03:00</b></div>`);
    toast("Thâu đêm…");
  }
}
