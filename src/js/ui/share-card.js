// Thẻ tổng kết năm để lưu thành ảnh và chia sẻ (R29)

const SHARE_SIZE = { width: 1080, height: 1350 };

/** Vẽ chữ xuống dòng khi quá rộng, trả về y của dòng tiếp theo */
function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  let line = "";
  for (const word of text.split(" ")) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = word;
      y += lineHeight;
    } else line = test;
  }
  ctx.fillText(line, x, y);
  return y + lineHeight;
}

/** Câu chính trên thẻ: khoe tiền Song An đã trả, hoặc số tiền lẽ ra tiết kiệm được */
function shareHeadline() {
  const t = state.totals;
  if (t.songAnPaid > 0) return `Năm nay mình đã tiết kiệm ${formatVnd(t.songAnPaid)} nhờ Song An`;
  if (t.missedSavings > 0) return `Năm nay mình lẽ ra đã tiết kiệm được ${formatVnd(t.missedSavings)} nếu có Song An`;
  return `Mình vừa sống sót qua 12 tháng đi làm`;
}

/** Vẽ thẻ chia sẻ, trả về ảnh PNG dạng data URL */
function createShareImage(title) {
  const { width, height } = SHARE_SIZE;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const font = (weight, size) => `${weight} ${size}px "Be Vietnam Pro", system-ui, sans-serif`;

  // nền
  ctx.fillStyle = "#10201f";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#ffd23f";
  ctx.fillRect(60, 60, width - 120, 520);

  // danh hiệu
  ctx.fillStyle = "#10201f";
  ctx.font = font(500, 40);
  ctx.fillText(`Danh hiệu của ${state.name}`, 110, 150);
  ctx.font = font(800, 92);
  let y = drawWrappedText(ctx, title.name, 110, 270, width - 220, 104);
  ctx.font = font(400, 38);
  drawWrappedText(ctx, title.text, 110, y + 10, width - 220, 50);

  // câu chính
  ctx.fillStyle = "#ffffff";
  ctx.font = font(800, 62);
  y = drawWrappedText(ctx, shareHeadline(), 80, 720, width - 160, 76);

  // 4 chỉ số
  ctx.font = font(500, 36);
  Object.entries(PILLARS).forEach(([key, label], i) => {
    const x = 80 + (i % 2) * 470, rowY = y + 60 + Math.floor(i / 2) * 110;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(`${label} ${state.stats[key]}`, x, rowY);
    ctx.fillStyle = "#2b3d3c";
    ctx.fillRect(x, rowY + 20, 400, 18);
    ctx.fillStyle = "#ffd23f";
    ctx.fillRect(x, rowY + 20, 4 * state.stats[key], 18);
  });

  // chân thẻ
  ctx.fillStyle = "#ff5a3c";
  ctx.font = font(800, 44);
  ctx.fillText("Một năm đi làm", 80, height - 130);
  ctx.fillStyle = "#9fb3b1";
  ctx.font = font(400, 26);
  ctx.fillText("Game demo phục vụ học tập · Bảo hiểm sức khỏe Song An", 80, height - 80);

  return canvas.toDataURL("image/png");
}

/** Hiện ảnh xem trước và nút tải về ngay dưới màn tổng kết */
function showShareCard(title) {
  const url = createShareImage(title);
  $("#share-area").innerHTML = `<img class="share-preview" src="${url}" alt="Thẻ tổng kết năm của ${escapeHtml(state.name)}">
    <a class="btn" href="${url}" download="mot-nam-di-lam.png">Tải ảnh về máy</a>`;
}
