import * as THREE from 'three';

export function buildFighterRig(scene, config, team) {
  const root = new THREE.Group();
  scene.add(root);

  const outfitMat = new THREE.MeshStandardMaterial({ color: config.primaryColor, roughness: 0.85, metalness: 0.05 });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: config.id === "toji" ? 0xe2e8f0 : config.id === "kashimo" ? 0x1e293b : config.primaryColor,
    roughness: 0.88
  });
  const accentMat = new THREE.MeshStandardMaterial({ color: config.accentColor, roughness: 0.75, metalness: 0.1 });
  const skinMat = new THREE.MeshStandardMaterial({ color: config.skinColor, roughness: 0.9 });
  const hairMat = new THREE.MeshStandardMaterial({ color: config.hairColor, roughness: 0.9 });

  // 1. LEGS (Baggy pants for Toji & Kashimo)
  const legW = ["toji", "kashimo"].includes(config.id) ? 0.30 : 0.24;
  const makeLeg = (xOff) => {
    const pivot = new THREE.Group();
    pivot.position.set(xOff, 1.05, 0);
    const legMesh = new THREE.Mesh(new THREE.BoxGeometry(legW, 1.02, legW + 0.02), pantsMat);
    legMesh.position.y = -0.51;
    pivot.add(legMesh);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.35), accentMat);
    shoe.position.set(0, -0.98, 0.04);
    pivot.add(shoe);
    root.add(pivot);
    return pivot;
  };
  const leftLeg = makeLeg(-0.17);
  const rightLeg = makeLeg(0.17);

  // 2. TORSO (Broader muscular build for Todo & Toji)
  const torsoW = config.id === "todo" ? 0.78 : config.id === "toji" ? 0.68 : 0.60;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, 0.74, 0.36), outfitMat);
  torso.position.set(0, 1.42, 0);
  root.add(torso);

  // Collar / Scarf / Tie / Coat Tails
  const collar = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.05, 0.15, 0.40), accentMat);
  collar.position.set(0, 0.34, 0);
  torso.add(collar);

  // Long Coat / Robe Skirt for Hakari, Kenjaku, Choso, Higuruma
  if (["hakari", "kenjaku", "choso", "higuruma"].includes(config.id)) {
    const coatSkirt = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.06, 0.52, 0.40), outfitMat);
    coatSkirt.position.set(0, -0.54, -0.02);
    torso.add(coatSkirt);
  }

  // Higuruma white dress shirt & tie + gold lapel pin
  if (config.id === "higuruma") {
    const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.62, 0.38), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
    torso.add(shirt);
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 10), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
    badge.rotation.x = Math.PI / 2;
    badge.position.set(-0.18, 0.16, 0.19);
    torso.add(badge);
  }

  // Kenjaku gold monk sash
  if (config.id === "kenjaku") {
    const sash = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.04, 0.12, 0.39), new THREE.MeshStandardMaterial({ color: 0xd97706 }));
    sash.rotation.z = 0.55;
    torso.add(sash);
  }

  // Toji Inventory Curse Worm draped over torso
  if (config.id === "toji") {
    const wormMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.6 });
    for (let w = 0; w < 5; w++) {
      const seg = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), wormMat);
      seg.position.set(-0.26 + w * 0.13, 0.32 - w * 0.13, 0.18);
      torso.add(seg);
    }
  }

  // 3. HEAD & DISTINCTIVE HAIRSTYLES (No facial features!)
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.42), skinMat);
  head.position.set(0, 2.0, 0);
  root.add(head);

  const hairGroup = new THREE.Group();
  head.add(hairGroup);
  const hairCap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.20, 0.46), hairMat);
  hairCap.position.set(0, 0.19, -0.02);
  hairGroup.add(hairCap);

  // Character-specific hair silhouettes
  if (config.id === "gojo") {
    for (let i = 0; i < 7; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 5), hairMat);
      const a = (i / 7) * Math.PI * 2;
      spike.position.set(Math.cos(a) * 0.14, 0.34, Math.sin(a) * 0.14);
      spike.rotation.set(Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25);
      hairGroup.add(spike);
    }
  } else if (config.id === "megumi") {
    for (let i = 0; i < 10; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.38, 5), hairMat);
      const a = (i / 10) * Math.PI * 2;
      spike.position.set(Math.cos(a) * 0.22, 0.26, Math.sin(a) * 0.22);
      spike.rotation.set(Math.sin(a) * 0.65, 0, -Math.cos(a) * 0.65);
      hairGroup.add(spike);
    }
  } else if (config.id === "yuji" || config.id === "hakari") {
    for (let i = 0; i < 6; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 5), hairMat);
      const a = (i / 6) * Math.PI * 2;
      spike.position.set(Math.cos(a) * 0.15, 0.30, Math.sin(a) * 0.15);
      hairGroup.add(spike);
    }
  } else if (config.id === "mahito" || config.id === "kenjaku") {
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.16), hairMat);
    backHair.position.set(0, -0.10, -0.22);
    hairGroup.add(backHair);
  } else if (config.id === "choso" || config.id === "kashimo") {
    [-0.24, 0.24].forEach((bx) => {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), hairMat);
      bun.position.set(bx, 0.28, -0.05);
      hairGroup.add(bun);
    });
  } else if (config.id === "todo") {
    const topKnot = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.30, 8), hairMat);
    topKnot.position.set(0, 0.34, -0.08);
    hairGroup.add(topKnot);
  }

  const blindfold = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.13, 0.45),
    new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.9 })
  );
  blindfold.position.set(0, 0.03, 0.01);
  blindfold.visible = !!config.blindfold;
  head.add(blindfold);

  const stitches = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.035, 0.44),
    new THREE.MeshBasicMaterial({ color: 0x450a0a })
  );
  stitches.position.set(0, 0.09, 0.01);
  stitches.visible = !!config.stitchMark;
  head.add(stitches);

  // 4. ARMS (Short sleeves for Toji & Todo)
  const armX = torsoW * 0.5 + 0.13;
  const makeArm = (xOff, isLeft) => {
    const pivot = new THREE.Group();
    pivot.position.set(xOff, 1.72, 0);
    const sleeveMat = ["toji", "todo"].includes(config.id) ? skinMat : outfitMat;
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.66, 0.20), sleeveMat);
    upper.position.y = -0.33;
    pivot.add(upper);
    // Todo's Vibraslap prosthetic on left hand
    if (config.id === "todo" && isLeft) {
      const vibra = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.28), new THREE.MeshStandardMaterial({ color: 0xd97706 }));
      vibra.position.y = -0.68;
      pivot.add(vibra);
    } else {
      const fist = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.20, 0.21), skinMat);
      fist.position.y = -0.68;
      pivot.add(fist);
    }
    root.add(pivot);
    return pivot;
  };
  const leftArm = makeArm(-armX, true);
  const rightArm = makeArm(armX, false);

  // 5. DISTINCT SIGNATURE WEAPONS (Only Toji, Higuruma, Kashimo, Yuta hold weapons!)
  const weaponGroup = new THREE.Group();
  weaponGroup.position.set(0, -0.68, 0.12);

  if (config.id === "toji") {
    // INVERTED SPEAR OF HEAVEN (Jitte forked dagger)
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 8), new THREE.MeshStandardMaterial({ color: 0x18181b }));
    grip.rotation.x = Math.PI / 2;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.06), new THREE.MeshStandardMaterial({ color: 0xd97706 }));
    guard.position.z = 0.18;
    const mainBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.14, 0.78),
      new THREE.MeshStandardMaterial({ color: 0x99f6e4, emissive: 0x0d9488, emissiveIntensity: 0.4, metalness: 0.6, roughness: 0.2 })
    );
    mainBlade.position.z = 0.56;
    const sideProng = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.09, 0.36),
      new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x0f766e, emissiveIntensity: 0.4 })
    );
    sideProng.position.set(0, 0.11, 0.36);
    sideProng.rotation.x = -0.38;
    weaponGroup.add(grip, guard, mainBlade, sideProng);
  } else if (config.id === "higuruma") {
    // HIGURUMA'S GAVEL (Mallet head + long shaft)
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 1.05, 10),
      new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 })
    );
    shaft.rotation.x = Math.PI / 2;
    shaft.position.z = 0.38;
    const malletHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17, 0.17, 0.48, 14),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.35, roughness: 0.35 })
    );
    malletHead.rotation.z = Math.PI / 2;
    malletHead.position.z = 0.86;
    weaponGroup.add(shaft, malletHead);
  } else if (config.id === "kashimo") {
    // KASHIMO'S NYOI BO-STAFF (Long two-handed polearm centered in hand)
    const staff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.038, 2.25, 12),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, emissive: 0x06b6d4, emissiveIntensity: 0.45, metalness: 0.5 })
    );
    staff.rotation.x = Math.PI / 2;
    staff.position.z = 0.18;
    weaponGroup.add(staff);
  } else if (config.id === "yuta") {
    // YUTA'S CURSED KATANA (Circular tsuba guard + slim blade)
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.36, 8), new THREE.MeshStandardMaterial({ color: 0x090d16 }));
    hilt.rotation.x = Math.PI / 2;
    const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.03, 14), new THREE.MeshStandardMaterial({ color: 0xfbbf24 }));
    tsuba.rotation.x = Math.PI / 2;
    tsuba.position.z = 0.18;
    const katanaBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.08, 1.18),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0xec4899, emissiveIntensity: 0.35, metalness: 0.7, roughness: 0.2 })
    );
    katanaBlade.position.z = 0.78;
    weaponGroup.add(hilt, tsuba, katanaBlade);
  } else {
    weaponGroup.visible = false;
  }
  rightArm.add(weaponGroup);

  const shield = new THREE.Mesh(
    new THREE.SphereGeometry(1.18, 20, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35, roughness: 0.85 })
  );
  shield.position.y = 1.25;
  shield.visible = false;
  root.add(shield);

  const teamRing = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.72, 28),
    new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x0284c7 : 0xe11d48, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
  );
  teamRing.rotation.x = -Math.PI / 2;
  teamRing.position.y = 0.025;
  root.add(teamRing);

  const auraRing = new THREE.Mesh(
    new THREE.RingGeometry(0.76, 1.08, 32),
    new THREE.MeshBasicMaterial({ color: config.accentColor, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  auraRing.rotation.x = -Math.PI / 2;
  auraRing.position.y = 0.04;
  auraRing.visible = false;
  root.add(auraRing);

  const statusHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.045, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.9 })
  );
  statusHalo.rotation.x = Math.PI / 2;
  statusHalo.position.y = 2.48;
  statusHalo.visible = false;
  root.add(statusHalo);

  return { root, torso, head, hair: hairCap, blindfold, stitches, leftArm, rightArm, leftLeg, rightLeg, shield, auraRing, weaponGroup, statusHalo };
}

export function applyFighterTheme(rig, config, awakened) {
  const awakenedPrimaryMap = {
    gojo: 0xf8fafc, yuji: 0x450a0a, hakari: 0x064e3b, megumi: 0x090d16,
    toji: 0x042f2e, mahito: 0x312e81, choso: 0x450a0a, todo: 0x1e3a8a,
    yuta: 0x500724, kashimo: 0x083344, kenjaku: 0x2e1065, higuruma: 0x422006
  };
  const awakenedAccentMap = {
    gojo: 0xa855f7, yuji: 0xdc2626, hakari: 0x34d399, megumi: 0x6366f1,
    toji: 0x2dd4bf, mahito: 0xc084fc, choso: 0xf87171, todo: 0x60a5fa,
    yuta: 0xf472b6, kashimo: 0x22d3ee, kenjaku: 0xf59e0b, higuruma: 0xfef08a
  };
  const primary = awakened ? awakenedPrimaryMap[config.id] : config.primaryColor;
  const accent = awakened ? awakenedAccentMap[config.id] : config.accentColor;

  rig.torso.material.color.setHex(primary);
  rig.torso.children[0].material = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.85 });
  rig.head.material.color.setHex(config.skinColor);
  rig.hair.material.color.setHex(awakened && config.id === "yuji" ? 0x18181b : config.hairColor);
  rig.blindfold.visible = !!config.blindfold && !awakened;
  rig.stitches.visible = !!config.stitchMark;

  if (!["toji", "todo"].includes(config.id)) {
    rig.leftArm.children[0].material.color.setHex(primary);
    rig.rightArm.children[0].material.color.setHex(primary);
  }
  if (!["toji", "kashimo"].includes(config.id)) {
    rig.leftLeg.children[0].material.color.setHex(primary);
    rig.rightLeg.children[0].material.color.setHex(primary);
  }
  rig.auraRing.material.color.setHex(accent);
  rig.auraRing.visible = awakened;
}

export function buildRikaModel(fullManifest = false) {
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: fullManifest ? 16574451 : 14870768,
    emissive: fullManifest ? 15485081 : 7346805,
    emissiveIntensity: fullManifest ? 0.55 : 0.35,
    roughness: 0.45, transparent: true, opacity: 0.94
  });
  const darkCursedMat = new THREE.MeshStandardMaterial({ color: 3868516, emissive: 14362487, emissiveIntensity: 0.35, roughness: 0.6 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 16707722 });
  const clawMat = new THREE.MeshStandardMaterial({ color: 1973067, roughness: 0.3 });

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.2, 12), darkCursedMat);
  tail.position.set(0, 1.1, -0.35);
  tail.rotation.x = Math.PI + 0.35;
  root.add(tail);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.65, 1.05), bodyMat);
  torso.position.set(0, 2.35, 0);
  root.add(torso);

  const head = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.05, 1.05), bodyMat);
  head.position.set(0, 3.55, 0.25);
  root.add(head);

  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), eyeMat);
  eye.position.set(0, 3.68, 0.76);
  root.add(eye);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.36, 0.88), darkCursedMat);
  jaw.position.set(0, 3.05, 0.32);
  root.add(jaw);

  for (let i = -2; i <= 2; i++) {
    const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 6), new THREE.MeshBasicMaterial({ color: 16777215 }));
    tooth.position.set(i * 0.17, 3.24, 0.72);
    tooth.rotation.x = Math.PI;
    root.add(tooth);
  }
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const tendril = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.95, 7), darkCursedMat);
    tendril.position.set(Math.cos(angle) * 0.55, 4.15, Math.sin(angle) * 0.45 + 0.15);
    tendril.rotation.set(Math.sin(angle) * 0.4, 0, -Math.cos(angle) * 0.4);
    root.add(tendril);
  }

  const makeRikaArm = (side) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 1.15, 2.85, 0.15);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.45, 0.56), bodyMat);
    upper.position.set(0, -0.55, 0.35);
    upper.rotation.x = -0.65;
    armPivot.add(upper);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.65, 0.78), darkCursedMat);
    hand.position.set(0, -1.15, 0.95);
    armPivot.add(hand);
    for (let c = -1; c <= 1; c++) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.48, 6), clawMat);
      claw.position.set(c * 0.22, -1.25, 1.45);
      claw.rotation.x = Math.PI / 2;
      armPivot.add(claw);
    }
    root.add(armPivot);
    return armPivot;
  };
  const leftArm = makeRikaArm(-1);
  const rightArm = makeRikaArm(1);
  if (fullManifest) root.scale.setScalar(1.25);
  return { root, parts: [leftArm, rightArm, head, jaw] };
}

export function buildDivineDogModel() {
  const root = new THREE.Group();
  const furMat = new THREE.MeshStandardMaterial({ color: 988970, emissive: 3223169, emissiveIntensity: 0.45, roughness: 0.7 });
  const markMat = new THREE.MeshBasicMaterial({ color: 15680580 });
  const clawMat = new THREE.MeshBasicMaterial({ color: 14870768 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.75, 1.65), furMat);
  body.position.set(0, 0.95, 0);
  root.add(body);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.64, 0.78), furMat);
  head.position.set(0, 1.38, 0.92);
  root.add(head);
  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.52), furMat);
  snout.position.set(0, 1.26, 1.42);
  root.add(snout);
  const mark = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), markMat);
  mark.position.set(0, 1.56, 1.28);
  root.add(mark);
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), markMat);
  leftEye.position.set(-0.2, 1.46, 1.31);
  const rightEye = leftEye.clone();
  rightEye.position.x = 0.2;
  root.add(leftEye, rightEye);

  const earL = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.45, 5), furMat);
  earL.position.set(-0.24, 1.85, 0.85);
  const earR = earL.clone();
  earR.position.x = 0.24;
  root.add(earL, earR);

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.95, 6), furMat);
  tail.position.set(0, 1.25, -1.05);
  tail.rotation.x = -0.85;
  root.add(tail);

  const legs = [];
  [[-0.32, 0.55], [0.32, 0.55], [-0.32, -0.55], [0.32, -0.55]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.72, 0.24), furMat);
    leg.position.set(lx, 0.45, lz);
    const claw = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.22), clawMat);
    claw.position.set(0, -0.34, 0.12);
    leg.add(claw);
    root.add(leg);
    legs.push(leg);
  });
  return { root, parts: legs };
}

export function buildNueModel() {
  const root = new THREE.Group();
  const featherMat = new THREE.MeshStandardMaterial({ color: 9584654, emissive: 16096779, emissiveIntensity: 0.35, roughness: 0.65 });
  const maskMat = new THREE.MeshStandardMaterial({ color: 16317180, emissive: 16436245, emissiveIntensity: 0.4, roughness: 0.35 });
  const boltMat = new THREE.MeshBasicMaterial({ color: 16707722 });

  const body = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.55, 8), featherMat);
  body.rotation.x = Math.PI / 2;
  root.add(body);
  const mask = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.68, 0.45), maskMat);
  mask.position.set(0, 0.12, 0.78);
  root.add(mask);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.38, 5), new THREE.MeshStandardMaterial({ color: 1976635 }));
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, -0.02, 1.12);
  root.add(beak);

  const makeWing = (side) => {
    const wingPivot = new THREE.Group();
    const inner = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.12, 0.85), featherMat);
    inner.position.set(side * 0.85, 0.05, 0.05);
    wingPivot.add(inner);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.09, 0.58), boltMat);
    tip.position.set(side * 2.05, 0.08, -0.12);
    tip.rotation.y = -side * 0.25;
    wingPivot.add(tip);
    root.add(wingPivot);
    return wingPivot;
  };
  return { root, parts: [makeWing(-1), makeWing(1)] };
}

export function buildToadModel() {
  const root = new THREE.Group();
  const toadMat = new THREE.MeshStandardMaterial({ color: 3223169, emissive: 5195493, emissiveIntensity: 0.4, roughness: 0.75 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 13095678, roughness: 0.85 });
  const tongueMat = new THREE.MeshBasicMaterial({ color: 16020150 });

  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.82, 16, 14), toadMat);
  torso.scale.set(1.15, 0.9, 1.25);
  torso.position.set(0, 0.78, 0);
  root.add(torso);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.68, 14, 12), bellyMat);
  belly.position.set(0, 0.65, 0.25);
  root.add(belly);
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshBasicMaterial({ color: 16436245 }));
  eyeL.position.set(-0.42, 1.38, 0.55);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.42;
  root.add(eyeL, eyeR);

  const tongue = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1, 10), tongueMat);
  tongue.rotation.x = Math.PI / 2;
  tongue.position.set(0, 0.85, 1.15);
  root.add(tongue);
  return { root, parts: [tongue] };
}

export function buildRabbitSwarmModel() {
  const root = new THREE.Group();
  const furMat = new THREE.MeshStandardMaterial({ color: 16317180, emissive: 8490232, emissiveIntensity: 0.25, roughness: 0.6 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 15680580 });
  const rabbits = [];

  for (let i = 0; i < 11; i++) {
    const rGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), furMat);
    body.scale.set(0.9, 0.85, 1.25);
    rGroup.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), furMat);
    head.position.set(0, 0.14, 0.22);
    rGroup.add(head);
    const earL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.07), furMat);
    earL.position.set(-0.07, 0.36, 0.18);
    const earR = earL.clone();
    earR.position.x = 0.07;
    rGroup.add(earL, earR);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), eyeMat);
    eye.position.set(0, 0.17, 0.37);
    rGroup.add(eye);
    const angle = (i / 11) * Math.PI * 2;
    const rad = 0.45 + (i % 3) * 0.45;
    rGroup.position.set(Math.cos(angle) * rad, 0.25 + (i % 2) * 0.35, Math.sin(angle) * rad);
    root.add(rGroup);
    rabbits.push(rGroup);
  }
  return { root, parts: rabbits };
}

export function buildShutterDoorsModel() {
  const group = new THREE.Group();
  const doorMat = new THREE.MeshStandardMaterial({ color: 1096065, emissive: 366185, emissiveIntensity: 0.45, metalness: 0.5, roughness: 0.3 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 988970, roughness: 0.5 });
  [-1, 1].forEach((side) => {
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.5, 1.35), doorMat);
    door.position.set(side * 1.15, 1.25, 0);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.65, 1.48), frameMat);
    frame.position.copy(door.position);
    group.add(frame, door);
  });
  return group;
}

export function buildSoulWyrmModel() {
  const group = new THREE.Group();
  const wyrmMat = new THREE.MeshStandardMaterial({ color: 10980346, emissive: 8141549, emissiveIntensity: 0.55, roughness: 0.5 });
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Mesh(new THREE.SphereGeometry(0.55 - i * 0.055, 12, 10), wyrmMat);
    seg.position.set(Math.sin(i * 0.9) * 0.28, Math.cos(i * 0.9) * 0.22, -i * 0.48);
    group.add(seg);
  }
  const jaw = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.95, 8), new THREE.MeshBasicMaterial({ color: 16007006 }));
  jaw.rotation.x = Math.PI / 2;
  jaw.position.set(0, 0, 0.55);
  group.add(jaw);
  return group;
}

export function buildBloodConstructModel(kind) {
  const group = new THREE.Group();
  const bloodMat = new THREE.MeshStandardMaterial({ color: 14427686, emissive: 10033947, emissiveIntensity: 0.65, roughness: 0.25 });
  if (kind === "chakram") {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.12, 8, 24), bloodMat);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.52, 5), bloodMat);
      blade.position.set(Math.cos(a) * 1.02, 0, Math.sin(a) * 1.02);
      blade.rotation.set(0, -a, -Math.PI / 2);
      group.add(blade);
    }
  } else {
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), bloodMat);
      orb.position.set(Math.cos(a) * 0.62, Math.sin(i * 1.4) * 0.35, Math.sin(a) * 0.62);
      group.add(orb);
    }
  }
  return group;
}

export function buildWeaponConstructModel(kind) {
  const group = new THREE.Group();
  if (kind === "isoh") {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 1.55), new THREE.MeshBasicMaterial({ color: 3003583 }));
    const prong = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.65), new THREE.MeshBasicMaterial({ color: 10090212 }));
    prong.position.set(0.16, 0, 0.25);
    prong.rotation.y = 0.45;
    group.add(blade, prong);
  } else if (kind === "playful_cloud") {
    const rodMat = new THREE.MeshStandardMaterial({ color: 14427686, emissive: 15680580, emissiveIntensity: 0.5 });
    for (let i = -1; i <= 1; i++) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.95, 10), rodMat);
      rod.position.set(i * 0.42, 0, Math.abs(i) * 0.15);
      rod.rotation.z = i * 0.48;
      group.add(rod);
    }
  } else if (kind === "gavel") {
    const gavelMat = new THREE.MeshStandardMaterial({ color: 16497444, emissive: 14251782, emissiveIntensity: 0.55 });
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.45, 10), gavelMat);
    handle.rotation.x = Math.PI / 2;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.92, 12), gavelMat);
    head.rotation.z = Math.PI / 2;
    head.position.z = 0.68;
    group.add(handle, head);
  } else {
    const linkMat = new THREE.MeshStandardMaterial({ color: 13358561, metalness: 0.8, roughness: 0.2 });
    for (let i = 0; i < 8; i++) {
      const link = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 6, 14), linkMat);
      link.position.set(0, 0, -i * 0.28);
      link.rotation.y = (i % 2) * (Math.PI / 2);
      group.add(link);
    }
  }
  return group;
}

export function buildDomainConstructModel(kind) {
  const group = new THREE.Group();
  if (kind === "shrine") {
    const shrineMat = new THREE.MeshStandardMaterial({ color: 4524554, emissive: 14427686, emissiveIntensity: 0.45 });
    const roof = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.45, 3.2), shrineMat);
    roof.position.y = 3.6;
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.5, 2.6), shrineMat);
    base.position.y = 0.25;
    group.add(roof, base);
    [-1.4, 1.4].forEach((px) => [-0.9, 0.9].forEach((pz) => {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.4, 10), shrineMat);
      pillar.position.set(px, 1.8, pz);
      group.add(pillar);
    }));
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.85, 14, 12), new THREE.MeshBasicMaterial({ color: 16708338 }));
    skull.position.set(0, 2.2, 0.9);
    group.add(skull);
  } else if (kind === "chimera") {
    const shadowMat = new THREE.MeshStandardMaterial({ color: 593174, emissive: 4405450, emissiveIntensity: 0.55 });
    const pool = new THREE.Mesh(
      new THREE.CylinderGeometry(5.5, 5.5, 0.12, 32),
      new THREE.MeshBasicMaterial({ color: 1973067, transparent: true, opacity: 0.85 })
    );
    pool.position.y = 0.06;
    group.add(pool);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.38, 2.6 + (i % 3) * 0.7, 6), shadowMat);
      spike.position.set(Math.cos(a) * 3.8, 1.3, Math.sin(a) * 3.8);
      spike.rotation.set(Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25);
      group.add(spike);
    }
  } else if (kind === "womb_profusion") {
    const totemMat = new THREE.MeshStandardMaterial({ color: 3018853, emissive: 9647082, emissiveIntensity: 0.65 });
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.35, 5.2, 16), totemMat);
    pillar.position.y = 2.6;
    group.add(pillar);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 10), new THREE.MeshBasicMaterial({ color: 16096779 }));
      skull.position.set(Math.cos(a) * 1.15, 1.0 + (i % 4) * 1.0, Math.sin(a) * 1.15);
      group.add(skull);
    }
  } else if (kind === "deadly_sentencing") {
    const judgeMat = new THREE.MeshStandardMaterial({ color: 1579035, emissive: 14251782, emissiveIntensity: 0.55 });
    const goldMat = new THREE.MeshBasicMaterial({ color: 16497444 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.8, 1.2), judgeMat);
    body.position.set(0, 2.2, -1.2);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.18, 0.18), goldMat);
    beam.position.set(0, 4.3, -1.2);
    const panL = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.55, 0.25, 16), goldMat);
    panL.position.set(-2.0, 3.5, -1.2);
    const panR = panL.clone();
    panR.position.x = 2.0;
    group.add(body, beam, panL, panR);
  } else if (kind === "self_embodiment") {
    const handMat = new THREE.MeshStandardMaterial({ color: 12891645, emissive: 8141549, emissiveIntensity: 0.45 });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 3.8, 10), handMat);
      finger.position.set(Math.cos(a) * 3.2, 1.85, Math.sin(a) * 3.2);
      finger.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35);
      group.add(finger);
    }
  } else if (kind === "wing_king") {
    const wingMat = new THREE.MeshStandardMaterial({ color: 14427686, emissive: 10033947, emissiveIntensity: 0.7 });
    [-1, 1].forEach((side) => {
      for (let f = 0; f < 5; f++) {
        const feather = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.8 - f * 0.3, 0.12), wingMat);
        feather.position.set(side * (1.2 + f * 0.55), 2.1 - f * 0.15, -0.3);
        feather.rotation.z = -side * (0.35 + f * 0.16);
        group.add(feather);
      }
    });
  } else {
    const amberMat = new THREE.MeshBasicMaterial({ color: 2282478 });
    const halo = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.14, 10, 32), amberMat);
    halo.position.y = 2.4;
    group.add(halo);
    [-1, 1].forEach((side) => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.6, 6), amberMat);
      horn.position.set(side * 0.85, 3.1, 0.3);
      horn.rotation.z = -side * 0.45;
      group.add(horn);
    });
  }
  return group;
}
