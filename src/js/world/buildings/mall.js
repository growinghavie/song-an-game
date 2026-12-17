// Trung tâm thương mại kiểu Aeon Mall / Vincom: mặt tiền kính, sảnh giữa có thang cuốn,
// dãy cửa hàng hai bên, siêu thị, food court, khu vui chơi trẻ em, bãi đậu xe, đu quay bên hông.
// Đổi tên trên biển ở MALL_NAME.

const MALL_NAME = "VINCOM";
const MALL = { x0: -36, x1: -10, z0: 12, z1: 30, height: 10, floor: 5 }; // z0 là mặt tiền (hướng ra đường)

function buildMall(kit) {
  const { T, scene, mat, box, cyl, plane, sign, wall, lamp, chair, npc, colliders, refs } = kit;
  const { x0, x1, z0, z1, height, floor } = MALL;
  const cx = (x0 + x1) / 2;
  const doorX = cx;

  const glass = new T.MeshLambertMaterial({ color: 0x9fdcf0, transparent: true, opacity: 0.32 });
  const facadeWall = mat("plaster", "#eef1f4");
  const accent = 0xb0207a; // màu nhấn hồng tím

  // ---------- sàn, tường, mặt tiền ----------
  plane(x1 - x0, z1 - z0, mat("floor", "#f1ece4", 13, 9), cx, (z0 + z1) / 2, 0.05);
  wall("z", x0, z0, z1, height, facadeWall);
  wall("z", x1, z0, z1, height, facadeWall);
  wall("x", z1, x0, x1, height, facadeWall);
  wall("x", z0, x0, x1, height, glass, [[doorX, 4.4]]);                 // mặt tiền kính, cửa chính rộng
  for (let x = x0; x <= x1; x += 2.6) box(0.12, height, 0.18, 0xcfd6dc, x, height / 2, z0 - 0.05); // khung kính
  box(x1 - x0 + 0.4, 1.8, 0.5, accent, cx, height - 0.4, z0 - 0.3);      // dải biển hiệu
  sign(MALL_NAME, "#b0207a", "#fff", cx, height - 0.4, z0 - 0.58, 9, Math.PI);
  box(7, 0.2, 3, 0xdddddd, doorX, 3.4, z0 - 1.5);                       // mái sảnh cửa chính
  [-3.2, 3.2].forEach((dx) => cyl(0.12, 0.12, 3.4, 0xcccccc, doorX + dx, 1.7, z0 - 2.8));
  sign("CINEMA", "#10201f", "#ffd23f", x1 - 5, 6.8, z0 - 0.3, 5, Math.PI);
  sign("SIÊU THỊ", "#17a673", "#fff", x0 + 5, 6.8, z0 - 0.3, 5, Math.PI);

  // ---------- tầng lửng chạy quanh sảnh giữa (khi nhìn toàn cảnh sẽ được ẩn) ----------
  box(5, 0.3, z1 - z0, 0xe8e2d8, x0 + 2.5, floor, (z0 + z1) / 2);
  box(5, 0.3, z1 - z0, 0xe8e2d8, x1 - 2.5, floor, (z0 + z1) / 2);
  box(x1 - x0 - 10, 0.3, 4, 0xe8e2d8, cx, floor, z1 - 2);
  box(x1 - x0, 0.3, z1 - z0, 0xf7f7f7, cx, height + 0.15, (z0 + z1) / 2);  // mái
  [x0 + 5, x1 - 5].forEach((x) => box(0.08, 1, z1 - z0 - 4, glass, x, floor + 0.65, (z0 + z1) / 2 - 2)); // lan can kính

  // ---------- cửa hàng hai bên ----------
  const shop = (x, z, side, name, background, color, goods) => {
    const front = x + side * 2.3;                                       // mặt tiền cửa hàng nhìn vào sảnh
    box(0.1, 3, 4.2, glass, front, 1.5, z);
    box(0.3, 0.6, 4.4, parseInt(background.slice(1), 16), front, 3.4, z);
    sign(name, background, color, front + side * 0.17, 3.4, z, 3.6, side > 0 ? Math.PI / 2 : -Math.PI / 2);
    box(0.2, 4, 0.2, 0xcfd6dc, front, 2, z - 2.1, true);                 // vách giữa các cửa hàng
    goods(x, z);
  };
  const shelf = (x, z, color) => {
    box(1.6, 1.4, 0.5, 0xffffff, x, 0.7, z, true);
    for (let i = 0; i < 4; i++) box(0.3, 0.3, 0.3, [color, 0xffd23f, 0x60a5fa, 0xf472b6][i], x - 0.6 + i * 0.4, 1.15, z);
  };
  shop(x0 + 2, z0 + 4, 1, "MẸ & BÉ", "#f472b6", "#fff", (x, z) => { shelf(x - 0.5, z - 1, 0xf9a8d4); cyl(0.5, 0.5, 0.5, 0xffd23f, x, 0.25, z + 1, 8); });
  shop(x0 + 2, z0 + 8.4, 1, "THỜI TRANG", "#10201f", "#fff", (x, z) => {
    for (let i = -1; i <= 1; i++) box(0.4, 1.6, 0.4, [0xd94f3d, 0x2f6fd6, 0xf2f2f2][i + 1], x, 0.8, z + i * 1.2);
  });
  shop(x0 + 2, z0 + 12.8, 1, "MỸ PHẨM", "#ffffff", "#b0207a", (x, z) => shelf(x - 0.3, z, 0xf472b6));
  shop(x1 - 2, z0 + 4, -1, "ĐIỆN THOẠI", "#2f6fd6", "#fff", (x, z) => { box(1.6, 0.9, 0.8, 0xffffff, x, 0.45, z, true); box(1.2, 0.05, 0.4, 0x222222, x, 0.93, z); });
  shop(x1 - 2, z0 + 8.4, -1, "GIÀY DÉP", "#ff5a3c", "#fff", (x, z) => shelf(x + 0.3, z, 0xff5a3c));
  shop(x1 - 2, z0 + 12.8, -1, "NHÀ SÁCH", "#17a673", "#fff", (x, z) => shelf(x + 0.3, z, 0x17a673));

  // ---------- siêu thị và food court ở cuối sảnh ----------
  for (let i = 0; i < 3; i++) shelf(x0 + 7 + i * 2.4, z1 - 2.2, [0xffd23f, 0x17a673, 0xd94f3d][i]);
  sign("SIÊU THỊ", "#17a673", "#fff", x0 + 9.4, 4, z1 - 3.6, 4, Math.PI);
  box(1.4, 1, 0.6, 0x888888, x0 + 7, 0.5, z1 - 5, true);                // quầy tính tiền
  sign("FOOD COURT", "#ffd23f", "#10201f", x1 - 9.5, 4, z1 - 3.6, 4.4, Math.PI);
  for (let i = 0; i < 3; i++) {
    const tx = x1 - 12 + i * 2.6, tz = z1 - 2.6;
    cyl(0.6, 0.6, 0.08, 0xffffff, tx, 0.8, tz, 10);
    cyl(0.08, 0.08, 0.8, 0x888888, tx, 0.4, tz, 6, scene, true);
    chair(tx - 0.9, tz, Math.PI / 2, 0xff5a3c);
    chair(tx + 0.9, tz, -Math.PI / 2, 0xff5a3c);
  }

  // ---------- sảnh giữa: thang cuốn, đài phun nước, khu vui chơi trẻ em ----------
  [-1.4, 1.4].forEach((dx, i) => {
    const escalator = new T.Group();
    escalator.position.set(cx + dx, 0, z0 + 10);
    escalator.rotation.x = i ? -0.62 : 0.62;
    box(1.1, 0.4, 8, 0x9aa3a6, 0, 2.6, 0, false, escalator);
    for (let s = -3.6; s <= 3.6; s += 0.45) box(1, 0.06, 0.3, 0x555555, 0, 2.83, s, false, escalator);
    [-0.6, 0.6].forEach((rx) => box(0.08, 0.9, 8, glass, rx, 3.2, 0, false, escalator));
    scene.add(escalator);
  });
  colliders.push([cx - 2.4, cx + 2.4, z0 + 6.6, z0 + 13.4]);
  cyl(1.6, 1.8, 0.6, 0xd9d4cc, cx, 0.3, z0 + 3.6, 12, scene, true);       // đài phun nước
  cyl(1.4, 1.4, 0.1, 0x60a5fa, cx, 0.62, z0 + 3.6, 12);
  cyl(0.15, 0.15, 1.4, 0xffffff, cx, 1.2, z0 + 3.6, 6);

  // khu vui chơi trẻ em: cầu trượt, nhà banh
  const kidsX = x0 + 8.5, kidsZ = z0 + 4;
  box(4.6, 0.06, 4.6, 0x60a5fa, kidsX, 0.06, kidsZ);
  box(1.2, 2, 1.2, 0xffd23f, kidsX - 1.2, 1, kidsZ - 1, true);
  const slide = box(0.8, 0.12, 3, 0xff5a3c, kidsX - 1.2, 1.05, kidsZ + 0.9);
  slide.rotation.x = 0.55;
  box(2, 0.6, 2, 0xf472b6, kidsX + 1.2, 0.3, kidsZ + 0.8, true);
  for (let i = 0; i < 18; i++) {
    const ball = cyl(0.16, 0.16, 0.3, [0xff5a3c, 0xffd23f, 0x17a673, 0x2f6fd6][i % 4], kidsX + 0.5 + (i % 6) * 0.25, 0.62, kidsZ + 0.2 + Math.floor(i / 6) * 0.5, 6);
    ball.rotation.z = i;
  }
  sign("KHU VUI CHƠI", "#f472b6", "#fff", kidsX, 2.6, kidsZ - 2.3, 3.4, Math.PI);

  // cây trong chậu, ghế băng
  [[cx - 5, z0 + 2], [cx + 5, z0 + 2], [cx - 5, z0 + 13], [cx + 5, z0 + 13]].forEach(([x, z]) => {
    box(0.9, 0.7, 0.9, 0xffffff, x, 0.35, z, true);
    cyl(0, 0.8, 1.6, 0x2f9e4f, x, 1.5, z, 7);
  });
  [[cx - 4, z0 + 5.5], [cx + 4, z0 + 5.5]].forEach(([x, z]) => box(2, 0.45, 0.6, 0x8b5e3c, x, 0.45, z, true));

  // người đi mua sắm
  npc({ g: "nu", age: 28, shirt: 0xb0207a }, cx - 3, z0 + 6, 0.4, "Sale cuối tuần, ví mình đang khóc thầm");
  npc({ g: "nam", age: 34, shirt: 0x2f6fd6 }, cx + 3.5, z0 + 8, -0.6, "Vợ dặn mua tã size L, mà L là bao nhiêu ký vậy trời");
  npc({ g: "nu", age: 45, shirt: 0x17a673 }, x1 - 9, z1 - 4.5, Math.PI, "Food court tầng trệt ngon mà rẻ nha");
  npc({ g: "nam", age: 22, shirt: 0xffd23f }, x0 + 4.5, z0 + 7, Math.PI / 2, "Áo này mặc đi phỏng vấn được không bạn ơi");

  // đèn trong sảnh
  [[cx, z0 + 4], [cx, z0 + 12], [x0 + 6, z1 - 4], [x1 - 6, z1 - 4]].forEach(([x, z]) => lamp(x, floor - 0.6, z, 0.6, 12));

  // ---------- bãi đậu xe trước mall ----------
  plane(x1 - x0 + 4, 4.6, mat("road", 0, 7, 1), cx, 9.4, 0.03);
  for (let x = x0 + 1; x <= x1 - 1; x += 3.2) if (Math.abs(x - doorX) > 3) box(0.1, 0.02, 3.6, 0xffffff, x, 0.05, 9.4);

  // ---------- đu quay bên hông ----------
  const wheelStand = new T.Group();
  wheelStand.position.set(x0 - 7, 8.5, (z0 + z1) / 2);
  wheelStand.rotation.y = Math.PI / 2;
  scene.add(wheelStand);
  const ferrisWheel = new T.Group();
  wheelStand.add(ferrisWheel);
  ferrisWheel.add(new T.Mesh(new T.TorusGeometry(5, 0.18, 5, 24), mat(0xffffff)));
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    const spoke = new T.Mesh(new T.BoxGeometry(0.12, 10, 0.12), mat(0xffffff));
    spoke.rotation.z = a;
    ferrisWheel.add(spoke);
    const cabin = new T.Mesh(new T.BoxGeometry(1, 0.9, 0.9), mat([0xff5a3c, 0x2f6fd6, 0xffd23f, 0x17a673][i % 4]));
    cabin.position.set(Math.cos(a) * 5, Math.sin(a) * 5, 0.5);
    ferrisWheel.add(cabin);
  }
  [-1, 1].forEach((s) => {
    const leg = new T.Mesh(new T.BoxGeometry(0.3, 9, 0.3), mat(0xdddddd));
    leg.position.set(s * 2, -4.3, -0.4);
    leg.rotation.z = s * 0.25;
    wheelStand.add(leg);
  });
  colliders.push([x0 - 10, x0 - 4, (z0 + z1) / 2 - 1, (z0 + z1) / 2 + 1]);
  refs.ferrisWheel = ferrisWheel;
}
