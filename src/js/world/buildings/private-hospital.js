// Bệnh viện tư (quốc tế): sảnh có quầy BẢO LÃNH TRỰC TIẾP cho thẻ BHSK Toàn Diện, phòng khám VIP, phòng nội trú
//   Nằm ở góc tây nam bản đồ, cửa mở về phía bắc

const PRIVATE_HOSPITAL = { x0: -70, x1: -50, z0: 22, z1: 34, lobbyEdgeZ: 27.5 };

function buildPrivateHospital(kit) {
  const { scene, mat, box, sign, wall, room, lamp, chair, npc } = kit;
  const { x0, x1, z0, z1, lobbyEdgeZ } = PRIVATE_HOSPITAL;
  const h = 4;
  const cx = (x0 + x1) / 2;
  room(x0, x1, z0, z1, h, mat("plaster", "#f2f7ff"), mat("floor", "#dfe8f5", 10, 6), mat(0xffffff), { n: [[cx, 2.8]] });
  // khối nhà cao, kính xanh: nhìn là biết bệnh viện tư
  box(x1 - x0 + 0.6, 7, z1 - z0 + 0.6, mat("plaster", "#e6f0ff"), cx, h + 3.7, (z0 + z1) / 2);
  for (let i = 0; i < 6; i++) for (let row = 0; row < 2; row++) box(2.2, 1.3, 0.1, 0x4aa3ff, x0 + 2.2 + i * 3.1, h + 1.8 + row * 2.6, z0 - 0.35);
  sign("BỆNH VIỆN QUỐC TẾ", "#1a8cff", "#ffffff", cx, h + 0.7, z0 - 0.45, 7.5, Math.PI);
  box(1.6, 0.5, 0.1, 0x1a8cff, x1 - 2, h + 0.7, z0 - 0.4);
  box(0.5, 1.6, 0.1, 0x1a8cff, x1 - 2, h + 0.7, z0 - 0.4);
  // mái hiên trước cửa + bồn cây
  box(6, 0.2, 2.4, 0xffffff, cx, 3.2, z0 - 1.2);
  [cx - 2.8, cx + 2.8].forEach((x) => box(0.2, 3.2, 0.2, 0xd5dde8, x, 1.6, z0 - 2.3));
  [cx - 5, cx + 5].forEach((x) => { box(1.4, 0.6, 1.4, 0xb9c4d4, x, 0.3, z0 - 1.6, true); box(1, 0.9, 1, 0x3aa35b, x, 1, z0 - 1.6); });

  // sảnh: quầy bảo lãnh trực tiếp bên trái, quầy tiếp đón bên phải, ghế chờ sofa
  box(4.6, 1.1, 0.9, 0x1a8cff, x0 + 4, 0.55, 25.6, true);
  box(4.8, 0.08, 1.1, 0xffffff, x0 + 4, 1.14, 25.6);
  sign("QUẦY BẢO LÃNH TRỰC TIẾP", "#1a8cff", "#ffffff", x0 + 4, 2.7, lobbyEdgeZ - 0.15, 4.4, Math.PI);
  box(0.5, 0.35, 0.05, 0x10201f, x0 + 3.2, 1.35, 25.9);
  npc({ g: "nu", age: 27, shirt: 0x1a8cff }, x0 + 4, 26.5, Math.PI, "Có thẻ Toàn Diện thì mình bảo lãnh, bạn khỏi ứng tiền nha");
  box(3.4, 1.1, 0.9, 0xf4f7fb, x1 - 3.5, 0.55, 25.6, true);
  sign("TIẾP ĐÓN", "#ffffff", "#1a8cff", x1 - 3.5, 2.7, lobbyEdgeZ - 0.15, 2.2, Math.PI);
  npc({ g: "nam", age: 30, shirt: 0xffffff }, x1 - 3.5, 26.5, Math.PI, "Chào bạn, bạn khám dịch vụ hay nội trú ạ?");
  [cx - 1.5, cx + 1.5].forEach((x) => { box(2.4, 0.45, 0.9, 0x7aa7d9, x, 0.25, 24.3); box(2.4, 0.6, 0.2, 0x7aa7d9, x, 0.7, 24.75); });
  box(0.6, 1.4, 0.6, 0x3aa35b, x0 + 1, 0.7, 23, false);
  wall("x", lobbyEdgeZ, x0, x1, h, mat("plaster", "#e3edfb"), [[x0 + 5, 1.8], [x1 - 5, 1.8]]);
  wall("z", cx, lobbyEdgeZ, z1, h, mat("plaster", "#e3edfb"));
  [[cx, 24.6], [x0 + 5, 31], [x1 - 5, 31]].forEach(([x, z]) => lamp(x, 3.6, z, 0.8, 11));
  sign("PHÒNG KHÁM VIP", "#0f5fb8", "#fff", x0 + 5, 3.2, lobbyEdgeZ - 0.15, 2.6, Math.PI);
  sign("NỘI TRÚ", "#0f5fb8", "#fff", x1 - 5, 3.2, lobbyEdgeZ - 0.15, 2.2, Math.PI);

  // phòng khám VIP: bàn bác sĩ, màn hình, giường khám
  box(1.8, 0.08, 0.9, 0xe7dccb, x0 + 3, 0.78, 31.5, true);
  box(0.7, 0.5, 0.05, 0x10201f, x0 + 3, 1.12, 31.9);
  npc({ g: "nu", age: 40, shirt: 0xffffff }, x0 + 3, 32.6, Math.PI, "Kết quả ổn rồi, nghỉ ngơi vài hôm là khỏe", true);
  chair(x0 + 3, 30.8, 0);
  box(0.9, 0.6, 2, 0xffffff, x0 + 7.5, 0.3, 31.6, true);
  box(1.6, 1.1, 0.06, 0xbfe0ff, x0 + 7.5, 2, z1 - 0.15);
  // phòng nội trú: 2 giường riêng có rèm, tivi
  [x1 - 7, x1 - 3].forEach((x) => {
    box(1.1, 0.6, 2.2, 0xffffff, x, 0.3, 31.8, true);
    box(1.1, 0.15, 0.6, 0x9fc8ff, x, 0.68, 32.6);
    box(0.05, 2.2, 2.4, 0xcfe4ff, x - 0.9, 1.3, 31.8);
  });
  box(1.4, 0.8, 0.08, 0x10201f, x1 - 5, 2.2, z1 - 0.15);
}
