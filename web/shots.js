// «Четыре года» storyboard: 29 plans at 60 fps (79.43 s voice). Pure data (no THREE).
// Framing rule: one fixed lens per plan; inside a plan only a continuous slow dolly
// (cam -> camTo, look -> lookTo); angle changes happen ONLY on the cuts below.
// Acting: dense poseKeys / exprKeys / lookKeys / propKeys so faces and hands move on the beats
// and props appear only at their scripted moment.
export const FPS = 60;
export const END_SEC = 79.4333;          // last spoken syllable / final frame
export const TOTAL_SEC = END_SEC;
export const TOTAL = 4766;               // 79.4333 s @ 60 fps

const F = (t) => Math.round(t * FPS);

// shared marks
// Seated grandpa: card base ~0.25 above the seat top so the torso rests ON the cushion and
// the boots dangle over the cushion front (no negative-y actors: nobody sinks through the floor).
const SEAT_G = [1.39, 0.44, -1.50];
const SEAT_SCALE = 0.80;

const raw = [
  // ---------------- ACT I: the old future (rain, grave, money, last sip) ----------------
  { id: 'p01', t0: 0, t1: 3.1, set: 'cemetery', fov: 50, cam: [0.9, 2.15, 4.9], look: [0.0, 1.05, -1.0], camTo: [0.72, 2.05, 4.45], lookTo: [0.0, 1.04, -1.0],
    cast: [{ who: 'adult', pos: [0.72, 0, -0.1], pose: 'hang', expr: 'sad', look: -0.35, prop: 'bottle', propSide: 'R',
      poseKeys: [[0.0, 'hang'], [1.5, 'hold'], [2.6, 'hang']],
      exprKeys: [[0.0, 'tired'], [1.1, 'sad'], [2.4, 'tired']],
      lookKeys: [[0.0, -0.3], [1.3, -0.5], [2.5, -0.35]] }] },
  { id: 'p02', t0: 3.1, t1: 5.95, set: 'cemetery', fov: 44, cam: [0.92, 1.6, 2.55], look: [0.34, 1.3, -0.1], camTo: [0.82, 1.58, 2.3], lookTo: [0.34, 1.28, -0.1], cropOk: true,
    cast: [{ who: 'adult', pos: [0.36, 0, -0.1], pose: 'hold', expr: 'sad', look: -0.3, prop: 'bottle', propSide: 'R',
      poseKeys: [[3.1, 'hold'], [4.0, 'holdR'], [4.6, 'sip'], [5.25, 'hold'], [5.8, 'holdR']],
      exprKeys: [[3.1, 'sad'], [4.1, 'tired'], [4.9, 'weak'], [5.6, 'sad']],
      lookKeys: [[3.1, -0.3], [4.2, 0.05], [5.1, 0.2], [5.7, -0.1]] }] },
  // flash of the past-life memory: mother waves off the sick sister — «Не выдумывай»
  { id: 'p03', t0: 5.95, t1: 7.45, set: 'home', fov: 46, cam: [0.12, 1.48, 2.75], look: [-0.2, 1.26, -1.2], camTo: [0.07, 1.46, 2.5], lookTo: [-0.2, 1.26, -1.2], cropOk: true, win: 'day', tv: 'off',
    cast: [{ who: 'mother', pos: [-0.06, 0, -1.05], pose: 'table', expr: 'dismiss', look: 0.3,
      poseKeys: [[5.95, 'table'], [6.25, 'palm'], [6.9, 'table']],
      exprKeys: [[5.95, 'dismiss'], [6.4, 'neutral'], [6.95, 'dismiss']],
      lookKeys: [[5.95, 0.3], [6.3, 0.45], [6.95, 0.2]] },
           { who: 'sister', pos: [-0.86, 0, -1.35], scale: 0.72, pose: 'hang', expr: 'weak', look: 0.2,
      poseKeys: [[5.95, 'hang'], [6.5, 'chest']],
      exprKeys: [[5.95, 'weak'], [6.5, 'cold']],
      lookKeys: [[5.95, 0.25], [6.5, 0.35]] }] },
  { id: 'p04', t0: 7.45, t1: 10.95, set: 'cemetery', fov: 48, cam: [0.62, 1.65, 3.95], look: [0.2, 1.15, -0.65], camTo: [0.5, 1.6, 3.6], lookTo: [0.2, 1.12, -0.7],
    cast: [{ who: 'adult', pos: [0.5, 0, -0.25], pose: 'holdR', expr: 'sad', look: 0.25, prop: 'bottle', propSide: 'R',
      poseKeys: [[7.45, 'holdR'], [8.4, 'sip'], [9.4, 'sip'], [10.2, 'table'], [10.9, 'hang']],
      exprKeys: [[7.45, 'sad'], [8.6, 'tired'], [9.8, 'cry'], [10.7, 'sad']],
      lookKeys: [[7.45, 0.25], [8.5, 0.35], [9.6, 0.1], [10.6, -0.2]],
      propKeys: [[7.45, 'bottle'], [10.25, null]] }] },
  { id: 'p05', t0: 10.95, t1: 14.55, set: 'cemetery', fov: 42, cam: [0.3, 1.38, 1.75], look: [0.0, 1.2, -1.05], camTo: [0.2, 1.34, 1.5], lookTo: [0.0, 1.19, -1.05] },
  { id: 'p06', t0: 14.55, t1: 16.8, set: 'homeNight', fov: 42, cam: [-0.55, 1.6, 0.1], look: [-1.3, 1.42, -2.55], camTo: [-0.72, 1.58, -0.15], lookTo: [-1.3, 1.42, -2.55], memorial: true, win: 'night', tv: 'off' },
  { id: 'p07', t0: 16.8, t1: 20.9, set: 'homeNight', fov: 48, cam: [0.15, 1.6, 3.3], look: [0.05, 1.18, -1.0], camTo: [0.1, 1.55, 2.95], lookTo: [0.05, 1.18, -1.0], money: true, win: 'night', tv: 'off',
    cast: [{ who: 'adult', pos: [0.15, 0, -1.55], pose: 'open', expr: 'proud', look: 0.1,
      poseKeys: [[16.8, 'open'], [17.9, 'shrug'], [18.8, 'table'], [19.6, 'hang'], [20.3, 'chest']],
      exprKeys: [[16.8, 'proud'], [17.6, 'cold'], [18.4, 'sad'], [19.3, 'tired'], [20.2, 'cry']],
      lookKeys: [[16.8, 0.1], [17.5, -0.25], [18.4, 0.15], [19.4, -0.1], [20.2, -0.3]] }] },
  { id: 'p08', t0: 20.9, t1: 23.55, set: 'cemetery', fov: 42, cam: [0.72, 1.55, 3.75], look: [0.42, 1.22, -0.1], camTo: [0.68, 1.53, 3.5], lookTo: [0.42, 1.2, -0.1], cropOk: true,
    cast: [{ who: 'adult', pos: [0.42, 0, -0.1], pose: 'chest', expr: 'tired', look: 0.1, prop: 'bottle', propSide: 'R',
      poseKeys: [[20.9, 'chest'], [21.8, 'holdR'], [22.5, 'sip'], [23.1, 'sip'], [23.45, 'holdR']],
      exprKeys: [[20.9, 'tired'], [21.9, 'sad'], [22.6, 'weak'], [23.3, 'sad']],
      lookKeys: [[20.9, 0.1], [21.9, 0.2], [22.6, 0.3], [23.3, 0.05]] }] },

  // ---------------- the time tunnel: eyes open ----------------
  { id: 'p09', t0: 23.55, t1: 25.32, set: 'tunnel', fov: 64, cam: [0.0, 0.05, 3.3], look: [0.0, 0.0, -9.0], camTo: [0.0, 0.0, 1.4], lookTo: [0.0, 0.0, -10.5] },

  // ---------------- ACT II: 2010, four years old ----------------
  { id: 'p10', t0: 25.32, t1: 28.45, set: 'home', fov: 46, cam: [0.25, 1.52, 3.05], look: [-0.1, 1.3, -0.95], camTo: [0.18, 1.5, 2.8], lookTo: [-0.08, 1.3, -0.95], win: 'day', tv: 'off',
    cast: [{ who: 'mother', pos: [-0.22, 0, -0.65], pose: 'cradle', expr: 'warm', look: 0.1,
      poseKeys: [[25.32, 'cradle'], [26.4, 'cradleR'], [27.3, 'cradle'], [28.2, 'cradleR']],
      exprKeys: [[25.32, 'warm'], [26.6, 'smile'], [27.7, 'neutral'], [28.4, 'talkCalm']],
      lookKeys: [[25.32, 0.1], [26.5, 0.35], [27.6, 0.2], [28.3, 0.45]] },
           { who: 'child', pos: [-0.22, 0.35, -0.48], scale: 0.62, layout: 'cradle', pose: 'hang', expr: 'shock', look: -0.2,
      poseKeys: [[25.32, 'hang'], [26.0, 'hold'], [27.2, 'chest'], [28.1, 'hang']],
      exprKeys: [[25.32, 'shock'], [26.0, 'scared'], [26.9, 'uneasy'], [27.8, 'determined'], [28.4, 'talkCalm']],
      lookKeys: [[25.32, -0.2], [26.2, 0.3], [27.4, -0.15], [28.2, 0.3]] }] },
  { id: 'p11', t0: 28.45, t1: 32.1, set: 'home', fov: 44, cam: [0.15, 1.56, 2.5], look: [-0.08, 1.42, -0.65], camTo: [0.1, 1.54, 2.3], lookTo: [-0.08, 1.42, -0.65], cropOk: true, win: 'day', tv: 'off',
    cast: [{ who: 'mother', pos: [-0.25, 0, -0.62], pose: 'cradle', expr: 'smile', look: 0.3,
      poseKeys: [[28.45, 'cradle'], [29.6, 'cradleR'], [31.0, 'cradleR'], [31.8, 'cradle']],
      exprKeys: [[28.45, 'smile'], [29.3, 'neutral'], [30.3, 'doubt'], [31.2, 'wary'], [31.9, 'dismiss']],
      lookKeys: [[28.45, 0.3], [29.4, 0.45], [30.6, 0.3], [31.7, 0.45]] },
           { who: 'child', pos: [-0.24, 0.36, -0.46], scale: 0.62, layout: 'cradle', pose: 'point', expr: 'talkCalm', look: 0.4,
      poseKeys: [[28.45, 'point'], [29.6, 'give'], [30.8, 'open'], [31.6, 'chest']],
      exprKeys: [[28.45, 'talkCalm'], [30.0, 'determined'], [31.0, 'scared'], [31.9, 'uneasy']],
      lookKeys: [[28.45, 0.4], [29.6, 0.35], [30.8, 0.4], [31.8, 0.3]] }] },
  { id: 'p12', t0: 32.1, t1: 35.0, set: 'home', fov: 50, cam: [0.6, 1.45, 2.85], look: [-0.62, 1.22, -1.3], camTo: [0.52, 1.42, 2.6], lookTo: [-0.62, 1.22, -1.3], win: 'day', tv: 'off', sick: true,
    cast: [{ who: 'mother', pos: [-0.5, 0, -1.15], pose: 'table', expr: 'neutral', look: 0.4,
      poseKeys: [[32.1, 'table'], [32.5, 'chest'], [33.0, 'give'], [34.0, 'give'], [34.6, 'table']],
      exprKeys: [[32.1, 'neutral'], [32.8, 'doubt'], [33.5, 'wary'], [34.2, 'dismiss'], [34.8, 'cold']],
      lookKeys: [[32.1, 0.4], [33.0, 0.5], [34.0, 0.45], [34.7, -0.1]] },
           { who: 'sister', pos: [-1.50, 0.47, -1.70], scale: 0.74, layout: 'sit', pose: 'hold', expr: 'weak', look: 0.35,
      poseKeys: [[32.1, 'hold'], [33.4, 'chest']],
      exprKeys: [[32.1, 'weak'], [33.2, 'weak'], [34.2, 'cold']],
      lookKeys: [[32.1, 0.35], [33.3, 0.3]] },
           { who: 'child', pos: [0.03, 0, -0.95], scale: 0.66, pose: 'hold', expr: 'uneasy', look: -0.5,
      poseKeys: [[32.1, 'hold'], [33.2, 'chest'], [34.3, 'hang']],
      exprKeys: [[32.1, 'uneasy'], [33.2, 'scared'], [34.2, 'sad']],
      lookKeys: [[32.1, -0.5], [33.3, -0.65], [34.3, -0.4]] }] },
  { id: 'p13', t0: 35.0, t1: 36.45, set: 'home', fov: 40, cam: [-0.45, 1.55, 1.65], look: [-0.55, 1.42, -1.1], camTo: [-0.48, 1.53, 1.45], lookTo: [-0.55, 1.42, -1.1], cropOk: true, win: 'day', tv: 'off', sick: true,
    cast: [{ who: 'mother', pos: [-0.55, 0, -1.05], pose: 'palm', expr: 'dismiss', look: 0.3,
      poseKeys: [[35.0, 'palm'], [35.6, 'palm'], [36.1, 'table']],
      exprKeys: [[35.0, 'dismiss'], [35.7, 'neutral'], [36.2, 'cold']],
      lookKeys: [[35.0, 0.3], [35.7, 0.2], [36.2, -0.3]] }] },
  { id: 'p14', t0: 36.45, t1: 38.85, set: 'home', fov: 44, cam: [0.25, 1.52, 2.55], look: [-0.15, 1.3, -0.6], camTo: [0.2, 1.5, 2.3], lookTo: [-0.15, 1.3, -0.6], cropOk: true, win: 'day', tv: 'off',
    cast: [{ who: 'mother', pos: [-0.25, 0, -0.62], pose: 'cradle', expr: 'doubt', look: 0.35,
      poseKeys: [[36.45, 'cradle'], [37.2, 'cradleR'], [37.9, 'cradle'], [38.6, 'cradleR']],
      exprKeys: [[36.45, 'doubt'], [37.3, 'dismiss'], [38.1, 'uneasy'], [38.7, 'sad']],
      lookKeys: [[36.45, 0.35], [37.4, 0.3], [38.2, 0.4]] },
           { who: 'child', pos: [-0.24, 0.36, -0.45], scale: 0.62, layout: 'cradle', pose: 'chest', expr: 'cry', look: 0.25,
      poseKeys: [[36.45, 'chest'], [37.3, 'hold'], [38.0, 'chest'], [38.6, 'hold']],
      exprKeys: [[36.45, 'cry'], [37.6, 'cry'], [38.5, 'cry']],
      lookKeys: [[36.45, 0.25], [37.5, 0.35], [38.4, 0.3]] }] },

  // ---------------- the clinic ----------------
  { id: 'p15', t0: 38.85, t1: 42.55, set: 'clinic', fov: 54, cam: [0.1, 1.55, 3.2], look: [0.06, 1.22, -1.55], camTo: [0.07, 1.52, 3.0], lookTo: [0.06, 1.22, -1.55],
    cast: [{ who: 'doctor', pos: [0.66, 0, -1.85], pose: 'table', expr: 'neutral', look: 0.4,
      poseKeys: [[38.85, 'table'], [39.3, 'point'], [40.1, 'hold'], [40.9, 'open'], [41.6, 'point'], [42.2, 'chest']],
      exprKeys: [[38.85, 'neutral'], [39.5, 'talkCalm'], [40.4, 'determined'], [41.2, 'sad'], [42.0, 'uneasy']],
      lookKeys: [[38.85, 0.4], [39.6, 0.3], [41.0, 0.5], [42.0, 0.25]] },
           { who: 'mother', pos: [-0.42, 0, -0.95], pose: 'cradle', expr: 'uneasy', look: 0.55,
      poseKeys: [[38.85, 'cradle'], [40.0, 'cradleR'], [41.2, 'cradle']],
      exprKeys: [[38.85, 'uneasy'], [40.2, 'scared'], [41.5, 'sad']],
      lookKeys: [[38.85, 0.55], [40.3, 0.5], [41.6, 0.4]] },
           { who: 'child', pos: [-0.41, 0.36, -0.79], scale: 0.62, layout: 'cradle', pose: 'hold', expr: 'uneasy', look: 0.45,
      poseKeys: [[38.85, 'hold'], [40.2, 'chest']],
      exprKeys: [[38.85, 'uneasy'], [40.2, 'determined'], [41.6, 'cry']],
      lookKeys: [[38.85, 0.45], [40.3, 0.55]] }] },

  // ---------------- grandpa and the cigarettes ----------------
  { id: 'p16', t0: 42.55, t1: 45.05, set: 'home', fov: 48, cam: [0.6, 1.5, 2.95], look: [0.82, 1.18, -1.35], camTo: [0.56, 1.48, 2.68], lookTo: [0.82, 1.18, -1.35], win: 'day', tv: 'off',
    cast: [{ who: 'grandpa', pos: SEAT_G, scale: SEAT_SCALE, layout: 'sit', pose: 'hang', expr: 'neutral', look: -0.35,
      poseKeys: [[42.55, 'hang'], [43.3, 'table'], [44.0, 'shrug'], [44.6, 'open']],
      exprKeys: [[42.55, 'neutral'], [43.4, 'doubt'], [44.0, 'grin'], [44.7, 'laugh']],
      lookKeys: [[42.55, -0.35], [43.5, -0.2], [44.5, -0.45]] },
           { who: 'child', pos: [0.3, 0, -0.95], scale: 0.68, pose: 'chest', expr: 'determined', look: 0.55,
      poseKeys: [[42.55, 'chest'], [43.3, 'point'], [44.1, 'point'], [44.8, 'chest']],
      exprKeys: [[42.55, 'determined'], [43.5, 'talkCalm'], [44.4, 'scared'], [44.9, 'uneasy']],
      lookKeys: [[42.55, 0.55], [43.5, 0.6], [44.6, 0.55]] }] },
  { id: 'p17', t0: 45.05, t1: 47.55, set: 'home', fov: 48, cam: [0.52, 1.48, 2.72], look: [0.83, 1.18, -1.3], camTo: [0.48, 1.46, 2.52], lookTo: [0.83, 1.18, -1.3], cropOk: true, win: 'day', tv: 'off',
    cast: [{ who: 'grandpa', pos: SEAT_G, scale: SEAT_SCALE, layout: 'sit', pose: 'shrug', expr: 'grin', look: -0.3, propSide: 'R',
      poseKeys: [[45.05, 'shrug'], [45.6, 'open'], [46.2, 'hold'], [46.9, 'open'], [47.4, 'hold']],
      exprKeys: [[45.05, 'grin'], [45.8, 'laugh'], [46.6, 'grin'], [47.3, 'laugh']],
      lookKeys: [[45.05, -0.3], [46.2, 0.05], [47.2, -0.4]],
      propKeys: [[45.05, null], [45.97, 'cigarette']] },
           { who: 'child', pos: [0.32, 0, -0.95], scale: 0.68, pose: 'hold', expr: 'uneasy', look: 0.5,
      poseKeys: [[45.05, 'hold'], [45.9, 'open'], [46.5, 'point'], [47.2, 'give']],
      exprKeys: [[45.05, 'uneasy'], [45.9, 'scared'], [46.7, 'determined'], [47.4, 'scared']],
      lookKeys: [[45.05, 0.5], [45.9, 0.55], [46.7, 0.6], [47.4, 0.5]] }] },
  { id: 'p18', t0: 47.55, t1: 49.1, set: 'home', fov: 50, cam: [0.42, 1.32, 2.55], look: [0.76, 1.08, -1.1], camTo: [0.42, 1.3, 2.42], lookTo: [0.76, 1.08, -1.1], cropOk: true, win: 'day', tv: 'off',
    cast: [{ who: 'child', pos: [0.3, 0, -0.95], scale: 0.68, pose: 'point', expr: 'scared', look: -0.35, propSide: 'R',
      poseKeys: [[47.55, 'point'], [47.9, 'holdR'], [48.3, 'pocket'], [48.8, 'pocket']],
      exprKeys: [[47.55, 'scared'], [48.2, 'determined'], [48.7, 'smile']],
      lookKeys: [[47.55, -0.35], [48.2, 0.1], [48.8, -0.3]],
      propKeys: [[47.55, 'pack'], [48.28, null]] },
           { who: 'grandpa', pos: SEAT_G, scale: SEAT_SCALE, layout: 'sit', pose: 'open', expr: 'shock', look: -0.45,
      poseKeys: [[47.55, 'open'], [48.2, 'shrug'], [48.7, 'chest']],
      exprKeys: [[47.55, 'shock'], [48.2, 'doubt'], [48.8, 'laugh']],
      lookKeys: [[47.55, -0.45], [48.3, -0.4]] }] },
  { id: 'p19', t0: 49.1, t1: 53.0, set: 'home', fov: 56, cam: [0.0, 1.55, 3.75], look: [0.0, 1.2, -1.6], camTo: [0.0, 1.52, 3.6], lookTo: [0.0, 1.2, -1.6], win: 'amb', tv: 'off',
    cast: [{ who: 'mother', pos: [-0.82, 0, -1.35], pose: 'cradle', expr: 'wary', look: 0.4,
      poseKeys: [[49.1, 'cradle'], [50.4, 'cradleR'], [51.4, 'cradle']],
      exprKeys: [[49.1, 'wary'], [50.2, 'scared'], [51.2, 'smile']],
      lookKeys: [[49.1, 0.4], [50.4, 0.55], [51.5, 0.5]] },
           { who: 'child', pos: [-0.81, 0.36, -1.19], scale: 0.62, layout: 'cradle', pose: 'hold', expr: 'uneasy', look: 0.45,
      poseKeys: [[49.1, 'hold'], [51.2, 'chest']],
      exprKeys: [[49.1, 'uneasy'], [50.3, 'scared'], [51.4, 'smile']],
      lookKeys: [[49.1, 0.45], [50.4, 0.55], [51.5, 0.5]] },
           { who: 'medic', pos: [0.2, 0, -1.5], pose: 'give', expr: 'neutral', look: 0.45,
      poseKeys: [[49.1, 'give'], [50.2, 'hold'], [51.2, 'give']],
      exprKeys: [[49.1, 'neutral'], [50.0, 'smile'], [51.2, 'warm']],
      lookKeys: [[49.1, 0.45], [50.3, 0.5]] },
           { who: 'grandpa', pos: [0.95, 0, -1.42], pose: 'hang', expr: 'weak', look: -0.45, lean: 0.05,
      poseKeys: [[49.1, 'hang'], [50.0, 'lean'], [50.6, 'chest'], [51.4, 'hold']],
      exprKeys: [[49.1, 'weak'], [50.3, 'scared'], [51.0, 'smile'], [51.8, 'warm']],
      lookKeys: [[49.1, -0.45], [50.5, -0.3], [51.6, -0.1]] }] },

  // ---------------- he pretended to be a child, waited for the moment ----------------
  { id: 'p20', t0: 53.0, t1: 54.95, set: 'home', fov: 44, cam: [0.35, 1.38, 2.3], look: [0.1, 1.1, -1.2], camTo: [0.3, 1.36, 2.05], lookTo: [0.1, 1.1, -1.2], cropOk: true, win: 'day', tv: 'off',
    cast: [{ who: 'child', pos: [0.1, 0, -1.15], scale: 0.68, pose: 'table', expr: 'think', look: 0.1,
      poseKeys: [[53.0, 'table'], [53.7, 'chest'], [54.5, 'pocket']],
      exprKeys: [[53.0, 'think'], [53.8, 'sad'], [54.5, 'determined']],
      lookKeys: [[53.0, 0.1], [53.6, -0.3], [54.4, 0.15]] }] },
  { id: 'p21', t0: 54.95, t1: 56.85, set: 'home', fov: 46, cam: [0.2, 1.42, 2.5], look: [-0.12, 1.2, -1.15], camTo: [0.15, 1.4, 2.25], lookTo: [-0.12, 1.2, -1.15], cropOk: true, win: 'day', tv: 'off',
    cast: [{ who: 'mother', pos: [-0.32, 0, -1.05], pose: 'table', expr: 'dismiss', look: 0.35,
      poseKeys: [[54.95, 'table'], [55.3, 'palm'], [55.9, 'palm'], [56.4, 'table']],
      exprKeys: [[54.95, 'dismiss'], [55.8, 'neutral'], [56.4, 'cold']],
      lookKeys: [[54.95, 0.35], [55.6, 0.3], [56.3, 0.15]] },
           { who: 'child', pos: [0.32, 0, -1.0], scale: 0.68, pose: 'point', expr: 'determined', look: -0.45,
      poseKeys: [[54.95, 'point'], [55.4, 'open'], [56.0, 'chest'], [56.5, 'hang']],
      exprKeys: [[54.95, 'determined'], [55.5, 'sad'], [56.1, 'cry'], [56.6, 'sad']],
      lookKeys: [[54.95, -0.45], [55.5, -0.4], [56.2, -0.3]] }] },
  { id: 'p22', t0: 56.85, t1: 59.75, set: 'home', fov: 52, cam: [0.06, 1.5, 3.4], look: [-0.1, 1.15, -1.15], camTo: [0.04, 1.48, 3.25], lookTo: [-0.1, 1.15, -1.15], win: 'day', tv: 'off',
    cast: [{ who: 'mother', pos: [-0.78, 0, -1.35], pose: 'hold', expr: 'warm', look: 0.2,
      poseKeys: [[56.85, 'hold'], [57.8, 'open'], [58.7, 'hold']],
      exprKeys: [[56.85, 'warm'], [57.6, 'smile'], [58.8, 'warm']],
      lookKeys: [[56.85, 0.2], [57.8, 0.35], [58.8, 0.3]] },
           { who: 'sister', pos: [-0.15, 0, -1.2], scale: 0.78, pose: 'up', expr: 'smile', look: -0.2, prop: 'balloon', propSide: 'L',
      poseKeys: [[56.85, 'up'], [57.6, 'hold'], [58.4, 'up'], [59.2, 'give']],
      exprKeys: [[56.85, 'smile'], [57.7, 'laugh'], [58.8, 'smile']],
      lookKeys: [[56.85, -0.2], [57.7, -0.35], [58.8, -0.25]] },
           { who: 'child', pos: [0.58, 0, -0.95], scale: 0.68, pose: 'give', expr: 'smile', look: -0.35,
      poseKeys: [[56.85, 'give'], [57.7, 'open'], [58.5, 'chest'], [59.2, 'hold']],
      exprKeys: [[56.85, 'smile'], [57.6, 'grin'], [58.4, 'smirk'], [59.2, 'determined']],
      lookKeys: [[56.85, -0.35], [57.8, -0.25], [58.6, 0.25], [59.3, -0.2]] }] },
  { id: 'p24x', t0: 0, t1: 0, skip: true }, // placeholder (removed below)
  // p23: night match. Camera crosses to the left side of the room (near the window / as if from the
  // sofa corner) so the TV screen behind the armchair is clearly in frame next to grandpa and the boy.
  // p23: night match. Wide view from the front-left corner of the flat (near the window side, as if
  // sitting on the sofa): the TV on its stand is clearly visible on the wall, grandpa sits in the
  // armchair to its right looking at the screen, the boy stands in the left foreground.
  { id: 'p23', t0: 59.75, t1: 63.35, set: 'homeNight', fov: 54, cam: [-2.30, 1.50, 2.30], look: [0.55, 1.00, -1.90], camTo: [-2.22, 1.50, 2.14], lookTo: [0.55, 1.00, -1.90], win: 'night', tv: 'match',
    cast: [{ who: 'grandpa', pos: SEAT_G, scale: SEAT_SCALE, layout: 'sit', pose: 'hold', expr: 'neutral', look: -0.45,
      poseKeys: [[59.75, 'hold'], [60.7, 'open'], [61.4, 'chest'], [62.2, 'up'], [62.9, 'open']],
      exprKeys: [[59.75, 'neutral'], [60.5, 'grin'], [61.6, 'shock'], [62.3, 'laugh'], [63.0, 'grin']],
      lookKeys: [[59.75, -0.45], [60.8, -0.5], [61.8, -0.45], [62.8, -0.5]] },
           { who: 'child', pos: [-0.88, 0, -1.10], scale: 0.72, pose: 'chest', expr: 'determined', look: 0.45,
      poseKeys: [[59.75, 'chest'], [60.4, 'point'], [61.2, 'point'], [62.0, 'up'], [62.8, 'chest']],
      exprKeys: [[59.75, 'determined'], [60.6, 'smirk'], [61.5, 'proud'], [62.4, 'grin'], [63.0, 'smile']],
      lookKeys: [[59.75, 0.45], [60.5, 0.55], [62.0, 0.5]] }] },
  { id: 'p24', t0: 63.35, t1: 66.4, set: 'home', fov: 47, cam: [0.2, 1.5, 2.9], look: [-0.02, 1.28, -1.15], camTo: [0.15, 1.48, 2.68], lookTo: [-0.02, 1.28, -1.15], win: 'day', tv: 'off',
    cast: [{ who: 'mother', pos: [-0.32, 0, -1.1], pose: 'table', expr: 'neutral', look: 0.35,
      poseKeys: [[63.35, 'table'], [64.5, 'table'], [64.9, 'palm'], [65.5, 'palm'], [66.0, 'table']],
      exprKeys: [[63.35, 'neutral'], [64.3, 'doubt'], [64.9, 'dismiss'], [65.8, 'neutral'], [66.2, 'cold']],
      lookKeys: [[63.35, 0.35], [64.4, 0.4], [65.0, 0.35], [66.0, 0.1]] },
           { who: 'child', pos: [0.35, 0, -1.05], scale: 0.68, pose: 'point', expr: 'determined', look: -0.45,
      poseKeys: [[63.35, 'point'], [64.0, 'open'], [64.8, 'give'], [65.5, 'chest'], [66.1, 'hang']],
      exprKeys: [[63.35, 'determined'], [64.2, 'talkCalm'], [64.9, 'shock'], [65.6, 'cry'], [66.2, 'sad']],
      lookKeys: [[63.35, -0.45], [64.4, -0.45], [65.2, -0.4], [66.1, -0.2]] }] },
  { id: 'p25', t0: 66.4, t1: 69.9, set: 'home', fov: 48, cam: [-0.15, 1.48, 3.3], look: [-0.38, 1.15, -1.2], camTo: [-0.17, 1.46, 3.16], lookTo: [-0.38, 1.15, -1.2], win: 'day', tv: 'off', sick: true,
    cast: [{ who: 'sister', pos: [-1.50, 0.47, -1.70], scale: 0.74, layout: 'sit', pose: 'hold', expr: 'weak', look: 0.45,
      poseKeys: [[66.4, 'hold'], [67.2, 'give'], [68.0, 'hold'], [68.8, 'chest']],
      exprKeys: [[66.4, 'weak'], [67.3, 'smile'], [68.2, 'warm'], [69.2, 'smile']],
      lookKeys: [[66.4, 0.45], [67.3, 0.5], [68.6, 0.45]] },
           { who: 'child', pos: [-0.05, 0, -1.15], scale: 0.68, pose: 'hold', expr: 'neutral', look: -0.5, propSide: 'R',
      poseKeys: [[66.4, 'hold'], [67.0, 'give'], [67.9, 'give'], [68.6, 'chest'], [69.4, 'hold']],
      exprKeys: [[66.4, 'neutral'], [67.1, 'warm'], [68.0, 'smile'], [69.0, 'proud']],
      lookKeys: [[66.4, -0.5], [67.2, -0.55], [68.4, -0.45]],
      propKeys: [[66.4, 'glass']] },
           { who: 'mother', pos: [0.36, 0, -1.55], pose: 'chest', expr: 'warm', look: -0.4,
      poseKeys: [[66.4, 'chest'], [67.6, 'hold']],
      exprKeys: [[66.4, 'warm'], [67.5, 'smile'], [68.8, 'warm']],
      lookKeys: [[66.4, -0.4], [67.6, -0.45]] }] },

  // ---------------- ACT III: the changed future (wedding) ----------------
  { id: 'p26', t0: 69.9, t1: 71.35, set: 'wedding', fov: 52, cam: [0.0, 1.52, 4.35], look: [0.0, 1.22, -0.7], camTo: [-0.03, 1.5, 4.2], lookTo: [0.0, 1.22, -0.7],
    cast: [{ who: 'bride', pos: [-0.42, 0, -0.35], pose: 'hold', expr: 'smile', look: 0.35,
      poseKeys: [[69.9, 'hold'], [70.4, 'give'], [70.9, 'chest']],
      exprKeys: [[69.9, 'smile'], [70.5, 'warm'], [71.0, 'laugh']],
      lookKeys: [[69.9, 0.35], [70.5, 0.2], [71.0, 0.35]] },
           { who: 'groom', pos: [0.38, 0, -0.3], pose: 'hold', expr: 'warm', look: -0.35,
      poseKeys: [[69.9, 'hold'], [70.5, 'chest'], [71.0, 'give']],
      exprKeys: [[69.9, 'warm'], [70.5, 'smile'], [71.0, 'laugh']],
      lookKeys: [[69.9, -0.35], [70.6, -0.3], [71.0, -0.35]] },
           { who: 'mother', pos: [-0.8, 0, -0.95], scale: 0.96, pose: 'chest', expr: 'cry', look: 0.25,
      poseKeys: [[69.9, 'chest'], [70.7, 'hold']],
      exprKeys: [[69.9, 'cry'], [70.5, 'warm'], [71.0, 'smile']],
      lookKeys: [[69.9, 0.25], [70.6, 0.3]] },
           { who: 'adult', pos: [0.8, 0, -0.9], scale: 0.98, pose: 'chest', expr: 'warm', look: -0.2,
      poseKeys: [[69.9, 'chest'], [70.6, 'hold']],
      exprKeys: [[69.9, 'warm'], [70.6, 'proud'], [71.1, 'smile']],
      lookKeys: [[69.9, -0.2], [70.6, -0.25]] }] },
  { id: 'p27', t0: 71.35, t1: 73.3, set: 'wedding', fov: 52, cam: [0.02, 1.5, 3.75], look: [0.0, 1.22, -0.3], camTo: [0.0, 1.48, 3.62], lookTo: [0.0, 1.22, -0.3],
    cast: [{ who: 'bride', pos: [-0.45, 0, -0.1], pose: 'hold', expr: 'smile', look: -0.35,
      poseKeys: [[71.35, 'hold'], [71.9, 'give'], [72.6, 'chest']],
      exprKeys: [[71.35, 'smile'], [72.0, 'warm'], [72.7, 'laugh']],
      lookKeys: [[71.35, -0.35], [72.2, -0.4], [72.9, -0.3]] },
           { who: 'grandpa', pos: [0.25, 0, -0.05], scale: 0.96, pose: 'hold', expr: 'smile', look: 0.35,
      poseKeys: [[71.35, 'hold'], [71.8, 'open'], [72.2, 'chest'], [72.8, 'give']],
      exprKeys: [[71.35, 'smile'], [71.9, 'laugh'], [72.5, 'warm'], [73.0, 'smile']],
      lookKeys: [[71.35, 0.35], [72.1, 0.4], [72.8, 0.3]] },
           { who: 'adult', pos: [0.56, 0, -0.45], scale: 0.93, pose: 'chest', expr: 'proud', look: -0.25,
      poseKeys: [[71.35, 'chest'], [72.0, 'hold'], [72.7, 'chest']],
      exprKeys: [[71.35, 'proud'], [72.1, 'warm'], [72.8, 'smile']],
      lookKeys: [[71.35, -0.25], [72.2, -0.3]] }] },
  { id: 'p28', t0: 73.3, t1: 75.25, set: 'wedding', fov: 50, cam: [0, 1.4, 3], look: [0, 1.2, 0], photo: true },
  { id: 'p29', t0: 75.25, t1: TOTAL_SEC, set: 'wedding', fov: 46, cam: [0.78, 1.46, 4.85], look: [0.64, 0.98, 0.4], camTo: [0.74, 1.44, 4.6], lookTo: [0.64, 0.98, 0.4],
    cast: [{ who: 'adult', pos: [0.2, 0, 0.45], pose: 'hold', expr: 'warm', look: 0.2,
      poseKeys: [[75.25, 'hold'], [76.2, 'chest'], [77.3, 'hold'], [78.4, 'chest']],
      exprKeys: [[75.25, 'warm'], [76.5, 'proud'], [77.8, 'warm'], [78.8, 'smile']],
      lookKeys: [[75.25, 0.2], [76.2, 0.45], [77.0, 0.5], [78.2, 0.25], [79.0, 0.2]] },
           { who: 'bride', pos: [0.66, 0, 0.28], pose: 'hold', expr: 'smile', look: 0.1,
      poseKeys: [[75.25, 'hold'], [76.4, 'give'], [77.6, 'hold'], [78.6, 'chest']],
      exprKeys: [[75.25, 'smile'], [76.6, 'warm'], [77.8, 'laugh'], [78.8, 'smile']],
      lookKeys: [[75.25, 0.1], [76.4, 0.3], [77.2, 0.4], [78.4, 0.15]] },
           { who: 'grandpa', pos: [1.12, 0, 0.5], scale: 0.95, pose: 'chest', expr: 'warm', look: 0.15,
      poseKeys: [[75.25, 'chest'], [76.4, 'open'], [77.5, 'chest'], [78.6, 'open']],
      exprKeys: [[75.25, 'warm'], [76.5, 'laugh'], [77.8, 'smile'], [78.9, 'laugh']],
      lookKeys: [[75.25, 0.1], [76.4, 0.35], [77.4, 0.4], [78.6, 0.15]] }] },
].filter(s => !s.skip);

// rules: home-family sets use the home group with night presets; lift children held in arms
const twice = (s) => s;

export const SHOTS = raw.map((s, i) => ({ ...s, idx: i, s: F(s.t0), e: i === raw.length - 1 ? TOTAL : F(s.t1) }));
// contiguous coverage check
for (let i = 1; i < SHOTS.length; i++) if (SHOTS[i].s !== SHOTS[i - 1].e) { console.warn('SHOT GAP', SHOTS[i - 1].id, SHOTS[i].id, SHOTS[i - 1].e, SHOTS[i].s); SHOTS[i].s = SHOTS[i - 1].e; }
SHOTS[SHOTS.length - 1].e = TOTAL;

// Voiced lines: [first word index, last word index, who speaks].
// ONLY real on-screen quoted lines move the lips. Narration is off-screen voice-over: no character
// opens the mouth on narrator words. During 2010 the quotes are mother / child / doctor lines;
// «Глоток.» is the narrator's word while he drinks, so his mouth is busy with the bottle, not speech.
export const TALK_LINES = [
  [9, 10, 'mother'],    // flash memory: «Не выдумывай» (p03)
  [52, 57, 'child'],    // «У сестры будет болезнь, покажи врачу» (p11)
  [63, 64, 'mother'],   // «Не выдумывай» (p13)
  [71, 76, 'doctor'],   // «Ещё день-два — и поздно» (p15)
  [79, 81, 'child'],    // «У тебя сердце» (p16)
  [113, 115, 'child'],  // «Сказал раз» (p24; «получил» is the narrator's word)
  [117, 118, 'mother'], // «не выдумывай» (p24)
];
