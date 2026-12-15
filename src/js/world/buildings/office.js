// Công ty: văn phòng Marketing, bàn làm việc, đồng nghiệp, phòng họp, tòa kính phía trên

function buildOffice(kit) {
  const { T, scene, mat, box, cyl, plane, sign, wall, room, roof, lamp, chair, npc, colliders, refs } = kit;
  const x0 = 17,
    x1 = 35,
    z0 = -25,
    z1 = -11,
    h = 4;
  room(x0, x1, z0, z1, h, mat("plaster", "#eef2f1"), mat("floor", "#b9c6c4", 9, 7), mat(0xf2f2f2), {
    s: [[26, 2.4]],
  });
  box(18.6, 24, 14.6, mat("glass", 0, 6, 10), 26, h + 12.3, -18);
  box(19, 1, 15, 0xff5a3c, 26, h + 24.4, -18);
  for (let i = 0; i < 6; i++)
    if (i !== 2 && i !== 3) box(2.6, 3.2, 0.08, 0x7cc3d8, 19.2 + i * 2.9, 1.7, z1 + 0.18);
  refs.companySignAt = [26, 3.4, z1 + 0.2];
  box(3, 1.1, 0.8, 0xff5a3c, 20.5, 0.55, -12.6, true);
  npc({ g: "nu", age: 24 }, 20.5, -13.5, 0, "Chào buổi sáng! Bạn ký tên ở đây nha");
  const desks = [
    [20.5, -21],
    [24, -21],
    [27.5, -21],
    [20.5, -17.5],
    [24, -17.5],
    [27.5, -17.5],
  ];
  desks.forEach(([x, z], i) => {
    box(2.6, 0.08, 1.2, 0xe8e1cf, x, 0.78, z, true);
    [
      [-1.2, -0.5],
      [1.2, -0.5],
      [-1.2, 0.5],
      [1.2, 0.5],
    ].forEach(([a, b]) => box(0.06, 0.76, 0.06, 0x5b6d6b, x + a, 0.38, z + b));
    box(0.9, 0.6, 0.06, 0x10201f, x, 1.2, z - 0.35);
    box(0.85, 0.52, 0.02, [0x2f6fd6, 0x17a673, 0xff5a3c][i % 3], x, 1.2, z - 0.31);
    box(0.7, 0.03, 0.25, 0x333333, x, 0.83, z + 0.05);
    chair(x, z + 0.9, Math.PI);
  });
  const lines = [
    "Brief mới nè, đọc liền giúp mình nha",
    "Trưa nay ăn cơm tấm hay bún bò?",
    "Deadline 5 giờ chiều đó nghen",
    "Ai order trà sữa thì báo mình",
  ];
  [
    [20.5, -21, { g: "nam", age: 29 }],
    [27.5, -21, { g: "nu", age: 26 }],
    [24, -17.5, { g: "nam", age: 35 }],
    [27.5, -17.5, { g: "nu", age: 41 }],
  ].forEach(([x, z, o], i) => npc(o, x, z + 0.95, Math.PI, lines[i], true));
  sign("BÀN CỦA BẠN", "#ffd23f", "#10201f", 20.5, 1.05, -16.85, 1.4);
  wall(
    "z",
    31,
    z0,
    -14.5,
    h,
    new T.MeshLambertMaterial({ color: 0x9fdcf0, transparent: true, opacity: 0.45 }),
    [[-15.6, 1.6]],
  );
  box(3, 0.08, 1.6, mat("wood"), 33, 0.8, -21, true);
  [
    [32, -22.2],
    [34, -22.2],
    [32, -19.8],
    [34, -19.8],
  ].forEach(([x, z]) => chair(x, z, z < -21 ? 0 : Math.PI, 0xff5a3c));
  box(2.4, 1.4, 0.06, 0xffffff, 33, 1.9, z0 + 0.2);
  sign("PHÒNG HỌP", "#0f3b3a", "#fff", 31.2, 3.3, -17, 1.8, Math.PI / 2);
  lamp(23, 3.6, -18, 0.9, 18);
  lamp(33, 3.6, -19, 0.5, 8);
  sign("PHÒNG MARKETING", "#ff5a3c", "#fff", 24, 3.2, z0 + 0.2, 4);
  cyl(0.25, 0.25, 1.2, 0x9fdcf0, 18, 0.6, -12, 8, scene, true);
  cyl(0.35, 0.25, 0.6, 0x7a4a2a, 34.2, 0.3, -12, 8, scene, true);
  [0, 1, 2].forEach((i) => {
    const l = new T.Mesh(new T.IcosahedronGeometry(0.5, 0), mat(0x3e9b4f));
    l.position.set(34.2, 1 + i * 0.35, -12);
    scene.add(l);
  });
  for (let i = 0; i < 5; i++)
    box(0.4, 0.9, 1.4, [0xd94f3d, 0x2f6fd6, 0x222222][i % 3], 18 + i * 0.8, 0.45, -7.6);
}
