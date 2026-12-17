// Chi tiết đường phố cho thành phố đỡ trống: dãy nhà ống, xe đậu, quán vỉa hè,
// trạm xe buýt, đèn giao thông, đèn đường, cây, người đi bộ, ô tô chạy

const SHOP_NAMES = ["PHỞ", "TẠP HÓA", "CƠM TẤM", "TRÀ SỮA", "SỬA XE", "NHÀ THUỐC", "BÁNH MÌ", "CÀ PHÊ"];
const HOUSE_COLORS = [0xf6d38a, 0xa9d6c2, 0xf2a99b, 0xc7b8ea, 0xf7e7c6, 0x9cc7e8, 0xf4c28d, 0xd9e5a1];
const VEHICLE_COLORS = [0xd94f3d, 0x2f6fd6, 0xffd23f, 0x17a673, 0xffffff, 0x222831];

function buildDetails(kit) {
  const { T, scene, box, cyl, sign, lamp, npc, refs } = kit;

  // ---------- vật dựng sẵn ----------
  /** Xe máy đậu, nhìn theo hướng rotationY */
  function motorbike(x, z, rotationY, color) {
    const g = new T.Group();
    box(1.5, 0.45, 0.35, color, 0, 0.55, 0, false, g);
    box(0.6, 0.18, 0.4, 0x222222, -0.2, 0.85, 0, false, g);       // yên
    box(0.12, 0.6, 0.12, 0x555555, 0.62, 0.95, 0, false, g);      // cổ lái
    box(0.1, 0.1, 0.7, 0x333333, 0.62, 1.25, 0, false, g);        // tay lái
    [-0.55, 0.6].forEach((wx) => cyl(0.3, 0.3, 0.15, 0x1a1a1a, wx, 0.3, 0, 10, g).rotation.x = Math.PI / 2);
    g.position.set(x, 0, z);
    g.rotation.y = rotationY;
    scene.add(g);
    return g;
  }

  /** Ô tô con */
  function car(x, z, rotationY, color, collide = true) {
    const g = new T.Group();
    box(3.6, 0.8, 1.7, color, 0, 0.7, 0, false, g);
    box(2, 0.7, 1.55, color, -0.2, 1.45, 0, false, g);
    box(2.05, 0.5, 1.6, 0x8fc9e0, -0.2, 1.45, 0, false, g);       // kính
    [[-1.2, -0.85], [-1.2, 0.85], [1.2, -0.85], [1.2, 0.85]].forEach(([wx, wz]) =>
      (cyl(0.38, 0.38, 0.25, 0x1a1a1a, wx, 0.38, wz, 10, g).rotation.x = Math.PI / 2));
    box(0.1, 0.25, 1.4, 0xfff6c8, 1.82, 0.85, 0, false, g);       // đèn pha
    g.position.set(x, 0, z);
    g.rotation.y = rotationY;
    scene.add(g);
    if (collide) {
      const along = Math.abs(Math.cos(rotationY)) > 0.5;
      kit.colliders.push(along ? [x - 2, x + 2, z - 1.1, z + 1.1] : [x - 1.1, x + 1.1, z - 2, z + 2]);
    }
    return g;
  }

  function tree(x, z, scale = 1) {
    cyl(0.18 * scale, 0.25 * scale, 2.2 * scale, 0x7a5232, x, 1.1 * scale, z, 6, scene, true);
    const crown = cyl(0, 1.5 * scale, 2.6 * scale, 0x2f9e4f, x, 3.2 * scale, z, 7);
    crown.rotation.y = x;
    cyl(0, 1.1 * scale, 1.8 * scale, 0x43b764, x, 4.2 * scale, z, 7);
  }

  function streetLight(x, z, armDirection) {
    cyl(0.08, 0.1, 5.2, 0x4a4f55, x, 2.6, z);
    box(0.1, 0.1, 1.2, 0x4a4f55, x, 5.15, z + armDirection * 0.6);
    box(0.5, 0.15, 0.3, 0xfff2b0, x, 5.05, z + armDirection * 1.1);
  }

  /** Nhà ống mặt tiền hẹp, tầng trệt mở quán, có ban công và mái tôn */
  function tubeHouse(x, z, width, floors, color, shopName, facing) {
    const depth = 7, floorHeight = 3;
    const height = floors * floorHeight;
    const frontZ = z + facing * depth / 2;
    box(width, height, depth, color, x, height / 2, z, true);
    box(width + 0.1, 0.3, depth + 0.1, 0x8c8c8c, x, height + 0.15, z);              // mái bằng
    box(width - 0.6, 2.4, 0.1, 0x3b3b3b, x, 1.2, frontZ + facing * 0.02);           // cửa cuốn mở
    box(width + 0.3, 0.12, 1.4, 0x6ea7c9, x, 2.75, frontZ + facing * 0.7);          // mái hiên
    sign(shopName, "#ffd23f", "#b42318", x, 3.3, frontZ + facing * 0.06, width * 0.8, facing > 0 ? 0 : Math.PI);
    for (let f = 1; f < floors; f++) {
      const y = f * floorHeight;
      box(width - 0.4, 0.15, 0.9, 0xdddddd, x, y + 0.1, frontZ + facing * 0.45);     // ban công
      box(width - 0.4, 0.7, 0.06, 0x2b2b2b, x, y + 0.5, frontZ + facing * 0.88);     // lan can
      box(width * 0.5, 1.6, 0.06, 0x8fc9e0, x, y + 1.2, frontZ + facing * 0.02);     // cửa kính
      if ((x + f) % 3 < 1) box(0.6, 0.5, 0.5, 0x2f9e4f, x - width / 3, y + 0.5, frontZ + facing * 0.6); // chậu cây
    }
  }

  /** Quán vỉa hè: xe đẩy, dù, ghế nhựa, khách ngồi */
  function streetStall(x, z, label) {
    box(1.8, 1, 0.9, 0xf2f2f2, x, 0.75, z, true);
    box(1.8, 0.4, 0.9, 0x8fc9e0, x, 1.45, z);
    sign(label, "#d62828", "#fff", x, 1.15, z + 0.46, 1.6);
    cyl(0.04, 0.04, 2.6, 0x888888, x + 1.2, 1.3, z);
    cyl(0, 1.6, 0.5, 0xd62828, x + 1.2, 2.6, z, 8);
    [[-1, 1.4], [0, 1.6], [1, 1.4], [2.2, 1.2]].forEach(([dx, dz], i) => {
      box(0.4, 0.35, 0.4, [0x2f6fd6, 0xd62828, 0x2f6fd6, 0x17a673][i], x + dx, 0.18, z + dz);
    });
    box(0.7, 0.45, 0.7, 0x2f6fd6, x + 0.5, 0.22, z + 2.3);                         // bàn nhựa thấp
    npc({ g: "nu", age: 50, shirt: 0xe07a5f }, x - 0.3, z - 0.8, 0, "Bánh mì nóng giòn đây, 20 nghìn thôi con");
    npc({ g: "nam", age: 30, shirt: 0x3d5a80 }, x + 1, z + 2.3, Math.PI, "Ăn sáng vỉa hè là chân ái", true);
  }

  function trafficLight(x, z, rotationY) {
    cyl(0.08, 0.08, 3.4, 0x2b2b2b, x, 1.7, z);
    const head = box(0.35, 1, 0.3, 0x1f1f1f, x, 3.5, z);
    head.rotation.y = rotationY;
    [[0xff3b30, 0.3], [0xffcc00, 0], [0x34c759, -0.3]].forEach(([color, dy]) =>
      box(0.2, 0.2, 0.32, color, x, 3.5 + dy, z));
  }

  function busStop(x, z) {
    box(4, 0.12, 1.6, 0x2f6fd6, x, 2.5, z);
    [-1.8, 1.8].forEach((dx) => cyl(0.05, 0.05, 2.5, 0x888888, x + dx, 1.25, z - 0.6));
    box(3.6, 1.6, 0.05, 0x8fc9e0, x, 1.4, z - 0.75);
    box(3, 0.1, 0.5, 0x8c8c8c, x, 0.5, z - 0.4, true);
    sign("TRẠM XE BUÝT", "#2f6fd6", "#fff", x, 2.75, z + 0.82, 2.6);
    npc({ g: "nu", age: 22, shirt: 0xf4a261 }, x - 0.8, z - 0.2, 0, "Xe buýt số 19 trễ 15 phút rồi đó");
  }

  function billboard(x, z, rotationY, text, background, color) {
    [-2, 2].forEach((dx) => cyl(0.15, 0.15, 6, 0x555555, x + dx * Math.cos(rotationY), 3, z - dx * Math.sin(rotationY)));
    const board = box(6.5, 3, 0.3, 0xffffff, x, 7, z);
    board.rotation.y = rotationY;
    sign(text, background, color, x + Math.sin(rotationY) * 0.2, 7, z + Math.cos(rotationY) * 0.2, 6.2, rotationY);
  }

  // ---------- đặt vào thành phố ----------
  // dãy nhà ống phía nam đường lớn, phía tây (khu trống trước đây)
  for (let i = 0; i < 7; i++) {
    const width = 4 + (i % 3) * 0.6;
    tubeHouse(-70 + i * 4.6, 12, width, 2 + (i % 3), HOUSE_COLORS[i], SHOP_NAMES[i], -1);
  }
  // dãy nhà ống phía bắc, phía đông văn phòng
  [40, 44.5].forEach((x, i) => tubeHouse(x, -14, 4.2, 3 - i, HOUSE_COLORS[i + 5], SHOP_NAMES[i + 6], 1));

  // xe máy đậu trước dãy nhà ống và trước nhà mình
  for (let i = 0; i < 12; i++) motorbike(-71 + i * 2.6, 7.6, Math.PI / 2 + (i % 2) * 0.2, VEHICLE_COLORS[i % VEHICLE_COLORS.length]);
  for (let i = 0; i < 5; i++) motorbike(18 + i * 1.6, -7.7, -Math.PI / 2, VEHICLE_COLORS[(i + 2) % VEHICLE_COLORS.length]);

  // quán vỉa hè, trạm xe buýt, biển quảng cáo
  streetStall(-6, 9, "BÁNH MÌ");
  streetStall(-9, -8.8, "TRÀ ĐÁ");
  busStop(8, 8);
  billboard(8, -12, 0, "SALE 12.12", "#ff5a3c", "#fff");

  // ngã tư: đèn giao thông bốn góc
  trafficLight(4.6, 4.6, Math.PI / 4);
  trafficLight(-4.6, -4.6, -Math.PI * 0.75);
  trafficLight(4.6, -4.6, -Math.PI / 4);
  trafficLight(-4.6, 4.6, Math.PI * 0.75);

  // đèn đường hai bên đường lớn
  for (let x = -68; x <= 44; x += 12) {
    if (Math.abs(x) < 6) continue;
    streetLight(x, 6.9, -1);
  }

  // hàng cây vỉa hè phía nam
  [-38, -8, 12, 38].forEach((x) => tree(x, 7.4, 0.9));
  [10, 14, 36, 42].forEach((x) => tree(x, 30, 1.1));

  // ô tô chạy trên đường lớn: dùng chung cách cập nhật với xe máy trong ambient.js
  [[-60, 1.9, 6, 0xffffff], [-10, -1.9, -5, 0xd94f3d], [20, 1.9, 5.5, 0x2f6fd6]].forEach(([x, z, v, color]) => {
    const c = car(x, z, v > 0 ? 0 : Math.PI, color, false);
    c.userData.v = v;
    refs.bikes.push(c);
  });

  // người đi bộ trên vỉa hè (ambient.js cho họ đi qua đi lại)
  refs.walkers = [
    [-50, -5.6, 1.2], [-20, -5.3, -1], [14, -5.7, 1.1], [-30, 5.5, -1.3], [24, 5.6, 1], [-60, 5.4, 0.9],
  ].map(([x, z, v], i) => {
    const person = createPerson(T, kit.mat, { g: i % 2 ? "nu" : "nam", age: 20 + i * 7, shirt: VEHICLE_COLORS[i % 6] });
    person.group.position.set(x, 0, z);
    person.group.rotation.y = v > 0 ? Math.PI / 2 : -Math.PI / 2;
    person.speed = v;
    person.phase = i;
    scene.add(person.group);
    return person;
  });

  lamp(-6, 3, 9, 0.5, 8);
}
