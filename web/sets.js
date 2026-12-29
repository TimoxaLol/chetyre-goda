// All sets of «Четыре года» built once. homeNight is the same flat as home (different light/BG
// preset applied per shot in scene.js). Every set exposes { group, update(sec, shot) }.
import { makeCemetery } from './set_cemetery.js';
import { makeHome } from './set_home.js';
import { makeClinic } from './set_clinic.js';
import { makeWedding } from './set_wedding.js';
import { makeTunnel } from './set_tunnel.js';

export function makeSets() {
  const cemetery = makeCemetery();
  const home = makeHome();
  const clinic = makeClinic();
  const wedding = makeWedding();
  const tunnel = makeTunnel();
  return { cemetery, home, homeNight: home, clinic, wedding, tunnel };
}
