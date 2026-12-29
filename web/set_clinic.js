// SET 3 — the district clinic office: checkered linoleum, mint wainscot, window with blinds,
// medical posters, glowing X-ray lightbox, desk with papers and a desk lamp, examination couch
// with a white sheet, glass cabinet with jars, ceiling fluorescent panel. Deterministic update(sec).
import * as THREE from './lib/three.module.js';
import { cvs, mkTex, rng, canvasMat, glowMat, grp, place, box, cyl, sph, torus, cone, plane, tube, STR, clamp, smooth, lerp, FONT, drawFitted, wrapFitted, blotch, speck, rr, std, basic, gplane, meshPlane, dynTex, V3 } from './setutil.js';

function paintLino(g, w, h) {
  const n = 8, s = w / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const odd = (i + j) % 2;
    g.fillStyle = odd ? '#3f8f8c' : '#e4ecdf'; g.fillRect(i * s, j * s, s, s);
    for (let k = 0; k < 90; k++) { g.fillStyle = odd ? `rgba(255,255,255,${0.04 + rng(i * 31 + j * 7 + k)() * 0.07})` : `rgba(60,110,100,${0.05 + rng(i * 17 + j * 5 + k)() * 0.07})`; g.fillRect(i * s + rng(k + i)() * s, j * s + rng(k + j)() * s, 3, 3); }
  }
  g.strokeStyle = 'rgba(30,50,50,0.35)'; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
}
function paintClinicWall(g, w, h) {
  g.fillStyle = '#dfeee8'; g.fillRect(0, 0, w, h);
  blotch(g, w, h, 'rgba(150,190,180,A)', 501, 14, 90, 0.12);
  speck(g, w, h, 502, 400, 0.04);
}
function paintTile(g, w, h) {
  g.fillStyle = '#8fc0b8'; g.fillRect(0, 0, w, h);
  const s = 64;
  for (let j = 0; j < h / s; j++) for (let i = 0; i < w / s; i++) { const v = 0.92 + rng(i * 13 + j * 7)() * 0.14; g.fillStyle = `rgb(${Math.round(132 * v)},${Math.round(186 * v)},${Math.round(178 * v)})`; g.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(i * s + 4, j * s + 4, s - 8, 4); }
  g.fillStyle = 'rgba(40,70,70,0.55)'; for (let i = 0; i <= w / s; i++) g.fillRect(i * s - 1, 0, 2, h); for (let j = 0; j <= h / s; j++) g.fillRect(0, j * s - 1, w, 2);
}
function paintXray(g, w, h) {
  g.fillStyle = '#0c1620'; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#16324a'); gr.addColorStop(1, '#0a1420'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  // ribcage + spine + heart silhouette (glowing pale blue)
  g.strokeStyle = 'rgba(150,220,255,0.7)'; g.lineWidth = 7; g.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const y = 120 + i * 44; g.beginPath(); g.moveTo(w * 0.5, y); g.quadraticCurveTo(w * 0.2, y - 26, w * 0.16, y + 44); g.stroke(); g.beginPath(); g.moveTo(w * 0.5, y); g.quadraticCurveTo(w * 0.8, y - 26, w * 0.84, y + 44); g.stroke(); }
  g.strokeStyle = 'rgba(190,235,255,0.9)'; g.lineWidth = 16; g.beginPath(); g.moveTo(w * 0.5, 80); g.quadraticCurveTo(w * 0.46, 300, w * 0.5, 520); g.stroke();
  // heart (slightly enlarged, with highlight ring)
  g.fillStyle = 'rgba(170,230,255,0.75)'; g.beginPath(); g.moveTo(w * 0.56, 300); g.bezierCurveTo(w * 0.44, 250, w * 0.34, 330, w * 0.48, 390); g.bezierCurveTo(w * 0.56, 420, w * 0.66, 392, w * 0.68, 352); g.bezierCurveTo(w * 0.72, 300, w * 0.64, 292, w * 0.56, 300); g.fill();
  g.strokeStyle = 'rgba(255,230,120,0.85)'; g.lineWidth = 4; g.setLineDash([12, 8]); g.beginPath(); g.arc(w * 0.56, 336, 82, 0, 7); g.stroke(); g.setLineDash([]);
  g.fillStyle = 'rgba(210,245,255,0.9)'; g.font = FONT(20, 800); g.textAlign = 'left'; g.fillText('R-ГРАММА ОГК', 18, 32); g.textAlign = 'right'; g.fillText('СЕРДЦЕ ↑', w - 18, 500);
}
function paintPoster(g, w, h) {
  g.fillStyle = '#f4f7f2'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2a8a8a'; g.fillRect(0, 0, w, 74);
  g.fillStyle = '#ffffff'; g.font = FONT(34, 900); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ЗДОРОВЬЕ РЕБЁНКА', w / 2, 38);
  // growth chart columns
  g.fillStyle = '#e8f2ee'; g.fillRect(20, 92, w - 40, h - 190);
  g.fillStyle = '#2a8a8a'; g.font = FONT(22, 800); g.fillText('РОСТ И ВЕС ПО ГОДАМ', w / 2, 118);
  g.strokeStyle = '#2a6a6a'; g.lineWidth = 4; g.beginPath(); g.moveTo(50, 520); g.lineTo(50, 160); g.lineTo(w - 50, 160); g.stroke();
  g.strokeStyle = '#e06a4a'; g.lineWidth = 7; g.beginPath(); g.moveTo(70, 470); g.quadraticCurveTo(160, 380, 220, 250); g.stroke();
  g.strokeStyle = '#3a7ac8'; g.lineWidth = 7; g.beginPath(); g.moveTo(70, 490); g.quadraticCurveTo(170, 430, 230, 320); g.stroke();
  g.fillStyle = '#2a8a8a'; g.beginPath(); g.arc(220, 250, 9, 0, 7); g.fill();
  // sun + apple doodle
  g.fillStyle = '#f2c53d'; g.beginPath(); g.arc(w - 64, 210, 26, 0, 7); g.fill();
  g.fillStyle = '#e04a3a'; g.beginPath(); g.arc(w - 64, 280, 22, 0, 7); g.fill(); g.fillStyle = '#3a8a3a'; g.beginPath(); g.ellipse(w - 52, 258, 12, 6, 0.6, 0, 7); g.fill();
  g.fillStyle = '#1e4a4a'; g.font = FONT(26, 900); g.fillText('ПРИВИВКИ ПО КАЛЕНДАРЮ', w / 2, h - 66);
  g.fillStyle = '#e04a3a'; g.fillRect(40, h - 38, w - 80, 20);
}
function paintPaperPile(g, w, h) {
  g.fillStyle = '#f2eee2'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(60,90,120,0.65)'; g.lineWidth = 3;
  for (let i = 0; i < 12; i++) { const y = 22 + i * 20; g.beginPath(); g.moveTo(18, y); g.lineTo(w * (0.5 + 0.42 * Math.abs(Math.sin(i * 2.3))), y); g.stroke(); }
  g.fillStyle = 'rgba(200,60,50,0.8)'; g.fillRect(w - 92, 18, 64, 34); g.fillStyle = '#fff'; g.font = FONT(18, 900); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('КАРТА', w - 60, 36);
}

export function makeClinic() {
  const g = grp();
  const r = rng(5001);
  // shell
  const lino = canvasMat('clinic_lino', 512, 512, paintLino, { rx: 5, ry: 5, roughness: 0.32, normalStrength: 1.2, normalScale: 0.5, roughBias: 0.42, roughContrast: 0.5, env: 0.9 });
  const floor = plane(8.2, 9.0, lino); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 1.2); g.add(floor);
  const wallM = canvasMat('clinic_wall', 512, 512, paintClinicWall, { rx: 3, ry: 1.3, roughness: 0.92, normalStrength: 0.8, roughMap: false, env: 0.2 });
  const backWall = box(8.2, 3.0, 0.2, wallM); backWall.position.set(0, 1.5, -3.1); g.add(backWall);
  for (const s of [-1, 1]) { const sw = box(0.2, 3.0, 8.6, wallM); sw.position.set(s * 4.0, 1.5, 1.2); g.add(sw); }
  const ceil = plane(8.2, 9.0, std('#eef4f0', 0.95)); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 3.0, 1.2); g.add(ceil);
  // tiled wainscot strip along the back wall (y 0..1.25)
  const tileM = canvasMat('clinic_tile', 512, 512, paintTile, { rx: 5, ry: 1.2, roughness: 0.25, normalStrength: 1.6, roughBias: 0.35, env: 0.9 });
  const wains = box(8.0, 1.25, 0.05, tileM); wains.position.set(0, 0.625, -2.985); g.add(wains);
  const rail = box(8.0, 0.07, 0.09, std('#2a6a70', 0.4)); rail.position.set(0, 1.27, -2.98); g.add(rail);
  // ceiling fluorescent panels (emissive) + frames
  for (const [x, z] of [[-1.3, -1.3], [1.3, -1.3], [0, 0.9]]) {
    const pan = box(1.15, 0.04, 0.42, basic('#f2fbff')); pan.position.set(x, 2.97, z); g.add(pan);
    const fr = box(1.26, 0.05, 0.52, std('#c8d2d4', 0.5)); fr.position.set(x, 2.985, z); g.add(fr);
  }

  // window with blinds on the back wall (x=-1.35, y=1.9)
  const winC = cvs(384, 384); { const wg = winC[1]; const sky = wg.createLinearGradient(0, 0, 0, 384); sky.addColorStop(0, '#7ab8ea'); sky.addColorStop(1, '#d8ecf8'); wg.fillStyle = sky; wg.fillRect(0, 0, 384, 384); for (const [cx, cy, rr2, col] of [[0.2, 0.72, 110, '#3f8a4c'], [0.55, 0.78, 120, '#4a9a52'], [0.86, 0.74, 100, '#357a44']]) { wg.fillStyle = col; for (const [dx, dy, r3] of [[-24, 8, 0.62], [0, -12, 0.74], [26, 6, 0.6], [0, 20, 0.68]]) { wg.beginPath(); wg.arc(cx * 384 + dx, cy * 384 + dy, rr2 * r3 * 0.5, 0, 7); wg.fill(); } } wg.fillStyle = 'rgba(255,255,255,0.7)'; for (const [cx, cy] of [[0.25, 0.2], [0.7, 0.14]]) { for (const [dx, dy, r3] of [[-26, 6, 16], [0, -6, 20], [28, 8, 14]]) { wg.beginPath(); wg.arc(cx * 384 + dx, cy * 384 + dy, r3, 0, 7); wg.fill(); } } }
  const winG = gplane(1.42, 1.36, winC[0]); winG.position.set(-1.35, 1.95, -2.79); g.add(winG);
  for (const [w, h, x, y] of [[1.6, 0.09, -1.35, 2.68], [1.6, 0.1, -1.35, 1.22], [0.09, 1.55, -2.12, 1.95], [0.09, 1.55, -0.58, 1.95], [0.06, 1.36, -1.35, 1.95]]) { const b = box(w, h, 0.07, std('#f4f6f2', 0.5)); b.position.set(x, y, -2.8); g.add(b); }
  const blinds = grp();
  for (let i = 0; i < 11; i++) { const sl = box(1.44, 0.028, 0.05, std('#e6eef2', 0.3, 0.2)); sl.position.set(-1.35, 2.58 - i * 0.075, -2.72); sl.rotation.x = 0.5; blinds.add(sl); }
  const bHead = box(1.5, 0.07, 0.1, std('#d8e2e6', 0.4)); bHead.position.set(-1.35, 2.68, -2.72); blinds.add(bHead);
  const bCord = cyl(0.006, 0.006, 0.9, 6, std('#e8eef0', 0.6)); bCord.position.set(-0.66, 2.25, -2.7); blinds.add(bCord);
  g.add(blinds);
  const sill = box(1.72, 0.06, 0.22, std('#f4f6f2', 0.5)); sill.position.set(-1.35, 1.18, -2.7); g.add(sill);

  // posters + X-ray lightbox
  const posC = cvs(320, 420); paintPoster(posC[1], 320, 420);
  const poster = meshPlane(0.6, 0.8, posC[0], { rough: 0.7 }); poster.position.set(-0.28, 2.02, -2.79); g.add(poster);
  const xrC = cvs(320, 400); paintXray(xrC[1], 320, 400);
  const xray = gplane(0.62, 0.78, xrC[0]); xray.position.set(0.86, 2.02, -2.78); g.add(xray);
  const xrFrame = box(0.72, 0.88, 0.05, std('#c8d2d4', 0.4, 0.3)); xrFrame.position.set(0.86, 2.02, -2.81); g.add(xrFrame);

  // desk (right) with lamp, papers, pen cup, phone
  const woodM = std('#8a5a34', 0.52);
  const desk = grp();
  const dTop = box(1.5, 0.06, 0.72, woodM); dTop.position.y = 0.78; desk.add(dTop);
  for (const [x, z] of [[-0.68, 0.3], [0.68, 0.3], [-0.68, -0.3], [0.68, -0.3]]) { const leg = box(0.07, 0.78, 0.07, woodM); leg.position.set(x, 0.39, z); desk.add(leg); }
  const drawer = box(0.5, 0.42, 0.62, woodM); drawer.position.set(0.4, 0.5, 0); desk.add(drawer);
  for (let i = 0; i < 3; i++) { const h = box(0.34, 0.025, 0.02, std('#d8b25c', 0.35, 0.85)); h.position.set(0.4, 0.6 - i * 0.12, 0.32); desk.add(h); }
  const paperC = cvs(256, 320); paintPaperPile(paperC[1], 256, 320);
  const papers = meshPlane(0.36, 0.46, paperC[0], { rough: 0.85 }); papers.rotation.x = -Math.PI / 2; papers.rotation.z = 0.2; papers.position.set(-0.3, 0.815, 0.04); desk.add(papers);
  const lamp = grp(); const lBase = cyl(0.08, 0.1, 0.03, 14, std('#2a6a70', 0.4, 0.3)); lBase.position.y = 0.015; lamp.add(lBase);
  const lArm1 = tube([V3(0, 0.02, 0), V3(0.06, 0.3, 0), V3(0.14, 0.46, 0.02)], 0.016, std('#c8d2d4', 0.3, 0.7), 10); lamp.add(lArm1);
  const lShade = cone(0.11, 0.14, 14, std('#2a8a8a', 0.45, 0.2), true); lShade.position.set(0.2, 0.44, 0.04); lShade.rotation.z = -0.5; lamp.add(lShade);
  const lBulb = sph(0.035, 10, 8, basic('#fff4d0')); lBulb.position.set(0.24, 0.4, 0.04); lamp.add(lBulb);
  lamp.position.set(0.42, 0.81, -0.14); desk.add(lamp);
  const cup = cyl(0.045, 0.04, 0.1, 12, std('#e8eef0', 0.4)); cup.position.set(-0.58, 0.86, -0.18); desk.add(cup);
  for (let i = 0; i < 4; i++) { const pen = cyl(0.007, 0.007, 0.15, 6, std(['#d8342c', '#2a5fa6', '#e8b830', '#2a2a30'][i], 0.5)); pen.position.set(-0.58 + (i - 1.5) * 0.015, 0.93, -0.18 + (i % 2) * 0.01); pen.rotation.z = (i - 1.5) * 0.12; desk.add(pen); }
  const dphone = box(0.2, 0.05, 0.22, std('#e8eef0', 0.4)); dphone.position.set(-0.02, 0.84, -0.2); desk.add(dphone);
  desk.position.set(1.45, 0, -2.35); g.add(desk);
  // doctor's stool
  const stool = grp(); const stSeat = cyl(0.22, 0.22, 0.07, 18, std('#2a8a8a', 0.6)); stSeat.position.y = 0.55; stool.add(stSeat); const stPole = cyl(0.03, 0.035, 0.52, 10, std('#b8c4c8', 0.3, 0.8)); stPole.position.y = 0.27; stool.add(stPole); const stBase = cyl(0.24, 0.26, 0.04, 16, std('#b8c4c8', 0.3, 0.8)); stBase.position.y = 0.03; stool.add(stBase); stool.position.set(1.45, 0, -1.5); g.add(stool);

  // examination couch (left) with white sheet + pillow
  const couch = grp();
  const sheetM = canvasMat('clinic_sheet', 256, 256, (cg, w, h) => { cg.fillStyle = '#f4f7f4'; cg.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { cg.fillStyle = 'rgba(150,170,170,0.14)'; cg.fillRect(0, y, w, 2); } for (let x = 0; x < w; x += 8) { cg.fillStyle = 'rgba(150,170,170,0.10)'; cg.fillRect(x, 0, 2, h); } blotch(cg, w, h, 'rgba(120,150,150,A)', 521, 10, 60, 0.12); }, { roughness: 0.92, normalStrength: 1.2, env: 0.2 });
  const cBody = box(0.82, 0.5, 2.0, sheetM); cBody.position.y = 0.36; couch.add(cBody);
  const cTop = box(0.88, 0.14, 2.06, sheetM); cTop.position.y = 0.68; couch.add(cTop);
  const cPil = sph(0.26, 16, 10, sheetM); cPil.scale.set(1.25, 0.5, 0.85); cPil.position.set(0, 0.8, -0.72); couch.add(cPil);
  for (const [x, z] of [[-0.36, 0.9], [0.36, 0.9], [-0.36, -0.9], [0.36, -0.9]]) { const leg = cyl(0.03, 0.03, 0.12, 8, std('#b8c4c8', 0.3, 0.8)); leg.position.set(x, 0.06, z); couch.add(leg); }
  couch.position.set(-1.25, 0, -2.0); couch.rotation.y = 0.08; g.add(couch);

  // glass cabinet with jars (center back, low)
  const cab = grp();
  const cabM = std('#e8f0ec', 0.5);
  const cabBody = box(1.0, 0.95, 0.42, cabM); cabBody.position.y = 0.52; cab.add(cabBody);
  const cabTop = box(1.06, 0.05, 0.46, std('#c8d2d4', 0.4)); cabTop.position.y = 1.02; cab.add(cabTop);
  for (const [j, col] of [[0, '#e85a4a'], [1, '#f2c53d'], [2, '#8fd8c8'], [3, '#e8e2d2'], [4, '#c98a5a']]) { const jar = cyl(0.06, 0.06, 0.16, 12, std(col, 0.3, 0.1, { transparent: true, opacity: 0.82 })); jar.position.set(-0.36 + j * 0.18, 1.13, 0.12); cab.add(jar); const lid = cyl(0.064, 0.064, 0.025, 12, std('#3a4448', 0.5)); lid.position.set(-0.36 + j * 0.18, 1.225, 0.12); cab.add(lid); }
  cab.position.set(0.32, 0, -2.62); g.add(cab);

  // small sink in the corner? (skip) — thermometer / blood-pressure gauge on wall between poster and X-ray
  const gauge = grp();
  const gBody = box(0.16, 0.3, 0.08, std('#2a3a40', 0.5)); gauge.add(gBody);
  const gFaceC = cvs(128, 128); { const gg = gFaceC[1]; gg.fillStyle = '#f6f2e6'; gg.beginPath(); gg.arc(64, 64, 60, 0, 7); gg.fill(); gg.strokeStyle = '#2a2a30'; gg.lineWidth = 5; for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.8 + i / 10 * Math.PI * 1.4; gg.beginPath(); gg.moveTo(64 + Math.cos(a) * 48, 64 + Math.sin(a) * 48); gg.lineTo(64 + Math.cos(a) * 56, 64 + Math.sin(a) * 56); gg.stroke(); } gg.strokeStyle = '#d8342c'; gg.lineWidth = 6; gg.beginPath(); gg.moveTo(64, 64); gg.lineTo(64 + Math.cos(2.2) * 42, 64 + Math.sin(2.2) * 42); gg.stroke(); gg.fillStyle = '#2a2a30'; gg.beginPath(); gg.arc(64, 64, 7, 0, 7); gg.fill(); }
  const gFace = new THREE.Mesh(new THREE.CircleGeometry(0.075, 24), new THREE.MeshBasicMaterial({ map: mkTex(gFaceC[0], { repeat: false }), toneMapped: false })); gFace.position.set(0, 0.03, 0.045); gauge.add(gFace);
  const tube1 = tube([V3(0.06, -0.1, 0.02), V3(0.14, -0.22, 0.04), V3(0.1, -0.42, 0.04), V3(0.16, -0.56, 0.04)], 0.012, std('#22242a', 0.6), 12); gauge.add(tube1);
  const bulb = sph(0.05, 12, 8, std('#22242a', 0.6)); bulb.position.set(0.16, -0.6, 0.04); gauge.add(bulb);
  gauge.position.set(0.3, 2.05, -2.79); g.add(gauge);

  const update = (sec) => {};
  return { group: g, update };
}
