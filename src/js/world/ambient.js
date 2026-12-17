// Cây ven đường, xe máy chạy, chó vàng, mây, mưa, mũi tên mục tiêu

function buildAmbient(kit) {
  const { T, scene, mat, box, cyl, plane, sign, wall, room, roof, lamp, chair, npc, colliders, refs } = kit;
  [
    [-36, -3.5],
    [-16, -3.5],
    [8, -3.5],
    [40, -3.5],
    [8, 4.2],
    [-8, 4.2],
    [-4, 12],
    [4, 26],
    [-4, 30],
    [4, -14],
    [-4, -24],
    [44, -12],
    [44, 10],
    [-46, 8],
    [-70, -3.5],
    [-50, -3.5],
  ].forEach(([x, z]) => {
    cyl(0.18, 0.25, 2.4, 0x6b4a2a, x, 1.2, z, 6, scene, true);
    const b = new T.Mesh(new T.IcosahedronGeometry(1.4, 0), mat(0x3e9b4f));
    b.position.set(x, 3.2, z);
    scene.add(b);
  });
  refs.bikes = [0, 1, 2, 3].map((i) => {
    const s = new T.Group();
    box(1.6, 0.7, 0.5, [0xd94f3d, 0x2f6fd6, 0xffd23f, 0x17a673][i], 0, 0.6, 0, false, s);
    box(0.5, 0.9, 0.5, 0x2b3a4a, -0.2, 1.3, 0, false, s);
    box(0.42, 0.42, 0.42, 0xffffff, -0.2, 1.95, 0, false, s);
    s.position.set(-70 + i * 30, 0, i % 2 ? 1.8 : -1.8);
    s.userData.v = i % 2 ? -7 : 8;
    if (i % 2) s.rotation.y = Math.PI;
    scene.add(s);
    return s;
  });
  refs.dog = new T.Group();
  box(1, 0.5, 0.4, 0xd9a441, 0, 0.55, 0, false, refs.dog);
  box(0.45, 0.4, 0.4, 0xd9a441, 0.6, 0.85, 0, false, refs.dog);
  box(0.4, 0.2, 0.2, 0x3a2a20, 0.85, 0.75, 0, false, refs.dog);
  [
    [-0.35, -0.15],
    [0.35, -0.15],
    [-0.35, 0.15],
    [0.35, 0.15],
  ].forEach(([a, b]) => box(0.14, 0.35, 0.14, 0xc08a2f, a, 0.18, b, false, refs.dog));
  refs.dog.position.set(-14, 0, -7);
  refs.dog.userData = { t: new T.Vector3(-14, 0, -7) };
  scene.add(refs.dog);
  refs.clouds = [];
  for (let i = 0; i < 9; i++) {
    const c = new T.Group();
    [0, 1.6, -1.5].forEach((d, j) => {
      const b = new T.Mesh(new T.IcosahedronGeometry(j ? 1.3 : 1.8, 0), mat(0xffffff));
      b.position.x = d;
      c.add(b);
    });
    c.position.set(-90 + i * 20, 24 + (i % 3) * 3, -30 + ((i * 13) % 60));
    scene.add(c);
    refs.clouds.push(c);
  }
  const rainGeometry = new T.BufferGeometry(),
    DROP_COUNT = 900,
    rainPositions = new Float32Array(DROP_COUNT * 3);
  for (let i = 0; i < DROP_COUNT; i++) {
    rainPositions[i * 3] = Math.random() * 40 - 20;
    rainPositions[i * 3 + 1] = Math.random() * 16;
    rainPositions[i * 3 + 2] = Math.random() * 40 - 20;
  }
  rainGeometry.setAttribute("position", new T.BufferAttribute(rainPositions, 3));
  refs.rain = new T.Points(rainGeometry, new T.PointsMaterial({ color: 0xcfe3ee, size: 0.08 }));
  refs.rain.visible = false;
  scene.add(refs.rain);
  refs.goalArrow = new T.Mesh(new T.ConeGeometry(0.5, 1, 4), new T.MeshBasicMaterial({ color: 0xffd23f }));
  refs.goalArrow.rotation.x = Math.PI;
  refs.goalArrow.visible = false;
  scene.add(refs.goalArrow);
  refs.goalRing = new T.Mesh(
    new T.RingGeometry(1.6, 2, 16),
    new T.MeshBasicMaterial({ color: 0xffd23f, side: T.DoubleSide }),
  );
  refs.goalRing.rotation.x = -Math.PI / 2;
  refs.goalRing.visible = false;
  scene.add(refs.goalRing);
}

/** Cập nhật mọi thứ chuyển động mỗi khung hình */
function updateAmbient(dt, time) {
  const refs = world.kit.refs;
  refs.ferrisWheel.rotation.z += dt * 0.2;
  refs.buffalo.rotation.y = Math.sin(time * 0.3) * 0.6;

  refs.bikes.forEach((bike) => {
    bike.position.x += bike.userData.v * dt;
    if (bike.position.x > MAP_BOUNDS.maxX + 2) bike.position.x = MAP_BOUNDS.minX;
    if (bike.position.x < MAP_BOUNDS.minX) bike.position.x = MAP_BOUNDS.maxX + 2;
  });

  // người đi bộ trên vỉa hè (dựng trong buildings/details.js)
  (refs.walkers || []).forEach((walker) => {
    walker.group.visible = !world.preview;   // màn tạo nhân vật: dọn vỉa hè cho khỏi che nhân vật
    walker.group.position.x += walker.speed * dt;
    if (walker.group.position.x > 44) walker.group.position.x = -70;
    if (walker.group.position.x < -70) walker.group.position.x = 44;
    animateWalk(walker, Math.sin(time * 7 + walker.phase) * 0.6, dt);
  });

  refs.clouds.forEach((cloud) => {
    cloud.position.x += dt * 0.8;
    if (cloud.position.x > 80) cloud.position.x = -100;
  });

  // chó vàng: đi tới một điểm ngẫu nhiên quanh xóm rồi chọn điểm mới
  const dog = refs.dog,
    toTarget = dog.userData.t.clone().sub(dog.position);
  if (toTarget.length() < 0.3) dog.userData.t.set(-30 + Math.random() * 16, 0, -8 + Math.random() * 4);
  else {
    toTarget.normalize();
    dog.position.addScaledVector(toTarget, dt * 1.6);
    dog.rotation.y = Math.atan2(-toTarget.z, toTarget.x);
  }

  if (refs.rain.visible) {
    const drops = refs.rain.geometry.attributes.position;
    for (let i = 0; i < drops.count; i++) {
      let y = drops.getY(i) - dt * 20;
      if (y < 0) y = 16;
      drops.setY(i, y);
    }
    drops.needsUpdate = true;
    refs.rain.position.set(world.position.x, 0, world.position.z);
  }
}
