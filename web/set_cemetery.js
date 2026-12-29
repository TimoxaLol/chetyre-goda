// SET 1 — rainy cemetery in the old future: wet earth, puddles, granite headstone with sister's
// portrait, iron fence, bare trees, warm street lamp, falling rain (absolute-time driven) + ripples.
import * as THREE from './lib/three.module.js';
import { cvs, mkTex, rng, canvasMat, glowMat, grp, place, box, cyl, sph, torus, cone, plane, tube, STR, clamp, smooth, lerp, FONT, drawFitted, blotch, speck, rr, std, basic, gplane, meshPlane, portraitCanvas, V3 } from './setutil.js';

function paintEarth(g, w, h) {
  g.fillStyle = '#2c2f28'; g.fillRect(0, 0, w, h);
  blotch(g, w, h, 'rgba(18,20,16,A)', 301, 40, 110, 0.55);
  blotch(g, w, h, 'rgba(64,74,52,A)', 302, 36, 100, 0.35);
  blotch(g, w, h, 'rgba(40,36,28,A)', 303, 30, 90, 0.5);
  speck(g, w, h, 304, 3200, 0.14);
  const r = rng(305);
  for (let i = 0; i < 220; i++) { // grass blades
    const x = r() * w, y = r() * h, l = 5 + r() * 12;
    g.strokeStyle = `rgba(${50 + r() * 40},${80 + r() * 50},${40 + r() * 20},${0.35 + r() * 0.35})`;
    g.lineWidth = 1.2 + r(); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (r() - 0.5) * 8, y - l * 0.6, x + (r() - 0.5) * 12, y - l); g.stroke();
  }
}
function paintGravel(g, w, h) {
  g.fillStyle = '#4a4c50'; g.fillRect(0, 0, w, h);
  const r = rng(311);
  for (let i = 0; i < 1400; i++) {
    const x = r() * w, y = r() * h, s = 2 + r() * 6;
    g.fillStyle = `rgba(${110 + r() * 70},${112 + r() * 70},${118 + r() * 70},${0.35 + r() * 0.4})`;
    g.beginPath(); g.ellipse(x, y, s, s * 0.7, r() * 3, 0, 7); g.fill();
    g.fillStyle = 'rgba(10,12,16,0.4)'; g.beginPath(); g.ellipse(x + 1.5, y + 2, s * 0.9, s * 0.5, 0, 0, 7); g.fill();
  }
  blotch(g, w, h, 'rgba(14,16,22,A)', 312, 26, 110, 0.55);
}
function paintGranite(g, w, h) {
  g.fillStyle = '#3c4250'; g.fillRect(0, 0, w, h);
  const r = rng(321);
  for (let i = 0; i < 2600; i++) { const v = 40 + r() * 110; g.fillStyle = `rgba(${v},${v + 4},${v + 12},${0.25 + r() * 0.35})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
  blotch(g, w, h, 'rgba(140,156,180,A)', 322, 18, 80, 0.18);
  blotch(g, w, h, 'rgba(10,12,18,A)', 323, 14, 70, 0.35);
}
function paintBark(g, w, h) {
  g.fillStyle = '#241f1c'; g.fillRect(0, 0, w, h);
  const r = rng(331);
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(${10 + r() * 30},${8 + r() * 22},${6 + r() * 18},${0.5 + r() * 0.4})`; g.lineWidth = 2 + r() * 5; const x = r() * w; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (r() - 0.5) * 30, h * 0.3, x + (r() - 0.5) * 30, h * 0.6, x + (r() - 0.5) * 20, h); g.stroke(); }
  blotch(g, w, h, 'rgba(90,96,84,A)', 332, 14, 40, 0.3);
}

export function makeCemetery() {
  const g = grp();
  const r = rng(3001);

  // ---- ground: wet earth + gravel path + glossy puddles ----
  const earth = canvasMat('cem_earth', 512, 512, paintEarth, { rx: 10, ry: 10, roughness: 0.46, normalStrength: 3.2, normalScale: 1.25, roughBias: 0.5, roughContrast: 0.7, env: 0.55 });
  const ground = plane(44, 44, earth); ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -4); g.add(ground);
  const gravel = canvasMat('cem_gravel', 512, 512, paintGravel, { rx: 3, ry: 7, roughness: 0.4, normalStrength: 3.4, normalScale: 1.4, roughBias: 0.45, roughContrast: 0.8, env: 0.6 });
  const path = plane(1.9, 13, gravel); path.rotation.x = -Math.PI / 2; path.position.set(0.35, 0.012, 2.2); g.add(path);
  const puddleMat = std('#0b0f18', 0.04, 0.92);
  const puddles = [];
  for (const [x, z, sx, sz] of [[-0.45, 1.25, 0.78, 0.34], [0.95, 0.35, 0.52, 0.26], [-1.15, -0.55, 0.42, 0.2], [0.2, 2.4, 0.6, 0.28]]) {
    const p = new THREE.Mesh(new THREE.CircleGeometry(1, 36), puddleMat); p.rotation.x = -Math.PI / 2; p.position.set(x, 0.02, z); p.scale.set(sx, sz, 1); p.receiveShadow = true; g.add(p);
    const ringMat = basic('#b8ccec', { transparent: true, opacity: 0.42, depthWrite: false });
    const rings = [];
    for (let i = 0; i < 3; i++) { const rg = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 28), ringMat); rg.rotation.x = -Math.PI / 2; rg.position.set(x, 0.024 + i * 0.001, z); rg.userData = { sx, sz, ph: i / 3 + r() }; g.add(rg); rings.push(rg); }
    puddles.push(rings);
  }

  // ---- grave plot + headstone ----
  const stoneMat = canvasMat('cem_stone', 256, 256, paintGranite, { repeat: false, roughness: 0.52, normalStrength: 2.2, metalness: 0.05, env: 0.8 });
  const stoneDark = std('#2a2f3a', 0.6, 0.05);
  // curb around the plot
  for (const [x, z, w, d] of [[0, 0.95, 1.5, 0.14], [0, -0.95, 1.5, 0.14], [-0.68, 0, 0.14, 2.04], [0.68, 0, 0.14, 2.04]]) {
    const c = box(w, 0.12, d, stoneMat); c.position.set(x, 0.06, z); g.add(c);
    c.castShadow = true; c.receiveShadow = true;
  }
  // soil mound in the plot
  const mound = sph(0.5, 20, 12, canvasMat('cem_mound', 256, 256, paintEarth, { repeat: false, roughness: 0.7, normalStrength: 3 }));
  mound.scale.set(1.25, 0.24, 1.9); mound.position.set(0, 0.035, 0); g.add(mound);
  // headstone: plinth + slab + arched top + oval portrait + lettering
  const head = grp();
  const plinth = box(1.05, 0.16, 0.42, stoneDark); plinth.position.set(0, 0.08, 0); head.add(plinth);
  const slab = box(0.88, 1.02, 0.2, stoneMat); slab.position.set(0, 0.67, 0); head.add(slab);
  const arch = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.2, 28, 1, false, 0, Math.PI), stoneMat);
  arch.rotation.z = Math.PI / 2; arch.rotation.y = Math.PI / 2; arch.position.set(0, 1.18, 0); arch.rotation.x = -Math.PI / 2; head.add(arch);
  // arch is a half cylinder; fix orientation: axis along z, flat side down
  arch.rotation.set(Math.PI / 2, 0, 0); arch.position.set(0, 1.18, 0);
  // face plate canvas: portrait + name + dates
  const [fc, fg] = cvs(512, 780);
  fg.fillStyle = '#3b4150'; fg.fillRect(0, 0, 512, 780);
  for (let i = 0; i < 2200; i++) { const v = 40 + r() * 110; fg.fillStyle = `rgba(${v},${v + 4},${v + 12},${0.22 + r() * 0.3})`; fg.fillRect(r() * 512, r() * 780, 2, 2); }
  // oval sepia portrait of sister (bride card as grown-up sister)
  const por = portraitCanvas('bride', 420, 420, '#c9b896', 'smile', { sepia: true, zoom: 1.1, dy: 6 });
  fg.save(); fg.beginPath(); fg.ellipse(256, 232, 150, 176, 0, 0, 7); fg.closePath(); fg.clip(); fg.drawImage(por, 256 - 168, 232 - 168, 336, 336); fg.restore();
  fg.strokeStyle = '#1a1c22'; fg.lineWidth = 14; fg.beginPath(); fg.ellipse(256, 232, 150, 176, 0, 0, 7); fg.stroke();
  fg.strokeStyle = 'rgba(200,210,225,0.35)'; fg.lineWidth = 4; fg.beginPath(); fg.ellipse(256, 232, 158, 184, 0, 0, 7); fg.stroke();
  fg.fillStyle = '#d8dee8'; fg.textAlign = 'center'; fg.textBaseline = 'middle';
  fg.font = FONT(76, 900); fg.fillText('АННА', 256, 486);
  fg.fillStyle = '#b8c0ce'; fg.font = FONT(40, 800); fg.fillText('2005 — 2023', 256, 566);
  fg.fillStyle = '#9aa4b4'; fg.font = FONT(28, 700); fg.fillText('ЛЮБИМОЙ СЕСТРЕ', 256, 640);
  // little engraved dove / cross at bottom
  fg.strokeStyle = '#c8d0dc'; fg.lineWidth = 7; fg.beginPath(); fg.moveTo(256, 690); fg.lineTo(256, 744); fg.moveTo(232, 708); fg.lineTo(280, 708); fg.stroke();
  const face = meshPlane(0.84, 1.28, fc, { rough: 0.48, metal: 0.05 }); face.position.set(0, 0.84, 0.101); head.add(face);
  head.position.set(0, 0, -1.08); g.add(head);
  head.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

  // flowers + wreath at the base
  const flowerCols = ['#e8e2d2', '#e85a6a', '#f2c53d', '#d8dce8'];
  const stemMat = std('#3a6a3a', 0.8);
  for (let i = 0; i < 15; i++) {
    const a = -0.9 + r() * 1.8, rad = 0.28 + r() * 0.22;
    const x = Math.sin(a) * rad * 1.2, z = -0.86 - Math.cos(a) * 0.08 + r() * 0.1;
    const stem = cyl(0.006, 0.008, 0.26, 5, stemMat); stem.position.set(x, 0.15, z); stem.rotation.z = (r() - 0.5) * 0.5; stem.rotation.x = -0.35 + r() * 0.4; g.add(stem);
    const bl = sph(0.032 + r() * 0.022, 10, 8, std(flowerCols[Math.floor(r() * 4)], 0.75)); bl.position.set(x + (r() - 0.5) * 0.05, 0.3 + r() * 0.06, z + (r() - 0.5) * 0.06); g.add(bl);
    const lf = sph(0.035, 8, 6, std('#3f7a3f', 0.8)); lf.scale.set(1.6, 0.25, 0.8); lf.position.set(x + 0.03, 0.2, z + 0.02); lf.rotation.z = 0.6; g.add(lf);
  }
  // wreath leaning on the stone
  const wr = torus(0.19, 0.05, std('#2f5e36', 0.9), 8, 20); wr.position.set(-0.3, 0.42, -0.86); wr.rotation.x = 0.12; g.add(wr);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const bl = sph(0.04, 8, 6, std(i % 2 ? '#f6f0e2' : '#e85a6a', 0.8)); bl.position.set(-0.3 + Math.cos(a) * 0.19, 0.42 + Math.sin(a) * 0.19, -0.83 + 0.03); g.add(bl); }

  // 3D empty bottle at the grave (appears when the hero finishes his last sip)
  const bottle = grp();
  const glassMat = std('#1f4a34', 0.12, 0.15, { transparent: true, opacity: 0.92 });
  const bBody = cyl(0.052, 0.056, 0.2, 18, glassMat); bBody.position.y = 0.1; bottle.add(bBody);
  const bShoulder = cyl(0.022, 0.052, 0.07, 18, glassMat); bShoulder.position.y = 0.235; bottle.add(bShoulder);
  const bNeck = cyl(0.021, 0.022, 0.09, 14, glassMat); bNeck.position.y = 0.315; bottle.add(bNeck);
  const bCap = cyl(0.024, 0.024, 0.022, 14, std('#c9a24a', 0.3, 0.85)); bCap.position.y = 0.37; bottle.add(bCap);
  const lblC = cvs(128, 128); const lg = lblC[1]; lg.fillStyle = '#e8dcc0'; lg.fillRect(14, 14, 100, 100); lg.fillStyle = '#7a2a22'; lg.font = FONT(22, 900); lg.textAlign = 'center'; lg.fillText('ГОРЬКАЯ', 64, 52); lg.fillStyle = 'rgba(40,30,20,0.6)'; lg.fillRect(26, 70, 76, 5); lg.fillRect(34, 84, 60, 5);
  const bLabel = new THREE.Mesh(new THREE.CylinderGeometry(0.0535, 0.056, 0.15, 18, 1, true, -0.85, 1.7), new THREE.MeshStandardMaterial({ map: mkTex(lblC[0], { repeat: false }), roughness: 0.8 })); bLabel.position.y = 0.1; bLabel.rotation.y = 0.25; bottle.add(bLabel);
  bottle.position.set(0.38, 0.09, -0.64); bottle.rotation.y = -0.5; bottle.visible = false; g.add(bottle);

  // ---- iron fence + wall + far silhouettes ----
  const iron = std('#14161e', 0.55, 0.6);
  for (let x = -6.5; x <= 6.5; x += 0.32) { const p = cyl(0.022, 0.022, 1.55, 6, iron); p.position.set(x, 0.8, -5.6); g.add(p); const tip = cone(0.045, 0.14, 6, iron); tip.position.set(x, 1.64, -5.6); g.add(tip); }
  for (const y of [0.35, 1.3]) { const bar = box(13.2, 0.06, 0.04, iron); bar.position.set(0, y, -5.6); g.add(bar); }
  for (const sx of [-1, 1]) { const pillar = box(0.42, 1.9, 0.42, stoneMat); pillar.position.set(sx * 3.1, 0.95, -5.6); g.add(pillar); const ball = sph(0.2, 14, 10, stoneMat); ball.position.set(sx * 3.1, 2.0, -5.6); g.add(ball); }
  // wall behind + cypress silhouettes + far chapel
  const wall = box(26, 2.1, 0.4, canvasMat('cem_wall', 512, 256, paintGranite, { rx: 5, ry: 1, roughness: 0.8, normalStrength: 2.5 })); wall.position.set(0, 1.05, -7.2); g.add(wall);
  for (const [x, h] of [[-3.3, 4.6], [-2.4, 5.4], [-1.6, 4.2], [2.3, 5.0], [3.2, 4.4]]) { const cyp = cone(0.42, h, 10, std('#12201a', 0.9)); cyp.position.set(x, h / 2 + 0.4, -6.6 - r() * 0.5); g.add(cyp); }
  const tower = box(1.5, 5.2, 1.5, std('#1a1e2a', 0.9)); tower.position.set(-4.6, 2.6, -10.5); g.add(tower);
  const spire = cone(1.05, 2.6, 4, std('#1a1e2a', 0.9)); spire.position.set(-4.6, 6.5, -10.5); spire.rotation.y = Math.PI / 4; g.add(spire);
  const crossV = box(0.12, 1.0, 0.12, basic('#2a3040')); crossV.position.set(-4.6, 8.1, -10.5); g.add(crossV);
  const crossH = box(0.55, 0.12, 12 * 0.01, basic('#2a3040')); crossH.position.set(-4.6, 8.3, -10.5); g.add(crossH);

  // ---- bare trees (procedural trunks + branches) ----
  const bark = canvasMat('cem_bark', 128, 256, paintBark, { repeat: true, rx: 1, ry: 2, roughness: 0.9, normalStrength: 3 });
  const makeTree = (x, z, h, seed) => {
    const t = grp(); const tr = rng(seed);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.26, h, 9), bark); trunk.position.y = h / 2; trunk.castShadow = true; t.add(trunk);
    for (let i = 0; i < 7; i++) {
      const a = tr() * Math.PI * 2, len = h * (0.3 + tr() * 0.25), tilt = 0.45 + tr() * 0.55, y0 = h * (0.55 + tr() * 0.4);
      const br = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.075, len, 6), bark);
      br.position.set(Math.cos(a) * len * 0.32 * tilt, y0 + len * 0.32, Math.sin(a) * len * 0.32 * tilt);
      br.rotation.set(Math.sin(a) * tilt, 0, -Math.cos(a) * tilt); br.castShadow = true; t.add(br);
      const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.032, len * 0.55, 5), bark);
      tw.position.set(Math.cos(a) * len * 0.58 * tilt, y0 + len * 0.6, Math.sin(a) * len * 0.58 * tilt);
      tw.rotation.set(Math.sin(a) * (tilt + 0.4), 0.4, -Math.cos(a) * (tilt + 0.4)); t.add(tw);
    }
    t.position.set(x, 0, z); return t;
  };
  g.add(makeTree(-2.35, -1.7, 4.8, 71), makeTree(2.75, -2.0, 5.4, 72), makeTree(2.1, -4.4, 4.6, 73), makeTree(-3.4, -4.0, 4.2, 74));

  // ---- street lamp with warm glow ----
  const lamp = grp();
  const lampIron = std('#1c1e26', 0.5, 0.7);
  const post = cyl(0.045, 0.07, 3.1, 10, lampIron); post.position.y = 1.55; lamp.add(post);
  const base = cyl(0.11, 0.16, 0.34, 12, lampIron); base.position.y = 0.17; lamp.add(base);
  const arm = tube([V3(0, 3.08, 0), V3(0.12, 3.36, 0), V3(0.42, 3.42, 0), V3(0.62, 3.3, 0)], 0.03, lampIron, 12); lamp.add(arm);
  const shade = cone(0.2, 0.16, 14, std('#22252e', 0.5, 0.6), true); shade.position.set(0.62, 3.24, 0); lamp.add(shade);
  const bulb = sph(0.075, 14, 10, basic('#ffe2a8')); bulb.position.set(0.62, 3.16, 0); lamp.add(bulb);
  lamp.position.set(-1.72, 0, -0.75); g.add(lamp);
  const glowDisc = new THREE.Mesh(new THREE.CircleGeometry(1.35, 32), new THREE.MeshBasicMaterial({ color: '#ffcf85', transparent: true, opacity: 0.10, depthWrite: false, blending: THREE.AdditiveBlending })); glowDisc.rotation.x = -Math.PI / 2; glowDisc.position.set(-1.15, 0.03, -0.7); g.add(glowDisc);

  // few extra headstones and a cross in the background for depth
  for (const [x, z, w, h, rot] of [[-2.1, -3.5, 0.7, 1.0, 0.2], [1.85, -3.9, 0.8, 1.15, -0.3], [-0.9, -5.0, 0.75, 0.95, 0.1], [1.0, -5.2, 0.7, 1.05, -0.1]]) {
    const s = box(w, h, 0.16, stoneMat); s.position.set(x, h / 2 + 0.1, z); s.rotation.y = rot; g.add(s);
    const t2 = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.16, 18, 1, false, 0, Math.PI), stoneMat); t2.rotation.set(Math.PI / 2, 0, rot); t2.position.set(x, h + 0.1, z); g.add(t2);
  }
  // fallen leaves
  const leafCols = ['#7a4a1e', '#9a5a22', '#5a3a1a', '#a86a2a'];
  for (let i = 0; i < 46; i++) { const lf = plane(0.09 + r() * 0.06, 0.05 + r() * 0.03, std(leafCols[Math.floor(r() * 4)], 0.8)); lf.rotation.set(-Math.PI / 2, 0, r() * 6.28); lf.position.set((r() - 0.5) * 5, 0.016, -2.8 + r() * 5.5); g.add(lf); }

  // ---- rain: crisp thin streaks (LineSegments) driven by absolute time ----
  const N = 820, RB = { x: 4.4, y: 6.0, z0: -3.0, depth: 8.0, speed: 9.4, len: 0.46 };
  const rbase = new Float32Array(N * 4); // x, y0, z, speed jitter
  for (let i = 0; i < N; i++) { rbase[i * 4] = (r() - 0.5) * 2 * RB.x; rbase[i * 4 + 1] = r() * RB.y; rbase[i * 4 + 2] = RB.z0 + r() * RB.depth; rbase[i * 4 + 3] = 0.82 + r() * 0.42; }
  const pos = new Float32Array(N * 6);
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: '#b9cdf0', transparent: true, opacity: 0.52, toneMapped: false, depthWrite: false }));
  rain.frustumCulled = false; g.add(rain);

  const update = (sec) => {
    // rain fall: y = wrap(y0 - sec * speed * jitter)
    for (let i = 0; i < N; i++) {
      const x = rbase[i * 4], y0 = rbase[i * 4 + 1], z = rbase[i * 4 + 2], j = rbase[i * 4 + 3];
      let y = (y0 - sec * RB.speed * j) % RB.y; if (y < 0) y += RB.y;
      const k = i * 6, len = RB.len * j;
      pos[k] = x; pos[k + 1] = y; pos[k + 2] = z;
      pos[k + 3] = x - 0.045; pos[k + 4] = Math.max(0, y - len); pos[k + 5] = z;
    }
    rainGeo.attributes.position.needsUpdate = true;
    // puddle ripples: expanding rings on absolute time
    for (let pi = 0; pi < puddles.length; pi++) for (const rg of puddles[pi]) {
      const u = (sec * 0.85 + rg.userData.ph) % 1;
      const s = (0.04 + u * 0.34) * Math.min(rg.userData.sx, rg.userData.sz) * 2.4;
      rg.scale.set(s * (rg.userData.sx / rg.userData.sz), s, 1);
      rg.material.opacity = 0.42 * (1 - u) * smooth(u * 6);
    }
    // bottle at the grave appears when the last sip is finished (after 10.35 s)
    bottle.visible = sec > 10.35;
  };

  return { group: g, update };
}
