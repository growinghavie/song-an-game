// Bộ công cụ dựng cảnh: hình hộp, trụ, mặt phẳng, biển hiệu, tường có cửa, phòng, mái ngói, đèn, ghế, NPC.
// Mọi vật có `collide = true` được thêm vào danh sách va chạm để nhân vật không đi xuyên.

function createKit(T, scene) {
  const textures = createTextureFactory(T);
  const colliders = [];   // [minX, maxX, minZ, maxZ], đã nới thêm bán kính nhân vật
  const npcs = [];        // { person, line, x, z, lastTalk }
  const refs = {};        // vật cần cập nhật mỗi khung hình (đu quay, trâu, xe, chó...)
  const PLAYER_RADIUS = 0.3;

  // ---------- vật liệu (có cache) ----------
  const materialCache = {};
  /** mat(0xff0000) = màu trơn, mat("wood", arg, repeatX, repeatY) = texture */
  function mat(kind, arg, repeatX = 1, repeatY = 1) {
    const key = `${kind}|${arg}|${repeatX}|${repeatY}`;
    if (materialCache[key]) return materialCache[key];
    let material;
    if (typeof kind === "number") material = new T.MeshLambertMaterial({ color: kind });
    else {
      const texture = textures[kind](arg);
      texture.repeat.set(repeatX, repeatY);
      material = new T.MeshLambertMaterial({ map: texture });
    }
    return (materialCache[key] = material);
  }
  const toMaterial = (m) => (typeof m === "object" ? m : mat(m));
  const addCollider = (minX, maxX, minZ, maxZ) =>
    colliders.push([minX - PLAYER_RADIUS, maxX + PLAYER_RADIUS, minZ - PLAYER_RADIUS, maxZ + PLAYER_RADIUS]);

  // ---------- khối cơ bản ----------
  function box(w, h, d, material, x, y, z, collide = false, parent = scene) {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), toMaterial(material));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    if (collide) addCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
    return mesh;
  }

  function cyl(radiusTop, radiusBottom, h, material, x, y, z, segments = 6, parent = scene, collide = false) {
    const mesh = new T.Mesh(new T.CylinderGeometry(radiusTop, radiusBottom, h, segments), toMaterial(material));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    if (collide) addCollider(x - radiusBottom, x + radiusBottom, z - radiusBottom, z + radiusBottom);
    return mesh;
  }

  /** Mặt phẳng nằm ngang (sàn, cỏ, ruộng) */
  function plane(w, d, material, x, z, y = 0) {
    const mesh = new T.Mesh(new T.PlaneGeometry(w, d), material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  }

  /** Biển hiệu chữ pixel */
  function sign(text, background, color, x, y, z, width = 6, rotationY = 0) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(8, text.length) * 9 + 12;
    canvas.height = 20;
    const g = canvas.getContext("2d");
    g.fillStyle = background; g.fillRect(0, 0, canvas.width, canvas.height);
    g.fillStyle = color; g.font = "bold 14px monospace"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(text, canvas.width / 2, 11);
    const texture = new T.CanvasTexture(canvas);
    texture.magFilter = texture.minFilter = T.NearestFilter;
    const mesh = new T.Mesh(
      new T.PlaneGeometry(width, (width * canvas.height) / canvas.width),
      new T.MeshBasicMaterial({ map: texture, side: T.DoubleSide }),
    );
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotationY;
    scene.add(mesh);
    return mesh;
  }

  // ---------- tường, phòng ----------
  const DOOR_HEIGHT = 2.4;
  /**
   * Tường thẳng có chừa cửa.
   * axis "x": tường chạy dọc trục x tại z = at, từ from đến to. axis "z": ngược lại.
   * doors: [[tâm cửa, bề rộng], ...]
   */
  function wall(axis, at, from, to, height, material, doors = [], baseY = 0, thickness = 0.25) {
    const segments = [];
    let start = from;
    [...doors].sort((a, b) => a[0] - b[0]).forEach(([center, width]) => {
      segments.push([start, center - width / 2]);
      start = center + width / 2;
    });
    segments.push([start, to]);

    segments.forEach(([a, b]) => {
      const length = b - a;
      if (length <= 0.01) return;
      if (axis === "x") box(length, height, thickness, material, (a + b) / 2, baseY + height / 2, at, true);
      else box(thickness, height, length, material, at, baseY + height / 2, (a + b) / 2, true);
    });
    // phần tường phía trên cửa
    const lintel = height - DOOR_HEIGHT;
    doors.forEach(([center, width]) => {
      if (axis === "x") box(width, lintel, thickness, material, center, baseY + DOOR_HEIGHT + lintel / 2, at);
      else box(thickness, lintel, width, material, at, baseY + DOOR_HEIGHT + lintel / 2, center);
    });
  }

  /** Phòng chữ nhật x0..x1, z0..z1. doors = { n, s, e, w } theo cạnh z0, z1, x1, x0 */
  function room(x0, x1, z0, z1, height, wallMaterial, floorMaterial, ceilingMaterial, doors) {
    plane(x1 - x0, z1 - z0, floorMaterial, (x0 + x1) / 2, (z0 + z1) / 2, 0.04);
    wall("x", z0, x0, x1, height, wallMaterial, doors.n || []);
    wall("x", z1, x0, x1, height, wallMaterial, doors.s || []);
    wall("z", x0, z0, z1, height, wallMaterial, doors.w || []);
    wall("z", x1, z0, z1, height, wallMaterial, doors.e || []);
    if (ceilingMaterial) box(x1 - x0 + 0.3, 0.2, z1 - z0 + 0.3, ceilingMaterial, (x0 + x1) / 2, height + 0.1, (z0 + z1) / 2);
  }

  /** Mái hai dốc (mái ngói), có nóc và hai đầu hồi */
  function roof(cx, cz, length, depth, ridgeHeight, baseY, material, rotationY = 0, overhang = 1.2) {
    const group = new T.Group();
    group.position.set(cx, baseY, cz);
    group.rotation.y = rotationY;
    scene.add(group);

    const halfDepth = depth / 2 + overhang;
    const slopeLength = Math.hypot(halfDepth, ridgeHeight);
    const angle = Math.atan2(ridgeHeight, halfDepth);
    [-1, 1].forEach((side) => {
      const slope = new T.Mesh(new T.BoxGeometry(length + overhang * 2, 0.25, slopeLength), material);
      slope.rotation.x = side * angle;
      slope.position.set(0, ridgeHeight / 2, (side * halfDepth) / 2);
      group.add(slope);
    });

    const ridge = new T.Mesh(new T.BoxGeometry(length + overhang * 2 + 0.4, 0.35, 0.45), mat(0x7a2c1e));
    ridge.position.y = ridgeHeight + 0.05;
    group.add(ridge);
    [-1, 1].forEach((side) => {
      const finial = new T.Mesh(new T.BoxGeometry(0.5, 0.5, 0.5), mat(0x7a2c1e));
      finial.position.set(side * (length / 2 + overhang + 0.2), ridgeHeight + 0.3, 0);
      group.add(finial);
    });

    const gableShape = new T.Shape();
    gableShape.moveTo(-depth / 2, 0);
    gableShape.lineTo(depth / 2, 0);
    gableShape.lineTo(0, ridgeHeight * 0.95);
    const gable = new T.ShapeGeometry(gableShape);
    [-1, 1].forEach((side) => {
      const end = new T.Mesh(gable, new T.MeshLambertMaterial({ color: 0xe8dcc2, side: T.DoubleSide }));
      end.rotation.y = Math.PI / 2;
      end.position.set((side * length) / 2, 0, 0);
      group.add(end);
    });
    return group;
  }

  // ---------- đồ đạc, ánh sáng, người ----------
  function lamp(x, y, z, intensity = 0.7, distance = 12) {
    const light = new T.PointLight(0xffe7c2, intensity * 1.25, distance * 1.2, 1.2); // đèn vàng ấm
    light.position.set(x, y, z);
    scene.add(light);
  }

  function chair(x, z, rotationY, color = 0x2b3a4a) {
    const group = new T.Group();
    box(0.7, 0.1, 0.7, color, 0, 0.55, 0, false, group);       // mặt ghế
    box(0.7, 0.8, 0.1, color, 0, 0.95, -0.32, false, group);   // tựa lưng
    box(0.08, 0.55, 0.08, 0x222222, 0, 0.27, 0, false, group); // chân
    group.position.set(x, 0, z);
    group.rotation.y = rotationY;
    scene.add(group);
  }

  /** NPC đứng hoặc ngồi, nói `line` khi người chơi lại gần */
  function npc(options, x, z, rotationY, line, sitting = false) {
    const person = createPerson(T, mat, options);
    person.group.position.set(x, sitting ? -0.45 : 0, z);
    person.group.rotation.y = rotationY;
    if (sitting) [person.leftLeg, person.rightLeg].forEach((leg) => (leg.rotation.x = -Math.PI / 2));
    scene.add(person.group);
    npcs.push({ person, line, x, z, lastTalk: 0 });
    addCollider(x - 0.3, x + 0.3, z - 0.3, z + 0.3);
    return person;
  }

  return { T, scene, mat, box, cyl, plane, sign, wall, room, roof, lamp, chair, npc, colliders, npcs, refs };
}
