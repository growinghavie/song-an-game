// Nhân vật khối vuông: dáng đổi theo giới tính và tuổi.
// options: { g: "nam" | "nu", age, kid, shirt }

function createPerson(T, mat, options) {
  const { g: gender, age, kid = false } = options;
  const female = gender === GENDER.FEMALE;
  const middleAged = age >= 31 && age < 46;
  const senior = age >= 46;

  const colors = {
    // options.skin/shirt/pants/hair: màu người chơi chọn ở màn tạo nhân vật; tuổi cao thì tóc bạc dù chọn màu gì
    skin: options.skin || 0xf1c19d,
    shirt: options.shirt || (kid ? 0xffd23f : female ? 0xff5a3c : 0x1f7a8c),
    pants: options.pants || (kid ? 0x1f7a8c : female ? 0x10201f : 0x2b3a4a),
    hair: senior ? 0xc9c9c9 : options.hair || (middleAged ? 0x3a2a20 : 0x10201f),
  };

  const group = new T.Group();
  const block = (w, h, d, color, x, y, z, parent) => {
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), mat(color));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  /** Khớp xoay (hông, vai, cổ) */
  const joint = (x, y) => {
    const pivot = new T.Group();
    pivot.position.set(x, y, 0);
    group.add(pivot);
    return pivot;
  };

  // chân
  const leftLeg = joint(-0.2, 1.05), rightLeg = joint(0.2, 1.05);
  [leftLeg, rightLeg].forEach((leg) => {
    block(0.32, 1, 0.34, female && !kid ? colors.skin : colors.pants, 0, -0.5, 0, leg);
    block(0.36, 0.16, 0.5, 0x222222, 0, -1, 0.06, leg);
  });

  // thân, váy hoặc quần
  const torsoWidth = 0.95 + (middleAged ? 0.1 : 0) + (senior ? 0.16 : 0);
  block(torsoWidth, 1.1, 0.56, colors.shirt, 0, 1.62, 0, group);
  if (female && !kid) {
    const skirt = new T.Mesh(new T.CylinderGeometry(0.46, 0.68, 0.62, 8), mat(colors.pants));
    skirt.position.y = 1.02;
    group.add(skirt);
  } else {
    block(torsoWidth, 0.3, 0.56, colors.pants, 0, 1.0, 0, group);
  }

  // tay
  const leftArm = joint(-(torsoWidth / 2 + 0.15), 2.12), rightArm = joint(torsoWidth / 2 + 0.15, 2.12);
  [leftArm, rightArm].forEach((arm) => {
    block(0.26, 0.9, 0.3, colors.shirt, 0, -0.42, 0, arm);
    block(0.24, 0.2, 0.26, colors.skin, 0, -0.96, 0, arm);
  });

  // đầu, mắt, miệng
  const head = joint(0, 2.2);
  block(0.72, 0.72, 0.7, colors.skin, 0, 0.42, 0, head);
  [-0.16, 0.16].forEach((x) => block(0.09, 0.11, 0.02, 0x10201f, x, 0.48, 0.36, head));
  block(0.2, 0.05, 0.02, 0xc0504a, 0, 0.27, 0.36, head);

  // tóc
  block(0.78, 0.22, 0.76, colors.hair, 0, 0.86, 0, head);
  block(0.78, 0.5, 0.16, colors.hair, 0, 0.62, -0.32, head);
  if (female) {
    block(0.8, 0.95, 0.2, colors.hair, 0, 0.35, -0.36, head);
    block(0.16, 0.7, 0.7, colors.hair, -0.4, 0.5, 0, head);
    block(0.16, 0.7, 0.7, colors.hair, 0.4, 0.5, 0, head);
  } else {
    block(0.1, 0.3, 0.6, colors.hair, -0.38, 0.66, 0, head);
    block(0.1, 0.3, 0.6, colors.hair, 0.38, 0.66, 0, head);
  }

  // kính cho người từ 46 tuổi
  if (senior) {
    block(0.62, 0.05, 0.02, 0x10201f, 0, 0.48, 0.38, head);
    [-0.16, 0.16].forEach((x) => block(0.2, 0.16, 0.02, 0x10201f, x, 0.48, 0.37, head));
  }

  // băng trắng trên đầu khi bị thương
  const bandage = block(0.8, 0.14, 0.8, 0xffffff, 0, 0.66, 0, head);
  bandage.visible = false;

  // bóng dưới chân
  const shadow = new T.Mesh(new T.CircleGeometry(0.55, 8), new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.25 }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.06;
  group.add(shadow);

  const scale = kid ? 0.55 : (senior ? 0.97 : 1) * (female ? 0.95 : 1);
  group.scale.setScalar(scale);

  return { group, leftLeg, rightLeg, leftArm, rightArm, bandage, eyeHeight: 2.55 * scale };
}

/** Đánh tay chân khi đi. swing = 0 là đứng yên */
function animateWalk(person, swing, dt) {
  const ease = Math.min(1, dt * 14);
  [[person.leftLeg, swing], [person.rightLeg, -swing], [person.leftArm, -swing * 0.8], [person.rightArm, swing * 0.8]]
    .forEach(([limb, target]) => (limb.rotation.x += (target - limb.rotation.x) * ease));
}
