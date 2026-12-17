// Popup kiểu nhận vật phẩm trong game: vật phẩm nảy vào giữa màn hình, vầng sáng xoay phía sau,
// một dòng ngắn và một nút bấm. Dùng cho thẻ BHYT, thẻ Song An, thẻ toàn diện, hóa đơn viện phí.

/**
 * @param {object} o
 * @param {string} o.title     dòng chữ phía trên vật phẩm
 * @param {string} o.itemHtml  HTML của vật phẩm (thẻ, hóa đơn)
 * @param {string} [o.caption] một dòng ngắn dưới vật phẩm
 * @param {string} [o.extraHtml] phần thêm dưới dòng ngắn (ví dụ lời mời mua bảo hiểm)
 * @param {string} o.button    chữ trên nút
 * @param {"blue"|"gold"|"red"|"purple"} [o.glow] màu vầng sáng
 * @param {function} [o.onClose] chạy khi bấm nút
 */
function showItemPopup({ title, itemHtml, caption = "", extraHtml = "", button, glow = "blue", onClose }) {
  const layer = $("#item-popup");
  layer.className = `item-popup glow-${glow}`;
  layer.innerHTML = `
    <div class="item-popup-inner">
      <div class="item-popup-title">${title}</div>
      <div class="item-stage"><div class="item-rays"></div><div class="item-sparkles">${"<i></i>".repeat(8)}</div>
        <div class="item-body">${itemHtml}</div></div>
      ${caption ? `<div class="item-popup-caption">${caption}</div>` : ""}
      ${extraHtml}
      <button class="btn item-popup-btn" id="item-popup-ok">${button}</button>
    </div>`;
  layer.hidden = false;
  playPayoutSound();
  vibrate(25);
  $("#item-popup-ok").onclick = () => {
    layer.hidden = true;
    layer.innerHTML = "";
    if (onClose) onClose();
  };
}

const itemPopupOpen = () => !$("#item-popup").hidden;

/** Logo chữ TechcomInsurance (bản dựng lại bằng chữ, chưa phải file logo gốc) */
function techcomLogoHtml() {
  return `<span class="tci-logo" aria-label="TechcomInsurance"><b>Techcom</b><i>Insurance</i></span>`;
}

/** Thẻ Song An như một vật phẩm */
function songAnCardHtml(packageIndex) {
  const pkg = SONG_AN_PACKAGES[packageIndex];
  return `<div class="ins-card song-an-card">
    <div class="ins-card-head">${icon("shield-check", 20)}<b>BẢO HIỂM SỨC KHỎE SONG AN</b>${techcomLogoHtml()}</div>
    <div class="ins-card-name">${escapeHtml(state.name.toUpperCase())}</div>
    <div class="ins-card-pkg">${pkg.name}</div>
    <div class="bhyt-row"><span>Hiểm nghèo</span><b>${formatVnd(pkg.criticalLimit)}</b></div>
    <div class="bhyt-row"><span>Bệnh thường, tai nạn</span><b>${formatVnd(pkg.commonLimit)}</b></div>
    <div class="ins-card-foot">TechcomInsurance · dùng ở bệnh viện công</div>
  </div>`;
}

/** Thẻ Bảo hiểm sức khỏe toàn diện */
function toanDienCardHtml() {
  return `<div class="ins-card toan-dien-card">
    <div class="ins-card-head">${icon("gem", 20)}<b>BẢO HIỂM SỨC KHỎE TOÀN DIỆN</b>${techcomLogoHtml()}</div>
    <div class="ins-card-name">${escapeHtml(state.name.toUpperCase())}</div>
    <div class="ins-card-pkg">Trả ${Math.round(TOAN_DIEN.rate * 100)}% viện phí bệnh viện tư</div>
    <div class="ins-card-foot">TechcomInsurance · bảo lãnh trực tiếp tại quầy</div>
  </div>`;
}

/** Rung điện thoại nhẹ (Android); máy không hỗ trợ thì bỏ qua */
function vibrate(ms) {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch { /* không sao */ }
}
