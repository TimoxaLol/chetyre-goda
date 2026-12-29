// SET 4 — the wedding hall (changed future): golden-hour banquet room, arched sunset windows,
// flower arch, string lights, chandelier, round tables with white cloths, wedding cake, welcome
// board «С ДНЁМ СВАДЬБЫ!», and the foreground table corner with the empty corked bottle that
// the hero never opened again. Deterministic update(sec): candles flicker subtly, lights breathe.
import * as THREE from './lib/three.module.js';
import { cvs, mkTex, rng, canvasMat, glowMat, grp, place, box, cyl, sph, torus, cone, plane, tube, STR, clamp, smooth, lerp, FONT, drawFitted, wrapFitted, blotch, speck, rr, std, basic, gplane, meshPlane, dynTex, V3 } from './setutil.js';

function paintHallFloor(g, w, h) {
  g.fillStyle = '#8a5a34'; g.fillRect(0, 0, w, h);
  const r = rng(6001), s = 64;
  for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) {
    const v = 0.86 + r() * 0.26;
    g.fillStyle = `rgb(${Math.round(148 * v)},${Math.round(98 * v)},${Math.round(56 * v)})`;
    g.fillRect(x + 1, y + 1, s - 2, s - 2);
    g.strokeStyle = 'rgba(40,22,10,0.55)'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, s - 2, s - 2);
    g.strokeStyle = `rgba(70,40,18,${0.12 + r() * 0.16})`; g.lineWidth = 1.2;
    for (let k = 0; k < 3; k++) { const yy = y + 8 + r() * (s - 16); g.beginPath(); g.moveTo(x + 4, yy); g.bezierCurveTo(x + 20, yy + 4, x + 44, yy - 4, x + s - 4, yy); g.stroke(); }
  }
  speck(g, w, h, 6002, 500, 0.06);
}
function paintWedWall(g, w, h) {
  g.fillStyle = '#efdcb8'; g.fillRect(0, 0, w, h);
  // subtle damask motif
  const r = rng(6011);
  for (let y = 30; y < h; y += 96) for (let x = 30; x < w; x += 96) {
    const cx = x + (Math.round(y / 96) % 2) * 48;
    g.strokeStyle = 'rgba(210,170,104,0.42)'; g.lineWidth = 3;
    for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2; g.beginPath(); g.ellipse(cx + Math.cos(a) * 14, y + Math.sin(a) * 14, 10, 5, a, 0, 7); g.stroke(); }
    g.fillStyle = 'rgba(216,178,110,0.5)'; g.beginPath(); g.arc(cx, y, 4, 0, 7); g.fill();
  }
  blotch(g, w, h, 'rgba(150,110,60,A)', 6012, 12, 100, 0.10);
}
function paintSunset(g, w, h) {
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#3a2a6a'); sky.addColorStop(0.28, '#8a3a66'); sky.addColorStop(0.52, '#e06a4a'); sky.addColorStop(0.72, '#ffb85a'); sky.addColorStop(0.86, '#ffe09a'); sky.addColorStop(1, '#c8783a');
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const sx = w * 0.5, sy = h * 0.7;
  const sg = g.createRadialGradient(sx, sy, 8, sx, sy, h * 0.5);
  sg.addColorStop(0, 'rgba(255,248,214,1)'); sg.addColorStop(0.16, 'rgba(255,226,150,0.9)'); sg.addColorStop(0.5, 'rgba(255,170,90,0.35)'); sg.addColorStop(1, 'rgba(255,140,70,0)');
  g.fillStyle = sg; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(sx, sy, 46, 0, 7); g.fill();
  // long clouds
  const r = rng(6021);
  for (let i = 0; i < 9; i++) {
    const x = r() * w, y = h * (0.12 + r() * 0.42), ww = 90 + r() * 170, hh = 12 + r() * 18;
    g.fillStyle = i % 2 ? 'rgba(255,190,130,0.42)' : 'rgba(140,80,130,0.44)';
    g.beginPath(); g.ellipse(x, y, ww, hh, 0, 0, 7); g.fill();
  }
  // park silhouettes: trees + rooftops
  g.fillStyle = 'rgba(46,30,40,0.92)';
  for (const [x, rr2] of [[0.08, 0.08], [0.24, 0.06], [0.76, 0.07], [0.92, 0.09]]) { g.beginPath(); g.arc(x * w, h * 0.84, rr2 * w, 0, 7); g.fill(); g.fillRect(x * w - 6, h * 0.84, 12, h * 0.16); }
  g.fillRect(0, h * 0.9, w, h * 0.1);
  for (const [x, ww, hh] of [[0.36, 70, 90], [0.62, 90, 70]]) { g.fillRect(x * w, h * 0.9 - hh, ww, hh); g.beginPath(); g.moveTo(x * w - 8, h * 0.9 - hh); g.lineTo(x * w + ww / 2, h * 0.9 - hh - 34); g.lineTo(x * w + ww + 8, h * 0.9 - hh); g.fill(); }
  // window muntins
  g.fillStyle = 'rgba(248,236,210,0.95)';
  g.fillRect(w * 0.5 - 4, 0, 8, h); for (const yy of [0.33, 0.66]) g.fillRect(0, h * yy - 4, w, 8);
  g.strokeStyle = '#e8d4b0'; g.lineWidth = 16; g.strokeRect(8, 8, w - 16, h - 16);
}
function paintBoard(g, w, h) {
  g.fillStyle = '#2a1c14'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f6ecd6'; g.fillRect(18, 18, w - 36, h - 36);
  g.strokeStyle = '#c9a24a'; g.lineWidth = 6; g.strokeRect(30, 30, w - 60, h - 60);
  g.fillStyle = '#8a2a3a'; g.font = FONT(58, 900); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('С ДНЁМ', w / 2, 96); g.fillText('СВАДЬБЫ!', w / 2, 166);
  g.strokeStyle = '#c9a24a'; g.lineWidth = 4; g.beginPath(); g.moveTo(90, 220); g.lineTo(w - 90, 220); g.stroke();
  g.fillStyle = '#b8243a'; for (const [cx, cy, s] of [[w / 2, 280, 1.0], [w / 2 - 62, 300, 0.6], [w / 2 + 62, 300, 0.6]]) {
    g.save(); g.translate(cx, cy); g.scale(s, s); g.beginPath(); g.moveTo(0, 18); g.bezierCurveTo(-38, -10, -22, -38, 0, -16); g.bezierCurveTo(22, -38, 38, -10, 0, 18); g.fill(); g.restore();
  }
  g.fillStyle = '#5a4634'; g.font = FONT(24, 800); g.fillText('СЕМЬЯ — ЭТО НАВСЕГДА', w / 2, 352);
  g.fillStyle = 'rgba(138,42,58,0.7)'; g.font = FONT(20, 700); g.fillText('ИЮЛЬ · 2010 → 2026', w / 2, 386);
}
function paintPlate(g, w, h, col = '#f6f2e8') {
  g.clearRect(0, 0, w, h);
  g.fillStyle = col; g.beginPath(); g.arc(w / 2, h / 2, w * 0.46, 0, 7); g.fill();
  g.strokeStyle = '#c9a24a'; g.lineWidth = 6; g.beginPath(); g.arc(w / 2, h / 2, w * 0.42, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(180,140,70,0.7)'; g.lineWidth = 3; g.beginPath(); g.arc(w / 2, h / 2, w * 0.3, 0, 7); g.stroke();
  const gr = g.createRadialGradient(w * 0.42, h * 0.4, 4, w / 2, h / 2, w * 0.44); gr.addColorStop(0, 'rgba(255,255,255,0.85)'); gr.addColorStop(1, 'rgba(210,200,180,0.35)');
  g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w * 0.44, 0, 7); g.fill();
}

export function makeWedding() {
  const g = grp();
  const r = rng(6001);
  const BW = 10.4, BD = 10.6, BH = 3.4, Z0 = -4.7, ZC = 0.6;

  // ---- shell ----
  const floorMat = canvasMat('wed_floor', 512, 512, paintHallFloor, { rx: 6, ry: 6.2, roughness: 0.34, normalStrength: 2.2, roughBias: 0.38, roughContrast: 0.6, env: 0.9 });
  const floor = plane(BW, BD, floorMat); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, ZC); g.add(floor);
  const wallMat = canvasMat('wed_wall', 512, 512, paintWedWall, { rx: 3, ry: 1, roughness: 0.88, normalStrength: 1.2, roughMap: false, env: 0.25 });
  const backWall = box(BW, BH, 0.2, wallMat); backWall.position.set(0, BH / 2, Z0); g.add(backWall);
  for (const s of [-1, 1]) { const sw = box(0.2, BH, BD, wallMat); sw.position.set(s * (BW / 2 - 0.1), BH / 2, ZC); g.add(sw); }
  const ceil = plane(BW, BD, std('#f6ead0', 0.95)); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, BH, ZC); g.add(ceil);
  // skirting + crown moulding + pilasters
  const gold = std('#d8b25c', 0.32, 0.85), cream = std('#f6ecd6', 0.6), wood = canvasMat('wed_wood', 256, 256, (cg, w, h) => { cg.fillStyle = '#6a4226'; cg.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { cg.fillStyle = `rgba(${90 + i % 3 * 14},${58 + i % 3 * 8},${30 + i % 2 * 8},0.5)`; cg.fillRect(0, i * 22, w, 20); cg.fillStyle = 'rgba(20,10,4,0.7)'; cg.fillRect(0, i * 22 + 20, w, 2); } }, { roughness: 0.5, normalStrength: 2.2, env: 0.6 });
  for (const [w, h, d, x, y, z] of [[BW, 0.16, 0.08, 0, 0.08, Z0 + 0.13], [0.08, 0.16, BD, -BW / 2 + 0.2, 0.08, ZC], [0.08, 0.16, BD, BW / 2 - 0.2, 0.08, ZC]]) { const b = box(w, h, d, cream); b.position.set(x, y, z); g.add(b); }
  const crown = box(BW, 0.2, 0.16, cream); crown.position.set(0, BH - 0.1, Z0 + 0.16); g.add(crown);
  for (const x of [-4.2, -2.8, 2.8, 4.2]) { const pil = box(0.34, BH, 0.14, cream); pil.position.set(x, BH / 2, Z0 + 0.15); g.add(pil); const cap = box(0.46, 0.14, 0.2, gold); cap.position.set(x, BH - 0.3, Z0 + 0.17); g.add(cap); const base = box(0.46, 0.2, 0.2, cream); base.position.set(x, 0.1, Z0 + 0.17); g.add(base); }

  // ---- three arched sunset windows on the back wall ----
  const winC = cvs(384, 640); paintSunset(winC[1], 384, 640);
  const winMat = glowMat(winC[0]);
  const winX = [-1.9, 0, 1.9];
  for (const wx of winX) {
    const wg = grp();
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 2.2), winMat); glass.position.y = 1.72; wg.add(glass);
    const archG = new THREE.Mesh(new THREE.CircleGeometry(0.625, 28, 0, Math.PI), winMat); archG.position.y = 2.82; wg.add(archG);
    // cream frame: jambs, sill, arch ring
    for (const s of [-1, 1]) { const j = box(0.12, 2.2, 0.12, cream); j.position.set(s * 0.68, 1.72, 0.03); wg.add(j); }
    const sill = box(1.56, 0.1, 0.26, cream); sill.position.set(0, 0.6, 0.08); wg.add(sill);
    const ring = torus(0.625, 0.06, cream, 8, 28, Math.PI); ring.position.set(0, 2.82, 0.04); wg.add(ring);
    wg.position.set(wx, 0, Z0 + 0.115); g.add(wg);
  }

  // ---- flower arch (back centre, in front of the middle window) ----
  const arch = grp();
  const archMat = std('#e8d8b8', 0.6);
  const aPts = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); aPts.push(V3(-1.15 * Math.cos(a), 0.95 * Math.sin(a), 0)); }
  // two posts + arc
  for (const s of [-1, 1]) { const post = cyl(0.07, 0.09, 2.15, 10, archMat); post.position.set(s * 1.15, 1.07, 0); arch.add(post); }
  const arcTube = tube(aPts, 0.085, archMat, 22); arcTube.position.y = 2.14; arch.add(arcTube);
  // flower clusters along the arch (pink, blush, cream, white + leaves)
  const flCols = ['#f2a0b4', '#f8c8d2', '#fff4e2', '#e87a96', '#f6dcc4'];
  const leafM = std('#4a7a4a', 0.85);
  const rA = rng(6031);
  for (let i = 0; i <= 26; i++) {
    const t = i / 26, a = Math.PI * (1 - t);
    const cx = -1.15 * Math.cos(a) + (rA() - 0.5) * 0.18, cy = 2.2 + 0.95 * Math.sin(a) + (rA() - 0.5) * 0.16, cz = (rA() - 0.5) * 0.16;
    for (let k = 0; k < 4; k++) {
      const bl = sph(0.075 + rA() * 0.06, 9, 7, std(flCols[Math.floor(rA() * 5)], 0.8));
      bl.position.set(cx + (rA() - 0.5) * 0.3, cy + (rA() - 0.5) * 0.3, cz + 0.06 + k * 0.03); arch.add(bl);
    }
    if (i % 2 === 0) { const lf = sph(0.11, 8, 6, leafM); lf.scale.set(1.5, 0.4, 0.5); lf.position.set(cx + (rA() - 0.5) * 0.4, cy + (rA() - 0.5) * 0.3, cz - 0.02); lf.rotation.z = rA() * 3; arch.add(lf); }
  }
  for (const s of [-1, 1]) for (let k = 0; k < 10; k++) {
    const y = 0.3 + k * 0.22 + rA() * 0.1;
    for (let j = 0; j < 3; j++) { const bl = sph(0.08 + rA() * 0.05, 9, 7, std(flCols[Math.floor(rA() * 5)], 0.8)); bl.position.set(s * 1.15 + (rA() - 0.5) * 0.26, y + (rA() - 0.5) * 0.2, 0.08 + rA() * 0.1); arch.add(bl); }
    if (k % 2) { const lf = sph(0.1, 8, 6, leafM); lf.scale.set(1.4, 0.4, 0.5); lf.position.set(s * 1.15 + s * 0.12, y + 0.05, 0.02); lf.rotation.z = s * 0.7; arch.add(lf); }
  }
  // drape fabric tails from the arch posts
  const drapeM = std('#fff4e2', 0.9);
  for (const s of [-1, 1]) { const dr = sph(0.16, 12, 9, drapeM); dr.scale.set(0.6, 3.0, 0.35); dr.position.set(s * 1.34, 1.25, -0.02); dr.rotation.z = s * 0.12; arch.add(dr); }
  arch.position.set(0, 0, -3.55); g.add(arch);

  // ---- string lights across the ceiling + garlands ----
  const bulbMat = basic('#ffe8a8'), wireMat = std('#2a221a', 0.7);
  for (let row = 0; row < 4; row++) {
    const z = -3.9 + row * 1.4, pts = [];
    for (let i = 0; i <= 20; i++) { const t = i / 20, x = -5 + t * 10; pts.push(V3(x, 3.15 - Math.sin(t * Math.PI) * 0.42 - (row % 2) * 0.12, z)); }
    g.add(tube(pts, 0.012, wireMat, 24));
    for (let i = 1; i < 20; i += 1) { const p = pts[i]; const b = sph(0.032, 8, 6, bulbMat); b.position.set(p.x, p.y - 0.05, p.z); g.add(b); }
  }
  // garland swags along the top of the back wall
  for (const [x0, x1] of [[-5, -2], [-2, 2], [2, 5]]) { const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(V3(lerp(x0, x1, t), 3.2 - Math.sin(t * Math.PI) * 0.28, Z0 + 0.3)); } g.add(tube(pts, 0.05, std('#3f6a3f', 0.85), 16)); for (let i = 1; i < 12; i += 2) { const b = sph(0.055, 8, 6, std(flCols[i % 5], 0.8)); b.position.set(pts[i].x, pts[i].y - 0.04, pts[i].z + 0.04); g.add(b); } }

  // ---- chandelier ----
  const chand = grp();
  const chRod = cyl(0.02, 0.02, 0.55, 8, gold); chRod.position.y = 0.35; chand.add(chRod);
  const chRing1 = torus(0.48, 0.035, gold, 8, 32); chRing1.rotation.x = Math.PI / 2; chand.add(chRing1);
  const chRing2 = torus(0.3, 0.028, gold, 8, 28); chRing2.rotation.x = Math.PI / 2; chRing2.position.y = 0.14; chand.add(chRing2);
  const chCore = sph(0.09, 14, 10, gold); chand.add(chCore);
  chand.position.set(0, 2.82, -1.2); g.add(chand);
  const crystalMat = basic('#fff0c0');
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2, rad = i % 2 ? 0.48 : 0.3;
    const c = cone(0.03, 0.14, 6, crystalMat); c.rotation.x = Math.PI; c.position.set(Math.cos(a) * rad, -0.03 - (i % 2) * 0.1, Math.sin(a) * rad); chand.add(c);
    const cand = sph(0.035, 8, 6, basic('#fff4d0')); cand.position.set(Math.cos(a) * rad, 0.09 - (i % 2) * 0.1, Math.sin(a) * rad); chand.add(cand);
  }

  // ---- welcome board on an easel (left of the arch) ----
  const boardC = cvs(320, 400); paintBoard(boardC[1], 320, 400);
  const board = grp();
  const bFrame = box(0.72, 0.9, 0.035, wood); board.add(bFrame);
  const bFace = meshPlane(0.66, 0.84, boardC[0], { rough: 0.75 }); bFace.position.z = 0.02; board.add(bFace);
  for (const s of [-1, 1]) { const leg = box(0.04, 1.15, 0.04, wood); leg.position.set(s * 0.34, -0.52, -0.04); leg.rotation.x = 0.18; board.add(leg); }
  const backLeg = box(0.04, 1.1, 0.04, wood); backLeg.position.set(0, -0.5, 0.22); backLeg.rotation.x = -0.32; board.add(backLeg);
  board.position.set(-2.0, 1.0, -2.55); board.rotation.y = 0.22; g.add(board);

  // ---- round banquet tables + chairs ----
  const clothMat = std('#f6f0e4', 0.88), goldM = gold;
  const plateC = cvs(128, 128); paintPlate(plateC[1], 128, 128);
  const plateMat = new THREE.MeshStandardMaterial({ map: mkTex(plateC[0], { repeat: false }), roughness: 0.3, metalness: 0.05, transparent: true, side: THREE.DoubleSide });
  const glassM = std('#e8f2f4', 0.06, 0.2, { transparent: true, opacity: 0.55 });
  const makeTable = (x, z, rad = 0.82) => {
    const t = grp();
    const top = cyl(rad, rad, 0.05, 28, clothMat); top.position.y = 0.76; t.add(top);
    const skirt = cyl(rad + 0.02, rad + 0.24, 0.74, 28, clothMat, true); skirt.position.y = 0.38; t.add(skirt);
    const sash = torus(rad * 0.62, 0.07, std('#c9a24a', 0.5), 8, 24); sash.rotation.x = Math.PI / 2; sash.position.y = 0.42; t.add(sash);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2 + 0.3, px = Math.cos(a) * rad * 0.62, pz = Math.sin(a) * rad * 0.62;
      const pl = new THREE.Mesh(new THREE.CircleGeometry(0.11, 20), plateMat); pl.rotation.x = -Math.PI / 2; pl.position.set(px, 0.79, pz); t.add(pl);
      const gl = cyl(0.032, 0.022, 0.15, 10, glassM); gl.position.set(px + Math.cos(a + 1.4) * 0.12, 0.86, pz + Math.sin(a + 1.4) * 0.12); t.add(gl);
      const nt = cone(0.012, 0.1, 5, goldM); nt.rotation.x = Math.PI / 2; nt.position.set(px - Math.cos(a) * 0.17, 0.8, pz - Math.sin(a) * 0.17); t.add(nt);
    }
    const c1 = cyl(0.035, 0.04, 0.2, 10, std('#f6e6c8', 0.7)); c1.position.set(0.12, 0.89, 0.08); t.add(c1);
    const fl1 = sph(0.026, 8, 6, basic('#ffe0a0')); fl1.scale.set(1, 1.7, 1); fl1.position.set(0.12, 1.02, 0.08); t.add(fl1);
    const c2 = cyl(0.035, 0.04, 0.2, 10, std('#f6e6c8', 0.7)); c2.position.set(-0.14, 0.89, -0.1); t.add(c2);
    const fl2 = sph(0.026, 8, 6, basic('#ffe0a0')); fl2.scale.set(1, 1.7, 1); fl2.position.set(-0.14, 1.02, -0.1); t.add(fl2);
    const vase = cyl(0.07, 0.05, 0.22, 12, std('#e8e2d6', 0.2, 0.05, { transparent: true, opacity: 0.7 })); vase.position.set(0, 0.9, 0); t.add(vase);
    for (let k = 0; k < 7; k++) { const a = k * 0.95, bl = sph(0.07, 8, 6, std(flCols[k % 5], 0.8)); bl.position.set(Math.cos(a) * 0.1, 1.1 + (k % 3) * 0.04, Math.sin(a) * 0.1); t.add(bl); }
    for (let k = 0; k < 5; k++) { const a = k * 1.3; const lf = sph(0.09, 7, 5, leafM); lf.scale.set(1.4, 0.35, 0.5); lf.rotation.z = a; lf.position.set(Math.cos(a) * 0.14, 1.06, Math.sin(a) * 0.14); t.add(lf); }
    t.position.set(x, 0, z); return t;
  };
  g.add(makeTable(-2.85, -1.0), makeTable(3.1, 0.35), makeTable(-2.6, 1.65, 0.78), makeTable(1.9, -2.3, 0.86));
  // chairs around the tables (white covers, gold sash, oval back)
  const makeChair = (x, z, ry) => {
    const ch = grp();
    const seat = box(0.46, 0.08, 0.44, clothMat); seat.position.y = 0.46; ch.add(seat);
    for (const [lx, lz] of [[-0.2, 0.18], [0.2, 0.18], [-0.2, -0.18], [0.2, -0.18]]) { const lg = cyl(0.022, 0.022, 0.46, 6, goldM); lg.position.set(lx, 0.23, lz); ch.add(lg); }
    const back = sph(0.24, 14, 10, clothMat); back.scale.set(1.0, 1.25, 0.22); back.position.set(0, 0.86, -0.2); ch.add(back);
    const sash = box(0.38, 0.1, 0.02, std('#c9a24a', 0.45)); sash.position.set(0, 0.66, 0.24); ch.add(sash);
    // bow tails
    for (const s of [-1, 1]) { const tl = box(0.07, 0.36, 0.015, std('#c9a24a', 0.45)); tl.position.set(s * 0.07, 0.46, 0.25); tl.rotation.z = s * 0.14; ch.add(tl); }
    ch.position.set(x, 0, z); ch.rotation.y = ry; return ch;
  };
  const chairs = [];
  const tbls = [[-2.85, -1.0, 0.9], [3.1, 0.35, 0.9], [-2.6, 1.65, 0.86], [1.9, -2.3, 0.86]];
  for (const [tx, tz, rad] of tbls) for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + 0.4; const cx = tx + Math.cos(a) * (rad + 0.32), cz = tz + Math.sin(a) * (rad + 0.32); chairs.push(makeChair(cx, cz, -a - Math.PI / 2)); }
  chairs.forEach(c => g.add(c));

  // ---- wedding cake on its own small table (left-front) ----
  const cakeT = grp();
  const ctTop = cyl(0.55, 0.55, 0.05, 26, clothMat); ctTop.position.y = 0.74; cakeT.add(ctTop);
  const ctSkirt = cyl(0.56, 0.72, 0.72, 26, clothMat, true); ctSkirt.position.y = 0.37; cakeT.add(ctSkirt);
  const cakeWhite = std('#fbf6ea', 0.6);
  const tiers = [[0.32, 0.2, 0.84], [0.24, 0.17, 1.04], [0.16, 0.14, 1.21]];
  for (const [tr, th, ty] of tiers) {
    const t = cyl(tr, tr, th, 24, cakeWhite); t.position.y = ty; cakeT.add(t);
    const drip = torus(tr, 0.022, std('#e8c878', 0.4, 0.3), 8, 24); drip.rotation.x = Math.PI / 2; drip.position.y = ty + th / 2 - 0.02; cakeT.add(drip);
    const ribbon = torus(tr + 0.005, 0.012, std('#d8344a', 0.5), 6, 24); ribbon.rotation.x = Math.PI / 2; ribbon.position.y = ty - th * 0.1; cakeT.add(ribbon);
  }
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const rp = sph(0.035, 8, 6, std(i % 2 ? '#e87a96' : '#f6c0cc', 0.7)); rp.position.set(Math.cos(a) * 0.3, 0.95, Math.sin(a) * 0.3); cakeT.add(rp); }
  const topper = grp();
  for (const s of [-1, 1]) { const fig = sph(0.04, 9, 7, std(s < 0 ? '#f6f2e8' : '#2a2e3c', 0.6)); fig.scale.set(0.8, 1.9, 0.7); fig.position.set(s * 0.045, 1.4, 0); topper.add(fig); const hd = sph(0.026, 8, 6, std('#fffdf7', 0.6)); hd.position.set(s * 0.045, 1.48, 0); topper.add(hd); }
  const heart = sph(0.035, 8, 6, std('#e0344a', 0.5)); heart.position.set(0, 1.52, 0); topper.add(heart);
  cakeT.add(topper);
  cakeT.position.set(-2.2, 0, 0.45); cakeT.rotation.y = 0.3; g.add(cakeT);

  // ---- foreground table corner (p29): white cloth, glasses, THE empty corked bottle ----
  const fgTable = grp();
  const fgTop = box(1.55, 0.06, 1.05, clothMat); fgTop.position.set(0, 0.755, 0); fgTable.add(fgTop);
  const fgCloth = box(1.6, 0.72, 1.1, canvasMat('wed_cloth', 256, 256, (cg, w, h) => { cg.fillStyle = '#f6f0e4'; cg.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 5) { cg.fillStyle = 'rgba(190,180,160,0.20)'; cg.fillRect(0, y, w, 1); } for (let x = 0; x < w; x += 5) { cg.fillStyle = 'rgba(255,255,255,0.18)'; cg.fillRect(x, 0, 1, h); } blotch(cg, w, h, 'rgba(150,130,100,A)', 6041, 8, 50, 0.10); }, { roughness: 0.92, normalStrength: 0.8, env: 0.2 })); fgCloth.position.set(0, 0.38, 0); fgTable.add(fgCloth);
  // plates & glasses at the far side of the foreground table
  const fgPlate = new THREE.Mesh(new THREE.CircleGeometry(0.15, 24), plateMat); fgPlate.rotation.x = -Math.PI / 2; fgPlate.position.set(-0.42, 0.79, -0.2); fgTable.add(fgPlate);
  for (let i = 0; i < 3; i++) { const gl = cyl(0.036, 0.026, 0.17, 10, glassM); gl.position.set(-0.1 + i * 0.17, 0.875, -0.34 + (i % 2) * 0.07); fgTable.add(gl); const ch = cyl(0.02, 0.026, 0.06, 8, std('#f2ead8', 0.5)); ch.position.set(-0.1 + i * 0.17, 0.82, -0.34 + (i % 2) * 0.07); fgTable.add(ch); }
  // the bottle: dark green glass, cork sealed, label, standing in the corner of the table
  const bottle = grp();
  const glassG = std('#1f4a34', 0.12, 0.15, { transparent: true, opacity: 0.9 });
  const bBody = cyl(0.062, 0.066, 0.24, 22, glassG); bBody.position.y = 0.12; bottle.add(bBody);
  const bShoulder = cyl(0.026, 0.062, 0.09, 22, glassG); bShoulder.position.y = 0.285; bottle.add(bShoulder);
  const bNeck = cyl(0.024, 0.025, 0.1, 18, glassG); bNeck.position.y = 0.38; bottle.add(bNeck);
  const bLip = torus(0.026, 0.007, glassG, 8, 20); bLip.rotation.x = Math.PI / 2; bLip.position.y = 0.43; bottle.add(bLip);
  const bCork = cyl(0.021, 0.019, 0.05, 14, std('#c8a068', 0.85)); bCork.position.y = 0.445; bottle.add(bCork);
  const bLblC = cvs(256, 256); { const lg = bLblC[1]; lg.fillStyle = '#efe4c8'; lg.fillRect(0, 0, 256, 256); lg.strokeStyle = '#8a2a22'; lg.lineWidth = 8; lg.strokeRect(12, 12, 232, 232); lg.fillStyle = '#8a2a22'; lg.font = FONT(40, 900); lg.textAlign = 'center'; lg.textBaseline = 'middle'; lg.fillText('ГОРЬКАЯ', 128, 92); lg.fillStyle = '#b8243a'; for (const [cx, cy, s] of [[128, 168, 1.5], [92, 176, 0.8], [164, 176, 0.8]]) { lg.save(); lg.translate(cx, cy); lg.scale(s, s); lg.beginPath(); lg.moveTo(0, 18); lg.bezierCurveTo(-38, -10, -22, -38, 0, -16); lg.bezierCurveTo(22, -38, 38, -10, 0, 18); lg.fill(); lg.restore(); } lg.fillStyle = 'rgba(60,40,20,0.65)'; lg.font = FONT(22, 800); lg.fillText('1996', 128, 226); }
  const bLblMat = new THREE.MeshStandardMaterial({ map: mkTex(bLblC[0], { repeat: false }), roughness: 0.8 });
  const bLabel = new THREE.Mesh(new THREE.CylinderGeometry(0.0635, 0.0665, 0.17, 22, 1, true, -0.95, 1.9), bLblMat); bLabel.position.y = 0.12; bLabel.rotation.y = 0.0; bottle.add(bLabel);
  bottle.position.set(0.52, 0.785, 0.12); bottle.rotation.y = -0.35; fgTable.add(bottle);
  // a glass standing next to it, untouched
  const fgGlass = cyl(0.036, 0.026, 0.17, 12, glassM); fgGlass.position.set(0.22, 0.87, 0.24); fgTable.add(fgGlass);
  fgTable.position.set(0.55, 0, 2.75); fgTable.rotation.y = -0.3; g.add(fgTable);

  // ---- update: gentle candle/firefly breathing by absolute time (deterministic) ----
  const tops = [topper, chand];
  const update = (sec) => {
    // tiny bob of the cake topper + chandelier sway (very subtle, deterministic)
    topper.rotation.y = Math.sin(sec * 0.8) * 0.08;
    chand.rotation.y = sec * 0.12;
    // the bottle label catches a small rotation so it reads from the shot angle
    bottle.rotation.y = -0.35 + Math.sin(sec * 0.5) * 0.015;
  };
  return { group: g, update, bottle };
}
