// Mall giải trí và vòng đu quay

function buildMall(kit) {
  const { T, scene, mat, box, cyl, plane, sign, wall, room, roof, lamp, chair, npc, colliders, refs } = kit;
  const cx = -24,
    cz = 20;
  box(20, 0.3, 14, 0x9aa3a6, cx, 0.15, cz);
  box(18, 9, 11, mat("mallwall", 0, 6, 3), cx, 4.5, cz + 1, true);
  box(6, 3.2, 0.2, 0x9fdcf0, cx, 1.6, cz - 4.6);
  box(18.6, 1, 11.6, 0xff5a3c, cx, 9.3, cz + 1);
  sign("MALL GIẢI TRÍ", "#ff5a3c", "#fff", cx, 7.2, cz - 4.62, 9, Math.PI);
  sign("SALE 50%", "#fff", "#ff5a3c", cx - 6, 4, cz - 4.62, 3.6, Math.PI);
  sign("RẠP PHIM", "#10201f", "#ffd23f", cx + 6, 4, cz - 4.62, 3.6, Math.PI);
  const wheelStand = new T.Group();
  wheelStand.position.set(cx - 12, 8.5, cz + 3);
  wheelStand.rotation.y = Math.PI / 2;
  scene.add(wheelStand);
  const ferrisWheel = new T.Group();
  wheelStand.add(ferrisWheel);
  ferrisWheel.add(new T.Mesh(new T.TorusGeometry(5, 0.18, 5, 24), mat(0xffffff)));
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    const sp = new T.Mesh(new T.BoxGeometry(0.12, 10, 0.12), mat(0xffffff));
    sp.rotation.z = a;
    ferrisWheel.add(sp);
    const cb = new T.Mesh(
      new T.BoxGeometry(1, 0.9, 0.9),
      mat([0xff5a3c, 0x2f6fd6, 0xffd23f, 0x17a673][i % 4]),
    );
    cb.position.set(Math.cos(a) * 5, Math.sin(a) * 5, 0.5);
    ferrisWheel.add(cb);
  }
  [-1, 1].forEach((s) => {
    const l = new T.Mesh(new T.BoxGeometry(0.3, 9, 0.3), mat(0xdddddd));
    l.position.set(s * 2, -4.3, -0.4);
    l.rotation.z = s * 0.25;
    wheelStand.add(l);
  });
  colliders.push([cx - 14, cx - 10, cz, cz + 6]);
  refs.ferrisWheel = ferrisWheel;
}
