// Texture pixel 16x16 vẽ bằng canvas, phóng to kiểu retro (NearestFilter)

function createTextureFactory(T) {
  function pixelTexture(draw) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 16;
    draw(canvas.getContext("2d"), 16, 16);
    const texture = new T.CanvasTexture(canvas);
    texture.magFilter = texture.minFilter = T.NearestFilter;
    texture.wrapS = texture.wrapT = T.RepeatWrapping;
    return texture;
  }

  /** Nền một màu rải chấm ngẫu nhiên */
  const speckle = (base, dots, count = 60) => (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < count; i++) {
      g.fillStyle = dots[i % dots.length];
      g.fillRect((Math.random() * w) | 0, (Math.random() * h) | 0, 1 + ((Math.random() * 2) | 0), 1);
    }
  };

  /** Lưới ô vuông (gạch lát) */
  const grid = (base, line, step = 8) => (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    g.fillStyle = line;
    for (let i = 0; i < w; i += step) { g.fillRect(i, 0, 1, h); g.fillRect(0, i, w, 1); }
  };

  /** Sọc ngang */
  const stripes = (base, line, step = 2) => (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    g.fillStyle = line;
    for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 1);
  };

  return {
    grass: () => pixelTexture(speckle("#7fbf55", ["#6aa646", "#93cf66", "#5c9a3e"])),
    road: () => pixelTexture(speckle("#5d6263", ["#52575a", "#6a6f70", "#4a4e50"], 50)),
    dirt: () => pixelTexture(speckle("#b08a5a", ["#9c774b", "#c29b68"], 50)),
    plaster: (color) => pixelTexture(speckle(color, ["rgba(0,0,0,.07)", "rgba(255,255,255,.12)"], 40)),
    walk: () => pixelTexture(grid("#c9b8a3", "#a8927a")),
    floor: (color) => pixelTexture(grid(color, "rgba(0,0,0,.18)")),
    shutter: () => pixelTexture(stripes("#9aa3a6", "#7c8588")),
    blind: () => pixelTexture(stripes("#c9a66b", "#a8864f")),

    rice: () => pixelTexture((g, w, h) => {
      g.fillStyle = "#8fcf5a"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#5fa83a";
      for (let x = 0; x < w; x += 4) for (let y = ((x / 4) % 2) * 2; y < h; y += 4) g.fillRect(x, y, 1, 3);
    }),
    redbrick: () => pixelTexture((g, w, h) => {
      g.fillStyle = "#b4543e"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#8a3a2a";
      for (let y = 0; y < h; y += 4) {
        g.fillRect(0, y, w, 1);
        for (let x = ((y / 4) % 2) * 4; x < w; x += 8) g.fillRect(x, y, 1, 4);
      }
      for (let i = 0; i < 20; i++) {
        g.fillStyle = ["#c4644b", "#9c4936", "#a85a48"][i % 3];
        g.fillRect((Math.random() * w) | 0, (Math.random() * h) | 0, 3, 2);
      }
    }),
    tile: () => pixelTexture((g, w, h) => {          // ngói đỏ
      g.fillStyle = "#a84a32"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#7a2c1e";
      for (let y = 0; y < h; y += 3) g.fillRect(0, y, w, 1);
      for (let y = 0; y < h; y += 3) for (let x = ((y / 3) % 2) * 2; x < w; x += 4) g.fillRect(x, y, 1, 3);
      g.fillStyle = "#c25e40";
      for (let i = 0; i < 12; i++) g.fillRect((Math.random() * w) | 0, (Math.random() * h) | 0, 2, 1);
    }),
    wood: () => pixelTexture((g, w, h) => {
      g.fillStyle = "#6b4a2a"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#5a3d22";
      for (let x = 0; x < w; x += 3) g.fillRect(x, 0, 1, h);
      g.fillStyle = "#7a5733";
      for (let i = 0; i < 10; i++) g.fillRect((Math.random() * w) | 0, (Math.random() * h) | 0, 1, 3);
    }),
    glass: () => pixelTexture((g, w, h) => {         // cửa kính tòa nhà, vài ô sáng đèn
      g.fillStyle = "#1d4f63"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#7cc3d8";
      for (let y = 1; y < h; y += 5) for (let x = 1; x < w; x += 4) g.fillRect(x, y, 2, 3);
      g.fillStyle = "#ffd23f"; g.fillRect(5, 6, 2, 3); g.fillRect(9, 11, 2, 3);
    }),
    mallwall: () => pixelTexture((g, w, h) => {      // sọc vàng đỏ
      for (let x = 0; x < w; x++) { g.fillStyle = x % 8 < 4 ? "#ffd23f" : "#ff5a3c"; g.fillRect(x, 0, 1, h); }
    }),
  };
}
