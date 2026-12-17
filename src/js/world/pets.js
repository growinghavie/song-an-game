// Thú cưng ở nhà: mèo Bông nằm trên sofa, chó Lu chạy theo khi mình ở trong nhà
//   Chạm vào con nào thì nó thả tim; mỗi tháng vuốt ve lần đầu được Gia đình +1

const HOME_AREA = { x0: -33, x1: -19, z0: -23, z1: -11 };
const DOG_HOME = [-27.2, -13.2];
const PET_TAP_RADIUS = 0.9;

function buildPets(kit) {
  const { T, scene, box } = kit;
  // sofa ở góc phòng khách
  box(2.6, 0.45, 0.9, 0x5b8def, -31.6, 0.23, -12.2, true);
  box(2.6, 0.7, 0.25, 0x4a7bd8, -31.6, 0.7, -11.75);
  [-32.8, -30.4].forEach((x) => box(0.25, 0.65, 0.9, 0x4a7bd8, x, 0.5, -12.2));

  // mèo trắng nằm cuộn trên sofa
  const cat = new T.Group();
  box(0.6, 0.3, 0.38, 0xf7f4ee, 0, 0.15, 0, false, cat);
  const catHead = box(0.32, 0.28, 0.3, 0xf7f4ee, 0.36, 0.26, 0, false, cat);
  [-0.09, 0.09].forEach((z) => box(0.08, 0.12, 0.06, 0xffc9c9, 0.38, 0.45, z, false, cat));
  [-0.07, 0.07].forEach((z) => box(0.03, 0.05, 0.03, 0x10201f, 0.52, 0.29, z, false, cat));
  const catTail = new T.Group();
  box(0.4, 0.08, 0.08, 0xf7f4ee, -0.2, 0, 0, false, catTail);
  catTail.position.set(-0.3, 0.12, 0.1);
  cat.add(catTail);
  cat.position.set(-31.9, 0.46, -12.3);
  scene.add(cat);

  // chó vàng
  const dog = new T.Group();
  box(0.36, 0.34, 0.7, 0xd9a35b, 0, 0.42, 0, false, dog);
  const dogHead = box(0.32, 0.3, 0.34, 0xd9a35b, 0, 0.66, 0.42, false, dog);
  box(0.16, 0.12, 0.14, 0xb98545, 0, 0.6, 0.62, false, dog);
  box(0.06, 0.05, 0.04, 0x10201f, 0, 0.64, 0.69, false, dog);
  [-0.17, 0.17].forEach((x) => box(0.08, 0.18, 0.12, 0x9a6a33, x, 0.72, 0.36, false, dog));
  const dogLegs = [[-0.12, 0.22], [0.12, 0.22], [-0.12, -0.22], [0.12, -0.22]].map(([x, z]) => {
    const leg = box(0.1, 0.26, 0.1, 0xc28e4c, x, 0.13, z, false, dog);
    return leg;
  });
  const dogTail = new T.Group();
  box(0.06, 0.06, 0.28, 0xd9a35b, 0, 0, -0.14, false, dogTail);
  dogTail.position.set(0, 0.56, -0.36);
  dogTail.rotation.x = 0.6;
  dog.add(dogTail);
  dog.position.set(DOG_HOME[0], 0, DOG_HOME[1]);
  scene.add(dog);

  world.pets = {
    cat: { group: cat, head: catHead, tail: catTail, name: "Mèo Bông", sound: "Meo~ meo~", heartUntil: 0 },
    dog: { group: dog, head: dogHead, tail: dogTail, legs: dogLegs, name: "Chó Lu", sound: "Gâu gâu!", heartUntil: 0 },
  };
}

function heroAtHome() {
  const { x, z } = world.position;
  return x > HOME_AREA.x0 && x < HOME_AREA.x1 && z > HOME_AREA.z0 && z < HOME_AREA.z1;
}

function updatePets(dt, time) {
  const pets = world.pets;
  if (!pets) return;
  // mèo: đuôi phe phẩy, thỉnh thoảng ngẩng đầu
  pets.cat.tail.rotation.y = Math.sin(time * 2) * 0.5;
  pets.cat.head.rotation.z = Math.max(0, Math.sin(time * 0.7)) * 0.3;

  // chó: trong nhà thì lẽo đẽo theo sau, ra ngoài thì về chỗ nằm
  const dog = pets.dog;
  const target = heroAtHome() && !world.preview
    ? { x: world.position.x - Math.sin(world.yaw) * -1.4, z: world.position.z - Math.cos(world.yaw) * -1.4 }
    : { x: DOG_HOME[0], z: DOG_HOME[1] };
  const dx = target.x - dog.group.position.x, dz = target.z - dog.group.position.z;
  const distance = Math.hypot(dx, dz);
  const moving = distance > 0.6;
  if (moving) {
    const step = Math.min(distance, dt * 3.2);
    dog.group.position.x += (dx / distance) * step;
    dog.group.position.z += (dz / distance) * step;
    dog.group.rotation.y = Math.atan2(dx, dz);
  } else if (heroAtHome()) {
    dog.group.rotation.y = Math.atan2(world.position.x - dog.group.position.x, world.position.z - dog.group.position.z);
  }
  dog.legs.forEach((leg, i) => (leg.rotation.x = moving ? Math.sin(time * 14 + (i % 2) * Math.PI) * 0.6 : 0));
  dog.tail.rotation.y = Math.sin(time * (time < dog.heartUntil ? 22 : 9)) * 0.6;
  dog.group.position.y = time < dog.heartUntil ? Math.abs(Math.sin(time * 9)) * 0.2 : 0;    // nhảy cẫng khi được vuốt
}

/** Chạm vào màn hình: có trúng thú cưng không */
function tapPets(clientX, clientY) {
  if (!world.pets || world.preview) return false;
  const v = new world.T.Vector3();
  for (const pet of Object.values(world.pets)) {
    pet.group.getWorldPosition(v);
    v.y += 0.35;
    const center = v.clone().project(world.camera);
    if (center.z > 1) continue;
    const edge = v.clone().add(new world.T.Vector3(PET_TAP_RADIUS, 0, 0)).project(world.camera);
    const px = (center.x + 1) / 2 * innerWidth, py = (1 - center.y) / 2 * innerHeight;
    const radius = Math.max(28, Math.abs(edge.x - center.x) / 2 * innerWidth);
    if (Math.hypot(clientX - px, clientY - py) < radius) {
      petPet(pet, px, py);
      return true;
    }
  }
  return false;
}

function petPet(pet, x, y) {
  pet.heartUntil = world.time + 1.6;
  fxLayerAdd(`<div class="pet-heart" style="left:${x}px;top:${y}px">${icon("heart", 30)}</div>`);
  setTimeout(() => $("#fx-layer .pet-heart")?.remove(), 1300);
  vibrate(20);
  const m = state.thisMonth;
  if (m && state.month >= 1 && !m.petted) {
    m.petted = true;
    state.stats.gia_dinh = clampStat(state.stats.gia_dinh + 1);
    renderHud();
    toast(`${pet.name}: ${pet.sound} · Gia đình +1`);
  } else {
    toast(`${pet.name}: ${pet.sound}`);
  }
}
