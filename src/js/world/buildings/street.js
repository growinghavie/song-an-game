// Mặt đất, đường, vỉa hè, cột điện và dây điện

function buildStreet(kit) {
  const { T, scene, mat, box, cyl, plane, sign, wall, room, roof, lamp, chair, npc, colliders, refs } = kit;
  plane(240, 140, mat("grass", 0, 60, 35), -14, 0);
  plane(124, 8, mat("road", 0, 31, 2), -12, 0, 0.01);
  plane(8, 80, mat("road", 0, 2, 20), 0, 0, 0.012);
  for (let x = -72; x <= 48; x += 4) if (Math.abs(x) > 5) box(1.8, 0.02, 0.18, 0xf2f2f2, x, 0.03, 0);
  for (let z = -38; z <= 38; z += 4) if (Math.abs(z) > 5) box(0.18, 0.02, 1.8, 0xf2f2f2, 0, 0.03, z);
  plane(76, 3, mat("walk", 0, 38, 2), -6, -5.5, 0.02);
  plane(76, 3, mat("walk", 0, 38, 2), -6, 5.5, 0.02);
  const wireMaterial = new T.LineBasicMaterial({ color: 0x111111 });
  const poles = [-44, -34, -24, -14, -4, 6, 16, 26, 36];
  poles.forEach((x) => {
    cyl(0.15, 0.18, 7, 0x6b6b6b, x, 3.5, -4.4);
    box(2.2, 0.12, 0.12, 0x6b6b6b, x, 6.6, -4.4);
  });
  for (let i = 0; i < poles.length - 1; i++)
    for (let k = -1; k <= 1; k++) {
      const a = new T.Vector3(poles[i], 6.6, -4.4 + k * 0.8),
        b = new T.Vector3(poles[i + 1], 6.6, -4.4 + k * 0.8);
      const pts = [];
      for (let s = 0; s <= 10; s++) {
        const p = a.clone().lerp(b, s / 10);
        p.y -= Math.sin((Math.PI * s) / 10) * (0.6 + k * 0.15);
        pts.push(p);
      }
      scene.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), wireMaterial));
    }
}
