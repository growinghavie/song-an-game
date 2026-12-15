// Bệnh viện: hành lang tiếp đón, phòng khám, phòng X-quang, phòng phẫu thuật, xe cứu thương

function buildHospital(kit) {
  const { T, scene, mat, box, cyl, plane, sign, wall, room, roof, lamp, chair, npc, colliders, refs } = kit;
  const x0 = 15,
    x1 = 37,
    z0 = 13,
    z1 = 26,
    h = 4,
    corridorEdgeZ = 17.5;
  room(x0, x1, z0, z1, h, mat("plaster", "#f4f8f8"), mat("floor", "#cfe0dd", 11, 6), mat(0xffffff), {
    n: [[26, 2.6]],
  });
  box(22.6, 8, 13.6, mat("plaster", "#e8f1f0"), 26, h + 4.3, 19.5);
  for (let i = 0; i < 7; i++) box(1.8, 1.2, 0.1, 0x7cc3d8, 17 + i * 3, h + 3, 12.6);
  box(6, 1, 0.2, 0xffffff, 26, h + 0.7, 12.7);
  sign("BỆNH VIỆN", "#ffffff", "#d62828", 26, h + 0.7, 12.55, 5.6, Math.PI);
  box(1.6, 0.5, 0.1, 0xd62828, 32, h + 2.2, 12.6);
  box(0.5, 1.6, 0.1, 0xd62828, 32, h + 2.2, 12.6);
  wall("x", corridorEdgeZ, x0, x1, h, mat("plaster", "#e2eceb"), [
    [18.5, 1.8],
    [25.75, 1.8],
    [33.25, 1.8],
  ]);
  wall("z", 22, corridorEdgeZ, z1, h, mat("plaster", "#e2eceb"));
  wall("z", 29.5, corridorEdgeZ, z1, h, mat("plaster", "#e2eceb"));
  [
    [18.5, 21.8],
    [25.75, 21.8],
    [33.25, 21.8],
    [26, 15.3],
  ].forEach(([x, z], i) => lamp(x, 3.6, z, i === 2 ? 1 : 0.7, 10));
  [
    ["PHÒNG KHÁM", 18.5],
    ["X-QUANG", 25.75],
    ["PHẪU THUẬT", 33.25],
  ].forEach(([t, x]) => sign(t, "#1f7a8c", "#fff", x, 3.2, corridorEdgeZ - 0.15, 2.4, Math.PI));
  box(4, 1, 0.8, 0xe8f1f0, 20, 0.5, 14.6, true);
  npc({ g: "nu", age: 30, shirt: 0xffffff }, 20, 14, 0, "Bạn đưa Thẻ BHYT cho mình làm thủ tục nha");
  [16.5, 17.5, 18.5].forEach((x) => chair(x, 15.8, 0, 0x2f6fd6));
  // phòng khám
  box(1.6, 0.08, 0.9, 0xe8e1cf, 17, 0.78, 22.5, true);
  box(0.6, 0.5, 0.05, 0x10201f, 17, 1.1, 22.9);
  npc({ g: "nam", age: 45, shirt: 0xffffff }, 17, 23.6, Math.PI, "Nhớ đưa Thẻ BHYT trước khi khám nha", true);
  chair(17, 21.8, 0);
  box(0.9, 0.6, 2, 0xffffff, 20.6, 0.3, 24, true);
  box(0.9, 0.15, 0.5, 0x9fdcf0, 20.6, 0.66, 24.8);
  box(0.05, 2, 2.2, 0x9fdcf0, 19.8, 1.2, 22.4);
  // X-quang
  box(1, 0.8, 2.4, 0x9aa3a6, 25.75, 0.4, 23.3, true);
  box(0.4, 2.6, 0.4, 0xdddddd, 27.4, 1.3, 23.3, true);
  box(1.6, 0.35, 0.8, 0xdddddd, 26.6, 2.4, 23.3);
  box(0.8, 0.5, 0.8, 0x5b6d6b, 25.9, 2.05, 23.3);
  box(1.4, 1, 0.06, 0xeef6ff, 23.3, 1.7, 25.85);
  box(1.2, 0.8, 0.02, 0x2b3a4a, 23.3, 1.7, 25.8);
  npc({ g: "nam", age: 33, shirt: 0x9fd3c7 }, 23.5, 21, Math.PI / 2, "Hít sâu… nín thở… xong rồi!");
  sign("CẤM VÀO KHI ĐÈN ĐỎ", "#d62828", "#fff", 25.75, 3.6, corridorEdgeZ - 0.15, 2.6, Math.PI);
  // phẫu thuật
  box(0.9, 0.9, 2.2, 0x9aa3a6, 33.25, 0.45, 22.8, true);
  box(0.95, 0.1, 2.25, 0x17a673, 33.25, 0.95, 22.8);
  const operatingLamp = new T.Mesh(
    new T.CylinderGeometry(0.8, 0.5, 0.3, 10),
    new T.MeshBasicMaterial({ color: 0xfff7cc }),
  );
  operatingLamp.position.set(33.25, 3.3, 22.8);
  scene.add(operatingLamp);
  cyl(0.04, 0.04, 0.5, 0x9aa3a6, 33.25, 3.7, 22.8);
  box(0.6, 0.9, 0.4, 0x2b3a4a, 35.8, 1.3, 24.5, true);
  box(0.5, 0.35, 0.03, 0x17a673, 35.8, 1.5, 24.29);
  box(0.3, 1.2, 0.3, 0x9aa3a6, 31, 0.6, 24.5, true);
  npc({ g: "nu", age: 38, shirt: 0x17a673 }, 34.6, 21.4, -Math.PI / 2, "Yên tâm, ca này tụi mình làm hoài");
  sign("CẤP CỨU", "#d62828", "#fff", 37.2, 2.6, 15, 2.2, Math.PI / 2);
  const ambulance = new T.Group();
  box(4.2, 2, 2, 0xffffff, 0, 1.2, 0, false, ambulance);
  box(1.4, 1.4, 2, 0xffffff, 2.6, 0.9, 0, false, ambulance);
  box(1.2, 0.5, 0.02, 0xd62828, 0, 1.4, 1.02, false, ambulance);
  box(0.4, 1.2, 0.02, 0xd62828, 0, 1.4, 1.02, false, ambulance);
  [
    [-1.4, 1],
    [1.4, 1],
    [-1.4, -1],
    [1.4, -1],
  ].forEach(([a, b]) => (cyl(0.38, 0.38, 0.2, 0x10201f, a, 0.38, b, 8, ambulance).rotation.x = Math.PI / 2));
  ambulance.position.set(40, 0, 16);
  ambulance.rotation.y = Math.PI / 2;
  scene.add(ambulance);
  colliders.push([38.5, 41.5, 13.5, 18.5]);
}
