// Shared helpers for the «Четыре года» sets.
import * as THREE from './lib/three.module.js';
import { cvs, mkTex, rng, canvasMat, glowMat, grp, place, box, cyl, sph, torus, cone, plane, tube as _tube, STR, clamp, smooth, lerp, FONT, drawFitted, wrapFitted } from './base.js';
import { drawCast } from './cast.js';

export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const _mc = new Map();
export function std(col, rough = 0.85, metal = 0, extra) {
  const k = col + '|' + rough + '|' + metal + '|' + (extra ? JSON.stringify(extra) : '');
  if (!_mc.has(k)) _mc.set(k, new THREE.MeshStandardMaterial({ color: col, roughness: rough, metalness: metal, ...(extra || {}) }));
  return _mc.get(k);
}
export function basic(col, extra) { return new THREE.MeshBasicMaterial({ color: col, toneMapped: false, ...(extra || {}) }); }
export function gplane(w, h, canvas, opt = {}) {
  const m = glowMat(canvas, { transparent: !!opt.transparent });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  if (opt.rotY) p.rotation.y = opt.rotY;
  if (opt.rotX) p.rotation.x = opt.rotX;
  return p;
}
export function meshPlane(w, h, canvas, opt = {}) {
  const m = new THREE.MeshStandardMaterial({ map: mkTex(canvas, { repeat: false }), roughness: opt.rough ?? 0.85, metalness: opt.metal ?? 0, side: opt.side || THREE.FrontSide, transparent: !!opt.transparent });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
}
// tube() that accepts both Vector3 objects and [x,y,z] arrays
export function tube(pts, r, m, seg = 10) { return _tube(pts.map(p => Array.isArray(p) ? p : [p.x, p.y, p.z]), r, m, seg); }
export function blotch(g, w, h, col, seed, n = 40, rmax = 120, a = 0.15) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, rad = 20 + r() * rmax;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, col.replace('A', (a * (0.4 + r())).toFixed(3))); gr.addColorStop(1, col.replace('A', '0'));
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
}
export function speck(g, w, h, seed, n = 1500, a = 0.12) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${a * r()})` : `rgba(0,0,0,${a * 1.6 * r()})`;
    const s = 1 + r() * 3; g.fillRect(r() * w, r() * h, s, s);
  }
}
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
// pi-shaped dynamic canvas texture wrapper
export function dynTex(w, h, draw) {
  const [c, g] = cvs(w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  let last = '';
  const update = (...a) => { const key = a.join('|'); if (key === last) return; last = key; g.clearRect(0, 0, w, h); draw(g, w, h, ...a); tex.needsUpdate = true; };
  return { c, g, tex, mat, update };
}
// simple picture / portrait of a cast member rendered with the same doodle renderer
export function portraitCanvas(who, w, h, bg = '#e8dcc4', expr = 'smile', opt = {}) {
  const [c, g] = cvs(w, h);
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.save();
  // vignette rings behind the head
  const gr = g.createRadialGradient(w / 2, h * 0.42, w * 0.05, w / 2, h * 0.42, w * 0.62);
  gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0.18)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.restore();
  // draw the cast card into an offscreen canvas, crop the head (local 900x1000 coords: head centre 450,230)
  const [cv2, g2] = cvs(900, 1000);
  drawCast(g2, who, { pose: 'hang', expr, look: 0, blink: false, lean: 0, tilt: 0 }, 0);
  const cropX = 230, cropY = 50, cropW = 440, cropH = 440;
  const s = Math.min(w / cropW, h / cropH) * (opt.zoom || 1.06);
  g.drawImage(cv2, cropX, cropY, cropW, cropH, (w - cropW * s) / 2, (h - cropH * s) / 2 + (opt.dy || 0), cropW * s, cropH * s);
  if (opt.sepia) {
    g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,0.85)'; g.fillRect(0, 0, w, h); g.restore();
    g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(90,74,56,1)'; g.fillRect(0, 0, w, h); g.restore();
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(40,32,20,0.55)'; g.fillRect(0, 0, w, h); g.restore();
  }
  return c;
}
export { THREE, cvs, mkTex, rng, canvasMat, glowMat, grp, place, box, cyl, sph, torus, cone, plane, STR, clamp, smooth, lerp, FONT, drawFitted, wrapFitted };
