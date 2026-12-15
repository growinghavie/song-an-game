// Quê: cổng làng, ruộng lúa, nhà mái ngói có hiên cột gỗ, sân gạch, chum vại, ba má, con trâu

function buildCountryside(kit) {
  const { T, scene, mat, box, cyl, plane, sign, wall, room, roof, lamp, chair, npc, colliders, refs } = kit;
  const cx = -58,
    cz = -18;
  plane(40, 30, mat("rice", 0, 14, 10), cx - 4, cz - 2, 0.02);
  plane(18, 16, mat("redbrick", 0, 9, 8), cx, cz + 1, 0.03);
  plane(4, 12, mat("dirt", 0, 1, 4), cx, -7, 0.03);
  const villageGate = new T.Group();
  box(0.7, 4, 0.7, 0xe8e1cf, -2.4, 2, 0, false, villageGate);
  box(0.7, 4, 0.7, 0xe8e1cf, 2.4, 2, 0, false, villageGate);
  box(6.2, 1, 0.9, mat("tile"), 0, 4.4, 0, false, villageGate);
  villageGate.position.set(cx, 0, -6);
  scene.add(villageGate);
  colliders.push([cx - 3, cx - 1.8, -6.6, -5.4], [cx + 1.8, cx + 3, -6.6, -5.4]);
  sign("CỔNG LÀNG", "#7a2c1e", "#ffd23f", cx, 3.4, -5.5, 3.4);
  sign("CỔNG LÀNG", "#7a2c1e", "#ffd23f", cx, 3.4, -6.5, 3.4, Math.PI);
  // nhà chính: hiên cột gỗ mở ra sân
  const houseX0 = cx - 7,
    houseX1 = cx + 7,
    houseZ0 = cz - 9,
    houseZ1 = cz - 4,
    h = 3;
  box(14.6, 0.4, 6.2, mat("redbrick", 0, 7, 3), cx, 0.2, cz - 6.5);
  wall("x", houseZ0, houseX0, houseX1, h, mat("wood"), [], 0.4);
  wall("z", houseX0, houseZ0, houseZ1, h, mat("wood"), [], 0.4);
  wall("z", houseX1, houseZ0, houseZ1, h, mat("wood"), [], 0.4);
  wall(
    "x",
    houseZ1 - 1.4,
    houseX0,
    houseX1,
    h,
    mat("wood"),
    [
      [cx, 2.4],
      [cx - 4.5, 1.6],
      [cx + 4.5, 1.6],
    ],
    0.4,
    0.15,
  );
  for (let i = 0; i < 8; i++) {
    const x = houseX0 + 0.3 + i * (13.4 / 7);
    cyl(0.16, 0.18, h, mat("wood"), x, 0.4 + h / 2, houseZ1 + 0.2, 8, scene, true);
  }
  roof(cx, cz - 6.3, 14, 7.5, 2.6, h + 0.4, mat("tile", 0, 6, 2));
  box(3, 1, 0.9, 0x8a1c1c, cx, 0.9, houseZ0 + 0.6, true);
  box(3.2, 0.12, 1, 0x6b1414, cx, 1.45, houseZ0 + 0.6);
  cyl(0.12, 0.12, 0.3, 0xc9a227, cx, 1.65, houseZ0 + 0.6, 8);
  box(0.8, 0.6, 0.05, 0xffd23f, cx, 2.2, houseZ0 + 0.2);
  lamp(cx, 2.8, cz - 6, 0.6, 10);
  box(2.4, 0.45, 1.8, mat("wood"), cx - 3.5, 0.62, cz - 7, true);
  box(1.4, 0.6, 0.8, mat("wood"), cx + 3, 0.7, cz - 7, true);
  npc({ g: "nam", age: 56 }, cx - 3, cz - 5.8, Math.PI, "Con về rồi hả? Vô ăn cơm với ba má", false);
  npc(
    { g: "nu", age: 54 },
    cx + 2,
    cz - 5.6,
    Math.PI,
    "Ốm thì nhớ đi viện công, mang Thẻ BHYT nghe con",
    false,
  );
  // nhà ngang bên trái
  box(5, 3, 9, mat("plaster", "#e8dcc2"), cx - 9.5, 1.5, cz + 1, true);
  box(0.1, 2, 3, mat("blind"), cx - 6.95, 1.2, cz + 1);
  roof(cx - 9.5, cz + 1, 9, 5, 2, 3, mat("tile", 0, 4, 2), Math.PI / 2);
  // chum vại, chậu cây
  const jarProfile = [
    [0, 0],
    [0.3, 0.03],
    [0.5, 0.35],
    [0.55, 0.7],
    [0.42, 1],
    [0.28, 1.08],
    [0.3, 1.15],
  ].map(([a, b]) => new T.Vector2(a, b));
  const jarGeometry = new T.LatheGeometry(jarProfile, 8);
  for (let i = 0; i < 16; i++) {
    const j = new T.Mesh(jarGeometry, mat(i % 3 ? 0x5a3f2c : 0x2f3a33));
    const x = cx - 6 + (i % 4) * 1.2 + (i > 7 ? 0.6 : 0),
      z = cz + 1.5 + Math.floor(i / 4) * 1.2;
    j.position.set(x, 0.05, z);
    const s = 0.9 + (i % 3) * 0.15;
    j.scale.set(s, s, s);
    scene.add(j);
    cyl(0.33 * s, 0.33 * s, 0.08, 0xa8553b, x, 1.2 * s, z, 8);
  }
  colliders.push([cx - 6.8, cx - 1.4, cz + 0.8, cz + 6.8]);
  [
    [cx + 5, cz - 3],
    [cx + 2, cz - 3],
  ].forEach(([x, z]) => {
    cyl(0.45, 0.35, 0.6, 0x8a4a2a, x, 0.3, z, 8, scene, true);
    cyl(0.05, 0.08, 1, 0x5a3d22, x, 1, z);
    const b = new T.Mesh(new T.IcosahedronGeometry(0.6, 0), mat(0x4f9b4a));
    b.position.set(x, 1.6, z);
    scene.add(b);
  });
  cyl(0.2, 0.2, 0.05, 0x9aa3a6, cx + 6, 0.55, cz - 2.5, 8);
  [
    [0.15, 0.15],
    [-0.15, 0.15],
    [0.15, -0.15],
    [-0.15, -0.15],
  ].forEach(([a, b]) => cyl(0.02, 0.02, 0.5, 0x9aa3a6, cx + 6 + a, 0.27, cz - 2.5 + b));
  cyl(0.9, 1.1, 5, 0x6b4a2a, cx + 11, 2.5, cz + 4, 7, scene, true);
  [
    [0, 6, 0, 4],
    [2, 5.2, 1, 3],
    [-2, 5.4, -1, 3],
  ].forEach(([dx, y, dz, r]) => {
    const b = new T.Mesh(new T.SphereGeometry(r, 7, 5), mat(0x3e8b45));
    b.position.set(cx + 11 + dx, y, cz + 4 + dz);
    scene.add(b);
  });
  for (let i = 0; i < 10; i++) {
    cyl(0.09, 0.11, 5, 0x8a9a3c, cx - 12 + i * 0.5, 2.5, cz - 12 + (i % 3));
    const l = new T.Mesh(new T.ConeGeometry(0.7, 2.4, 5), mat(0x5fa83a));
    l.position.set(cx - 12 + i * 0.5, 5.4, cz - 12 + (i % 3));
    scene.add(l);
  }
  refs.buffalo = new T.Group();
  box(2.2, 1.1, 1, 0x4a4a4a, 0, 1.1, 0, false, refs.buffalo);
  box(0.8, 0.7, 0.7, 0x4a4a4a, 1.4, 1.3, 0, false, refs.buffalo);
  box(0.9, 0.12, 0.12, 0xdddddd, 1.6, 1.75, 0, false, refs.buffalo);
  [
    [-0.8, -0.35],
    [0.8, -0.35],
    [-0.8, 0.35],
    [0.8, 0.35],
  ].forEach(([a, b]) => box(0.25, 0.7, 0.25, 0x3a3a3a, a, 0.35, b, false, refs.buffalo));
  refs.buffalo.position.set(cx - 14, 0, cz + 10);
  scene.add(refs.buffalo);
}
