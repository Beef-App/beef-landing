/* BEEF · efectos de lanzamiento de la demo. Archivo generado: no editar a mano. © BEEF, todos los derechos reservados. */
const M = {};
M['core/settings-cache.js'] = { isReduceMotionEnabled: () => false };
M['data/throwables.js'] = (() => { const D = [{"id":"tomato","emoji":"🍅","flags":[],"projectilePreset":"dart","impactPreset":"splat_red","impactTier":1,"soundPreset":"wet_light","isFinalBEEFThrowable":false,"cost":1,"_filter":""},{"id":"egg","emoji":"🥚","flags":[],"projectilePreset":"lob","impactPreset":"shell","impactTier":2,"soundPreset":"crack_light","isFinalBEEFThrowable":false,"cost":10,"_filter":""},{"id":"water_balloon","emoji":"🎈","flags":[],"projectilePreset":"lob","impactPreset":"splat_blue","impactTier":2,"soundPreset":"splash_light","isFinalBEEFThrowable":false,"cost":3,"_filter":""},{"id":"turkey_leg","emoji":"🍗","flags":[],"projectilePreset":"boomerang","impactPreset":"splat_orange","impactTier":3,"soundPreset":"wet_solid","isFinalBEEFThrowable":false,"cost":160,"_filter":""},{"id":"fish","emoji":"🐟","flags":[],"projectilePreset":"high_arc","impactPreset":"scales","impactTier":3,"soundPreset":"slap_solid","isFinalBEEFThrowable":false,"cost":100,"_filter":""},{"id":"trash","emoji":"🗑️","flags":[],"projectilePreset":"tumble","impactPreset":"debris","impactTier":4,"soundPreset":"clatter_heavy","isFinalBEEFThrowable":false,"cost":1000,"_filter":""},{"id":"ultimate","emoji":"💩","flags":["giant","shake"],"projectilePreset":"heavy","impactPreset":"ultimate","impactTier":5,"soundPreset":"thud_legend","isFinalBEEFThrowable":false,"cost":10000,"_filter":""},{"id":"beef_meat","emoji":"🥩","flags":["desc","giant","shake","burst"],"projectilePreset":"giant","impactPreset":"beef_meat","impactTier":7,"soundPreset":"beefFinal","isFinalBEEFThrowable":true,"cost":50000,"_filter":""}]; return { DEFS: D, getThrowable: (id) => D.find((d) => d.id === id) || null, emojiFilter: (d) => (d && d._filter) || '' }; })();
M['data/throwable-presets.js'] = (() => {
const PROJECTILES = Object.freeze({
  dart:      { mode: 'arc',       dur: 0.40, lift: 70,  spin: 14, size: 34 },
  lob:       { mode: 'arc',       dur: 0.62, lift: 190, spin: 5,  size: 36 },
  high_arc:  { mode: 'arc',       dur: 0.58, lift: 230, spin: 26, size: 40 },
  tumble:    { mode: 'arc',       dur: 0.66, lift: 150, spin: 30, size: 42 },
  heavy:     { mode: 'arc',       dur: 0.80, lift: 120, spin: 3,  size: 56 },
  drop:      { mode: 'drop',      dur: 0.55, lift: 0,   spin: 6,  size: 46 },
  roll:      { mode: 'roll',      dur: 0.70, lift: 0,   spin: 20, size: 40 },
  bounce:    { mode: 'bounce',    dur: 0.75, lift: 110, spin: 10, size: 38 },
  boomerang: { mode: 'boomerang', dur: 0.85, lift: 90,  spin: 36, size: 38 },
  rain:      { mode: 'rain',      dur: 0.70, lift: 0,   spin: 8,  size: 26, count: 9 },
  swarm:     { mode: 'swarm',     dur: 0.60, lift: 0,   spin: 12, size: 24, count: 10 },
  portal:    { mode: 'portal',    dur: 0.55, lift: 0,   spin: 4,  size: 52 },
  glitch:    { mode: 'glitch',    dur: 0.60, lift: 0,   spin: 0,  size: 40 },
  rocket:    { mode: 'rocket',    dur: 0.34, lift: 20,  spin: 0,  size: 36 },
  giant:     { mode: 'arc',       dur: 0.80, lift: 160, spin: 4,  size: 74 },
  fastball:  { mode: 'arc',       dur: 0.30, lift: 30,  spin: 18, size: 32 },
  spiral:    { mode: 'spiral',    dur: 0.75, lift: 120, spin: 10, size: 40, amp: 34 },
  slam:      { mode: 'slam',      dur: 0.62, lift: 0,   spin: 2,  size: 58 },
  meteor:    { mode: 'meteor',    dur: 0.55, lift: 0,   spin: 0,  size: 50 },
  zigzag:    { mode: 'zigzag',    dur: 0.70, lift: 60,  spin: 8,  size: 36, amp: 40 },
  cluster:   { mode: 'cluster',   dur: 0.62, lift: 170, spin: 12, size: 44, count: 5 },
  wave:      { mode: 'wave',      dur: 0.80, lift: 0,   spin: 0,  size: 64 },
  float:     { mode: 'float',     dur: 1.00, lift: 40,  spin: 0,  size: 44, amp: 16 },
  orbit:     { mode: 'orbit',     dur: 0.90, lift: 0,   spin: 6,  size: 42 },
});
const IMPACTS = Object.freeze({
  splat_red:    { kind: 'splat',   palette: ['#e62020', '#b81212', '#ff4444', '#ff8888'], count: 18, grav: 180, speed: 140, decal: 'rgba(235, 40, 40, ' },
  splat_yellow: { kind: 'splat',   palette: ['#ffcc00', '#ffee66', '#fff6c8'],            count: 18, grav: 200, speed: 120, decal: 'rgba(245, 195, 35, ' },
  splat_green:  { kind: 'splat',   palette: ['#5fae3a', '#8bd04f', '#3d7d27'],            count: 18, grav: 170, speed: 130, decal: 'rgba(95, 174, 58, ' },
  splat_brown:  { kind: 'splat',   palette: ['#6b4423', '#8a5a2b', '#4a2f17'],            count: 18, grav: 190, speed: 120, decal: 'rgba(110, 70, 35, ' },
  splat_white:  { kind: 'splat',   palette: ['#ffffff', '#f4efe4', '#e9e2d0'],            count: 22, grav: 150, speed: 130, decal: 'rgba(250, 248, 240, ' },
  splat_orange: { kind: 'splat',   palette: ['#ff8a1f', '#ffb347', '#e05a00'],            count: 18, grav: 180, speed: 130, decal: 'rgba(255, 138, 31, ' },
  splat_purple: { kind: 'splat',   palette: ['#8e44ad', '#b370d6', '#5b2a7a'],            count: 18, grav: 180, speed: 130, decal: 'rgba(142, 68, 173, ' },
  splat_pink:   { kind: 'splat',   palette: ['#ff6fa8', '#ffa3c8', '#ffffff'],            count: 18, grav: 170, speed: 120, decal: 'rgba(255, 111, 168, ' },
  splat_blue:   { kind: 'splat',   palette: ['#3aa0ff', '#8cc9ff', '#ffffff'],            count: 20, grav: 160, speed: 150, decal: 'rgba(58, 160, 255, ', ring: '#8cc9ff' },
  slime:        { kind: 'splat',   palette: ['#7bd62b', '#a8f04a', '#4a9a14'],            count: 22, grav: 90,  speed: 90,  decal: 'rgba(123, 214, 43, ', stickMs: 3200 },
  paint:        { kind: 'splat',   palette: ['#ff3b5c', '#ffd24a', '#3aa0ff', '#3ddc97', '#b026ff'], count: 26, grav: 170, speed: 150, decal: 'rgba(255, 59, 92, ' },
  foam:         { kind: 'puff',    palette: ['#ffffff', '#eaf6ff', '#d6ecff'],            count: 20, grav: 40,  speed: 90,  decal: 'rgba(255, 255, 255, ' },
  shards_glass: { kind: 'shard',   palette: ['#cfe9ff', '#ffffff', '#9fd0ff'],            count: 16, grav: 380, speed: 170, decal: null },
  shards_wood:  { kind: 'shard',   palette: ['#c28a4a', '#9b6a2f', '#e0b070'],            count: 14, grav: 360, speed: 150, decal: null },
  debris:       { kind: 'debris',  palette: ['#6b6f73', '#8a8f94'], glyphs: ['🗑️', '🍌', '🥫', '📰', '🦴'], count: 9, grav: 340, speed: 190, decal: 'rgba(120, 125, 130, ' },
  scales:       { kind: 'shard',   palette: ['#cfe3ea', '#9fd36b', '#ffffff', '#6fa3b8'], count: 18, grav: 150, speed: 170, decal: 'rgba(110, 160, 60, ', ring: '#9fd36b' },
  feathers:     { kind: 'puff',    palette: ['#ffffff', '#f3ead6', '#e0e0e0'],            count: 16, grav: 30,  speed: 80,  decal: null },
  confetti:     { kind: 'confetti', palette: ['#00e5ff', '#ff0055', '#ffcc00', '#00ff88', '#b026ff', '#ffffff'], count: 28, grav: 140, speed: 180, decal: null },
  sparks:       { kind: 'spark',   palette: ['#ffee88', '#ffffff', '#ffb02e'],            count: 18, grav: 220, speed: 220, decal: null, ring: '#ffee88' },
  smoke:        { kind: 'puff',    palette: ['#cfcfcf', '#9a9a9a', '#e6e6e6'],            count: 16, grav: -20, speed: 70,  decal: null },
  fire:         { kind: 'spark',   palette: ['#ff6600', '#ffcc00', '#ffffff'],            count: 26, grav: 20,  speed: 200, decal: 'rgba(255, 95, 20, ', ring: '#ff6600' },
  ice:          { kind: 'shard',   palette: ['#aeeeff', '#ffffff', '#7fd6ff'],            count: 18, grav: 120, speed: 160, decal: 'rgba(90, 220, 255, ' },
  pixels:       { kind: 'pixel',   palette: ['#00e5ff', '#ff00aa', '#7cff4a', '#ffffff'], count: 22, grav: 0,   speed: 200, decal: null },
  plasma:       { kind: 'spark',   palette: ['#7a5cff', '#00e5ff', '#ffffff'],            count: 22, grav: 0,   speed: 160, decal: 'rgba(122, 92, 255, ', ring: '#7a5cff' },
  shock:        { kind: 'spark',   palette: ['#ffffff', '#ffe28a'],                       count: 10, grav: 100, speed: 170, decal: null, ring: '#ffffff' },
  crumbs:       { kind: 'shard',   palette: ['#d9a35c', '#b9843f', '#f0c987'],            count: 14, grav: 300, speed: 140, decal: null },
  shell:        { kind: 'splat',   palette: ['#ffcc00', '#ffee66', '#fff6c8'],            count: 18, grav: 200, speed: 120, decal: 'rgba(245, 195, 35, ', shards: { color: '#f3ead6', n: 8 } },
  ultimate:     { kind: 'splat',   palette: ['#7a4a1a', '#a8742e', '#ffcc33', '#ffffff'], count: 38, grav: 150, speed: 240, decal: 'rgba(150, 95, 30, ', ring: '#ffcc33' },
  beef_meat:    { kind: 'splat',   palette: ['#b3122b', '#e0344e', '#f6e7d0', '#7a0d1d'], count: 60, grav: 160, speed: 260, decal: 'rgba(179, 18, 43, ', ring: '#ffd24a' },
  goo_drip:     { kind: 'splat',   palette: ['#9be34a', '#c6ff7a', '#5c9e1c', '#e8ffd0'], count: 20, grav: 70,  speed: 80,  decal: 'rgba(150, 225, 70, ', stickMs: 4200 },
  ink:          { kind: 'splat',   palette: ['#2a1640', '#4b2a78', '#120a1c', '#8a5ad0'], count: 22, grav: 160, speed: 150, decal: 'rgba(40, 20, 64, ' },
  glass_burst:  { kind: 'shard',   palette: ['#e8f6ff', '#ffffff', '#b8e0ff', '#7fc4ff'], count: 22, grav: 340, speed: 220, decal: null, ring: '#e8f6ff' },
  frost:        { kind: 'shard',   palette: ['#d8f6ff', '#ffffff', '#8fe0ff'],            count: 20, grav: 90,  speed: 150, decal: 'rgba(170, 235, 255, ', ring: '#bff0ff' },
  embers:       { kind: 'ember',   palette: ['#ff7a1a', '#ffd04a', '#ff3a0a', '#fff2b0'], count: 22, grav: -60, speed: 150, decal: 'rgba(40, 20, 10, ', ring: '#ff7a1a' },
  explosion:    { kind: 'ember',   palette: ['#ffb02e', '#ff5a1a', '#ffe08a', '#ffffff'], count: 30, grav: -20, speed: 260, decal: 'rgba(30, 18, 12, ', ring: '#ff8a2a' },
  electric:     { kind: 'bolt',    palette: ['#bff4ff', '#ffffff', '#6fd6ff', '#fff27a'], count: 14, grav: 0,   speed: 240, decal: null, ring: '#9fe8ff' },
  coins:        { kind: 'coin',    palette: ['#ffd24a', '#ffb800', '#fff1a8', '#c98a00'], count: 18, grav: 420, speed: 230, decal: null, ring: '#ffd24a' },
  bubbles:      { kind: 'bubble',  palette: ['#c8ecff', '#ffffff', '#9ed8ff'],            count: 18, grav: -50, speed: 90,  decal: 'rgba(200, 236, 255, ' },
  dust:         { kind: 'puff',    palette: ['#a08060', '#7a6248', '#c8ac88'],            count: 18, grav: -10, speed: 110, decal: null },
  stink:        { kind: 'puff',    palette: ['#9ab83a', '#6f8a26', '#c8d870'],            count: 16, grav: -40, speed: 60,  decal: 'rgba(120, 150, 40, ' },
  void:         { kind: 'implode', palette: ['#7a3aff', '#1a0a2e', '#00e5ff', '#ffffff'], count: 26, grav: 0,   speed: 180, decal: 'rgba(30, 10, 60, ', ring: '#7a3aff' },
  glitter:      { kind: 'star',    palette: ['#ffd24a', '#ff8ad8', '#ffffff', '#9ae8ff'], count: 24, grav: 60,  speed: 170, decal: null, ring: '#ffd24a' },
});
const SPECTACLE_TO_TIER = Object.freeze([null, 1, 2, 2, 3, 3, 4, 5, 5, 6, 7]);
const TIER_LANGUAGE = Object.freeze({
  1: { particles: 0.6, ring: false, labelOnTarget: false, flash: 0,    shake: 0,   stages: false, banner: false, cinematic: false },
  2: { particles: 1.0, ring: false, labelOnTarget: false, flash: 0,    shake: 0,   stages: false, banner: false, cinematic: false },
  3: { particles: 1.2, ring: false, labelOnTarget: true,  flash: 0,    shake: 0.3, stages: false, banner: false, cinematic: false },
  4: { particles: 1.5, ring: true,  labelOnTarget: true,  flash: 0.15, shake: 0.6, stages: false, banner: false, cinematic: false },
  5: { particles: 1.9, ring: true,  labelOnTarget: true,  flash: 0.3,  shake: 1.0, stages: true,  banner: true,  cinematic: false },
  6: { particles: 2.3, ring: true,  labelOnTarget: true,  flash: 0.45, shake: 1.4, stages: true,  banner: true,  cinematic: false },
  7: { particles: 3.0, ring: true,  labelOnTarget: true,  flash: 0.7,  shake: 2.0, stages: true,  banner: true,  cinematic: true  },
});
return { PROJECTILES, IMPACTS, SPECTACLE_TO_TIER, TIER_LANGUAGE };
})();
M['data/impact-scale.js'] = (() => {
const { PROJECTILES, IMPACTS } = M['data/throwable-presets.js'];
const BEEF_MEAT_FX_ID = 'beef_meat';
const LEGEND_BAND_CEILING = 50000;
const IMPACT_BANDS = Object.freeze([
  Object.freeze({ id: 'light', index: 1, minCost: 1, scale: 32, anticipationMs: 0, flightMul: 0.82, hitStopMs: 0, particles: 10, decal: Object.freeze({ scale: 0.7, lifeS: 1.1 }), rings: 0, shockwaves: 0, flash: 0, vignette: 0, aberration: false, dim: 0, remainsMs: 0, aftershocks: 0, shakePx: 0, shakeMs: 0, numberPx: 22, label: 'none', trail: 0, sound: Object.freeze(['hit']), haptic: 'light', screen: 'none', priority: 1, fullscreen: false }),
  Object.freeze({ id: 'solid', index: 2, minCost: 25, scale: 38, anticipationMs: 90, flightMul: 0.95, hitStopMs: 0, particles: 18, decal: Object.freeze({ scale: 1.0, lifeS: 2.0 }), rings: 1, shockwaves: 0, flash: 0, vignette: 0, aberration: false, dim: 0, remainsMs: 0, aftershocks: 0, shakePx: 2.5, shakeMs: 200, numberPx: 25, label: 'name', trail: 1, sound: Object.freeze(['hit', 'body']), haptic: 'solid', screen: 'micro', priority: 2, fullscreen: false }),
  Object.freeze({ id: 'heavy', index: 3, minCost: 500, scale: 46, anticipationMs: 240, flightMul: 1.05, hitStopMs: 60, particles: 32, decal: Object.freeze({ scale: 1.35, lifeS: 3.0 }), rings: 2, shockwaves: 1, flash: 0.14, vignette: 0.16, aberration: false, dim: 0, remainsMs: 1600, aftershocks: 0, shakePx: 6, shakeMs: 320, numberPx: 29, label: 'tag', trail: 2, sound: Object.freeze(['whoosh', 'hit', 'body', 'sub']), haptic: 'heavy', screen: 'shake', priority: 3, fullscreen: false }),
  Object.freeze({ id: 'event', index: 4, minCost: 2500, scale: 54, anticipationMs: 460, flightMul: 1.12, hitStopMs: 90, particles: 56, decal: Object.freeze({ scale: 1.6, lifeS: 3.6 }), rings: 2, shockwaves: 2, flash: 0.2, vignette: 0.3, aberration: true, dim: 0.16, remainsMs: 2600, aftershocks: 1, shakePx: 10, shakeMs: 440, numberPx: 33, label: 'banner', trail: 3, sound: Object.freeze(['riser', 'hit', 'body', 'sub', 'tail']), haptic: 'event', screen: 'vignette', priority: 4, fullscreen: false }),
  Object.freeze({ id: 'legend', index: 5, minCost: 10000, scale: 64, anticipationMs: 820, flightMul: 1.18, hitStopMs: 120, particles: 96, decal: Object.freeze({ scale: 1.85, lifeS: 4.2 }), rings: 3, shockwaves: 2, flash: 0.26, vignette: 0.42, aberration: true, dim: 0.4, remainsMs: 3600, aftershocks: 2, shakePx: 14, shakeMs: 560, numberPx: 38, label: 'title', trail: 4, sound: Object.freeze(['riser', 'hit', 'body', 'sub', 'tail', 'chord']), haptic: 'legend', screen: 'fullscreen', priority: 5, fullscreen: true }),
  Object.freeze({ id: 'final', index: 6, minCost: Infinity, scale: 76, anticipationMs: 1000, flightMul: 1.25, hitStopMs: 140, particles: 170, decal: Object.freeze({ scale: 2.0, lifeS: 4.5 }), rings: 3, shockwaves: 3, flash: 0.3, vignette: 0.5, aberration: true, dim: 0, remainsMs: 4000, aftershocks: 2, shakePx: 16, shakeMs: 640, numberPx: 42, label: 'final', trail: 4, sound: Object.freeze(['beefFinal']), haptic: 'final', screen: 'cinematic', priority: 6, fullscreen: true }),
]);
const BAND_BY_ID = Object.freeze(Object.fromEntries(IMPACT_BANDS.map((b) => [b.id, b])));
const BAND_IDS = Object.freeze(IMPACT_BANDS.map((b) => b.id));
const isFinal = (def) => !!(def && (def.isFinalBEEFThrowable || def.id === BEEF_MEAT_FX_ID));
const costOf = (def) => Number(def && (def.cost !== undefined ? def.cost : def.priceBEEF)) || 1;
function bandOf(def) {
  if (isFinal(def)) return BAND_BY_ID.final;
  const c = costOf(def);
  let band = IMPACT_BANDS[0];
  for (const b of IMPACT_BANDS) if (b.id !== 'final' && c >= b.minCost) band = b;
  return band;
}
function bandPosition(def) {
  const b = bandOf(def);
  if (b.id === 'final') return 1;
  const next = IMPACT_BANDS[b.index];
  const hi = next && next.id !== 'final' ? next.minCost : LEGEND_BAND_CEILING;
  const c = Math.max(b.minCost, Math.min(hi, costOf(def)));
  return Math.max(0, Math.min(1, (Math.log(c) - Math.log(b.minCost)) / (Math.log(hi) - Math.log(b.minCost))));
}
const MATERIALS = Object.freeze({
  liquid:    Object.freeze({ id: 'liquid',    sound: 'wet',     trail: 'droplets', secondary: 'drips',   accent: '#a02020' }),
  mud:       Object.freeze({ id: 'mud',       sound: 'mud',     trail: 'droplets', secondary: 'drips',   accent: '#5a3a1c' }),
  water:     Object.freeze({ id: 'water',     sound: 'splash',  trail: 'droplets', secondary: 'bubbles', accent: '#1f5f9a' }),
  sticky:    Object.freeze({ id: 'sticky',    sound: 'squelch', trail: 'droplets', secondary: 'strands', accent: '#3f7a12' }),
  paint:     Object.freeze({ id: 'paint',     sound: 'paint',     trail: 'droplets', secondary: 'drips',   accent: '#7a1f6a' }),
  foam:      Object.freeze({ id: 'foam',      sound: 'soft',    trail: 'puffs',    secondary: 'bubbles', accent: '#4a6a80' }),
  fluff:     Object.freeze({ id: 'fluff',     sound: 'soft',    trail: 'puffs',    secondary: 'float',   accent: '#6a6050' }),
  dust:      Object.freeze({ id: 'dust',      sound: 'hiss',    trail: 'puffs',    secondary: 'cloud',   accent: '#55504a' }),
  gas:       Object.freeze({ id: 'gas',       sound: 'hiss',    trail: 'puffs',    secondary: 'cloud',   accent: '#4c6a1c' }),
  glass:     Object.freeze({ id: 'glass',     sound: 'crack',   trail: 'streak',   secondary: 'glint',   accent: '#3d6f8f' }),
  ice:       Object.freeze({ id: 'ice',       sound: 'crack',   trail: 'sparkle',  secondary: 'frost',   accent: '#2a7a9a' }),
  crumbly:   Object.freeze({ id: 'crumbly',   sound: 'crunch',  trail: 'streak',   secondary: 'bounce',  accent: '#7a5a2a' }),
  shell:     Object.freeze({ id: 'shell',     sound: 'crack',   trail: 'streak',   secondary: 'drips',   accent: '#8a7a2a' }),
  junk:      Object.freeze({ id: 'junk',      sound: 'clatter', trail: 'streak',   secondary: 'bounce',  accent: '#4a4e52' }),
  scaly:     Object.freeze({ id: 'scaly',     sound: 'slap',    trail: 'droplets', secondary: 'glint',   accent: '#3a6a5a' }),
  metal:     Object.freeze({ id: 'metal',     sound: 'clang',   trail: 'streak',   secondary: 'sparks',  accent: '#8a6a1a' }),
  blunt:     Object.freeze({ id: 'blunt',     sound: 'thud',    trail: 'streak',   secondary: 'cloud',   accent: '#6a5a4a' }),
  electric:  Object.freeze({ id: 'electric',  sound: 'zap',     trail: 'glow',     secondary: 'bolts',   accent: '#2a5a9a' }),
  energy:    Object.freeze({ id: 'energy',    sound: 'hum',     trail: 'glow',     secondary: 'implode', accent: '#4a2a9a' }),
  digital:   Object.freeze({ id: 'digital',   sound: 'blip',    trail: 'pixels',   secondary: 'glitch',  accent: '#1a6a7a' }),
  fire:      Object.freeze({ id: 'fire',      sound: 'sizzle',  trail: 'embers',   secondary: 'embers',  accent: '#9a3a0a' }),
  explosive: Object.freeze({ id: 'explosive', sound: 'boom',    trail: 'embers',   secondary: 'smoke',   accent: '#9a2a0a' }),
  festive:   Object.freeze({ id: 'festive',   sound: 'pop',     trail: 'sparkle',  secondary: 'flutter', accent: '#7a2a7a' }),
  gold:      Object.freeze({ id: 'gold',      sound: 'chime',   trail: 'sparkle',  secondary: 'glint',   accent: '#8a6a0a' }),
  meat:      Object.freeze({ id: 'meat',      sound: 'meat',    trail: 'comet',    secondary: 'chunks',  accent: '#7a0d1d' }),
});
const IMPACT_MATERIAL = Object.freeze({
  splat_red: 'liquid', splat_yellow: 'liquid', splat_green: 'liquid', splat_orange: 'liquid', splat_purple: 'liquid', splat_pink: 'liquid', splat_white: 'liquid',
  splat_brown: 'mud', splat_blue: 'water', slime: 'sticky', goo_drip: 'sticky', paint: 'paint', ink: 'paint', foam: 'foam', bubbles: 'foam', feathers: 'fluff',
  smoke: 'dust', dust: 'dust', stink: 'gas', shards_glass: 'glass', glass_burst: 'glass', ice: 'ice', frost: 'ice', shards_wood: 'crumbly', crumbs: 'crumbly',
  shell: 'shell', debris: 'junk', scales: 'scaly', sparks: 'metal', shock: 'blunt', electric: 'electric', plasma: 'energy', void: 'energy', pixels: 'digital',
  fire: 'fire', embers: 'fire', explosion: 'explosive', confetti: 'festive', glitter: 'festive', coins: 'gold', ultimate: 'blunt', beef_meat: 'meat',
});
function materialOf(def) {
  if (isFinal(def)) return MATERIALS.meat;
  return MATERIALS[IMPACT_MATERIAL[def && def.impactPreset]] || MATERIALS.liquid;
}
const BAND_HAPTICS = Object.freeze({
  light: 18, solid: 30, heavy: Object.freeze([34, 40, 22]), event: Object.freeze([44, 36, 30, 36, 70]),
  legend: Object.freeze([60, 45, 40, 45, 110, 60, 150]), final: Object.freeze([50, 40, 50, 40, 110, 70, 180]),
});
const hapticTotalMs = (p) => (Array.isArray(p) ? p.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0) : Number(p) || 0);
function fxProfile(def) {
  const band = bandOf(def);
  const material = materialOf(def);
  const projectile = PROJECTILES[def && def.projectilePreset] || PROJECTILES.dart;
  const impact = IMPACTS[def && def.impactPreset] || IMPACTS.splat_red;
  return {
    band, material, projectile, impact, bandT: bandPosition(def),
    sound: band.id === 'final' ? 'beefFinal' : `${material.sound}_${band.id}`,
    haptic: band.haptic, screen: band.screen,
  };
}
const matMul = (imp) => 0.85 + 0.3 * Math.max(0, Math.min(1, ((imp && imp.count) || 18) - 9) / 29);
const shapeMul = (proj, flags) => ((flags || []).includes('giant') ? 1.08 : 0.92 + 0.16 * Math.max(0, Math.min(1, ((proj && proj.size) || 38) - 24) / 50));
function impactParams(def) {
  const { band, impact, projectile, bandT } = fxProfile(def);
  const flags = (def && def.flags) || [];
  return {
    band: band.id, bandIndex: band.index, bandT: +bandT.toFixed(3),
    sizePx: Math.round(band.scale * (1 + 0.08 * bandT) * shapeMul(projectile, flags)),
    anticipationMs: Math.round(band.anticipationMs * (1 + 0.15 * bandT)),
    flightMs: Math.round(((projectile && projectile.dur) || 0.5) * 1000 * band.flightMul),
    hitStopMs: Math.round(band.hitStopMs * (1 + 0.2 * bandT)),
    particles: Math.round(band.particles * (1 + 0.25 * bandT) * matMul(impact)),
    decalScale: +(band.decal.scale * (1 + 0.1 * bandT)).toFixed(2), decalLifeS: band.decal.lifeS,
    rings: band.rings, shockwaves: band.shockwaves, flash: band.flash, vignette: band.vignette, aberration: band.aberration, dim: band.dim,
    remainsMs: band.remainsMs, aftershocks: band.aftershocks,
    shakePx: +(band.shakePx * (1 + 0.15 * bandT)).toFixed(1), shakeMs: band.shakeMs,
    numberPx: Math.round(band.numberPx + 2 * bandT), label: ['none', 'name', 'tag', 'banner', 'title', 'final'].indexOf(band.label),
    hapticMs: hapticTotalMs(BAND_HAPTICS[band.haptic]), soundLayers: band.sound.length + (band.id === 'final' ? 6 : 0),
    trail: band.trail,
  };
}
return { BEEF_MEAT_FX_ID, LEGEND_BAND_CEILING, IMPACT_BANDS, BAND_BY_ID, BAND_IDS, bandOf, bandPosition, MATERIALS, IMPACT_MATERIAL, materialOf, BAND_HAPTICS, hapticTotalMs, fxProfile, impactParams };
})();
M['ui/fx-orchestrator.js'] = (() => {
const QUALITY_LIMITS = Object.freeze({
  high: Object.freeze({ particles: 560, perImpact: 190, decals: 18, perSecond: 1600, projectiles: 32, dpr: 2, post: true }),
  medium: Object.freeze({ particles: 340, perImpact: 120, decals: 12, perSecond: 900, projectiles: 24, dpr: 1.5, post: true }),
  low: Object.freeze({ particles: 170, perImpact: 64, decals: 6, perSecond: 420, projectiles: 16, dpr: 1, post: false }),
});
const COALESCE_WINDOW_MS = 380;
const COALESCE_AFTER = 3;
const HEAVY_SHADOW_MS = 900;
const MAX_SCREEN_QUEUE = 2;
const SCREEN_SHORTEN = 0.4;
function createFxOrchestrator({ now = () => Date.now(), quality = () => 'high' } = {}) {
  let recent = [];
  let spent = [];
  let heavyUntil = 0;
  let screenUntil = 0;
  let screenQueue = 0;
  const stats = { full: 0, reduced: 0, mini: 0, screenQueued: 0, screenDegraded: 0, budgetCut: 0 };
  const lim = () => QUALITY_LIMITS[quality()] || QUALITY_LIMITS.high;
  function prune(t) {
    if (recent.length && recent[0].t < t - 1500) recent = recent.filter((r) => r.t >= t - 1500);
    if (spent.length && spent[0].t < t - 1000) spent = spent.filter((s) => s.t >= t - 1000);
  }
  const spentLastSecond = () => spent.reduce((a, s) => a + s.n, 0);
  function admit({ band = 1, key = 'stage' } = {}) {
    const t = now(); prune(t);
    let level = 'full'; let count = 1;
    if (band <= 2) {
      const same = recent.filter((r) => r.band <= 2 && r.key === key && t - r.t <= COALESCE_WINDOW_MS).length;
      count = same + 1;
      if (band === 1 && same >= COALESCE_AFTER) level = 'mini';
      else if (band === 2 && same >= COALESCE_AFTER * 2) level = 'mini';
      else if (t < heavyUntil || t < screenUntil) level = 'reduced';
      else if (spentLastSecond() > lim().perSecond * 0.75) level = 'reduced';
    }
    if (band >= 3) heavyUntil = Math.max(heavyUntil, t + HEAVY_SHADOW_MS);
    recent.push({ t, band, key });
    stats[level]++;
    return { level, count, quality: quality(), post: lim().post && level === 'full' };
  }
  function particleFactor(band) {
    const t = now(); prune(t);
    const used = spentLastSecond() / lim().perSecond;
    if (used < 0.6) return 1;
    const f = band >= 5 ? 1 : band >= 3 ? Math.max(0.6, 1.4 - used) : Math.max(0.15, 1.2 - used * 1.1);
    if (f < 1) stats.budgetCut++;
    return f;
  }
  function noteSpawn(n) { if (n > 0) spent.push({ t: now(), n }); }
  function requestScreen({ durationMs = 2500, final = false } = {}) {
    const t = now();
    const busy = screenUntil > t;
    if (busy && screenQueue >= MAX_SCREEN_QUEUE && !final) { stats.screenDegraded++; return { delayMs: 0, shortened: false, degraded: true }; }
    const delayMs = busy ? screenUntil - t : 0;
    const dur = busy ? Math.round(durationMs * (1 - (1 - SCREEN_SHORTEN) * 0.5)) : durationMs;
    screenUntil = Math.max(t, screenUntil) + dur;
    if (busy) { screenQueue++; stats.screenQueued++; }
    return { delayMs, shortened: busy, degraded: false };
  }
  function screenStarted() { if (screenQueue > 0) screenQueue--; }
  const screenActive = () => now() < screenUntil;
  function reset() { recent = []; spent = []; heavyUntil = 0; screenUntil = 0; screenQueue = 0; }
  return { admit, particleFactor, noteSpawn, requestScreen, screenStarted, screenActive, reset, limits: lim, stats: () => ({ ...stats, queue: screenQueue }) };
}
return { QUALITY_LIMITS, COALESCE_WINDOW_MS, COALESCE_AFTER, HEAVY_SHADOW_MS, MAX_SCREEN_QUEUE, SCREEN_SHORTEN, createFxOrchestrator };
})();
M['ui/beef-meat-art.js'] = (() => {
const DEFS = `
  <defs>
    <radialGradient id="bm-body" cx="38%" cy="32%" r="80%">
      <stop offset="0" stop-color="#ee4a62"/><stop offset="0.45" stop-color="#c2183a"/><stop offset="1" stop-color="#6e0a1b"/>
    </radialGradient>
    <linearGradient id="bm-fat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff6e6"/><stop offset="1" stop-color="#e8cfa2"/>
    </linearGradient>
    <radialGradient id="bm-bone" cx="40%" cy="35%" r="75%">
      <stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d9c8a4"/>
    </radialGradient>
  </defs>`;
const BODY = 'M28 112C16 62 66 20 128 22c64 2 102 46 88 102-12 48-62 66-112 54C62 168 38 150 28 112Z';
const INNER = 'M44 110C36 70 76 38 128 40c50 2 80 36 70 80-9 36-48 50-90 40-34-8-56-24-64-50Z';
const BEEF_MEAT_SVG_INNER = `${DEFS}
  <path d="${BODY}" fill="url(#bm-fat)" stroke="#8a5a2b" stroke-width="2" stroke-linejoin="round"/>
  <path d="${INNER}" fill="url(#bm-body)"/>
  <g fill="none" stroke="#fff3dc" stroke-linecap="round" opacity="0.62">
    <path d="M62 88c18-12 38-14 58-4" stroke-width="3.2"/><path d="M84 128c22-6 44-4 64 8" stroke-width="2.6"/>
    <path d="M120 58c14 8 22 20 24 34" stroke-width="2.4"/><path d="M58 118c8 10 20 16 32 18" stroke-width="2"/>
    <path d="M150 104c10-2 20 2 28 10" stroke-width="2.2"/><path d="M96 70c8-4 18-4 26 0" stroke-width="1.8"/>
  </g>
  <ellipse cx="176" cy="66" rx="24" ry="19" fill="url(#bm-bone)" stroke="#bfae8a" stroke-width="2"/>
  <ellipse cx="176" cy="66" rx="10" ry="7.5" fill="#b9a67d"/><ellipse cx="173" cy="64" rx="4" ry="2.6" fill="#d9c8a4"/>
  <path d="M30 108C20 62 66 24 128 25" fill="none" stroke="#ffd24a" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
  <ellipse cx="92" cy="58" rx="30" ry="9" fill="#fff" opacity="0.22" transform="rotate(-18 92 58)"/>`;
const BEEF_MEAT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" class="beef-meat-svg" role="img" aria-hidden="true">${BEEF_MEAT_SVG_INNER}</svg>`;
const BEEF_MEAT_SILHOUETTE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" class="beef-meat-svg beef-meat-silhouette" role="img" aria-hidden="true"><path d="${BODY}" fill="currentColor"/><ellipse cx="176" cy="66" rx="24" ry="19" fill="rgba(0,0,0,0.35)"/></svg>`;
let cached = null;
function getBeefMeatImage() {
  if (cached) return cached.complete && cached.naturalWidth ? cached : null;
  if (typeof Image === 'undefined') return null;
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(BEEF_MEAT_SVG)}`;
  cached = img;
  return img.complete && img.naturalWidth ? img : null;
}
const BEEF_MEAT_ASPECT = 200 / 240;
return { BEEF_MEAT_SVG_INNER, BEEF_MEAT_SVG, BEEF_MEAT_SILHOUETTE_SVG, getBeefMeatImage, BEEF_MEAT_ASPECT };
})();
M['ui/fx-sprites.js'] = (() => {
const { getBeefMeatImage, BEEF_MEAT_ASPECT } = M['ui/beef-meat-art.js'];
const CREAM = '#fff6e2';
const MAX_CACHED = 120;
const cache = new Map();
function cached(key, make) {
  if (cache.has(key)) { const v = cache.get(key); cache.delete(key); cache.set(key, v); return v; }
  let v = null;
  try { v = make(); } catch (e) { v = null; }
  cache.set(key, v);
  if (cache.size > MAX_CACHED) cache.delete(cache.keys().next().value);
  return v;
}
const spriteCacheSize = () => cache.size;
function lienzo(w, h = w) {
  const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h);
  return { c, g: c.getContext('2d') };
}
function azar(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function rgbOf(color) {
  const s = String(color || '#ffffff');
  if (s[0] === '#') { const h = s.length === 4 ? s.slice(1).split('').map((c) => c + c).join('') : s.slice(1, 7); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  const m = s.match(/\d+(\.\d+)?/g) || [255, 255, 255];
  return [Number(m[0]), Number(m[1]), Number(m[2])];
}
const css = (c, a = 1) => `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${a})`;
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const darker = (c, k) => mix(c, [12, 6, 10], k);
const lighter = (c, k) => mix(c, rgbOf(CREAM), k);
const GLYPH = 128;
const GLYPH_BOX = 1.5;
function glyphSprite(emoji, filter = '', art = null) {
  const img = art === 'beef_meat' ? getBeefMeatImage() : null;
  if (art && !img) return null;
  return cached(`g|${art || emoji}|${filter}`, () => {
    const S = GLYPH * GLYPH_BOX; const { c, g } = lienzo(S);
    const paint = () => {
      if (img) { const iw = GLYPH * 1.36; g.drawImage(img, (S - iw) / 2, (S - iw * BEEF_MEAT_ASPECT) / 2, iw, iw * BEEF_MEAT_ASPECT); return; }
      g.font = `${GLYPH}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      const m = g.measureText(emoji); const up = m.actualBoundingBoxAscent; const down = m.actualBoundingBoxDescent;
      g.fillText(emoji, S / 2, Number.isFinite(up) && Number.isFinite(down) ? S / 2 + (up - down) / 2 : S * 0.68);
    };
    if ('filter' in g) { g.filter = `${filter ? `${filter} ` : ''}drop-shadow(0px 0px 2.5px rgba(10, 4, 8, 0.95)) drop-shadow(0px 5px 7px rgba(0, 0, 0, 0.5))`; }
    else { g.shadowColor = 'rgba(10, 4, 8, 0.7)'; g.shadowBlur = 7; g.shadowOffsetY = 3; }
    paint();
    if ('filter' in g) g.filter = 'none';
    else {
      g.shadowColor = 'transparent';
      if (filter) { const hue = Number((filter.match(/hue-rotate\((\d+)/) || [])[1] || 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = /brightness/.test(filter) ? 'rgba(70, 92, 20, 0.45)' : `hsla(${hue}, 85%, 52%, 0.34)`; g.fillRect(0, 0, S, S); }
    }
    return c;
  });
}
function bareGlyph(emoji, filter, n) {
  try {
    const S = 160; const { c, g } = lienzo(S); g.font = `${GLYPH}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const m = g.measureText(emoji); const up = m.actualBoundingBoxAscent; const down = m.actualBoundingBoxDescent;
    if (filter && 'filter' in g) g.filter = filter; g.fillText(emoji, S / 2, Number.isFinite(up) && Number.isFinite(down) ? S / 2 + (up - down) / 2 : S * 0.68);
    if (filter && !('filter' in g)) { const hue = Number((filter.match(/hue-rotate\((\d+)/) || [])[1] || 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = /brightness/.test(filter) ? 'rgba(70, 92, 20, 0.45)' : `hsla(${hue}, 85%, 52%, 0.34)`; g.fillRect(0, 0, S, S); }
    const s = lienzo(n); s.g.drawImage(c, 0, 0, n, n); const px = s.g.getImageData(0, 0, n, n).data; const alpha = new Float32Array(n * n); for (let i = 0; i < alpha.length; i++) alpha[i] = px[i * 4 + 3] / 255; return { c, alpha };
  } catch (e) { return null; }
}
function fragmentsOf(emoji, filter, art, n, juice) {
  const src = glyphSprite(emoji, filter, art);
  if (!src) return [];
  return cached(`f|${art || emoji}|${filter}|${n}|${juice}`, () => {
    const S = src.width; const mid = S / 2; const r = azar(n * 97 + String(emoji).codePointAt(0)); const out = [];
    const ox = mid + (r() - 0.5) * S * 0.14; const oy = mid + (r() - 0.5) * S * 0.14;
    const inner = n >= 8 ? Math.floor(n / 3) : 0; const outer = n - inner;
    const cut = S * 0.21;
    const jag = (a, d) => [ox + Math.cos(a) * d, oy + Math.sin(a) * d];
    const piece = (a0, a1, d0, d1) => {
      const pts = [];
      const steps = 4;
      for (let i = 0; i <= steps; i++) pts.push(jag(a0 + ((a1 - a0) * i) / steps, d1 * (0.92 + r() * 0.16)));
      if (d0 > 0) for (let i = steps; i >= 0; i--) pts.push(jag(a0 + ((a1 - a0) * i) / steps, d0 * (0.8 + r() * 0.4)));
      else { pts.push(jag(a1 + (r() - 0.5) * 0.3, d1 * 0.45)); pts.push([ox, oy]); pts.push(jag(a0 + (r() - 0.5) * 0.3, d1 * 0.4)); }
      let x0 = S; let y0 = S; let x1 = 0; let y1 = 0;
      for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
      x0 = Math.max(0, x0 - 3); y0 = Math.max(0, y0 - 3); x1 = Math.min(S, x1 + 3); y1 = Math.min(S, y1 + 3);
      const side = Math.max(x1 - x0, y1 - y0, 8); const { c, g } = lienzo(side);
      const dx = (side - (x1 - x0)) / 2 - x0; const dy = (side - (y1 - y0)) / 2 - y0;
      g.translate(dx, dy); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
      g.save(); g.clip(); g.drawImage(src, 0, 0);
      g.globalCompositeOperation = 'source-atop'; g.strokeStyle = juice || 'rgba(20, 10, 14, 0.7)'; g.lineWidth = 7; g.stroke();
      g.restore();
      out.push({ img: c, x: ((x0 + x1) / 2 - mid) / GLYPH, y: ((y0 + y1) / 2 - mid) / GLYPH, s: side / GLYPH });
    };
    const turn = r() * Math.PI * 2;
    for (let i = 0; i < outer; i++) piece(turn + ((i + r() * 0.25) / outer) * Math.PI * 2, turn + ((i + 1 + r() * 0.25) / outer) * Math.PI * 2, inner ? cut : 0, S * 0.62);
    for (let i = 0; i < inner; i++) piece(turn + (i / inner) * Math.PI * 2, turn + ((i + 1) / inner) * Math.PI * 2, 0, cut * 1.1);
    return out;
  }) || [];
}
const SPLAT_VARIANTS = 4;
const SPLAT = 300;
function closedCurve(g, pts) {
  const n = pts.length; g.beginPath();
  for (let i = 0; i < n; i++) { const a = pts[i]; const b = pts[(i + 1) % n]; const mx = (a[0] + b[0]) / 2; const my = (a[1] + b[1]) / 2; if (!i) { const z = pts[n - 1]; g.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); } g.quadraticCurveTo(a[0], a[1], mx, my); }
  g.closePath();
}
function drawSplat(g, color, r, { goo = false, specks = null } = {}) {
  const M = SPLAT / 2; const body = SPLAT * (goo ? 0.25 : 0.205);
  const nSp = goo ? 8 : 19 + Math.floor(r() * 6);
  const spikes = Array.from({ length: nSp }, (_, i) => ({ a: ((i + (r() - 0.5) * 1.5) / nSp) * Math.PI * 2, l: goo ? 0.06 + r() * 0.24 : i % 6 === 0 ? 0.55 + r() * 0.5 : 0.08 + r() * 0.3, w: goo ? 0.2 + r() * 0.16 : 0.035 + r() * 0.035 }));
  const ph = r() * 6; const N = 300; const pts = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2; let k = 1 + 0.08 * Math.sin(a * 2 + ph) + 0.06 * Math.sin(a * 3 + ph * 2) + 0.035 * Math.sin(a * 7 + ph);
    for (const s of spikes) { let d = Math.abs(a - s.a); if (d > Math.PI) d = Math.PI * 2 - d; k += s.l * Math.exp(-(d * d) / (2 * s.w * s.w)); }
    pts.push([M + Math.cos(a) * body * k, M + Math.sin(a) * body * k]);
  }
  const drops = [];
  for (const s of spikes) {
    const d = body * (1 + s.l); if (goo) continue;
    drops.push([M + Math.cos(s.a) * d, M + Math.sin(s.a) * d, body * (0.05 + s.l * 0.07 + r() * 0.03), s.a, 1.25]);
    if (s.l > 0.2 || r() < 0.4) for (let i = 0; i < 2; i++) { const a = s.a + (r() - 0.5) * 0.14; const far = Math.min(M - 12, d + body * (0.16 + r() * 0.8)); drops.push([M + Math.cos(a) * far, M + Math.sin(a) * far, body * (0.02 + r() * 0.055), a, 1.2 + r() * 1.2]); }
  }
  const shape = (grow = 0) => { closedCurve(g, pts); for (const [x, y, rad, a, st] of drops) { g.moveTo(x + rad, y); g.ellipse(x, y, (rad + grow) * st, rad + grow, a, 0, Math.PI * 2); } };
  g.save(); if ('filter' in g) g.filter = 'blur(6px)'; g.translate(3, 7); g.fillStyle = 'rgba(8, 3, 6, 0.42)'; shape(); g.fill(); g.restore();
  const grad = g.createRadialGradient(M - body * 0.3, M - body * 0.4, body * 0.1, M, M, body * 1.75);
  if (color[0] > 170 && color[1] < 80 && color[2] < 80) color = [Math.min(255, color[0] + 14), color[1] + 26, color[2] - 6];
  grad.addColorStop(0, css(lighter(color, 0.24))); grad.addColorStop(0.5, css(color)); grad.addColorStop(1, css(darker(color, 0.12)));
  g.fillStyle = grad; shape(); g.fill();
  g.save(); shape(); g.clip();
  g.strokeStyle = css(darker(color, 0.5), 0.4); g.lineWidth = 9; g.translate(-2, -4); shape(); g.stroke(); g.translate(2, 4);
  if (specks) for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2; const d = Math.sqrt(r()) * body * 1.05; g.fillStyle = css(rgbOf(specks[i % specks.length]), 0.75); g.beginPath(); g.ellipse(M + Math.cos(a) * d, M + Math.sin(a) * d, 2 + r() * 5, 1.5 + r() * 3, r() * 3, 0, Math.PI * 2); g.fill(); }
  g.restore();
  g.lineCap = 'round'; g.strokeStyle = css(rgbOf(CREAM), goo ? 0.78 : 0.62); g.lineWidth = goo ? 9 : 6;
  g.beginPath(); g.arc(M, M, body * 0.7, Math.PI * 1.08, Math.PI * 1.45); g.stroke(); g.lineWidth = goo ? 7 : 5; g.beginPath(); g.arc(M, M, body * 0.7, Math.PI * 1.54, Math.PI * 1.6); g.stroke();
  g.fillStyle = css(rgbOf(CREAM), 0.6); for (const [x, y, rad] of drops) if (rad > body * 0.07) { g.beginPath(); g.ellipse(x - rad * 0.32, y - rad * 0.36, rad * 0.3, rad * 0.2, -0.7, 0, Math.PI * 2); g.fill(); }
}
function drawCrack(g, r, tint) {
  const M = SPLAT / 2; const arms = 13 + Math.floor(r() * 5); const lines = [];
  for (let i = 0; i < arms; i++) {
    let a = ((i + r() * 0.6) / arms) * Math.PI * 2; let x = M; let y = M; const len = SPLAT * (0.24 + r() * 0.24); const seg = 5; const path = [[x, y]];
    for (let k = 1; k <= seg; k++) { a += (r() - 0.5) * 0.42; x += Math.cos(a) * (len / seg); y += Math.sin(a) * (len / seg); path.push([x, y]); if (k > 1 && r() < 0.5) { const b = a + (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.5); const l = (len / seg) * (0.7 + r() * 0.9); lines.push({ p: [[x, y], [x + Math.cos(b) * l, y + Math.sin(b) * l]], w: 0.4 }); } }
    lines.push({ p: path, w: 0.95 });
  }
  for (const d of [0.09, 0.17, 0.27]) for (let i = 0; i < arms; i++) if (r() < 0.68) { const a0 = (i / arms) * Math.PI * 2; const a1 = a0 + (Math.PI * 2 / arms) * (0.7 + r() * 0.4); lines.push({ p: [[M + Math.cos(a0) * SPLAT * d, M + Math.sin(a0) * SPLAT * d], [M + Math.cos(a1) * SPLAT * d * (0.9 + r() * 0.2), M + Math.sin(a1) * SPLAT * d]], w: 0.5 }); }
  const draw = (dx, dy, style, extra) => { g.strokeStyle = style; g.lineCap = 'round'; g.lineJoin = 'round'; for (const l of lines) { g.lineWidth = l.w + extra; g.beginPath(); l.p.forEach(([x, y], i) => (i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy))); g.stroke(); } };
  const c = g.createRadialGradient(M, M, 0, M, M, SPLAT * 0.17); c.addColorStop(0, css(lighter(tint, 0.75), 0.75)); c.addColorStop(0.5, css(lighter(tint, 0.6), 0.28)); c.addColorStop(1, css(tint, 0)); g.fillStyle = c; g.fillRect(0, 0, SPLAT, SPLAT);
  draw(0.7, 0.9, 'rgba(6, 8, 14, 0.7)', 0.7); draw(0, 0, css(lighter(tint, 0.82), 0.95), 0);
}
function drawFrost(g, r, color) {
  const M = SPLAT / 2; const c = g.createRadialGradient(M, M, 0, M, M, SPLAT * 0.36); c.addColorStop(0, css(lighter(color, 0.5), 0.72)); c.addColorStop(0.55, css(color, 0.34)); c.addColorStop(1, css(color, 0)); g.fillStyle = c; g.fillRect(0, 0, SPLAT, SPLAT);
  g.lineCap = 'round'; g.strokeStyle = css(lighter(color, 0.72), 0.95);
  const arms = 9; for (let i = 0; i < arms; i++) { const a = ((i + r() * 0.5) / arms) * Math.PI * 2; const len = SPLAT * (0.27 + r() * 0.19); g.lineWidth = 2.6; g.beginPath(); g.moveTo(M, M); g.lineTo(M + Math.cos(a) * len, M + Math.sin(a) * len); g.stroke();
    for (let k = 1; k <= 5; k++) { const d = (len * k) / 5.6; const l = len * 0.24 * (1 - k / 7); g.lineWidth = 1.6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(M + Math.cos(a) * d, M + Math.sin(a) * d); g.lineTo(M + Math.cos(a) * d + Math.cos(a + s * 0.95) * l, M + Math.sin(a) * d + Math.sin(a + s * 0.95) * l); g.stroke(); } } }
}
function drawScorch(g, r) {
  const M = SPLAT / 2; const c = g.createRadialGradient(M, M, SPLAT * 0.03, M, M, SPLAT * 0.35); c.addColorStop(0, 'rgba(18, 9, 6, 0.95)'); c.addColorStop(0.55, 'rgba(26, 13, 8, 0.72)'); c.addColorStop(1, 'rgba(30, 14, 8, 0)'); g.fillStyle = c; g.fillRect(0, 0, SPLAT, SPLAT);
  for (let i = 0; i < 22; i++) { const a = r() * Math.PI * 2; const l = SPLAT * (0.24 + r() * 0.2); const w = 0.05 + r() * 0.07; g.fillStyle = `rgba(20, 10, 7, ${(0.35 + r() * 0.3).toFixed(2)})`; g.beginPath(); g.moveTo(M, M); g.lineTo(M + Math.cos(a - w) * l * 0.8, M + Math.sin(a - w) * l * 0.8); g.lineTo(M + Math.cos(a) * l, M + Math.sin(a) * l); g.lineTo(M + Math.cos(a + w) * l * 0.8, M + Math.sin(a + w) * l * 0.8); g.closePath(); g.fill(); }
  for (let i = 0; i < 30; i++) { const a = r() * Math.PI * 2; const d = SPLAT * (0.1 + r() * 0.2); g.fillStyle = r() < 0.5 ? 'rgba(255, 122, 32, 0.9)' : 'rgba(255, 196, 84, 0.9)'; g.beginPath(); g.arc(M + Math.cos(a) * d, M + Math.sin(a) * d, 1 + r() * 2.4, 0, Math.PI * 2); g.fill(); }
}
function drawPowder(g, r, color) {
  const M = SPLAT / 2; for (let i = 0; i < 46; i++) { const a = r() * Math.PI * 2; const d = Math.sqrt(r()) * SPLAT * 0.27; const rad = SPLAT * (0.05 + r() * 0.1); const x = M + Math.cos(a) * d; const y = M + Math.sin(a) * d; const c = g.createRadialGradient(x - rad * 0.3, y - rad * 0.4, 0, x, y, rad); c.addColorStop(0, css(lighter(color, 0.5), 0.5)); c.addColorStop(0.6, css(darker(color, 0.12), 0.26)); c.addColorStop(1, css(color, 0)); g.fillStyle = c; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
  g.fillStyle = css(lighter(color, 0.4), 0.8); for (let i = 0; i < 60; i++) { const a = r() * Math.PI * 2; const d = SPLAT * (0.2 + r() * 0.27); g.beginPath(); g.arc(M + Math.cos(a) * d, M + Math.sin(a) * d, 0.8 + r() * 2.2, 0, Math.PI * 2); g.fill(); }
}
function dropSprite(color, variant = 0) {
  return cached(`d|${color}|${variant % 3}`, () => {
    const { c, g } = lienzo(96); const rgb = rgbOf(color); const r = azar(variant * 7 + rgb[0] + rgb[1] + 3); const ph = r() * 6; const pts = [];
    for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; const k = 27 * (1 + 0.1 * Math.sin(a * 2 + ph) + 0.06 * Math.sin(a * 3 + ph * 1.7)); pts.push([48 + Math.cos(a) * k * 1.12, 48 + Math.sin(a) * k]); }
    g.save(); if ('filter' in g) g.filter = 'blur(3px)'; g.translate(1.5, 4); g.fillStyle = 'rgba(8, 3, 6, 0.4)'; closedCurve(g, pts); g.fill(); g.restore();
    const q = g.createRadialGradient(40, 36, 2, 48, 48, 34); q.addColorStop(0, css(lighter(rgb, 0.3))); q.addColorStop(0.5, css(rgb)); q.addColorStop(1, css(darker(rgb, 0.45))); g.fillStyle = q; closedCurve(g, pts); g.fill();
    g.fillStyle = css(rgbOf(CREAM), 0.8); g.beginPath(); g.ellipse(38, 36, 7, 4, -0.7, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 4; i++) { const a = r() * 6.28; g.fillStyle = css(rgb); g.beginPath(); g.arc(48 + Math.cos(a) * (36 + r() * 8), 48 + Math.sin(a) * (34 + r() * 8), 1.5 + r() * 3, 0, Math.PI * 2); g.fill(); }
    return c;
  });
}
function splatSprite(style, color, variant = 0, palette = null) {
  const v = ((variant % SPLAT_VARIANTS) + SPLAT_VARIANTS) % SPLAT_VARIANTS;
  return cached(`s|${style}|${color}|${v}`, () => {
    const fine = style === 'crack' || style === 'frost' ? 2 : 1; const { c, g } = lienzo(SPLAT * fine); g.scale(fine, fine);
    const rgb = rgbOf(color); const r = azar(v * 131 + rgb[0] * 3 + rgb[1] * 5 + rgb[2] * 7 + 11);
    if (style === 'crack') drawCrack(g, r, rgb); else if (style === 'frost') drawFrost(g, r, rgb); else if (style === 'scorch') drawScorch(g, r); else if (style === 'powder') drawPowder(g, r, rgb);
    else if (style === 'paint') (palette || [color]).slice(0, 4).forEach((p, i) => { g.save(); const k = i ? 0.62 : 1; const a = r() * 6; g.translate(SPLAT / 2 + (i ? Math.cos(a) * SPLAT * 0.17 : 0), SPLAT / 2 + (i ? Math.sin(a) * SPLAT * 0.17 : 0)); g.scale(k, k); g.translate(-SPLAT / 2, -SPLAT / 2); drawSplat(g, rgbOf(p), r); g.restore(); });
    else drawSplat(g, rgb, r, { goo: style === 'goo', specks: palette });
    return c;
  });
}
function glowSprite(color) {
  return cached(`w|${color}`, () => { const { c, g } = lienzo(96); const rgb = rgbOf(color); const q = g.createRadialGradient(48, 48, 0, 48, 48, 48);
    q.addColorStop(0, css(lighter(rgb, 0.6), 0.95)); q.addColorStop(0.16, css(lighter(rgb, 0.32), 0.85)); q.addColorStop(0.42, css(rgb, 0.4)); q.addColorStop(1, css(rgb, 0)); g.fillStyle = q; g.fillRect(0, 0, 96, 96); return c; });
}
function puffSprite(color, variant = 0) {
  const v = variant % 3;
  return cached(`p|${color}|${v}`, () => { const { c, g } = lienzo(128); const rgb = rgbOf(color); const r = azar(v * 17 + rgb[0] + rgb[1] * 2 + 5);
    for (let i = 0; i < 13; i++) { const a = r() * Math.PI * 2; const d = r() * 30; const rad = 19 + r() * 17; const x = 64 + Math.cos(a) * d; const y = 64 + Math.sin(a) * d; const up = 1 - y / 128; const tone = mix(darker(rgb, 0.4), lighter(rgb, 0.3), up);
      const q = g.createRadialGradient(x - 5, y - 8, 0, x, y, rad); q.addColorStop(0, css(tone, 0.62)); q.addColorStop(0.6, css(tone, 0.3)); q.addColorStop(1, css(tone, 0)); g.fillStyle = q; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); } return c; });
}
function ringSprite(color) {
  return cached(`r|${color}`, () => { const { c, g } = lienzo(256); const rgb = rgbOf(color); const q = g.createRadialGradient(128, 128, 0, 128, 128, 127);
    q.addColorStop(0, css(rgb, 0)); q.addColorStop(0.62, css(rgb, 0)); q.addColorStop(0.86, css(rgb, 0.34)); q.addColorStop(0.95, css(lighter(rgb, 0.55), 0.95)); q.addColorStop(1, css(rgb, 0)); g.fillStyle = q; g.fillRect(0, 0, 256, 256); return c; });
}
function raysSprite(color) {
  return cached(`y|${color}`, () => { const { c, g } = lienzo(384); const rgb = rgbOf(color); const r = azar(rgb[0] + rgb[2] + 3); const n = 15;
    for (let i = 0; i < n; i++) { const a = ((i + r() * 0.5) / n) * Math.PI * 2; const w = 0.045 + r() * 0.085; const l = 192 * (0.68 + r() * 0.32); const q = g.createRadialGradient(192, 192, 12, 192, 192, l); q.addColorStop(0, css(lighter(rgb, 0.6), 0.75)); q.addColorStop(1, css(rgb, 0)); g.fillStyle = q; g.beginPath(); g.moveTo(192, 192); g.lineTo(192 + Math.cos(a - w) * l, 192 + Math.sin(a - w) * l); g.lineTo(192 + Math.cos(a + w) * l, 192 + Math.sin(a + w) * l); g.closePath(); g.fill(); } return c; });
}
function burstSprite(color, edge) {
  return cached(`b|${color}|${edge}`, () => { const { c, g } = lienzo(220, 160); const r = azar(41); const n = 15; const star = (k) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2; const d = (i % 2 ? 0.62 : 0.88 + (r() - 0.5) * 0.2) * k; const x = 110 + Math.cos(a) * 104 * d; const y = 80 + Math.sin(a) * 74 * d; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); };
    star(1); g.fillStyle = edge; g.fill(); star(0.84); g.fillStyle = color; g.fill(); return c; });
}
return { spriteCacheSize, rgbOf, GLYPH_BOX, glyphSprite, bareGlyph, fragmentsOf, SPLAT_VARIANTS, dropSprite, splatSprite, glowSprite, puffSprite, ringSprite, raysSprite, burstSprite };
})();
M['ui/fx3d-shaders.js'] = (() => {
const HEAD = `#version 300 es
precision highp float;
precision highp sampler2D;
`;
const STUDIO = `
float boxLight(vec3 d, vec3 c, vec3 u, vec3 v, vec2 s, float soft) {
  float f = dot(d, c); if (f <= 0.0) return 0.0;
  vec2 p = vec2(dot(d, u), dot(d, v)) / f;
  vec2 e = smoothstep(s + soft, s - soft, abs(p));
  return e.x * e.y;
}
vec3 studio(vec3 d, float rough) {
  float so = 0.04 + rough * 1.1; float g = 1.0 / (1.0 + rough * 1.5);
  vec3 c = mix(vec3(0.050, 0.034, 0.045), vec3(0.30, 0.29, 0.36), smoothstep(-0.7, 0.9, d.y));
  vec3 k = normalize(vec3(-0.55, 0.62, 0.56)); vec3 ku = normalize(cross(vec3(0.0, 1.0, 0.0), k)); vec3 kv = cross(k, ku);
  float win = boxLight(d, k, ku, kv, vec2(0.42, 0.34), so);
  vec2 q = vec2(dot(d, ku), dot(d, kv)) / max(dot(d, k), 0.05);
  float bars = 1.0 - 0.75 * (1.0 - rough) * smoothstep(0.045, 0.02, abs(q.x));
  c += vec3(3.6, 3.35, 3.0) * win * bars * g;
  vec3 r = normalize(vec3(0.86, 0.12, 0.50)); vec3 ru = normalize(cross(vec3(0.0, 1.0, 0.0), r)); vec3 rv = cross(r, ru);
  c += vec3(1.15, 1.25, 1.55) * boxLight(d, r, ru, rv, vec2(0.10, 0.75), so) * g;
  c += vec3(0.62, 0.10, 0.12) * smoothstep(0.55 - rough * 0.3, 1.0, dot(d, normalize(vec3(0.75, -0.25, -0.62))));
  c += vec3(0.20, 0.17, 0.46) * smoothstep(0.55 - rough * 0.3, 1.0, dot(d, normalize(vec3(-0.80, -0.10, -0.60))));
  return c;
}
vec3 film(vec3 c) { c = max(c, 0.0); c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14); return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)); }
`;
const DEPOSIT_VS = `${HEAD}
layout(location=0) in vec2 q;
layout(location=1) in vec4 aPos;
layout(location=2) in vec3 aDir;
layout(location=3) in vec3 aCol;
uniform vec2 uView; out vec2 vq; out vec4 vCol;
void main() {
  vec2 l = q * aPos.zw; vec2 p = aPos.xy + vec2(l.x * aDir.x - l.y * aDir.y, l.x * aDir.y + l.y * aDir.x);
  vq = q; vCol = vec4(aCol, aDir.z); gl_Position = vec4(p / uView * 2.0 - 1.0, 0.0, 1.0);
}`;
const DEPOSIT_FS = `${HEAD}
in vec2 vq; in vec4 vCol; out vec4 o;
void main() { float r = 1.0 - dot(vq, vq); if (r <= 0.0) discard; float h = r * r * vCol.a; o = vec4(vCol.rgb * h, h); }`;
const QUAD_VS = `${HEAD}
layout(location=0) in vec2 q; out vec2 uv;
uniform float uFlip;
void main() { uv = q * 0.5 + 0.5; gl_Position = vec4(q.x, q.y * uFlip, 0.0, 1.0); }`;
const SIM_FS = `${HEAD}
in vec2 uv; out vec4 o; uniform sampler2D uP; uniform vec2 uPx; uniform float uDt; uniform float uDry; uniform float uSag;
float n(vec2 p) { return fract(sin(dot(floor(p), vec2(41.3, 289.1))) * 4375.54); }
void main() {
  float h0 = texture(uP, uv).a;
  float gx = uv.x / uPx.x * 0.085; float gf = fract(gx); gf = gf * gf * (3.0 - 2.0 * gf);
  float grain = 0.45 + 0.95 * mix(n(vec2(gx, 3.0)), n(vec2(gx + 1.0, 3.0)), gf);
  vec2 back = uv - vec2(0.0, uPx.y * uSag * min(h0, 1.5) * h0 * grain * uDt);
  vec4 c = texture(uP, back);
  vec4 b = texture(uP, back + vec2(uPx.x, 0.0)) + texture(uP, back - vec2(uPx.x, 0.0)) + texture(uP, back + vec2(0.0, uPx.y)) + texture(uP, back - vec2(0.0, uPx.y));
  c = mix(c, b * 0.25, min(0.5, uDt * 5.0));
  float h = c.a; float nh = clamp(h - uDry * uDt * (0.35 + 0.65 * smoothstep(0.0, 0.5, h)), 0.0, 2.3);
  o = h > 0.0005 && nh > 0.004 ? c * (nh / h) : vec4(0.0);
}`;
const MERGE_FS = `${HEAD}
in vec2 uv; out vec4 o; uniform sampler2D uP; uniform sampler2D uD; uniform vec2 uPx;
vec4 s(vec2 p) { return texture(uP, p) + texture(uD, p); }
void main() { vec2 e = uPx * 1.35; vec2 f = vec2(e.x, -e.y);
  o = 0.25 * s(uv) + 0.125 * (s(uv + vec2(e.x, 0.0)) + s(uv - vec2(e.x, 0.0)) + s(uv + vec2(0.0, e.y)) + s(uv - vec2(0.0, e.y))) + 0.0625 * (s(uv + e) + s(uv - e) + s(uv + f) + s(uv - f)); }`;
const LIQUID_FS = `${HEAD}
in vec2 uv; out vec4 o; uniform sampler2D uM; uniform vec2 uPx; uniform float uRelief;
${STUDIO}
float z(vec2 p) { return sqrt(max(texture(uM, p).a, 0.0)); }
void main() {
  vec4 m = texture(uM, uv); float h = m.a;
  float hs = texture(uM, uv - uPx * vec2(3.0, 4.5)).a;
  float cov = smoothstep(0.012, 0.055, h);
  float shade = smoothstep(0.02, 0.5, hs) * 0.36 * (1.0 - cov);
  if (cov <= 0.002) { o = vec4(0.0, 0.0, 0.0, shade); return; }
  vec3 c = m.rgb / max(h, 1e-4);
  float wc = clamp(min(c.r, min(c.g, c.b)) / 3.05, 0.0, 1.0) * smoothstep(1.0, 1.08, max(c.r, max(c.g, c.b)));
  float clear = smoothstep(0.35, 0.9, wc); c = clamp(c - 3.0 * wc, 0.0, 1.0);
  vec2 e = uPx * 1.25;
  vec2 g = vec2(z(uv + vec2(e.x, 0.0)) - z(uv - vec2(e.x, 0.0)), z(uv + vec2(0.0, e.y)) - z(uv - vec2(0.0, e.y))) / 2.5 * uRelief;
  vec3 n = normalize(vec3(-g.x, g.y, 1.0));
  vec3 L = normalize(vec3(-0.55, 0.62, 0.56));
  float lam = dot(n, L); float wrap = clamp(lam * 0.65 + 0.35, 0.0, 1.0);
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  float fr = 0.045 + 0.955 * pow(1.0 - clamp(n.z, 0.0, 1.0), 5.0);
  vec3 refl = studio(r, 0.05);
  vec3 deep = pow(c, vec3(0.72 + 0.62 * min(h, 1.7)));
  float thru = pow(clamp(dot(-n.xy, L.xy) * 0.9, 0.0, 1.0), 1.5) * exp(-h * 0.9);
  vec3 body = deep * (0.26 + 0.92 * wrap) + c * thru * 0.65;
  vec3 col = body + refl * (fr + 0.035);
  float a = cov * (1.0 - exp(-(h + 0.035) * 13.0));
  float edge = 1.0 - n.z; float lens = pow(clamp(dot(-n.xy, L.xy) + 0.15, 0.0, 1.0), 2.0);
  float tint = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b)); vec3 lq = c * (0.20 + 0.85 * lens + tint * 0.35) + refl * (fr + 0.075); float wa = cov * clamp(0.13 + edge * 1.15 + h * 0.10 + tint * 0.26, 0.0, 0.82);
  col = mix(col, lq / max(wa, 0.2) * 0.62, clear); a = mix(a, wa, clear);
  vec3 out3 = film(col); float lum = max(out3.r, max(out3.g, out3.b));
  a = clamp(max(a, clear * cov * smoothstep(0.55, 1.0, lum)), 0.0, 1.0);
  o = vec4(out3 * a, a + shade * (1.0 - a));
}`;
const MODEL_VS = `${HEAD}
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC;
uniform vec2 uView; uniform vec2 uAt; uniform float uSize; uniform mat3 uRot; uniform mat3 uSq; uniform vec2 uDepth;
out vec3 vP; out vec3 vN; out vec4 vC; out vec3 vO;
void main() {
  vec3 p = uSq * (uRot * aP); float k = 1.0 / (1.0 - p.z * 0.20);
  vec2 s = uAt + vec2(p.x, -p.y) * k * uSize * 0.5;
  vO = aP; vP = p; vC = aC; vN = transpose(inverse(uSq)) * (uRot * aN);
  gl_Position = vec4(s.x / uView.x * 2.0 - 1.0, 1.0 - s.y / uView.y * 2.0, uDepth.x - clamp(p.z * 0.4, -1.0, 1.0) * uDepth.y, 1.0);
}`;
const MODEL_FS = `${HEAD}
in vec3 vP; in vec3 vN; in vec4 vC; in vec3 vO; out vec4 o;
uniform sampler2D uTex; uniform int uMat; uniform float uAlpha; uniform float uDim; uniform vec3 uTint;
${STUDIO}
float h31(vec3 p) { p = fract(p * vec3(0.1031, 0.1130, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float vn(vec3 p) { vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p) { return vn(p) * 0.55 + vn(p * 2.03 + 7.1) * 0.29 + vn(p * 4.1 + 3.7) * 0.16; }
vec3 bump(vec3 n, vec3 p, float f, float a) { vec3 e = vec3(0.35, 0.0, 0.0); float b = vn(p * f);
  return normalize(n - a * vec3(vn(p * f + e.xyy) - b, vn(p * f + e.yxy) - b, vn(p * f + e.yyx) - b)); }
void main() {
  vec3 v = normalize(vec3(-vP.xy * 0.18, 1.0)); vec3 n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec3 c = vC.rgb; float gloss = vC.a;
  float rough = mix(0.75, 0.05, gloss); float coat = gloss; float sss = 0.25; vec3 sc = c; float alpha = 1.0; float metal = 0.0;
  if (uMat == 1) {
    float s = fbm(vO * vec3(5.0, 1.6, 5.0)); c *= 0.86 + 0.32 * s; c = mix(c, c * vec3(1.5, 2.6, 1.6) + vec3(0.03, 0.02, 0.0), smoothstep(0.80, 0.93, vn(vO * 26.0)) * 0.35 * gloss);
    n = bump(n, vO, 7.0, 0.05); sss = 0.55; sc = vec3(1.0, 0.18, 0.06) * max(c.r, 0.2);
  } else if (uMat == 2) {
    c *= 0.93 + 0.14 * fbm(vO * 9.0); c = mix(c, c * vec3(0.62, 0.45, 0.36), smoothstep(0.76, 0.86, vn(vO * 17.0)) * 0.55 * step(0.3, c.b)); n = bump(n, vO, 38.0, 0.07); sss = 0.6; sc = vec3(1.0, 0.62, 0.40) * 0.8;
  } else if (uMat == 3) {
    float th = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 1.6); c = mix(c * 0.75, c * 0.32, th); sss = 0.9; sc = c * 2.2 + 0.05; alpha = mix(0.80, 0.97, th); rough = 0.045;
    float caus = smoothstep(0.55, 1.0, dot(n, normalize(vec3(0.50, -0.62, 0.60)))); c += vC.rgb * caus * 1.5;
  } else if (uMat == 4) {
    float s = fbm(vO * vec3(6.0, 9.0, 6.0)); c *= 0.78 + 0.44 * s; n = bump(n, vO, 9.0, 0.22 * step(0.0, gloss)); sss = 0.3; sc = c * 1.4;
  } else if (uMat == 5) {
    n = bump(n, vO * vec3(1.6, 0.45, 1.6), 5.0, 0.55); n = bump(n, vO * vec3(1.0, 0.5, 1.0), 12.0, 0.16); rough = 0.13; sss = 0.0; coat = 1.0;
  } else if (uMat == 6) {
    vec2 q = vec2(vO.x * 11.0, atan(vO.y, vO.z + 0.0001) * 5.2); q.x += 0.5 * mod(floor(q.y), 2.0); vec2 f = fract(q) - 0.5; float d = length(f * vec2(1.0, 0.9) + vec2(0.22, 0.0));
    float k = step(0.5, gloss); float ed = smoothstep(0.38, 0.60, d) * k; c *= 1.0 - 0.42 * ed; n = normalize(n + k * 0.30 * vec3(f.x, f.y, 0.0) * (1.0 - ed));
    float ir = dot(n, v); c += k * 0.10 * (0.5 + 0.5 * cos(6.28 * (ir * 1.4 + vec3(0.0, 0.33, 0.67)))); metal = 0.35 * k;
  } else if (uMat == 7) {
    float meat = step(c.g, c.r * 0.45); float w = fbm(vO * vec3(3.2, 3.2, 3.2) + 1.7); float vein = 1.0 - smoothstep(0.0, 0.055, abs(w - 0.47 + 0.05 * vn(vO * 9.0))); float vein2 = 1.0 - smoothstep(0.0, 0.040, abs(fbm(vO * 6.1 + 9.0) - 0.52));
    c *= 0.74 + 0.55 * fbm(vO * vec3(15.0, 5.0, 5.0)); c = mix(c, vec3(0.86, 0.62, 0.50), clamp(vein * 0.55 + vein2 * 0.30, 0.0, 0.62) * meat); n = bump(n, vO, 12.0, 0.16); sss = 0.5; sc = vec3(0.9, 0.12, 0.10);
  } else if (uMat == 8) {
    c *= 0.75 + 0.5 * fbm(vO * 11.0); n = bump(n, vO, 14.0, 0.25); sss = 0.7; sc = c * 1.3;
  }
  if (uMat == 9) {
    vec4 t = texture(uTex, vC.rg); if (t.a < 0.45) discard; c = pow(t.rgb, vec3(2.0)) * 0.92; rough = 0.22; coat = 0.75; sss = 0.35; sc = c;
  }
  c *= uTint;
  vec3 L = normalize(vec3(-0.55, 0.62, 0.56)); float nl = dot(n, L); float nv = clamp(dot(n, v), 0.0, 1.0);
  vec3 dif = c * (clamp(nl, 0.0, 1.0) * vec3(1.75, 1.62, 1.48) + mix(vec3(0.13, 0.09, 0.12), vec3(0.34, 0.34, 0.42), n.y * 0.5 + 0.5));
  dif += sc * sss * (pow(clamp(nl * 0.5 + 0.5, 0.0, 1.0), 2.0) - clamp(nl, 0.0, 1.0) * 0.55) * 0.42;
  dif += c * vec3(0.42, 0.16, 0.16) * pow(clamp(dot(n, normalize(vec3(0.8, -0.3, -0.35))), 0.0, 1.0), 1.5) + c * vec3(0.18, 0.16, 0.40) * pow(clamp(dot(n, normalize(vec3(-0.85, -0.2, -0.35))), 0.0, 1.0), 1.5);
  vec3 r = reflect(-v, n); float fr = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
  vec3 sp = studio(r, rough) * mix(vec3(fr * coat + 0.03 * coat), c * 1.2 + 0.1, metal) * (1.0 + coat * 0.5);
  vec3 col = film((dif * (1.0 - 0.5 * metal) + sp) * uDim);
  alpha *= uAlpha; alpha = max(alpha, uAlpha * smoothstep(0.8, 1.0, max(col.r, max(col.g, col.b))));
  o = vec4(col * alpha, alpha);
}`;
return { DEPOSIT_VS, DEPOSIT_FS, QUAD_VS, SIM_FS, MERGE_FS, LIQUID_FS, MODEL_VS, MODEL_FS };
})();
M['ui/fx3d-models.js'] = (() => {
const TAU = Math.PI * 2;
const lin = (hex) => { const v = parseInt(String(hex).replace('#', ''), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((x) => Math.pow(x / 255, 2.2)); };
const mixC = (a, b, t) => { const k = Math.max(0, Math.min(1, t)); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; };
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function seeded(s) { let a = s >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hash3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function noise3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z); const f = (v) => v * v * (3 - 2 * v); const u = f(x - ix), v = f(y - iy), w = f(z - iz); const l = (a, b, t) => a + (b - a) * t;
  return l(l(l(hash3(ix, iy, iz), hash3(ix + 1, iy, iz), u), l(hash3(ix, iy + 1, iz), hash3(ix + 1, iy + 1, iz), u), v), l(l(hash3(ix, iy, iz + 1), hash3(ix + 1, iy, iz + 1), u), l(hash3(ix, iy + 1, iz + 1), hash3(ix + 1, iy + 1, iz + 1), u), v), w);
}
const ICO = new Map();
function icosphere(sub) {
  if (ICO.has(sub)) return ICO.get(sub);
  const t = (1 + Math.sqrt(5)) / 2;
  let v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map((a) => { const d = Math.hypot(...a); return a.map((x) => x / d); });
  let f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let s = 0; s < sub; s++) {
    const mid = new Map(); const nf = [];
    const m = (a, b) => { const k = a < b ? a * 65536 + b : b * 65536 + a; if (!mid.has(k)) { const q = [0, 1, 2].map((j) => v[a][j] + v[b][j]); const d = Math.hypot(...q); mid.set(k, v.length); v.push(q.map((x) => x / d)); } return mid.get(k); };
    for (const [a, b, c] of f) { const x = m(a, b), y = m(b, c), z = m(c, a); nf.push([a, x, z], [b, y, x], [c, z, y], [x, y, z]); }
    f = nf;
  }
  const out = { v, f }; ICO.set(sub, out); return out;
}
class Mesh {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; }
  get count() { return this.p.length / 3; }
  vert(p, c, g) { this.p.push(p[0], p[1], p[2]); this.n.push(0, 0, 0); this.c.push(c[0], c[1], c[2], g); return this.count - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  smooth(from = 0, start = 0) {
    const { p, n, i } = this;
    for (let k = start; k < i.length; k += 3) {
      const a = i[k] * 3, b = i[k + 1] * 3, c = i[k + 2] * 3; const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2]; const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const q of [a, b, c]) { n[q] += x; n[q + 1] += y; n[q + 2] += z; }
    }
    for (let k = from * 3; k < n.length; k += 3) { const d = Math.hypot(n[k], n[k + 1], n[k + 2]) || 1; n[k] /= d; n[k + 1] /= d; n[k + 2] /= d; }
    return this;
  }
  pack(mat) { return { p: new Float32Array(this.p), n: new Float32Array(this.n), c: new Float32Array(this.c), i: new Uint16Array(this.i), mat }; }
}
function ball(sub, shape, paint, into = new Mesh()) {
  const { v, f } = icosphere(sub); const base = into.count; const s0 = into.i.length;
  for (const d of v) { const q = shape(d); const [c, g] = paint(d, q); into.vert(q, c, g); }
  for (const [a, b, c] of f) into.tri(base + a, base + b, base + c);
  return into.smooth(base, s0);
}
function tube(into, path, rad, paint, seg = 40, ring = 12, closed = true) {
  const base = into.count; const s0 = into.i.length; const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; const nor = (a) => { const d = Math.hypot(...a) || 1; return a.map((x) => x / d); }; const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  let up = [0, 1, 0.01];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg; const o = path(t); const d = nor(sub(path(Math.min(1, t + 0.01)), path(Math.max(0, t - 0.01)))); const x = nor(crs(up, d)); const y = crs(d, x); up = y; const r = rad(t);
    for (let k = 0; k < ring; k++) { const a = (k / ring) * TAU; const [c, g] = paint(t, a); into.vert([0, 1, 2].map((j) => o[j] + (x[j] * Math.cos(a) + y[j] * Math.sin(a)) * r), c, g); }
  }
  for (let i = 0; i < seg; i++) for (let k = 0; k < ring; k++) { const a = base + i * ring + k, b = base + i * ring + ((k + 1) % ring), c = a + ring, d = b + ring; into.tri(a, b, c); into.tri(b, d, c); }
  if (closed) for (const e of [0, seg]) { const [c, g] = paint(e / seg, 0); const m = into.vert(path(e / seg), c, g); for (let k = 0; k < ring; k++) { const a = base + e * ring + k, b = base + e * ring + ((k + 1) % ring); if (e) into.tri(a, b, m); else into.tri(b, a, m); } }
  return into.smooth(base, s0);
}
function sheet(into, grid, paint, nu = 8, nv = 4) {
  const base = into.count; const s0 = into.i.length;
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const [c, g] = paint(i / nu, j / nv); into.vert(grid(i / nu, j / nv), c, g); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = base + i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1; into.tri(a, c, b); into.tri(b, c, d); }
  return into.smooth(base, s0);
}
function shellPieces(sub, shape, paint, { n, thick, inner, innerGloss = 0.35, seed = 1, mat, curl = 0, jag = 0.35 }) {
  const { v, f } = icosphere(sub); const R = seeded(seed); const seeds = [];
  for (let k = 0; k < n; k++) { const y = 1 - (2 * (k + 0.5)) / n; const r = Math.sqrt(1 - y * y); const a = k * 2.39996 + R() * 0.9; seeds.push([r * Math.cos(a), y + (R() - 0.5) * 0.25, r * Math.sin(a)]); }
  const cells = seeds.map(() => []);
  for (const t of f) {
    const d = [0, 1, 2].map((j) => (v[t[0]][j] + v[t[1]][j] + v[t[2]][j]) / 3); const w = jag * (noise3(d[0] * 5 + 3, d[1] * 5, d[2] * 5) - 0.5); let best = 0; let bd = 9;
    seeds.forEach((s, k) => { const e = Math.hypot(d[0] - s[0], d[1] - s[1], d[2] - s[2]) + w * (k % 2 ? 1 : -1); if (e < bd) { bd = e; best = k; } }); cells[best].push(t);
  }
  return cells.filter((c) => c.length > 6).map((tris) => {
    const m = new Mesh(); const id = new Map(); const pts = []; const get = (k) => { if (!id.has(k)) { id.set(k, pts.length); pts.push(k); } return id.get(k); }; const T = tris.map((t) => t.map(get));
    const P = pts.map((k) => shape(v[k])); const ctr = [0, 1, 2].map((j) => P.reduce((a, q) => a + q[j], 0) / P.length); const cd = Math.hypot(...ctr) || 1; const ax = ctr.map((x) => x / cd);
    const place = (q, off) => { const l = [0, 1, 2].map((j) => q[j] - ctr[j]); const r2 = l[0] * l[0] + l[1] * l[1] + l[2] * l[2]; return l.map((x, j) => x + ax[j] * (curl * r2) - ax[j] * off); };
    const s0 = m.i.length;
    pts.forEach((k, q) => { const [c, g] = paint(v[k], P[q]); m.vert(place(P[q], 0), c, g); }); T.forEach((t) => m.tri(...t)); m.smooth(0, s0);
    const b = m.count; const s1 = m.i.length; pts.forEach((k, q) => { m.vert(place(P[q], thick), inner, innerGloss); }); T.forEach((t) => m.tri(b + t[2], b + t[1], b + t[0])); m.smooth(b, s1);
    const edge = new Map(); T.forEach((t) => { for (let e = 0; e < 3; e++) { const x = t[e], y = t[(e + 1) % 3]; const k = x < y ? `${x},${y}` : `${y},${x}`; edge.set(k, edge.has(k) ? null : [x, y]); } });
    const w0 = m.count; const s2 = m.i.length; for (const e of edge.values()) { if (!e) continue; const q = [e[0], e[1]].map((x) => [m.vert(place(P[x], 0), inner, innerGloss), m.vert(place(P[x], thick), inner, innerGloss)]); m.tri(q[0][0], q[0][1], q[1][0]); m.tri(q[1][0], q[0][1], q[1][1]); } m.smooth(w0, s2);
    return { ...m.pack(mat), at: ctr };
  });
}
function lump(seed, color, gloss, size, mat, stretch = [1, 0.75, 0.6]) {
  const o = seed * 13.7; const m = ball(2, (d) => { const r = size * (0.68 + 0.62 * noise3(d[0] * 1.7 + o, d[1] * 1.7, d[2] * 1.7)); return d.map((x, j) => x * r * stretch[j]); }, () => [color, gloss]);
  return { ...m.pack(mat), at: [0, 0, 0] };
}
const ring3 = (n, r) => Array.from({ length: n }, (_, k) => { const a = (k / n) * TAU + 0.4; return [Math.cos(a) * r, Math.sin(a) * r, 0.2]; });
const BUILD = {
  tomato() {
    const red = lin('#c9160c'); const deep = lin('#9c0c08'); const warm = lin('#dd4a12'); const green = lin('#3c7a1c'); const pale = lin('#8fae4a');
    const shape = ([x, y, z]) => { const a = Math.atan2(z, x); const rho = Math.hypot(x, z); const rib = 1 + 0.035 * Math.cos(a * 5 + 0.6) * Math.pow(rho, 1.5) + 0.018 * Math.cos(a * 3); const top = Math.exp(-Math.pow(rho / 0.34, 2)); return [x * rib, y * 0.84 - (y > 0 ? 0.23 * top : -0.05 * top), z * rib * 0.98]; };
    const paint = ([x, y, z]) => { const rho = Math.hypot(x, z); let c = mixC(red, deep, sm(0.1, -0.9, y) * 0.8); c = mixC(c, warm, sm(0.45, 0.95, y) * 0.55); if (y > 0) c = mixC(c, pale, Math.exp(-Math.pow(rho / 0.26, 2)) * 0.7); return [c, 0.93]; };
    const body = ball(4, shape, paint); const leaf = new Mesh();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU + (k % 2) * 0.16; const L = 0.62 + 0.14 * ((k * 7) % 3) / 2; const lift = 0.10 + 0.07 * (k % 3);
      sheet(leaf, (u, w) => { const s = (w - 0.5) * 2; const wd = 0.155 * Math.sin(Math.PI * Math.pow(u, 0.62)) * (1 - 0.25 * u); const r = 0.05 + u * L; const y = 0.62 + 0.11 * sm(0, 0.35, u) + lift * Math.sin(u * 2.6) - 0.23 * u * u + 0.06 * s * s; const t = a + 0.35 * u * (k % 2 ? 1 : -1); return [Math.cos(t) * r - Math.sin(t) * wd * s, y, Math.sin(t) * r + Math.cos(t) * wd * s]; }, (u, w) => [mixC(green, pale, Math.abs(w - 0.5) < 0.1 ? 0.5 : 0.1 + 0.3 * u), 0.42], 10, 4);
    }
    tube(leaf, (t) => [0.05 * t * t, 0.60 + 0.34 * t, 0.07 * t], (t) => 0.062 + 0.03 * Math.pow(t, 4), (t) => [mixC(green, lin('#6d7a2c'), t), 0.35], 6, 8);
    const pieces = shellPieces(4, shape, paint, { n: 9, thick: 0.13, inner: lin('#d8412a'), innerGloss: 0.75, seed: 7, mat: 1, curl: 0.10 });
    return { parts: [body.pack(1), leaf.pack(0)], pieces: [...pieces, { ...leaf.pack(0), at: [0, 0.1, 0] }, lump(1, lin('#e0452c'), 0.85, 0.30, 8), lump(2, lin('#d2341f'), 0.85, 0.26, 8), lump(3, lin('#ea6a3a'), 0.8, 0.22, 8)], size: 1.12, tilt: 0.55 };
  },
  egg() {
    const c0 = lin('#e9b48c'); const c1 = lin('#d79a70');
    const shape = ([x, y, z]) => { const k = 0.80 * (1 - 0.13 * y); return [x * k, y * 1.06, z * k]; };
    const paint = ([, y]) => [mixC(c0, c1, sm(0.6, -0.9, y)), 0.34];
    return { parts: [ball(4, shape, paint).pack(2)], pieces: shellPieces(4, shape, paint, { n: 12, thick: 0.045, inner: lin('#fff3e2'), innerGloss: 0.55, seed: 11, mat: 2, jag: 0.6 }), size: 1.06, tilt: 0.3 };
  },
  water_balloon() {
    const c0 = lin('#e0182e');
    const shape = ([x, y, z]) => { const t = sm(-0.45, -1.0, y); const k = 0.92 * (1 - 0.80 * t * t); return [x * k, y * 0.96 - 0.20 * t * t, z * k]; };
    const paint = () => [c0, 1]; const b = ball(4, shape, paint); const knot = new Mesh();
    tube(knot, (t) => [0, -1.10 - 0.17 * t, 0], (t) => 0.045 + 0.13 * t * t + 0.03 * Math.sin(t * 9), () => [mixC(c0, [0, 0, 0], 0.25), 0.8], 8, 12);
    tube(knot, (t) => [Math.cos(t * TAU) * 0.075, -1.12 + 0.012 * Math.sin(t * 12), Math.sin(t * TAU) * 0.075], () => 0.042, () => [mixC(c0, [0, 0, 0], 0.35), 0.8], 18, 8, false);
    return { parts: [b.pack(3), knot.pack(0)], pieces: [...shellPieces(4, shape, paint, { n: 7, thick: 0.03, inner: mixC(c0, [0, 0, 0], 0.3), innerGloss: 0.9, seed: 5, mat: 0, curl: -0.45, jag: 0.7 }), { ...knot.pack(0), at: [0, 0, 0] }], size: 1.08, tilt: 0.2 };
  },
  ultimate() {
    const br = lin('#6a3a17'); const dk = lin('#42200b'); const lt = lin('#8f5727'); const m = new Mesh(); const turns = 3.05;
    tube(m, (t) => { const a = t * turns * TAU - 0.5; const R = 0.60 * Math.pow(1 - t, 0.85); return [Math.cos(a) * R + 0.10 * Math.pow(t, 6), -0.66 + 1.36 * Math.pow(t, 0.92), Math.sin(a) * R]; }, (t) => 0.40 * Math.pow(1 - t, 0.72) + 0.012, (t, a) => [mixC(mixC(br, lt, 0.5 + 0.5 * Math.sin(a)), dk, 0.25 * (1 - t)), 0.80], 110, 18);
    ball(3, ([x, y, z]) => [x * 0.62, -0.62 + y * 0.42, z * 0.62], () => [br, 0.8], m);
    const face = new Mesh();
    for (const s of [-1, 1]) { ball(3, ([x, y, z]) => [s * 0.27 + x * 0.185, 0.02 + y * 0.225, 0.70 + z * 0.13], () => [lin('#f6f2ea'), 0.95], face); ball(2, ([x, y, z]) => [s * 0.25 + x * 0.088, 0.01 + y * 0.108, 0.805 + z * 0.055], () => [lin('#120b08'), 1], face); }
    tube(face, (t) => { const a = Math.PI * (1.12 + 0.76 * t); return [Math.cos(a) * 0.34, -0.20 + Math.sin(a) * 0.20, 0.93 - 0.10 * Math.abs(t - 0.5)]; }, (t) => 0.05 * Math.sin(Math.PI * Math.min(0.97, Math.max(0.03, t))) + 0.012, () => [lin('#f6f2ea'), 0.9], 20, 8);
    const pieces = Array.from({ length: 11 }, (_, k) => ({ ...lump(20 + k, mixC(br, k % 2 ? dk : lt, 0.4), 0.8, 0.26 + 0.05 * (k % 4), 4, [1, 0.8, 0.8]), at: ring3(11, 0.55)[k] }));
    return { parts: [m.pack(4), face.pack(0)], pieces, size: 1.18, tilt: 0.12, upright: true };
  },
  trash() {
    const bk = lin('#17171c'); const shape = (d) => { const [x, y, z] = d; const a = Math.atan2(z, x); const top = sm(0.35, 0.98, y); const fold = 0.09 * top * Math.cos(a * 9 + 2 * noise3(x * 2, y, z * 2)) + 0.16 * (noise3(x * 2.3 + 5, y * 2.3, z * 2.3) - 0.5) + 0.07 * (noise3(x * 6, y * 4, z * 6) - 0.5); const k = (1 + fold) * (1 - 0.82 * top * top); return [x * k * 0.98, y * 0.86 + 0.20 * top * top - 0.06, z * k * 0.98]; };
    const paint = () => [bk, 0.95]; const b = ball(4, shape, paint); const ears = new Mesh();
    for (const s of [-1, 1]) sheet(ears, (u, w) => { const q = (w - 0.5) * 2; return [s * (0.03 + 0.40 * Math.sin(u * 1.9)), 0.93 + 0.36 * u * (1.25 - u) + 0.05 * q * q, q * (0.06 + 0.24 * Math.sin(u * 2.7)) + 0.05 * Math.sin(u * 7)]; }, () => [bk, 0.95], 9, 6);
    tube(ears, (t) => [Math.cos(t * TAU) * 0.13, 0.93, Math.sin(t * TAU) * 0.13], () => 0.05, () => [lin('#d9a514'), 0.7], 20, 8, false);
    const junk = [['#c9b48a', 8, [1, 0.5, 0.7]], ['#8a8f96', 0, [0.6, 1, 0.6]], ['#e8d03a', 1, [1.3, 0.35, 0.35]], ['#d9d4c8', 0, [1, 0.12, 0.8]], ['#7a4a24', 8, [0.8, 0.8, 0.8]], ['#4f8a35', 0, [0.5, 1.1, 0.5]]].map(([c, mt, st], k) => ({ ...lump(40 + k, lin(c), mt === 0 ? 0.75 : 0.4, 0.36, mt, st), at: ring3(6, 0.45)[k] }));
    return { parts: [b.pack(5), ears.pack(5)], pieces: [...shellPieces(4, shape, paint, { n: 6, thick: 0.03, inner: lin('#0d0d10'), innerGloss: 0.8, seed: 9, mat: 5, curl: -0.3, jag: 0.8 }), ...junk], size: 1.16, tilt: 0.18, upright: true };
  },
  fish() {
    const back = lin('#1c5f9e'); const belly = lin('#dfeaf0'); const mid = lin('#6fb2d6'); const fin = lin('#2a7fb8');
    const prof = (x) => 0.42 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow((x + 1) / 2, 0.72))), 0.72) + 0.055;
    const m = ball(4, ([x, y, z]) => { const r = Math.hypot(y, z) || 1; const h = Math.abs(x) > 0.995 ? 0.03 : prof(x); return [x * 0.98, (y / r) * h * Math.min(1, r * 3) - 0.02, (z / r) * h * 0.52 * Math.min(1, r * 3)]; }, ([x, y, z], q) => { const h = prof(x); let c = mixC(belly, mid, sm(-0.5, 0.1, q[1] / h)); c = mixC(c, back, sm(0.05, 0.75, q[1] / h)); const gill = Math.exp(-Math.pow((q[0] + 0.50 + 0.25 * q[1]) / 0.022, 2)); return [mixC(c, lin('#123a5a'), gill * 0.7), 0.88 - (x < -0.52 ? 0.5 : 0)]; });
    const fins = new Mesh(); const fp = (u, w) => [mixC(fin, lin('#0f4a78'), 0.5 + 0.5 * Math.sin(w * 40)), 0.55]; const wave = (u, w) => 0.03 * Math.sin(w * 6 + u * 3);
    sheet(fins, (u, w) => { const q = (w - 0.5) * 2; return [0.86 + 0.44 * u * (0.55 + 0.55 * Math.abs(q)), q * (0.07 + 0.46 * u), wave(u, w) * u]; }, fp, 8, 14);
    sheet(fins, (u, w) => [-0.32 + 0.80 * w + 0.12 * u, prof(-0.32 + 0.8 * w) - 0.05 + u * 0.27 * Math.sin(Math.PI * Math.min(1, w * 0.85 + 0.12)), wave(u, w) * u], fp, 5, 16);
    sheet(fins, (u, w) => [0.12 + 0.36 * w + 0.12 * u, -prof(0.12 + 0.36 * w) + 0.04 - u * 0.17 * (1 - w * 0.5), wave(u, w) * u], fp, 4, 8);
    for (const s of [-1, 1]) { sheet(fins, (u, w) => [-0.30 + 0.34 * u, -0.10 - 0.10 * u + (w - 0.5) * (0.06 + 0.20 * u), s * (0.20 + 0.14 * u)], fp, 5, 6); ball(3, ([x, y, z]) => [-0.70 + x * 0.085, 0.07 + y * 0.085, s * (0.135 + (z * s) * 0.05) ], () => [lin('#f4e6b0'), 0.95], fins); ball(2, ([x, y, z]) => [-0.705 + x * 0.048, 0.07 + y * 0.048, s * (0.178 + (z * s) * 0.022)], () => [lin('#0a0a0c'), 1], fins); }
    const scale = (k) => { const s = new Mesh(); sheet(s, (u, w) => { const q = (w - 0.5) * 2; return [(u - 0.5) * 0.26, q * 0.13 * Math.sqrt(Math.max(0.02, Math.sin(Math.PI * Math.min(0.98, u * 0.9 + 0.08)))), 0.05 * (1 - q * q)]; }, () => [k % 2 ? mid : belly, 0.95], 5, 5); return { ...s.pack(0), at: ring3(12, 0.4)[k] }; };
    return { parts: [m.pack(6), fins.pack(0)], pieces: Array.from({ length: 12 }, (_, k) => scale(k)), whole: true, size: 1.35, tilt: 0, side: true };
  },
  beef_meat() {
    const meat = lin('#a3141c'); const fat = lin('#e8c48e'); const bone = lin('#efe2c4'); const marrow = lin('#b8604a');
    const out = (a) => 0.98 * (1 + 0.13 * Math.cos(a - 0.5) - 0.10 * Math.cos(2 * a + 0.7) + 0.055 * Math.cos(3 * a - 0.8));
    const shape = ([x, y, z]) => { const a = Math.atan2(y, x); const s = Math.hypot(x, y); const R = out(a) * Math.pow(s, 0.80); const sg = Math.sign(z); const e = Math.pow(Math.abs(z), 0.42); return [Math.cos(a) * R, Math.sin(a) * R * 0.76, sg * e * (0.215 + 0.035 * (noise3(x * 3 + 4, y * 3, sg) - 0.5) * 2)]; };
    const bx = 0.60, by = 0.16;
    const paint = ([x, y], q) => {
      const a = Math.atan2(y, x); const s = Math.pow(Math.hypot(x, y), 0.80); const w = 0.86 + 0.05 * Math.sin(a * 5) + 0.05 * (noise3(Math.cos(a) * 4, Math.sin(a) * 4, 1) - 0.5); let c = meat; let g = 0.88; const back = sm(-0.2, 0.6, Math.cos(a - 2.6)); const edge = w - 0.10 * back;
      const f = sm(edge - 0.03, edge + 0.03, s); c = mixC(c, fat, f); g -= 0.20 * f;
      const seam = Math.exp(-Math.pow((q[0] * 0.55 + q[1] - 0.02 + 0.07 * Math.sin(q[0] * 6)) / 0.030, 2)) * sm(0.45, 0.0, q[0]); c = mixC(c, fat, seam * 0.9);
      const bd = Math.hypot((q[0] - bx) / 0.21, (q[1] - by) / 0.16); if (bd < 1.15) { c = mixC(c, bone, sm(1.15, 1.02, bd)); g = 0.5; if (bd < 0.72) { c = mixC(c, marrow, sm(0.72, 0.60, bd)); g = 0.7; } } return [c, g];
    };
    const pieces = Array.from({ length: 10 }, (_, k) => ({ ...lump(60 + k, k % 4 === 3 ? fat : meat, 0.88, 0.24 + 0.05 * (k % 3), 7, [1, 0.7, 0.55]), at: ring3(10, 0.6)[k] }));
    return { parts: [ball(5, shape, paint).pack(7)], pieces, whole: true, size: 1.6, tilt: 0.35, flat: true };
  },
};
const MODEL_OF = Object.freeze({ tomato: 'tomato', egg: 'egg', water_balloon: 'water_balloon', fish: 'fish', trash: 'trash', ultimate: 'ultimate', beef_meat: 'beef_meat' });
const MODEL_IDS = Object.freeze(Object.keys(BUILD));
function puffMesh(alpha, n) {
  const N = n + 1; const d = new Float32Array(N * N); const at = (x, y) => (x < 0 || y < 0 || x >= n || y >= n ? 0 : alpha[y * n + x]);
  const inside = (x, y) => (at(x, y) + at(x - 1, y) + at(x, y - 1) + at(x - 1, y - 1)) / 4 > 0.5;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) d[y * N + x] = inside(x, y) ? 99 : 0;
  const pass = (xs, ys, k) => { for (const y of ys) for (const x of xs) { let v = d[y * N + x]; for (const [dx, dy, w] of [[-k, 0, 1], [0, -k, 1], [-k, -k, 1.414], [k, -k, 1.414]]) { const a = x + dx, b = y + dy; v = Math.min(v, (a < 0 || b < 0 || a >= N || b >= N ? 0 : d[b * N + a]) + w); } d[y * N + x] = v; } };
  const up = Array.from({ length: N }, (_, i) => i); const down = [...up].reverse(); pass(up, up, 1); pass(down, down, -1);
  let max = 0; for (const v of d) max = Math.max(max, v); if (max < 1) return null;
  let h = d.map((v) => { const t = Math.min(1, v / max); return Math.sqrt(t * (2 - t)); }); const zmax = Math.min(0.42, (max / n) * 1.5);
  for (let k = 0; k < 2; k++) { const s = h.slice(); for (let y = 1; y < n; y++) for (let x = 1; x < n; x++) { const i = y * N + x; if (d[i] > 0) s[i] = (h[i] * 2 + h[i - 1] + h[i + 1] + h[i - N] + h[i + N]) / 6; } h = s; }
  const m = new Mesh();
  for (const side of [1, -1]) {
    const id = new Map(); const base = m.count; const s0 = m.i.length; const v = (x, y) => { const k = y * N + x; if (!id.has(k)) id.set(k, m.vert([(x / n) * 2 - 1, 1 - (y / n) * 2, side * h[k] * zmax], [x / n, y / n, 0], 0.7)); return id.get(k); };
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (!(d[y * N + x] || d[y * N + x + 1] || d[(y + 1) * N + x] || d[(y + 1) * N + x + 1])) continue; const a = v(x, y), b = v(x + 1, y), c = v(x, y + 1), e = v(x + 1, y + 1); if (side > 0) { m.tri(a, c, b); m.tri(b, c, e); } else { m.tri(a, b, c); m.tri(b, e, c); } }
    m.smooth(base, s0);
  }
  return m.pack(9);
}
const cache = new Map();
function buildModel(id) { if (!BUILD[id]) return null; if (!cache.has(id)) cache.set(id, BUILD[id]()); return cache.get(id); }
const JUICE = Object.freeze({
  tomato: { main: '#cc2f0c', alt: '#e85f1c', bits: { color: '#f6cf62', n: 24, r: 0.058, h: 0.7 }, thick: 1, run: 1 },
  egg: { main: '#eef0e2', alt: '#ffffff', clear: true, bits: { color: '#ff9d00', n: 4, r: 0.46, h: 1.7, core: true }, thick: 0.62, run: 1.25 },
  water_balloon: { main: '#1f8dff', alt: '#5fb8ff', clear: true, thick: 0.72, run: 1.7 },
  fish: { main: '#5f7d1f', alt: '#93ab3a', bits: { color: '#8fd0ff', n: 8, r: 0.06, h: 0.5 }, thick: 1, run: 0.9 },
  ultimate: { main: '#4a260c', alt: '#6e3d17', thick: 1.35, run: 0.55 },
  beef_meat: { main: '#8a3208', alt: '#d06a18', bits: { color: '#f3dcb8', n: 10, r: 0.07, h: 0.5 }, thick: 1.05, run: 1 },
});
const CREAM = { main: '#ffc95c', alt: '#ffdf96', bits: { color: '#e0345c', n: 12, r: 0.075, h: 0.7 }, thick: 1.2, run: 0.5 };
const PALE_JUICE = { spoiled_milk: { main: '#a9b848', alt: '#cdd67c', bits: { color: '#6f7f22', n: 10, r: 0.09, h: 0.6 }, thick: 1.1, run: 1 }, onion: { main: '#b06ac0', alt: '#d79ae0', bits: null, thick: 0.8, run: 1 }, meat_sweat: { main: '#8a4a18', alt: '#c07a34', bits: null, thick: 1, run: 1.1 } };
const PALE_BY_COLOR = { '#ffffff': CREAM, '#cfe3ea': JUICE.fish };
function juiceOf(def, imp, mat) {
  const own = JUICE[def && (MODEL_OF[def.id] || (def.isFinalBEEFThrowable && 'beef_meat'))]; if (own) return own;
  const p = (imp && imp.palette) || ['#d02020']; const id = mat && mat.id;
  if (id === 'water') return JUICE.water_balloon;
  const pale = PALE_JUICE[def && def.id] || PALE_BY_COLOR[p[0]]; if (pale) return pale;
  return { main: p[0], alt: p[1] || p[0], bits: p[2] ? { color: p[2], n: id === 'paint' ? 9 : 6, r: id === 'paint' ? 0.16 : 0.07, h: 0.45 } : null, thick: id === 'sticky' || id === 'mud' ? 1.3 : 1, run: id === 'sticky' ? 0.6 : id === 'mud' ? 0.5 : 1, many: id === 'paint' ? p : null };
}
return { lin, seeded, MODEL_OF, MODEL_IDS, puffMesh, buildModel, JUICE, juiceOf };
})();
M['ui/fx3d.js'] = (() => {
const { DEPOSIT_VS, DEPOSIT_FS, QUAD_VS, SIM_FS, MERGE_FS, LIQUID_FS, MODEL_VS, MODEL_FS } = M['ui/fx3d-shaders.js'];
const { buildModel, lin, puffMesh } = M['ui/fx3d-models.js'];
const { bareGlyph } = M['ui/fx-sprites.js'];
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const FX3D_LIMITS = Object.freeze({ high: Object.freeze({ res: 1, drops: 150, pieces: 48, k: 1 }), medium: Object.freeze({ res: 0.66, drops: 80, pieces: 28, k: 0.65 }) });
const MAX_BLOBS = 900;
const MAX_GLYPHS = 40;
const GRID = 40;
const F = 10;
const DRY = 0.42;
function rotAxis(ax, a) {
  const d = Math.hypot(ax[0], ax[1], ax[2]) || 1; const x = ax[0] / d, y = ax[1] / d, z = ax[2] / d; const c = Math.cos(a), s = Math.sin(a), t = 1 - c;
  return [t * x * x + c, t * x * y + s * z, t * x * z - s * y, t * x * y - s * z, t * y * y + c, t * y * z + s * x, t * x * z + s * y, t * y * z - s * x, t * z * z + c];
}
function mul3(a, b) { const o = new Array(9); for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o[c * 3 + r] = a[r] * b[c * 3] + a[3 + r] * b[c * 3 + 1] + a[6 + r] * b[c * 3 + 2]; return o; }
const apply3 = (m, v) => [m[0] * v[0] + m[3] * v[1] + m[6] * v[2], m[1] * v[0] + m[4] * v[1] + m[7] * v[2], m[2] * v[0] + m[5] * v[1] + m[8] * v[2]];
const ID3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function squash(k, dir) { const w = 1 + 0.62 * k; const z = 1 - 0.80 * k; const e = dir ? 0.16 * k : 0; const x = dir ? dir.x : 0; const y = dir ? -dir.y : 0; return [w + e * x * x, e * x * y, 0, e * x * y, w + e * y * y, 0, 0, 0, z]; }
const liquidColor = (hex, clear) => { const c = lin(hex); return clear ? c.map((v) => v + 3) : c; };
class Fx3D {
  constructor(canvas, gl, quality) {
    this.canvas = canvas; this.gl = gl; this.quality = quality; this.dead = false; this.w = 1; this.h = 1;
    this.jets = []; this.drops = []; this.drips = []; this.pieces = []; this.queue = []; this.later = []; this.wet = 0; this.age = 0; this.load = 0; this.glyphs = new Map(); this.meshes = new Map(); this.blobs = new Float32Array(MAX_BLOBS * F); this.nb = 0;
    this._lost = (e) => { if (e && e.preventDefault) e.preventDefault(); this.dead = true; };
    canvas.addEventListener('webglcontextlost', this._lost);
    this.pDep = this.program(DEPOSIT_VS, DEPOSIT_FS); this.pSim = this.program(QUAD_VS, SIM_FS); this.pMerge = this.program(QUAD_VS, MERGE_FS); this.pLiq = this.program(QUAD_VS, LIQUID_FS); this.pMod = this.program(MODEL_VS, MODEL_FS);
    const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    this.vQuad = gl.createVertexArray(); gl.bindVertexArray(this.vQuad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.vDep = gl.createVertexArray(); gl.bindVertexArray(this.vDep); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.bDep = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.bDep); gl.bufferData(gl.ARRAY_BUFFER, this.blobs.byteLength, gl.DYNAMIC_DRAW);
    for (const [loc, n, off] of [[1, 4, 0], [2, 3, 4], [3, 3, 7]]) { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, F * 4, off * 4); gl.vertexAttribDivisor(loc, 1); }
    gl.bindVertexArray(null);
  }
  program(vs, fs) {
    const gl = this.gl; const p = gl.createProgram();
    for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(`fx3d shader: ${gl.getShaderInfoLog(s)}`); gl.attachShader(p, s); gl.deleteShader(s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`fx3d link: ${gl.getProgramInfoLog(p)}`);
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); }
    return { p, u };
  }
  target() {
    const gl = this.gl; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, this.fw, this.fh, 0, gl.RGBA, gl.HALF_FLOAT, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('fx3d: half-float target'); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { t, f };
  }
  lim() { return FX3D_LIMITS[this.quality] || FX3D_LIMITS.medium; }
  resize(w, h, dpr, quality) {
    if (this.dead || !(w > 0) || !(h > 0)) return; if (quality) this.quality = quality;
    const cw = Math.max(10, Math.floor(w * dpr)); const ch = Math.max(10, Math.floor(h * dpr)); const res = Math.min(this.lim().res, 1100 / Math.max(w, h)); const fw = Math.max(8, Math.round(w * res)); const fh = Math.max(8, Math.round(h * res));
    this.w = w; this.h = h; if (this.canvas.width !== cw) this.canvas.width = cw; if (this.canvas.height !== ch) this.canvas.height = ch;
    if (this.fw === fw && this.fh === fh && this.A) return; this.drop3(); this.fw = fw; this.fh = fh;
    try { this.A = this.target(); this.B = this.target(); this.D = this.target(); this.M = this.target(); } catch (e) { this.dead = true; } this.wet = 0;
  }
  drop3() { const gl = this.gl; for (const k of ['A', 'B', 'D', 'M']) if (this[k]) { gl.deleteTexture(this[k].t); gl.deleteFramebuffer(this[k].f); this[k] = null; } }
  clear() { this.jets = []; this.drops = []; this.drips = []; this.pieces = []; this.queue = []; this.later = []; if (this.wet > 0 && this.A && !this.dead) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, this.A.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } this.wet = 0; }
  destroy() { if (!this.canvas) return; this.canvas.removeEventListener('webglcontextlost', this._lost); if (!this.dead) { this.drop3(); const x = this.gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } this.dead = true; this.jets = []; this.drops = []; this.drips = []; this.pieces = []; this.queue = []; this.later = []; this.wet = 0; }
  liquidBusy() { return this.wet > 0 || this.jets.length > 0 || this.drops.length > 0 || this.drips.length > 0; }
  busy() { return !this.dead && (this.liquidBusy() || this.pieces.length > 0 || this.later.length > 0); }
  mesh(key, m) {
    if (this.meshes.has(key)) return this.meshes.get(key); const gl = this.gl; const v = gl.createVertexArray(); gl.bindVertexArray(v);
    [m.p, m.n, m.c].forEach((d, i) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, i === 2 ? 4 : 3, gl.FLOAT, false, 0, 0); });
    const b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.i, gl.STATIC_DRAW); gl.bindVertexArray(null);
    const o = { v, n: m.i.length, mat: m.mat, tex: null };
    if (m.img) { o.tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m.img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); m.img = null; } this.meshes.set(key, o); return o;
  }
  model(id) { return this.glyphs.get(id) || buildModel(id); }
  glyph(emoji, filter = '') {
    const id = `g|${emoji}|${filter}`; if (this.glyphs.has(id)) return this.glyphs.get(id) ? id : null;
    if (this.glyphs.size >= MAX_GLYPHS) { const old = this.glyphs.keys().next().value; this.glyphs.delete(old); const o = this.meshes.get(`${old}:0`); if (o) { this.gl.deleteVertexArray(o.v); if (o.tex) this.gl.deleteTexture(o.tex); this.meshes.delete(`${old}:0`); } }
    const b = bareGlyph(emoji, filter, GRID); const m = b && puffMesh(b.alpha, GRID); if (m) m.img = b.c; this.glyphs.set(id, m ? { parts: [m], pieces: [], size: 1.1, glyph: true, whole: true } : null); return m ? id : null;
  }
  pose(id, r, axis) { const m = this.model(id); if (!m) return ID3; if (m.glyph) return mul3(rotAxis([axis[1], 1, 0], Math.sin(r * 0.8 + axis[0] * 5) * 0.85), rotAxis([0, 0, 1], -r)); return pose(id, r, axis); }
  warm(id) { const m = this.model(id); if (!m || this.dead) return; m.parts.forEach((x, i) => this.mesh(`${id}:${i}`, x)); m.pieces.forEach((x, i) => this.mesh(`${id}#${i}`, x)); }
  splash({ x, y, dir, R = 44, power = 1, juice, clip = null, small = false }) {
    if (this.dead || !this.A || !juice) return; const q = this.lim().k; const J = juice; const main = liquidColor(J.main, J.clear); const alt = liquidColor(J.alt, J.clear); const T = J.thick || 1; const dx = dir ? dir.x : 0; const dy = dir ? dir.y : 0;
    const col = () => { if (J.many) return liquidColor(J.many[Math.floor(Math.random() * J.many.length)]); const k = Math.pow(Math.random(), 1.6) * 0.8; return main.map((v, i) => v + (alt[i] - v) * k); };
    const jet = (o) => { if (this.jets.length < 220) this.jets.push({ x, y, drag: 9, t: 0, clip, ...o }); };
    const lean = dir ? Math.atan2(dy, dx) : rnd(0, 6.283); const nc = small ? 3 : 10;
    for (let i = 0; i < nc; i++) { const a = (i / nc) * 6.283 + rnd(-0.5, 0.5); const d = i < 2 ? R * rnd(0, 0.2) : R * rnd(0.34, 0.86) * (1 + 0.28 * Math.cos(a - lean)); jet({ vx: Math.cos(a) * d * 9 + dx * R * 0.6, vy: Math.sin(a) * d * 9 + dy * R * 0.4, r0: R * 0.30, r1: R * (i < 2 ? 0.62 : rnd(0.20, 0.48)), h: (i < 2 ? 0.85 : 0.62) * T, life: 0.13, c: col() }); }
    const nf = Math.round((small ? 4 : 8 + 5 * power) * (0.7 + 0.3 * q)); const gusts = [0, 1, 2, 3].map(() => rnd(0, 6.283));
    for (let i = 0; i < nf; i++) {
      const a = i % 3 ? gusts[i % 4] + rnd(-0.55, 0.55) : rnd(0, 6.283); const long = Math.pow(Math.random(), 2.4); const bias = 1 + 0.4 * Math.cos(a - lean); const L = R * (0.95 + 1.35 * long) * bias * (0.85 + 0.2 * power); const r = R * (0.17 - 0.10 * long) * rnd(0.75, 1.25); const life = rnd(0.12, 0.2);
      jet({ vx: Math.cos(a) * L * 11, vy: Math.sin(a) * L * 11, drag: 11, r0: r * 2.3, r1: r * 0.30, h: 0.60 * T, life, tip: r * rnd(0.55, 1.05), c: col() });
      if (!small) for (let k = 0, n = 1 + Math.floor(Math.random() * 3); k < n; k++) { const e = L * (1.16 + k * rnd(0.14, 0.26)); jet({ vx: Math.cos(a + rnd(-0.05, 0.05)) * e * 11, vy: Math.sin(a + rnd(-0.05, 0.05)) * e * 11, drag: 11, r0: r, r1: r * rnd(0.35, 0.75) * Math.pow(0.72, k), h: 0.42 * T, life: life + 0.02 * k, late: 0.01, bead: true, c: col() }); }
    }
    const B = J.bits; if (B) { const n = small ? 3 : Math.round(B.n * (B.core ? 1 : 0.7 + 0.5 * power)); const bc = liquidColor(B.color); for (let i = 0; i < n; i++) { const a = rnd(0, 6.283); const d = R * (B.core ? 0.36 : 1.35) * Math.sqrt(Math.random()); const r = R * B.r * rnd(0.75, 1.3); jet({ vx: Math.cos(a) * d * 9, vy: Math.sin(a) * d * 9, r0: r, r1: r, h: B.h, life: 0.14, late: B.core ? 0.03 : 0.10, bead: !B.core, c: bc }); } }
    const nd = Math.round((small ? 6 : 26 + 26 * power) * q); for (let i = 0; i < nd && this.drops.length < this.lim().drops; i++) { const a = rnd(0, 6.283); const sp = R * rnd(3.5, 13) * (0.8 + 0.3 * power); this.drops.push({ x: x + Math.cos(a) * R * 0.4, y: y + Math.sin(a) * R * 0.4, vx: Math.cos(a) * sp + dx * 90, vy: Math.sin(a) * sp * 0.9 - R * 2.2 + dy * 40, r: R * Math.pow(Math.random(), 3) * 0.12 + 1.1, z: rnd(-0.4, 1.5), life: rnd(0.5, 1.1), stick: Math.random() < 0.42 ? rnd(0.06, 0.34) : 9, h: 0.62 * T, c: col(), clip }); }
    const nr = small ? 0 : Math.round((3 + 4 * power) * (J.run || 1)); for (let i = 0; i < nr && this.drips.length < 40; i++) this.drips.push({ x: x + R * rnd(-0.85, 0.85), y: y + R * rnd(-0.05, 0.55), r: R * rnd(0.055, 0.115) + 1.2, len: R * rnd(0.6, 2.6) * (0.7 + 0.4 * power), gone: 0, v: 0, top: rnd(70, 210) * (T > 1.2 ? 0.45 : 1), wait: rnd(0.08, 0.75), h: 0.55 * T, c: col(), ph: rnd(0, 9), clip });
    this.wet = Math.max(this.wet, Math.min(2.3, (small ? 0.7 : 1.45) * T)); this.age = 0; this.load = Math.min(8, this.load + (small ? 0.4 : 1));
  }
  shatter({ id, x, y, size, rot, dir, power = 1, clip = null, k = 1 }) {
    const m = this.model(id); if (this.dead || !m || !m.pieces.length) return; const all = m.pieces; const n = Math.max(2, Math.round(all.length * k * (this.quality === 'high' ? 1 : 0.7)));
    for (let i = 0; i < all.length && i < n + 1; i++) {
      if (this.pieces.length >= this.lim().pieces) this.pieces.shift(); const at = apply3(rot || ID3, all[i].at); const a = Math.atan2(-at[1], at[0]) + rnd(-0.35, 0.35); const sp = size * rnd(1.8, 5.2) * (0.8 + 0.25 * power); const near = i % 4 === 1;
      this.pieces.push({ key: `${id}#${i}`, m: all[i], x: x + at[0] * size * 0.42, y: y - at[1] * size * 0.42, vx: Math.cos(a) * sp + (dir ? dir.x * 60 : 0), vy: Math.sin(a) * sp * 0.8 - rnd(90, 240), size, zoom: near ? rnd(0.7, 1.5) : rnd(-0.35, 0.15), rot: rot || ID3, ax: [rnd(-1, 1), rnd(-1, 1), rnd(-0.6, 0.6)], w: rnd(4, 13) * (Math.random() < 0.5 ? -1 : 1), life: rnd(0.75, 1.15), clip });
    }
  }
  body({ id, x, y, size, rot, vx = 0, vy = 0, grav = 980, zoom = 0, spin = 5, life = 0.95, flat = 0, clip = null }) { if (this.dead) return; if (this.pieces.length >= this.lim().pieces) this.pieces.shift(); this.pieces.push({ id, x, y, vx, vy, grav, zoom, size, rot: rot || ID3, ax: [rnd(-0.6, 0.6), rnd(-0.5, 0.5), rnd(0.4, 1)], w: spin, life, flat, clip, age: 0 }); }
  draw(o) { if (!this.dead) this.queue.push(o); }
  put(x, y, ra, rb, c, s, h, col) { if (this.nb >= MAX_BLOBS || !(ra > 0.2)) return; const b = this.blobs; const o = this.nb++ * F; const k = 1; b[o] = x * k; b[o + 1] = y * k; b[o + 2] = ra; b[o + 3] = Math.max(0.9, rb); b[o + 4] = c; b[o + 5] = s; b[o + 6] = h; b[o + 7] = col[0]; b[o + 8] = col[1]; b[o + 9] = col[2]; }
  inside(p, r) { return !p.clip || (p.x - r > p.clip.x0 && p.x + r < p.clip.x1); }
  flush(to) {
    if (!this.nb) return; const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, to.f); gl.viewport(0, 0, this.fw, this.fh); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.disable(gl.DEPTH_TEST);
    gl.useProgram(this.pDep.p); gl.uniform2f(this.pDep.u.uView, this.w, this.h); gl.bindVertexArray(this.vDep); gl.bindBuffer(gl.ARRAY_BUFFER, this.bDep); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.blobs, 0, this.nb * F); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.nb); this.nb = 0;
  }
  quad(prog, to, tex) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.useProgram(prog.p); gl.bindVertexArray(this.vQuad); tex.forEach(([n, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(prog.u[n], i); }); if (prog.u.uFlip) gl.uniform1f(prog.u.uFlip, to ? 1 : -1); if (prog.u.uPx) gl.uniform2f(prog.u.uPx, 1 / this.fw, 1 / this.fh); }
  update(dt) {
    if (this.dead || !this.A) return; const gl = this.gl; if (gl.isContextLost()) { this.dead = true; return; } dt = Math.min(dt, 0.05);
    if (this.liquidBusy()) {
      this.age += dt; this.load = Math.max(0, this.load - dt * 2.5); const dry = DRY * (1 + this.age * 0.65 + this.load * 0.22);
      gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.viewport(0, 0, this.fw, this.fh); this.quad(this.pSim, this.B, [['uP', this.A.t]]); gl.uniform1f(this.pSim.u.uDt, dt); gl.uniform1f(this.pSim.u.uDry, dry); gl.uniform1f(this.pSim.u.uSag, 15 * (this.fh / this.h)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); [this.A, this.B] = [this.B, this.A];
      this.wet = Math.max(0, this.wet - dry * dt * 0.55);
      for (let i = this.jets.length - 1; i >= 0; i--) {
        const j = this.jets[i]; if (j.late > 0) { j.late -= dt; continue; } const ox = j.x, oy = j.y; const st = Math.min(dt, j.life - j.t); j.t += st; const k = Math.exp(-j.drag * st); j.x += (j.vx * (1 - k)) / j.drag; j.y += (j.vy * (1 - k)) / j.drag; j.vx *= k; j.vy *= k;
        const f = clamp(j.t / j.life, 0, 1); const r = j.r0 + (j.r1 - j.r0) * f; const d = Math.hypot(j.x - ox, j.y - oy); const c = d > 0.01 ? (j.x - ox) / d : 1; const s = d > 0.01 ? (j.y - oy) / d : 0;
        if (this.inside(j, r)) { if (j.bead) { if (f >= 1) this.put(j.x, j.y, r * 1.25, r * 0.8, c, s, j.h * 1.6, j.c); } else { const amt = j.tip ? Math.min(1, (d + r) / (r * 5)) : st / j.life; this.put((j.x + ox) / 2, (j.y + oy) / 2, r + d / 2, r, c, s, j.h * amt * (j.tip ? 1.1 : 1.35), j.c); } }
        if (f >= 1) { if (j.tip && this.inside(j, j.tip)) this.put(j.x, j.y, j.tip, j.tip, 1, 0, j.h * 0.95, j.c); this.jets.splice(i, 1); }
      }
      for (let i = this.drips.length - 1; i >= 0; i--) {
        const p = this.drips[i]; if (p.wait > 0) { p.wait -= dt; continue; } const want = p.top * (0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(p.ph + p.gone * 0.09), 2)) * (1 - 0.75 * Math.pow(p.gone / p.len, 3)); p.v += (want - p.v) * Math.min(1, dt * 6); const dy = p.v * dt; p.y += dy; p.x += Math.sin(p.ph + p.gone * 0.05) * dy * 0.10; p.gone += dy; p.old = (p.old || 0) + dt;
        if (this.inside(p, p.r)) this.put(p.x, p.y - dy / 2 - p.r * 0.5, dy / 2 + p.r * 0.9, p.r * 0.62, 0, 1, p.h * Math.min(1, (dy + 0.4) / (p.r * 1.8)) * 0.62, p.c);
        if (p.gone >= p.len || p.old > 2.6 || p.y > this.h + 20) { if (this.inside(p, p.r)) this.put(p.x, p.y, p.r * 1.35, p.r * 1.05, 0, 1, p.h * 1.15, p.c); this.drips.splice(i, 1); }
      }
      for (let i = this.drops.length - 1; i >= 0; i--) {
        const p = this.drops[i]; p.life -= dt; p.stick -= dt; const k = Math.exp(-1.6 * dt); p.vx *= k; p.vy = p.vy * k + 950 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r *= 1 + p.z * dt * 0.9;
        if (p.stick <= 0) { if (this.inside(p, p.r * 1.5)) { const sp = Math.hypot(p.vx, p.vy) || 1; const e = 1 + Math.min(0.9, sp / 700); this.put(p.x, p.y, p.r * 1.35 * e, p.r * 1.3, p.vx / sp, p.vy / sp, p.h * 1.15, p.c); if (p.r > 4.2 && this.drips.length < 40 && Math.random() < 0.3) this.drips.push({ x: p.x, y: p.y, r: p.r * 0.5, len: rnd(14, 60), gone: 0, v: 0, top: rnd(50, 120), wait: rnd(0.15, 0.6), h: p.h * 0.8, c: p.c, ph: rnd(0, 9), clip: p.clip }); } this.drops.splice(i, 1); continue; }
        if (p.life <= 0 || p.y > this.h + 30) this.drops.splice(i, 1);
      }
      this.flush(this.A);
    }
    for (let i = this.pieces.length - 1; i >= 0; i--) { const p = this.pieces[i]; p.life -= dt; p.age = (p.age || 0) + dt; if (p.life <= 0 || p.y > this.h + p.size * 2 || !this.inside(p, 0)) { this.pieces.splice(i, 1); continue; } p.vy += (p.grav === undefined ? 1050 : p.grav) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.size *= 1 + p.zoom * dt; p.rot = mul3(rotAxis(p.ax, p.w * dt), p.rot); }
  }
  frame() { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); }
  renderLiquid() {
    if (this.dead || !this.A || !this.liquidBusy()) return false; const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.D.f); gl.viewport(0, 0, this.fw, this.fh); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    for (const p of this.drops) { const sp = Math.hypot(p.vx, p.vy) || 1; const e = 1 + Math.min(1.5, sp / 380); if (!this.inside(p, p.r * e)) continue; const ux = p.vx / sp, uy = p.vy / sp; const a = Math.min(1, p.life * 5);
      this.put(p.x, p.y, p.r * 1.3, p.r * 1.25, ux, uy, 0.8 * a, p.c); if (p.r > 1.6) this.put(p.x - ux * p.r * e, p.y - uy * p.r * e, p.r * e * 1.05, p.r * 0.55, ux, uy, 0.26 * a, p.c); }
    for (const p of this.drips) if (p.wait <= 0 && this.inside(p, p.r * 1.3)) this.put(p.x, p.y, p.r * (1.35 + Math.min(0.8, p.v / 160)), p.r * 1.15, 0, 1, p.h * 1.25, p.c);
    this.flush(this.D);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.viewport(0, 0, this.fw, this.fh); this.quad(this.pMerge, this.M, [['uP', this.A.t], ['uD', this.D.t]]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    this.frame(); this.quad(this.pLiq, null, [['uM', this.M.t]]); gl.uniform1f(this.pLiq.u.uRelief, 15 * (this.fw / this.w)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null); return true;
  }
  renderModels() {
    const list = []; if (this.dead) { this.queue.length = 0; return false; }
    for (const p of this.pieces) { const a = Math.min(1, p.life / 0.18); if (p.id) { const m = this.model(p.id); if (m) m.parts.forEach((x, i) => list.push([this.mesh(`${p.id}:${i}`, x), p.x, p.y, p.size * m.size, p.rot, p.flat ? squash(p.flat * Math.max(0.35, 1 - p.age * 2), null) : ID3, a, i > 0])); } else list.push([this.mesh(p.key, p.m), p.x, p.y, p.size, p.rot, ID3, a, false]); }
    for (const o of this.queue) { const m = this.model(o.id); if (m) m.parts.forEach((x, i) => list.push([this.mesh(`${o.id}:${i}`, x), o.x, o.y, o.size * m.size, o.rot, o.sq || ID3, o.alpha === undefined ? 1 : o.alpha, i > 0])); }
    this.queue.length = 0; if (!list.length) return false; const gl = this.gl; const u = this.pMod.u; this.frame(); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(this.pMod.p); gl.uniform2f(u.uView, this.w, this.h); gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform1f(u.uDim, 1);
    let slot = -1; const step = 2 / (list.length + 2);
    for (const [m, x, y, size, rot, sq, alpha, same] of list) { if (!same) slot++; gl.uniform2f(u.uAt, x, y); gl.uniform1f(u.uSize, size); gl.uniformMatrix3fv(u.uRot, false, rot); gl.uniformMatrix3fv(u.uSq, false, sq); gl.uniform2f(u.uDepth, 1 - step * (slot + 1), step * 0.45); gl.uniform1i(u.uMat, m.mat); gl.uniform1f(u.uAlpha, alpha); if (m.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, m.tex); gl.uniform1i(u.uTex, 0); } gl.bindVertexArray(m.v); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); }
    gl.bindVertexArray(null); gl.disable(gl.DEPTH_TEST); return true;
  }
  stats() { return { quality: this.quality, wet: +this.wet.toFixed(2), jets: this.jets.length, drops: this.drops.length, drips: this.drips.length, pieces: this.pieces.length, dead: this.dead, fluid: `${this.fw}x${this.fh}` }; }
}
function pose(id, r, seedAxis) {
  const m = buildModel(id); if (!m) return ID3; const tilt = rotAxis([1, 0, 0], m.tilt || 0);
  if (m.upright) return mul3(rotAxis([0.15, 0.25, 1], Math.sin(r) * 0.55), tilt);
  if (m.side) return mul3(rotAxis([0.25, 1, 0.2], Math.sin(r * 0.7) * 0.7), rotAxis([0, 0, 1], -r * 0.5));
  if (m.flat) return mul3(rotAxis([0.75, 0.35, 0.55], r * 0.55), tilt);
  return mul3(rotAxis(seedAxis || [0.7, 0.3, 0.6], r), tilt);
}
function createFx3D(quality) {
  if (typeof document === 'undefined' || !FX3D_LIMITS[quality] || typeof WebGL2RenderingContext === 'undefined') return null;
  try {
    const canvas = document.createElement('canvas'); const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true });
    if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;
    return new Fx3D(canvas, gl, quality);
  } catch (e) { return null; }
}
return { FX3D_LIMITS, rotAxis, mul3, squash, Fx3D, pose, createFx3D };
})();
M['core/sound.js'] = (() => {
let audioCtx = null;
function ac() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state !== 'running') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}
const UNLOCK_EVENTS = ['pointerdown', 'touchstart', 'touchend', 'mousedown', 'click', 'keydown'];
function unlockAudio() {
  const ctx = ac();
  if (!ctx) return;
  try {
    const buf = ctx.createBuffer(1, 1, 22050); const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination); src.start(0);
  } catch (e) { /* sin búfer silencioso: el resume() de ac() ya basta en la mayoría de navegadores */ }
  if (ctx.state === 'running') return;
  ctx.resume().catch(() => {});
}
function isAudioUnlocked() { return !!audioCtx && audioCtx.state === 'running'; }
function installAudioUnlock(target) {
  const doc = target || (typeof document !== 'undefined' ? document : null);
  if (!doc || doc.__beefAudioUnlock) return false;
  doc.__beefAudioUnlock = true;
  const handler = () => { if (!isAudioUnlocked()) unlockAudio(); };
  UNLOCK_EVENTS.forEach((ev) => doc.addEventListener(ev, handler, { capture: true, passive: true }));
  if (typeof document !== 'undefined' && doc === document) document.addEventListener('visibilitychange', () => { if (!document.hidden && audioCtx && audioCtx.state !== 'running') audioCtx.resume().catch(() => {}); });
  return true;
}
if (typeof window !== 'undefined' && typeof document !== 'undefined') installAudioUnlock();
let bus = null;
function busFor(ctx) {
  if (bus && bus.ctx === ctx) return bus;
  bus = { ctx, input: ctx.destination, send: null };
  try {
    const input = ctx.createGain();
    if (input.gain && input.gain.setValueAtTime) input.gain.setValueAtTime(0.9, ctx.currentTime || 0);
    let outNode = ctx.destination;
    if (typeof ctx.createDynamicsCompressor === 'function') {
      const comp = ctx.createDynamicsCompressor();
      try { comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.18; } catch (e) { /* parámetros opcionales */ }
      const up = ctx.createGain(); up.gain.value = 2.6; const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.09; comp.connect(up); up.connect(lim); lim.connect(ctx.destination); outNode = comp;
    }
    input.connect(outNode);
    let send = null;
    if (typeof ctx.createDelay === 'function') {
      send = ctx.createGain(); const dl = ctx.createDelay(0.6); const fb = ctx.createGain(); const lp = ctx.createBiquadFilter();
      dl.delayTime.value = 0.11; fb.gain.value = 0.42; lp.type = 'lowpass'; lp.frequency.value = 1900;
      send.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(outNode);
    }
    bus = { ctx, input, send };
  } catch (e) { /* sin bus: salida directa */ }
  return bus;
}
function connectOut(ctx, node, sendAmt) {
  const b = busFor(ctx);
  node.connect(b.input);
  if (sendAmt > 0 && b.send) { try { const g = ctx.createGain(); g.gain.setValueAtTime(sendAmt, ctx.currentTime); node.connect(g); g.connect(b.send); } catch (e) { /* sin envío */ } }
}
let tune = 1;
function playTone({ freq = 200, endFreq = null, dur = 0.15, type = 'square', vol = 0.06, filterFreq = null, filterQ = 1, at = 0, send = 0 }) {
  freq *= tune; if (endFreq !== null) endFreq *= tune;
  const ctx = ac();
  if (!ctx || ctx.state !== 'running') return;
  try {
    const now = ctx.currentTime + Math.max(0, at);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(10, endFreq), now + dur);
    }
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    if (filterFreq) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, now);
      filter.Q.value = filterQ;
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }
    connectOut(ctx, gain, send);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  } catch (e) { /* ignore */ }
}
function playNoise({ dur = 0.12, vol = 0.05, filterType = 'bandpass', filterFreq = 800, filterQ = 3, at = 0, send = 0, sweepTo = null }) {
  const ctx = ac();
  if (!ctx || ctx.state !== 'running') return;
  try {
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    const now = ctx.currentTime + Math.max(0, at);
    filter.frequency.value = filterFreq * tune;
    if (sweepTo && filter.frequency.exponentialRampToValueAtTime) { filter.frequency.setValueAtTime(filterFreq * tune, now); filter.frequency.exponentialRampToValueAtTime(sweepTo * tune, now + dur); }
    filter.Q.value = filterQ;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    noise.connect(filter);
    filter.connect(gain);
    connectOut(ctx, gain, send);
    noise.start(now);
    noise.stop(now + dur + 0.02);
  } catch (e) { /* ignore */ }
}
const MAX_SOUND_EVENTS = 6;
const voices = [];
const voiceStats = { played: 0, dropped: 0, stolen: 0 };
const clockMs = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
function admitVoice(pri, durMs) {
  const t = clockMs();
  for (let i = voices.length - 1; i >= 0; i--) if (voices[i].until <= t) voices.splice(i, 1);
  if (voices.length >= MAX_SOUND_EVENTS) {
    let low = 0; for (let i = 1; i < voices.length; i++) if (voices[i].pri < voices[low].pri) low = i;
    if (voices[low].pri >= pri || pri < 3) { voiceStats.dropped++; return false; }
    voices.splice(low, 1); voiceStats.stolen++;
  }
  voices.push({ until: t + durMs, pri }); voiceStats.played++;
  return true;
}
const BAND_LEVEL = { light: 1, solid: 2, heavy: 3, event: 4, legend: 5, final: 6 };
const BAND_ALIASES = { small: 'light', big: 'solid', huge: 'heavy' };
const FAMILY_ALIASES = { splat: 'wet', foam: 'soft', glass: 'crack' };
const MATERIAL_HIT = {
  wet: (L, v, s) => { playNoise({ dur: 0.15 * v, vol: L(0.095), filterType: 'bandpass', filterFreq: 1900, sweepTo: 420, filterQ: 1.8, send: s }); drops(L, 2); playTone({ freq: 220, endFreq: 70, dur: 0.1 * v, type: 'sine', vol: L(0.06) }); },
  mud: (L, v, s) => { playNoise({ dur: 0.17 * v, vol: L(0.095), filterType: 'lowpass', filterFreq: 900, sweepTo: 240, send: s }); playTone({ freq: 140, endFreq: 45, dur: 0.14 * v, type: 'sine', vol: L(0.07) }); },
  splash: (L, v, s) => { playNoise({ dur: 0.22 * v, vol: L(0.07), filterType: 'bandpass', filterFreq: 3200, sweepTo: 900, filterQ: 0.9, send: s }); [640, 860, 1120].forEach((f, i) => playTone({ freq: f, endFreq: f * 1.6, dur: 0.05, type: 'sine', vol: L(0.025), at: 0.03 + i * 0.035 })); },
  squelch: (L, v, s) => { playTone({ freq: 320, endFreq: 110, dur: 0.16 * v, type: 'triangle', vol: L(0.05), filterFreq: 900, filterQ: 6 }); playNoise({ dur: 0.18 * v, vol: L(0.065), filterType: 'bandpass', filterFreq: 420, sweepTo: 1300, filterQ: 5, send: s }); },
  paint: (L, v, s) => { playNoise({ dur: 0.09 * v, vol: L(0.07), filterType: 'bandpass', filterFreq: 1250, filterQ: 1.2, send: s }); playNoise({ dur: 0.08 * v, vol: L(0.05), filterType: 'bandpass', filterFreq: 700, filterQ: 2, at: 0.04 }); playTone({ freq: 180, endFreq: 60, dur: 0.1 * v, type: 'sine', vol: L(0.05) }); },
  soft: (L, v, s) => { playNoise({ dur: 0.16 * v, vol: L(0.045), filterType: 'highpass', filterFreq: 2000, send: s }); playTone({ freq: 240, endFreq: 140, dur: 0.1, type: 'sine', vol: L(0.035) }); },
  hiss: (L, v, s) => { playNoise({ dur: 0.28 * v, vol: L(0.04), filterType: 'highpass', filterFreq: 3000, send: s }); playNoise({ dur: 0.12, vol: L(0.04), filterType: 'bandpass', filterFreq: 900, filterQ: 1 }); },
  crack: (L, v, s) => { playNoise({ dur: 0.06 * v, vol: L(0.08), filterType: 'highpass', filterFreq: 3200, send: s }); [2400, 3150, 4200].forEach((f, i) => playTone({ freq: f, endFreq: f * 0.97, dur: 0.12 + 0.05 * i, type: 'sine', vol: L(0.022), at: 0.02 + i * 0.03, send: s })); },
  crunch: (L, v, s) => { [[0, 1800], [0.03, 1200], [0.06, 2400]].forEach(([at, f]) => playNoise({ dur: 0.05, vol: L(0.06), filterType: 'bandpass', filterFreq: f, filterQ: 3, at, send: s })); },
  clatter: (L, v, s) => { [[0, 1800], [0.045, 1100], [0.095, 2400], [0.14, 1500]].forEach(([at, f]) => playNoise({ dur: 0.07, vol: L(0.055), filterType: 'bandpass', filterFreq: f, filterQ: 4, at, send: s })); playTone({ freq: 190, endFreq: 70, dur: 0.14, type: 'square', vol: L(0.04), filterFreq: 900 }); },
  slap: (L, v, s) => { playTone({ freq: 160, endFreq: 55, dur: 0.16 * v, type: 'sine', vol: L(0.09) }); playNoise({ dur: 0.1, vol: L(0.06), filterType: 'lowpass', filterFreq: 1200, send: s }); },
  clang: (L, v, s) => { [[520, 0.5], [1310, 0.35], [2080, 0.25]].forEach(([f, d]) => playTone({ freq: f, endFreq: f * 0.995, dur: d * v, type: 'sine', vol: L(0.035), send: s + 0.15 })); playNoise({ dur: 0.05, vol: L(0.05), filterType: 'highpass', filterFreq: 2500 }); },
  thud: (L, v, s) => { playTone({ freq: 115, endFreq: 38, dur: 0.2 * v, type: 'sine', vol: L(0.1) }); playNoise({ dur: 0.08 * v, vol: L(0.05), filterType: 'lowpass', filterFreq: 650, send: s }); },
  zap: (L, v, s) => { playTone({ freq: 900, endFreq: 120, dur: 0.16 * v, type: 'sawtooth', vol: L(0.045), filterFreq: 2600 }); [0, 0.035, 0.07].forEach((at) => playNoise({ dur: 0.03, vol: L(0.04), filterType: 'bandpass', filterFreq: 2600, filterQ: 4, at, send: s })); },
  hum: (L, v, s) => { playTone({ freq: 300, endFreq: 90, dur: 0.26 * v, type: 'triangle', vol: L(0.05), filterFreq: 1400, filterQ: 8, send: s }); playTone({ freq: 600, endFreq: 150, dur: 0.2 * v, type: 'sine', vol: L(0.03) }); },
  blip: (L, v, s) => { [880, 660, 440, 330].forEach((f, i) => playTone({ freq: f, endFreq: f, dur: 0.04, type: 'square', vol: L(0.03), filterFreq: 3000, at: i * 0.035, send: s })); },
  sizzle: (L, v, s) => { playNoise({ dur: 0.32 * v, vol: L(0.045), filterType: 'highpass', filterFreq: 2600, send: s }); playNoise({ dur: 0.16, vol: L(0.06), filterType: 'lowpass', filterFreq: 420 }); },
  boom: (L, v, s) => { playNoise({ dur: 0.45 * v, vol: L(0.1), filterType: 'lowpass', filterFreq: 320, send: s + 0.1 }); playTone({ freq: 82, endFreq: 28, dur: 0.45 * v, type: 'sine', vol: L(0.1) }); playNoise({ dur: 0.05, vol: L(0.05), filterType: 'highpass', filterFreq: 2000 }); },
  pop: (L, v, s) => { playTone({ freq: 760, endFreq: 320, dur: 0.07, type: 'triangle', vol: L(0.06) }); [0.02, 0.06, 0.1].forEach((at) => playNoise({ dur: 0.04, vol: L(0.035), filterType: 'highpass', filterFreq: 2600, at, send: s })); },
  chime: (L, v, s) => { [1320, 1760, 2640].forEach((f, i) => playTone({ freq: f, endFreq: f, dur: 0.3 + i * 0.08, type: 'sine', vol: L(0.03), at: i * 0.04, send: s + 0.2 })); playNoise({ dur: 0.05, vol: L(0.03), filterType: 'highpass', filterFreq: 3500 }); },
  meat: (L, v, s) => { playTone({ freq: 140, endFreq: 40, dur: 0.3, type: 'sine', vol: L(0.1) }); playNoise({ dur: 0.18, vol: L(0.08), filterType: 'bandpass', filterFreq: 600, filterQ: 3, send: s }); },
};
function drops(L, n) { for (let i = 0; i < n; i++) { const f = 900 + Math.random() * 900; playTone({ freq: f, endFreq: f * 1.5, dur: 0.035, type: 'sine', vol: L(0.018), at: 0.11 + i * 0.07 + Math.random() * 0.05 }); } }
const DEBRIS = { crack: [4200, 'highpass'], crunch: [1700, 'bandpass'], clatter: [2100, 'bandpass'], clang: [3000, 'bandpass'], boom: [900, 'bandpass'] };
const SOUND_FAMILIES = Object.freeze(Object.keys(MATERIAL_HIT));
const PENTATONIC_FREQS = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];
const sfx = {
  hit: (itemId) => {
    if (itemId === 'fire' || itemId === 'blowtorch') {
      playNoise({ dur: 0.22, vol: 0.07, filterType: 'lowpass', filterFreq: 600 });
      playTone({ freq: 140, endFreq: 45, dur: 0.18, type: 'sawtooth', vol: 0.06 });
    } else if (itemId === 'tomato') {
      playNoise({ dur: 0.09, vol: 0.09, filterType: 'bandpass', filterFreq: 1000, filterQ: 3 });
      playTone({ freq: 280, endFreq: 95, dur: 0.08, type: 'square', vol: 0.05, filterFreq: 1400 });
    } else if (itemId === 'egg') {
      playNoise({ dur: 0.05, vol: 0.07, filterType: 'highpass', filterFreq: 2600 });
      setTimeout(() => { playNoise({ dur: 0.12, vol: 0.07, filterType: 'bandpass', filterFreq: 700, filterQ: 3 }); playTone({ freq: 180, endFreq: 60, dur: 0.14, type: 'sine', vol: 0.08 }); }, 35);
    } else if (itemId === 'fish') {
      playTone({ freq: 150, endFreq: 52, dur: 0.18, type: 'sine', vol: 0.1 });
      playNoise({ dur: 0.15, vol: 0.07, filterType: 'lowpass', filterFreq: 900 });
    } else if (itemId === 'trash') {
      [[0, 1800], [45, 1100], [95, 2400]].forEach(([delay, f]) => setTimeout(() => playNoise({ dur: 0.07, vol: 0.06, filterType: 'bandpass', filterFreq: f, filterQ: 4 }), delay));
      playTone({ freq: 190, endFreq: 70, dur: 0.14, type: 'square', vol: 0.05, filterFreq: 900 });
    } else if (itemId === 'ultimate') {
      playTone({ freq: 72, endFreq: 24, dur: 0.65, type: 'sawtooth', vol: 0.15 });
      playNoise({ dur: 0.5, vol: 0.12, filterType: 'lowpass', filterFreq: 420 });
    } else if (itemId === 'freeze') {
      playNoise({ dur: 0.28, vol: 0.06, filterType: 'highpass', filterFreq: 2200 });
      playTone({ freq: 620, endFreq: 280, dur: 0.25, type: 'triangle', vol: 0.05 });
    } else if (itemId === 'emp') {
      playTone({ freq: 440, endFreq: 110, dur: 0.20, type: 'sawtooth', vol: 0.08 });
      playNoise({ dur: 0.15, vol: 0.06, filterType: 'bandpass', filterFreq: 1400 });
    } else {
      playTone({ freq: 210, endFreq: 65, dur: 0.12, type: 'square', vol: 0.06, filterFreq: 900 });
      playNoise({ dur: 0.06, vol: 0.04, filterType: 'bandpass', filterFreq: 950 });
    }
  },
  crit: () => {
    playTone({ freq: 85, endFreq: 35, dur: 0.35, type: 'sine', vol: 0.12 });
    playTone({ freq: 380, endFreq: 140, dur: 0.22, type: 'sawtooth', vol: 0.07, filterFreq: 1500 });
    playNoise({ dur: 0.18, vol: 0.09, filterType: 'bandpass', filterFreq: 1200, filterQ: 2 });
    setTimeout(() => {
      playTone({ freq: 620, endFreq: 310, dur: 0.16, type: 'triangle', vol: 0.06 });
    }, 50);
  },
  combo: (streak = 1) => {
    const idx = Math.min(PENTATONIC_FREQS.length - 1, Math.max(0, (streak - 1) % PENTATONIC_FREQS.length));
    const freq = PENTATONIC_FREQS[idx];
    playTone({ freq, endFreq: freq * 1.05, dur: 0.14, type: 'triangle', vol: 0.06 });
    playTone({ freq: freq * 2, dur: 0.08, type: 'sine', vol: 0.03 });
  },
  splat: () => {
    playNoise({ dur: 0.16, vol: 0.09, filterType: 'bandpass', filterFreq: 680, filterQ: 3 });
    playTone({ freq: 190, endFreq: 50, dur: 0.12, type: 'sine', vol: 0.07 });
  },
  hate: () => playTone({ freq: 240, endFreq: 160, dur: 0.10, type: 'sine', vol: 0.06 }),
  kill: () => {
    playTone({ freq: 95, endFreq: 30, dur: 0.45, type: 'sawtooth', vol: 0.14 });
    playTone({ freq: 55, endFreq: 20, dur: 0.55, type: 'sine', vol: 0.16 });
    playNoise({ dur: 0.30, vol: 0.10, filterType: 'lowpass', filterFreq: 500 });
    setTimeout(() => {
      playTone({ freq: 110, endFreq: 40, dur: 0.35, type: 'sawtooth', vol: 0.08 });
    }, 110);
  },
  coin: () => {
    playTone({ freq: 1320, endFreq: 1320, dur: 0.18, type: 'sine', vol: 0.05 });
    playTone({ freq: 1760, endFreq: 1760, dur: 0.22, type: 'triangle', vol: 0.04 });
  },
  levelup: () => {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((f, i) => {
      setTimeout(() => {
        playTone({ freq: f, endFreq: f * 1.02, dur: 0.20, type: 'triangle', vol: 0.08 });
        playTone({ freq: f * 2, dur: 0.12, type: 'sine', vol: 0.04 });
      }, i * 75);
    });
  },
  unlock: () => {
    playTone({ freq: 523.25, endFreq: 523.25, dur: 0.12, type: 'triangle', vol: 0.06 });
    setTimeout(() => playTone({ freq: 783.99, endFreq: 783.99, dur: 0.18, type: 'triangle', vol: 0.07 }), 80);
  },
  raid: () => {
    playTone({ freq: 160, endFreq: 130, dur: 0.22, type: 'sawtooth', vol: 0.08 });
    setTimeout(() => playTone({ freq: 160, endFreq: 130, dur: 0.22, type: 'sawtooth', vol: 0.08 }), 200);
  },
  clean: () => {
    playTone({ freq: 1046.5, endFreq: 1200, dur: 0.15, type: 'sine', vol: 0.06 });
    setTimeout(() => playTone({ freq: 1318.5, endFreq: 1450, dur: 0.18, type: 'sine', vol: 0.05 }), 40);
    setTimeout(() => playTone({ freq: 1567.98, endFreq: 1700, dur: 0.22, type: 'triangle', vol: 0.05 }), 90);
  },
  whoosh: () => {
    playNoise({ dur: 0.18, vol: 0.04, filterType: 'bandpass', filterFreq: 1100, filterQ: 2 });
    playTone({ freq: 350, endFreq: 180, dur: 0.15, type: 'sine', vol: 0.03 });
  },
  tick: () => playTone({ freq: 880, endFreq: 760, dur: 0.05, type: 'square', vol: 0.03, filterFreq: 1800 }),
  defeat: () => {
    [392, 330, 262].forEach((f, i) => setTimeout(() => playTone({ freq: f, endFreq: f * 0.96, dur: 0.28, type: 'triangle', vol: 0.06 }), i * 110));
  },
  ultimate: () => {
    playTone({ freq: 60, endFreq: 22, dur: 0.9, type: 'sawtooth', vol: 0.16 });
    playNoise({ dur: 0.6, vol: 0.12, filterType: 'lowpass', filterFreq: 380 });
    setTimeout(() => playTone({ freq: 160, endFreq: 130, dur: 0.22, type: 'sawtooth', vol: 0.08 }), 180);
    setTimeout(() => playTone({ freq: 160, endFreq: 130, dur: 0.22, type: 'sawtooth', vol: 0.08 }), 380);
  },
  throwImpact: (preset = 'wet_light', { crit = false, finalBlow = false, streak = 0 } = {}) => {
    const [fam0, size] = String(preset).split('_');
    const band = BAND_ALIASES[size] || size || 'light';
    const B = BAND_LEVEL[band] || 1;
    if (!admitVoice(B, 120 + B * 140)) return;
    const family = FAMILY_ALIASES[fam0] || fam0;
    const v = [0, 1, 1.15, 1.28, 1.4, 1.5, 1.6][B];
    const L = (n) => Math.min(0.2, n * v);
    const send = B >= 4 ? 0.28 + (B - 4) * 0.12 : B === 3 ? 0.12 : 0;
    const step = [0, 2, 4, 7, 9, 12][Math.min(5, Math.max(0, streak - 1))];
    tune = Math.pow(2, step / 12) * (0.94 + Math.random() * 0.12);
    playNoise({ dur: 0.012, vol: L(0.07), filterType: 'highpass', filterFreq: 2200 });
    MATERIAL_HIT[family] ? MATERIAL_HIT[family](L, v, send) : MATERIAL_HIT.wet(L, v, send);
    const deb = DEBRIS[family]; if (deb) for (let i = 0; i < 1 + B; i++) playNoise({ dur: 0.03, vol: L(0.03) * (1 - i * 0.12), filterType: deb[1], filterFreq: deb[0] * (0.75 + Math.random() * 0.5), filterQ: 5, at: 0.2 + i * 0.08 + Math.random() * 0.05, send });
    tune = 1;
    if (B >= 2) playTone({ freq: 130, endFreq: 48, dur: 0.12 + 0.04 * B, type: 'sine', vol: L(0.07), at: 0.005 });
    if (B >= 3) playTone({ freq: 62, endFreq: 26, dur: 0.3 + 0.1 * B, type: 'sine', vol: L(0.1), at: 0.01 });
    if (B >= 4) playNoise({ dur: 0.6 + 0.2 * (B - 4), vol: L(0.035), filterType: 'lowpass', filterFreq: 650, filterQ: 0.7, at: 0.04, send: send + 0.2 });
    if (B >= 5) [523.25, 659.25, 783.99].forEach((f, i) => playTone({ freq: f, dur: 0.55, type: 'triangle', vol: 0.045, at: 0.16 + i * 0.06, send: 0.3 }));
    if (crit) { playTone({ freq: 380, endFreq: 140, dur: 0.2, type: 'sawtooth', vol: 0.06, filterFreq: 1500, at: 0.02 }); playTone({ freq: 620, endFreq: 310, dur: 0.16, type: 'triangle', vol: 0.05, at: 0.06 }); }
    if (finalBlow) { playTone({ freq: 95, endFreq: 30, dur: 0.45, type: 'sawtooth', vol: 0.12, at: 0.02 }); playTone({ freq: 110, endFreq: 40, dur: 0.35, type: 'sawtooth', vol: 0.07, at: 0.13 }); }
  },
  swish: () => playNoise({ dur: 0.17, vol: 0.05, filterType: 'bandpass', filterFreq: 520 * (0.9 + Math.random() * 0.2), sweepTo: 2300, filterQ: 1.6 }),
  throwLaunch: (preset = 'wet_light', { anticipationMs = 0 } = {}) => {
    const size = String(preset).split('_')[1];
    const B = BAND_LEVEL[BAND_ALIASES[size] || size] || 1;
    if (B < 3 || !admitVoice(B, 300)) return;
    if (B === 3) { playNoise({ dur: 0.2, vol: 0.045, filterType: 'bandpass', filterFreq: 1100, filterQ: 2 }); playTone({ freq: 350, endFreq: 180, dur: 0.16, type: 'sine', vol: 0.03 }); return; }
    const d = Math.max(0.3, Math.min(1.2, anticipationMs / 1000));
    playTone({ freq: 110, endFreq: B >= 5 ? 520 : 360, dur: d, type: 'sawtooth', vol: B >= 5 ? 0.05 : 0.04, filterFreq: 1200 });
    playNoise({ dur: d, vol: 0.03, filterType: 'bandpass', filterFreq: 1600, filterQ: 1.5 });
  },
  voiceStats: () => ({ ...voiceStats, active: voices.length }),
  beefFinal: ({ impactAt = 0.75 } = {}) => {
    if (!admitVoice(9, (impactAt + 1.6) * 1000)) return;
    const at = Math.max(0.3, Math.min(3, impactAt));
    playTone({ freq: 90, endFreq: 360, dur: at - 0.05, type: 'sawtooth', vol: 0.07, filterFreq: 1400 });
    playTone({ freq: 54, endFreq: 18, dur: 1.1, type: 'sawtooth', vol: 0.18, at }); playNoise({ dur: 0.8, vol: 0.14, filterType: 'lowpass', filterFreq: 360, at, send: 0.4 });
    [523.25, 659.25, 783.99].forEach((f, i) => playTone({ freq: f, dur: 0.6, type: 'triangle', vol: 0.06, at: at + 0.75 + i * 0.07, send: 0.3 }));
  },
  victory: () => {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((f, i) => {
      setTimeout(() => {
        playTone({ freq: f, dur: 0.35, type: 'triangle', vol: 0.07 });
        playTone({ freq: f * 0.5, dur: 0.35, type: 'sine', vol: 0.05 });
      }, i * 60);
    });
  },
};
return { isAudioUnlocked, installAudioUnlock, MAX_SOUND_EVENTS, SOUND_FAMILIES, sfx, ac, busFor };
})();
M['ui/fx-engine.js'] = (() => {
const { isReduceMotionEnabled } = M['core/settings-cache.js'];
const { getThrowable, emojiFilter } = M['data/throwables.js'];
const { PROJECTILES } = M['data/throwable-presets.js'];
const { fxProfile, impactParams } = M['data/impact-scale.js'];
const { createFxOrchestrator, QUALITY_LIMITS } = M['ui/fx-orchestrator.js'];
const { getBeefMeatImage, BEEF_MEAT_ASPECT } = M['ui/beef-meat-art.js'];
const { createFx3D, squash } = M['ui/fx3d.js'];
const { MODEL_OF, juiceOf } = M['ui/fx3d-models.js'];
const { glyphSprite, fragmentsOf, splatSprite, dropSprite, glowSprite, puffSprite, ringSprite, raysSprite, burstSprite, rgbOf, GLYPH_BOX, SPLAT_VARIANTS } = M['ui/fx-sprites.js'];
getBeefMeatImage();
function decorativeMotionAllowed() {
  if (isReduceMotionEnabled()) return false;
  try { return !(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return true; }
}
const MAX_PROJECTILES = 32;
const MAX_PARTICLES = 560;
const MAX_DELAYED = 64;
const MAX_FLOATS = 18;
const STATIC_REDRAW_MS = 400;
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t) => { const c = 1.7; const x = clamp01(t) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };
const BREAK_STYLE = {
  glass: 'shatter', ice: 'shatter', shell: 'shatter', crumbly: 'shatter', digital: 'shatter', explosive: 'shatter', junk: 'rebound', metal: 'rebound', blunt: 'rebound', fluff: 'rebound', foam: 'rebound',
  scaly: 'slide', sticky: 'slide',
};
const DECAL_STYLE = { ice: 'frost', glass: 'crack', metal: 'crack', blunt: 'crack', fire: 'scorch', explosive: 'scorch', dust: 'powder', gas: 'powder', fluff: 'powder', junk: 'powder', sticky: 'goo', mud: 'goo', foam: 'goo', paint: 'paint' };
const LIGHT_TYPES = new Set(['spark', 'charge', 'ember', 'star', 'bolt']);
const WET = new Set(['splat', 'goo', 'paint']);
const BODY3 = 1.3;
const BACK_LIGHT = new Set(['glow', 'rays']);
const DRY_KINDS = new Set(['puff', 'shard', 'debris', 'spark', 'ember', 'confetti', 'pixel', 'bolt', 'coin', 'bubble', 'star', 'implode']);
const nowMs = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
const once = (fn) => { let done = false; return (info) => { if (done || typeof fn !== 'function') return; done = true; try { fn(info); } catch (e) { /* un fallo de reacción nunca rompe el LIVE */ } }; };
const hexA = (hex, a) => { const h = String(hex || '#ffffff').replace('#', ''); const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
function detectFxQuality(nav = (typeof navigator !== 'undefined' ? navigator : null)) {
  const hc = (nav && nav.hardwareConcurrency) || 8;
  const dm = (nav && nav.deviceMemory) || 8;
  if (hc <= 2 || dm <= 1) return 'low';
  if (hc <= 4 || dm <= 2) return 'medium';
  return 'high';
}
class FxEngine {
  constructor({ quality, eager3D = false } = {}) {
    this.eager3D = eager3D;
    this.canvas = null;
    this.ctx = null;
    this.container = null;
    this.projectiles = [];
    this.particles = [];
    this.decals = [];
    this.floatingTexts = [];
    this.delayed = [];
    this.banners = [];
    this.reticles = [];
    this.statics = [];
    this.post = { flash: null, vignette: null, dim: null };
    this.freeze = 0;
    this.onImpact = null;
    this.rafId = null;
    this.running = false;
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.quality = quality || detectFxQuality();
    this.fixedQuality = !!quality;
    this.fps = { ema: 1 / 60, slow: 0, downgrades: 0, frames: 0, worstMs: 0 };
    this.peak = { particles: 0, decals: 0, projectiles: 0 };
    this.orch = createFxOrchestrator({ now: nowMs, quality: () => this.quality });
    this.aggregates = new Map();
    this.g3 = null;
    this._g3Timer = null;
    this._staticTimer = null;
    this._staticLast = 0;
    this._boundResize = this.resize.bind(this);
    this._boundVisibility = () => { if (typeof document !== 'undefined' && document.hidden) this.pauseForHidden(); };
  }
  limits() { return QUALITY_LIMITS[this.quality] || QUALITY_LIMITS.high; }
  setQuality(q) { if (QUALITY_LIMITS[q]) { this.quality = q; this.fixedQuality = true; this.resize(); } }
  mount(containerEl) {
    if (this.container === containerEl && this.canvas && this.canvas.parentElement === containerEl) {
      this.resize();
      return;
    }
    this.unmount();
    if (!containerEl) return;
    this.container = containerEl;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'beef-fx-canvas';
    this.canvas.setAttribute && this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.position = 'absolute';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '5';
    if (getComputedStyle(this.container).position === 'static') this.container.style.position = 'relative';
    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    window.addEventListener('resize', this._boundResize);
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') document.addEventListener('visibilitychange', this._boundVisibility);
    this.resize();
    if (this.eager3D) this.start3D(); else if (typeof WebGL2RenderingContext !== 'undefined') this._g3Timer = setTimeout(() => { this._g3Timer = null; this.start3D(); }, 350);
  }
  start3D() {
    if (this.g3 || !this.container || this.quality === 'low' || !decorativeMotionAllowed()) return;
    this.g3 = createFx3D(this.quality); if (!this.g3) return;
    this.g3.resize(this.width, this.height, this.dpr, this.quality); this.g3.warm('tomato');
  }
  stop3D() { if (this._g3Timer) { clearTimeout(this._g3Timer); this._g3Timer = null; } if (this.g3) { this.g3.destroy(); this.g3 = null; } }
  live3D() { if (this.g3 && this.g3.dead) this.stop3D(); return this.g3; }
  model3(p) { return this.live3D() ? (p.art ? 'beef_meat' : MODEL_OF[p.def && p.def.id] || this.g3.glyph(p.emoji, p.filter)) : null; }
  clip3(p) { if (!p.inBattle || !p.targetSide) return null; /* las vistas previas usan inBattle sin rival: escenario entero */ const m = this.width / 2; return p.target.x < m ? { x0: 0, x1: m } : { x0: m, x1: this.width }; }
  unmount() {
    this.stop3D();
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.running = false;
    this.clearAll();
    this.orch.reset();
    if (this.container) {
      window.removeEventListener('resize', this._boundResize);
      if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') document.removeEventListener('visibilitychange', this._boundVisibility);
    }
    if (this.canvas && this.canvas.parentElement) {
      this.canvas.remove();
    }
    this.canvas = null;
    this.ctx = null;
    this.container = null;
  }
  clearAll() {
    this.projectiles = [];
    this.particles = [];
    this.decals = [];
    this.floatingTexts = [];
    this.delayed = [];
    this.banners = [];
    this.reticles = [];
    this.statics = [];
    this.post = { flash: null, vignette: null, dim: null };
    this.freeze = 0;
    this.aggregates.clear();
    if (this.g3) this.g3.clear();
    if (this._staticTimer) { clearTimeout(this._staticTimer); this._staticTimer = null; }
  }
  pauseForHidden() {
    const lands = this.projectiles.filter((p) => p.onLand).map((p) => p.onLand);
    const pendingLands = this.delayed.filter((d) => d.land).map((d) => d.land);
    this.clearAll();
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    this.running = false;
    if (this.ctx) this.ctx.clearRect(0, 0, this.width, this.height);
    [...lands, ...pendingLands].forEach((fn) => fn({ hidden: true }));
  }
  resize() {
    if (!this.canvas || !this.container) return;
    const rect = this.container.getBoundingClientRect();
    const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, this.limits().dpr);
    this.dpr = dpr;
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.max(10, Math.floor(rect.width * dpr));
    this.canvas.height = Math.max(10, Math.floor(rect.height * dpr));
    if (this.ctx) this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (this.quality === 'low') this.stop3D(); else if (this.g3) this.g3.resize(this.width, this.height, dpr, this.quality);
    if (this.statics.length) this.drawStatics();
  }
  hasWork() {
    return this.projectiles.length > 0 || this.particles.length > 0 || this.decals.length > 0 || this.floatingTexts.length > 0 || this.delayed.length > 0
      || this.banners.length > 0 || this.reticles.length > 0 || !!(this.post.flash || this.post.vignette || this.post.dim) || this.freeze > 0 || !!(this.g3 && this.g3.busy());
  }
  ensureLoop() {
    if (this.running) return;
    this.running = true;
    let last = nowMs();
    const tick = (now) => {
      if (!this.running || !this.ctx) return;
      const raw = (now - last) / 1000;
      const dt = Math.min(raw, 0.1);
      last = now;
      this.measure(raw);
      this.update(dt);
      this.render();
      if (this.hasWork()) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.running = false;
        this.rafId = null;
        if (this.ctx) this.ctx.clearRect(0, 0, this.width, this.height);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }
  measure(raw) {
    if (!(raw > 0) || raw > 0.5) return;
    const f = this.fps;
    f.frames++; f.ema = f.ema * 0.9 + raw * 0.1; f.worstMs = Math.max(f.worstMs, raw * 1000);
    if (this.fixedQuality) return;
    if (f.ema > 1 / 38) f.slow++; else f.slow = Math.max(0, f.slow - 2);
    if (f.slow > 60 && this.quality !== 'low') {
      this.quality = this.quality === 'high' ? 'medium' : 'low';
      f.slow = 0; f.downgrades++;
      this.resize();
    }
  }
  after(sec, fn, land) {
    if (this.delayed.length >= MAX_DELAYED) { if (land) land({}); return; }
    this.delayed.push({ t: sec, fn, land });
  }
  pushParticle(pt, pri = 1) {
    pt.pri = pri;
    const cap = Math.min(MAX_PARTICLES, this.limits().particles);
    if (this.particles.length >= cap) {
      let idx = -1;
      for (let i = 0; i < this.particles.length; i++) if (this.particles[i].pri < pri) { idx = i; break; }
      if (idx < 0) { if (pri <= 1) return false; idx = 0; }
      this.particles.splice(idx, 1);
    }
    this.particles.push(pt);
    if (this.particles.length > this.peak.particles) this.peak.particles = this.particles.length;
    return true;
  }
  pushDecal(d, pri = 1) {
    d.pri = pri;
    const cap = this.limits().decals;
    if (this.decals.length >= cap) {
      let idx = this.decals.findIndex((x) => x.pri <= pri);
      if (idx < 0) idx = 0;
      this.decals.splice(idx, 1);
    }
    this.decals.push(d);
    if (this.decals.length > this.peak.decals) this.peak.decals = this.decals.length;
  }
  spawnAttack(o) {
    const def = (o && o.def) || getThrowable(o && o.item && o.item.id);
    return this.spawnThrowable({ ...o, def: def || getThrowable('tomato') });
  }
  spawnThrowable({ def, isCrit, finalBlow, targetSide, targetPoint, startPoint, dmg, labels, onLand, inBattle, own }) {
    const land = once(onLand);
    if (!def) { land({}); return { rendered: false, mode: 'none', banner: false }; }
    const prof = fxProfile(def);
    const pa = impactParams(def);
    const hidden = typeof document !== 'undefined' && document.hidden === true;
    const w = this.width || (this.container && this.container.clientWidth) || 360;
    const h = this.height || (this.container && this.container.clientHeight) || 640;
    let tx = w * 0.5, ty = h * 0.42;
    if (targetPoint && Number.isFinite(targetPoint.x) && Number.isFinite(targetPoint.y)) { tx = targetPoint.x; ty = targetPoint.y; }
    else if (targetSide === 'a') tx = w * 0.25;
    else if (targetSide === 'b') tx = w * 0.75;
    const baseInfo = { band: prof.band.id, bandIndex: prof.band.index, material: prof.material.id, isCrit: !!isCrit, finalBlow: !!finalBlow, x: tx, y: ty, shakePx: pa.shakePx, shakeMs: pa.shakeMs };
    if (!this.container || hidden) { land({ ...baseInfo, level: 'none' }); return { rendered: false, mode: 'none', banner: false }; }
    if (!decorativeMotionAllowed()) {
      this.spawnStatic({ def, prof, pa, x: tx, y: ty, dmg, isCrit, finalBlow, labels });
      land({ ...baseInfo, level: 'static', shakePx: 0, shakeMs: 0 });
      return { rendered: true, mode: 'static', banner: false };
    }
    const key = targetSide || 'stage';
    let band = prof.band; let bandIndex = band.index;
    let adm = this.orch.admit({ band: bandIndex, key });
    let delay = 0; let shortened = false;
    if (band.fullscreen) {
      const sc = this.orch.requestScreen({ durationMs: pa.anticipationMs + pa.flightMs + 1800, final: band.id === 'final' });
      if (sc.degraded) { bandIndex = 4; adm = { ...adm, degraded: true }; } else { delay = sc.delayMs / 1000; shortened = sc.shortened; }
    }
    const pa2 = bandIndex !== band.index ? { ...pa, anticipationMs: 460, hitStopMs: 90, label: 3, dim: 0 } : pa;
    const proj = prof.projectile;
    const giant = (def.flags || []).includes('giant');
    const art = def.isFinalBEEFThrowable ? 'beef_meat' : null;
    const mini = adm.level === 'mini';
    const prep = mini ? 0 : (pa2.anticipationMs / 1000) * (shortened ? 0.4 : 1);
    const dur = (pa2.flightMs / 1000) * (mini ? 0.8 : 1);
    const size = pa2.sizePx * (mini ? 0.95 : 1.18);
    const side = Math.random() < 0.5 ? -1 : 1;
    const start = startPoint || (own ? { x: w * (0.5 + side * rnd(0.06, 0.16)), y: h * 0.98 } : { x: w * (0.5 + side * rnd(0.26, 0.46)), y: h * rnd(0.82, 0.96) });
    const common = {
      def, prof, pa: pa2, bandIndex, adm, imp: prof.impact, mat: prof.material, isCrit: !!isCrit, finalBlow: !!finalBlow, dmg, labels: labels || null, targetSide, key, inBattle: !!inBattle,
      start, target: { x: tx, y: ty }, emoji: def.emoji, filter: emojiFilter(def), art, size, near: own ? (startPoint ? 2.3 : 3) : startPoint ? 1.25 : 1.75, spin: proj.spin * side, lift: proj.lift, amp: proj.amp || 30, giant,
    };
    this.warm(common);
    const flightEdge = Math.random() < 0.5 ? -40 : w + 40;
    let mainRef = null;
    const push = (extra) => {
      const lim = Math.min(MAX_PROJECTILES, this.limits().projectiles);
      if (this.projectiles.length >= lim) { const old = this.projectiles.shift(); if (old && old.onLand) old.onLand({}); }
      const p = { ...common, t: 0, dur, delay, prep, prepT: 0, impactAt: 1, impacted: false, role: 'main', last: true, rot: rnd(0, Math.PI), axis: [rnd(0.4, 1), rnd(-0.5, 0.5), rnd(0.2, 0.8)], trail: [], mode: proj.mode, charged: false, onLand: null, ...extra };
      this.projectiles.push(p);
      if (this.projectiles.length > this.peak.projectiles) this.peak.projectiles = this.projectiles.length;
      if (p.role === 'main') mainRef = p;
      return p;
    };
    switch (proj.mode) {
      case 'rain': case 'swarm': {
        const n = Math.min(proj.count || 8, mini ? 4 : bandIndex >= 4 ? 14 : 10);
        for (let i = 0; i < n; i++) {
          const isLast = i === n - 1;
          const spread = rnd(-70, 70);
          const from = proj.mode === 'rain' ? { x: tx + spread, y: -30 - rnd(0, 120) } : { x: Math.random() < 0.5 ? -30 : w + 30, y: rnd(h * 0.1, h * 0.9) };
          push({ mode: proj.mode === 'rain' ? 'drop' : 'arc', start: from, target: { x: tx + spread * 0.5, y: ty + rnd(-40, 50) }, delay: delay + i * (proj.mode === 'rain' ? 0.045 : 0.035) + prep * 0.5,
            dur: dur * rnd(0.8, 1.1), size: size * 0.72, lift: 40, role: isLast ? 'main' : 'copy', last: isLast, prep: 0 });
        }
        if (prep > 0) this.spawnCharge(common, start, prep, delay);
        break;
      }
      case 'drop': push({ start: { x: tx + rnd(-20, 20), y: -60 }, target: { x: tx, y: ty }, lift: 0 }); break;
      case 'roll': push({ start: { x: flightEdge, y: ty + 70 }, target: { x: tx, y: ty + 20 } }); break;
      case 'wave': push({ start: { x: flightEdge, y: ty + 50 }, target: { x: tx, y: ty + 10 } }); break;
      case 'bounce': push({ start: { x: start.x, y: h * 0.88 }, bounces: 3 }); break;
      case 'boomerang': push({ impactAt: 0.5, dur: dur * 1.25 }); break;
      case 'slam': push({ start: { x: start.x, y: start.y }, slamTop: Math.max(10, size * 0.35) }); break;
      case 'meteor': push({ start: { x: Math.random() < 0.5 ? -60 : w + 60, y: -70 } }); break;
      case 'portal': {
        const px = Math.random() < 0.5 ? w * 0.12 : w * 0.88;
        this.after(delay, () => this.spawnRing(px, ty, 50, '#9a7bff', 0.5, bandIndex));
        push({ start: { x: px, y: ty + rnd(-30, 30) }, mode: 'rocket', dur: dur * 0.75, prep: Math.max(prep, 0.12) });
        break;
      }
      case 'glitch': push({ start: { x: start.x, y: ty }, jitter: true }); break;
      case 'rocket': push({ lift: 10 }); break;
      default: push({});
    }
    if (mainRef) mainRef.onLand = land; else land({ ...baseInfo, level: adm.level });
    if (!mini && bandIndex >= 4 && prep > 0) {
      this.after(delay, () => this.reticles.push({ x: tx, y: ty, life: prep + dur, maxLife: prep + dur, color: prof.material.accent, big: bandIndex >= 5 }));
    }
    if (!mini && bandIndex >= 5 && band.id !== 'final' && pa2.dim > 0 && prep > 0) {
      this.after(delay, () => {
        this.orch.screenStarted();
        this.post.dim = { a: pa2.dim, x: tx, y: ty, t: 0, inT: 0.22, hold: prep + dur, outT: 0.5 };
        if (!inBattle && labels && labels.name) this.banners.push({ kind: 'title', text: labels.name, sub: labels.who ? `\u2066@${labels.who}\u2069` : '', life: prep + dur + 0.9, maxLife: prep + dur + 0.9, accent: prof.material.accent });
      });
    } else if (band.fullscreen && delay > 0) this.after(delay, () => this.orch.screenStarted());
    this.ensureLoop();
    return { rendered: true, mode: adm.level, banner: !inBattle && bandIndex >= 4 && !mini && !!(labels && labels.name) };
  }
  breakOf(c) { return c.finalBlow ? 'shatter' : (c.def.flags || []).includes('stick') ? 'slide' : BREAK_STYLE[c.mat.id] || 'tear'; }
  pieces(c) { const n = c.bandIndex >= 5 ? 14 : c.bandIndex >= 3 ? 11 : c.bandIndex >= 2 ? 8 : 6; return fragmentsOf(c.emoji, c.filter, c.art, this.quality === 'low' ? 5 : n, c.imp.palette[0]); }
  decalStyle(c) {
    const st = DECAL_STYLE[c.mat.id] || 'splat';
    if (st === 'crack') return c.imp.decal && c.mat.id === 'blunt' ? 'goo' : c.bandIndex >= 2 ? 'crack' : null;
    return c.imp.decal || c.mat.id === 'dust' ? st : null;
  }
  decalColor(c) { return c.imp.decal || c.imp.palette[0]; }
  warm(c) {
    const m3 = this.model3(c); if (m3) this.g3.warm(m3);
    glyphSprite(c.emoji, c.filter, c.art);
    if (c.adm.level === 'mini') return;
    const br = this.breakOf(c); if (br === 'shatter' || br === 'tear') this.pieces(c);
    c.splatV = Math.floor(Math.random() * SPLAT_VARIANTS);
    const st = this.decalStyle(c); if (st) splatSprite(st, this.decalColor(c), c.splatV, c.imp.palette);
  }
  spawnCharge(c, at, prep, delay = 0) {
    if (c.bandIndex < 3) return;
    this.after(delay, () => {
      const n = c.bandIndex >= 5 ? 22 : c.bandIndex >= 4 ? 14 : 8;
      for (let i = 0; i < n; i++) {
        const a = rnd(0, Math.PI * 2); const r = rnd(60, 120) * (c.bandIndex >= 5 ? 1.4 : 1);
        const life = prep * rnd(0.7, 1);
        this.pushParticle({ type: 'charge', x: at.x + Math.cos(a) * r, y: at.y - 20 + Math.sin(a) * r, vx: -Math.cos(a) * r / life, vy: -Math.sin(a) * r / life, grav: 0, color: c.imp.palette[i % c.imp.palette.length], size: rnd(2, 4), life, maxLife: life }, c.bandIndex);
      }
    });
  }
  projPos(p) {
    const t = clamp01(p.t);
    const s = p.start, g = p.target;
    switch (p.mode) {
      case 'drop': { const e = t * t; return { x: lerp(s.x, g.x, t), y: lerp(s.y, g.y, e), sc: 0.9 + t * 0.3, r: p.rot + t * p.spin * 0.3 }; }
      case 'roll': return { x: lerp(s.x, g.x, t), y: lerp(s.y, g.y, t) + Math.abs(Math.sin(t * 18)) * -6, sc: 1, r: p.rot + t * p.spin * 2 };
      case 'wave': return { x: lerp(s.x, g.x, easeOutCubic(t)), y: lerp(s.y, g.y, t) + Math.sin(t * Math.PI * 3) * 14, sc: 0.9 + t * 0.35, r: Math.sin(t * Math.PI * 3) * 0.25 };
      case 'bounce': { const base = lerp(s.y, g.y, t); const amp = (p.lift || 110) * (1 - t); return { x: lerp(s.x, g.x, t), y: base - Math.abs(Math.sin(t * Math.PI * (p.bounces || 3))) * amp, sc: 0.9 + t * 0.25, r: p.rot + t * p.spin }; }
      case 'rocket': return { x: lerp(s.x, g.x, t), y: lerp(s.y, g.y, t) - Math.sin(t * Math.PI) * (p.lift || 0), sc: 0.9 + t * 0.4, r: Math.atan2(g.y - s.y, g.x - s.x) };
      case 'meteor': { const e = t * t * 0.6 + t * 0.4; return { x: lerp(s.x, g.x, e), y: lerp(s.y, g.y, e), sc: 0.8 + t * 0.6, r: Math.atan2(g.y - s.y, g.x - s.x) + Math.PI / 2 }; }
      case 'slam': {
        if (t < 0.34) { const k = t / 0.34; return { x: lerp(s.x, g.x, k), y: lerp(s.y, p.slamTop, easeOutCubic(k)), sc: 0.9, r: p.rot + k * 2, alpha: 1 - k * 0.4 }; }
        const k = (t - 0.34) / 0.66; return { x: g.x, y: lerp(p.slamTop, g.y, Math.pow(k, 2)), sc: 1 + k * 0.25, r: 0, stretchY: 1 + Math.pow(k, 3) * 0.35 };
      }
      case 'spiral': {
        const mx = (s.x + g.x) * 0.5, my = Math.min(s.y, g.y) - p.lift; const it = 1 - t;
        const bx = it * it * s.x + 2 * it * t * mx + t * t * g.x; const by = it * it * s.y + 2 * it * t * my + t * t * g.y;
        const off = Math.sin(t * Math.PI * 4) * p.amp * (1 - t);
        return { x: bx + off, y: by + Math.cos(t * Math.PI * 4) * p.amp * 0.4 * (1 - t), sc: 0.8 + t * 0.5, r: p.rot + t * p.spin * 2 };
      }
      case 'zigzag': return { x: lerp(s.x, g.x, t) + Math.sin(t * Math.PI * 6) * p.amp * (1 - t * 0.7), y: lerp(s.y, g.y, t) - Math.sin(t * Math.PI) * (p.lift || 0), sc: 0.85 + t * 0.4, r: Math.sin(t * Math.PI * 6) * 0.5 };
      case 'float': return { x: lerp(s.x, g.x, easeOutCubic(t)), y: lerp(s.y, g.y, t) + Math.sin(t * Math.PI * 3) * p.amp, sc: 0.85 + t * 0.35, r: Math.sin(t * Math.PI * 2) * 0.2, alpha: Math.min(1, 0.3 + t * 1.6) };
      case 'orbit': {
        const R = 74;
        if (t < 0.42) { const k = t / 0.42; return { x: lerp(s.x, g.x + R, k), y: lerp(s.y, g.y, k) - Math.sin(k * Math.PI) * 60, sc: 0.85 + k * 0.2, r: p.rot + k * p.spin }; }
        const k = (t - 0.42) / 0.58; const a = k * Math.PI * 2; const r = R * (1 - k);
        return { x: g.x + Math.cos(a) * r, y: g.y - Math.sin(a) * r * 0.55, sc: 1.05 + k * 0.2, r: p.rot + a };
      }
      case 'boomerang': {
        if (t <= 0.5) { const k = t / 0.5; return { x: lerp(s.x, g.x, k), y: lerp(s.y, g.y, k) - Math.sin(k * Math.PI) * p.lift, sc: 0.9 + k * 0.3, r: p.rot + t * p.spin * 6 }; }
        const k = (t - 0.5) / 0.5; return { x: lerp(g.x, s.x, k), y: lerp(g.y, s.y, k) - Math.sin(k * Math.PI) * p.lift * 0.6, sc: 1.2 - k * 0.5, r: p.rot + t * p.spin * 6, alpha: 1 - k * 0.8 };
      }
      default: {
        const mx = (s.x + g.x) * 0.5, my = Math.min(s.y, g.y) - p.lift;
        const it = 1 - t;
        return { x: it * it * s.x + 2 * it * t * mx + t * t * g.x, y: it * it * s.y + 2 * it * t * my + t * t * g.y, sc: 0.8 + t * 0.5, r: p.rot + t * p.spin };
      }
    }
  }
  triggerImpact(p) {
    const jit = p.role === 'copy' ? 34 : 14;
    const x = p.target.x + rnd(-jit, jit);
    const y = p.target.y + rnd(-jit, jit);
    const { imp, pa, def, mat } = p;
    const B = p.bandIndex;
    const level = p.adm.level;
    const small = p.role === 'copy';
    const pri = B + (p.isCrit ? 0.5 : 0) + (p.finalBlow ? 1 : 0);
    const lim = this.limits();
    const lowQ = this.quality === 'low';
    const m3 = this.model3(p); const wet3 = this.live3D() && WET.has(this.decalStyle(p)); const juice = wet3 ? juiceOf(def, imp, mat) : null; const clip = this.clip3(p);
    const drops2d = (k) => (wet3 && !DRY_KINDS.has(imp.kind) ? 0 : k);
    if (small) {
      if (wet3) this.g3.splash({ x, y, dir: p.dir, R: 15 + B * 3, power: 0.5, juice, clip, small: true });
      this.spawnImpactParticles(imp, x, y, drops2d(Math.max(3, Math.round(pa.particles * 0.18))), B - 0.5, mat, p.dir);
      this.spawnGlow(x, y, 26 + B * 8, imp.ring || imp.palette[0], 0.14, B - 0.5);
      if (!lowQ) { this.spawnBreak(p, x, y, B - 0.5, 0.5); if (!wet3 && this.decals.length < lim.decals * 0.6) this.spawnDecal(p, x, y, 0.45, 0.9, B - 0.5); }
      return;
    }
    if (level === 'mini') {
      if (wet3) this.g3.splash({ x: x + rnd(-26, 26), y: y + rnd(-26, 26), dir: p.dir, R: 19, power: 0.5, juice, clip, small: true });
      this.spawnImpactParticles(imp, x, y, drops2d(Math.max(4, Math.round(pa.particles * 0.35))), 0.5, mat, p.dir);
      this.spawnGlow(x, y, 30, imp.ring || imp.palette[0], 0.12, 0.5);
      if (!lowQ && !wet3 && this.decals.length < lim.decals * 0.6) this.spawnDecal(p, x, y, 0.5, 0.8, 0.5);
      this.spawnAggregateNumber(p, x, y);
      if (p.onLand) p.onLand({ band: p.prof.band.id, bandIndex: B, material: mat.id, isCrit: p.isCrit, finalBlow: p.finalBlow, x, y, shakePx: 0, shakeMs: 0, level });
      return;
    }
    const full = level === 'full';
    const post = !!p.adm.post && lim.post;
    const hs = (pa.hitStopMs + (p.finalBlow ? 60 : 0) + (p.isCrit && B >= 3 ? 20 : 0)) / 1000;
    if (full && hs > 0) this.freeze = Math.max(this.freeze, hs);
    const hold = 0.05 + B * 0.012;
    this.pushParticle({ type: 'squash', m3, rot3: m3 ? this.g3.pose(m3, this.projPos(p).r || 0, p.axis) : null, x, y, vx: 0, vy: 0, grav: 0, emoji: p.emoji, art: p.art, filter: p.filter, dir: p.dir, size: p.size * 1.3 * (p.giant ? 1.1 : 1), life: hold, maxLife: hold, color: '#fff' }, pri + 1);
    this.after(hold * 0.8, () => this.spawnBreak(p, x, y, pri, full ? 1 : 0.6));
    this.spawnGlow(x, y, (44 + B * 22) * (p.isCrit ? 1.3 : 1), imp.ring || imp.palette[0], 0.13 + B * 0.03, pri);
    if (full && B >= 4) this.pushParticle({ type: 'rays', x, y, vx: 0, vy: 0, size: 150 + B * 34, color: imp.ring || imp.palette[0], rot: rnd(0, 6), rotSpeed: 0.5, life: 0.7 + B * 0.12, maxLife: 0.7 + B * 0.12 }, pri);
    if (wet3) this.g3.splash({ x, y, dir: p.dir, R: (24 + 15 * pa.decalScale) * (full ? 1 : 0.7) * (p.isCrit ? 1.18 : 1) * (p.inBattle ? 0.72 : 1), power: Math.min(1.8, 0.55 + B * 0.2 + (p.isCrit ? 0.3 : 0) + (p.finalBlow ? 0.4 : 0)) * (full ? 1 : 0.6), juice, clip });
    if (!wet3) this.spawnDecal(p, x, y, (full ? pa.decalScale : pa.decalScale * 0.6) * (p.isCrit ? 1.25 : 1), (def.flags || []).includes('stick') ? Math.max(3.4, pa.decalLifeS) : (imp.stickMs ? Math.max(imp.stickMs / 1000, pa.decalLifeS) : pa.decalLifeS) * (full ? 1 : 0.6), pri);
    const mul = (p.isCrit ? 1.25 : 1) * (p.finalBlow ? 1.4 : 1) * (full ? 1 : 0.55) * this.orch.particleFactor(B);
    const count = Math.min(lim.perImpact, Math.round(pa.particles * mul));
    this.spawnImpactParticles(MODEL_OF[def.id] && m3 && imp.shards ? { ...imp, shards: null } : imp, x, y, drops2d(count), pri, mat, p.dir);
    this.orch.noteSpawn(count);
    if (full) this.spawnSecondary(mat, imp, x, y, lowQ ? Math.max(1, B - 2) : B, pri);
    const ringColor = imp.ring || imp.palette[0];
    for (let i = 0; i < (full && !lowQ ? pa.rings : Math.min(1, pa.rings)); i++) this.after(i * 0.07, () => this.spawnRing(x, y, 60 + B * 26 + i * 40, i % 2 ? '#ffffff' : ringColor, 0.38 + B * 0.05, pri));
    for (let i = 0; i < (full ? (lowQ ? Math.min(1, pa.shockwaves) : pa.shockwaves) : 0); i++) this.after(i * 0.12, () => this.spawnWave(x, y, (110 + B * 40) * (1 + i * 0.55), ringColor, 0.5 + B * 0.06 + i * 0.1, post && pa.aberration, pri));
    if (post && pa.flash > 0) this.flashScreen(p.finalBlow ? '#4a1a6a' : p.isCrit ? '#8a6a0a' : mat.accent, pa.flash + (p.isCrit ? 0.04 : 0), 0.2 + B * 0.05, x, y);
    else if (post && (p.isCrit || p.finalBlow)) this.flashScreen(p.finalBlow ? '#4a1a6a' : '#8a6a0a', 0.12, 0.22, x, y);
    if (post && (pa.vignette > 0 || p.finalBlow)) this.post.vignette = { a: Math.max(pa.vignette, p.finalBlow ? 0.35 : 0), life: 0.9 + B * 0.12, maxLife: 0.9 + B * 0.12 };
    if (full && pa.remainsMs > 0 && !(m3 && (p.art || MODEL_OF[def.id]))) this.spawnRemains(p, x, y, lowQ ? Math.max(1, B - 2) : B, pri);
    for (let i = 1; i <= (full ? pa.aftershocks : 0); i++) this.after(0.2 + i * 0.24, () => { this.spawnImpactParticles(imp, x + rnd(-40, 40), y + rnd(-20, 40), drops2d(Math.round(count * 0.3)), pri, mat); this.spawnRing(x, y, 90 + i * 50, ringColor, 0.45, pri); });
    if (p.isCrit) this.spawnRing(x, y, 120 + B * 10, '#ffd24a', 0.5, pri + 1);
    if (p.finalBlow) { this.spawnWave(x, y, 260, '#b026ff', 0.8, post, pri + 2); this.after(0.1, () => this.spawnRing(x, y, 180, '#e066ff', 0.6, pri + 2)); }
    if (p.art === 'beef_meat') this.beefMeatImpact(x, y, p);
    this.spawnLabels(p, x, y, B);
    const strength = (B >= 6 ? 3 : B >= 5 ? 2.4 : B >= 4 ? 1.8 : B >= 3 ? 1.2 : B >= 2 ? 0.5 : 0) + (p.isCrit ? 0.4 : 0) + (p.finalBlow ? 1 : 0);
    const info = { strength, band: p.prof.band.id, bandIndex: B, material: mat.id, tier: def.impactTier, isCrit: p.isCrit, finalBlow: p.finalBlow, x, y, dir: p.dir || null, shakePx: full ? pa.shakePx + (p.finalBlow ? 4 : 0) : Math.min(2, pa.shakePx), shakeMs: pa.shakeMs || (p.finalBlow ? 360 : 0), level };
    if (this.onImpact && !p.inBattle) { try { this.onImpact(info); } catch (e) { /* un fallo visual nunca rompe el LIVE */ } }
    if (p.last) {
      const dmg = p.dmg || (def.cost ? Math.round(def.cost * (p.isCrit ? 1.8 : 1.0)) : 10);
      this.spawnDamageNumber(dmg, x, y, p.isCrit, p.finalBlow, p.labels, pa.numberPx, B);
    }
    if (p.onLand) p.onLand(info);
  }
  spawnLabels(p, x, y, B) {
    const L = p.labels || {};
    if (!L.name || p.art) return;
    const lbl = p.pa.label;
    const who = L.who ? `\u2066@${L.who}\u2069` : '';
    if (lbl >= 3 && !p.inBattle && p.adm.level === 'full') {
      const title = this.banners.find((b) => b.kind === 'title' && b.text === L.name);
      if (title) { title.life = Math.max(title.life, 2.4); title.maxLife = Math.max(title.maxLife, title.life); return; }
      if (lbl === 3) this.banners.push({ kind: 'banner', text: L.name, sub: who, life: 2.1, maxLife: 2.1, accent: p.mat.accent });
      else this.banners.push({ kind: 'banner', text: L.name, sub: who, life: 2.6, maxLife: 2.6, accent: p.mat.accent, big: true });
      return;
    }
    if (lbl >= 1) this.spawnFloat(L.name, x, y - 104 - B * 13, B >= 3 ? '#ffd24a' : '#ffffff', 12 + B * 1.8, false, B);
    if (lbl >= 2 && who) this.spawnFloat(who, x, y - 86 - B * 13, '#e8e8f0', 10 + B, false, B);
  }
  spawnGlow(x, y, size, color, life, pri = 1) {
    const n = parseInt(String(color).slice(1), 16); if (((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) > 640) color = '#ffb866';
    this.pushParticle({ type: 'glow', x, y, vx: 0, vy: 0, size, color, life, maxLife: life }, pri);
  }
  spawnBreak(p, x, y, pri, k = 1) {
    const B = p.bandIndex; const style = this.breakOf(p); const half = p.inBattle ? 0.5 : 1; const size = p.size * (p.inBattle ? 1.05 : 1.25) * (p.giant ? 1.1 : 1);
    const m3 = this.model3(p);
    if (m3 && !(this.g3.model(m3).glyph && (p.finalBlow || k < 1 || (style !== 'slide' && style !== 'rebound')))) {
      const M = this.g3.model(m3); const s3 = p.size * BODY3 * (p.inBattle ? 0.85 : 1); const rot = this.g3.pose(m3, this.projPos(p).r || 0, p.axis); const clip = this.clip3(p); const back = p.dir ? -p.dir.x : 0;
      if (!M.whole || p.finalBlow || k < 1) { this.g3.shatter({ id: m3, x, y, size: s3, rot, dir: p.dir, power: 0.6 + B * 0.2, clip, k }); return; }
      if (style === 'slide') this.g3.body({ id: m3, x, y, size: s3, rot, vy: 14, grav: 90, zoom: 0, spin: rnd(-0.4, 0.4), flat: 0.42, life: 1.1 + B * 0.12, clip });
      else this.g3.body({ id: m3, x, y, size: s3, rot, vx: (back * 130 + rnd(-90, 90)) * half, vy: -rnd(230, 320), zoom: 0.5 * half, spin: rnd(4, 8) * (Math.random() < 0.5 ? -1 : 1), life: 1, clip });
      this.g3.shatter({ id: m3, x, y, size: s3, rot, dir: p.dir, power: 0.6 + B * 0.2, clip, k: p.art ? 1 : 0.6 }); return;
    }
    const whole = { emoji: p.emoji, filter: p.filter, art: p.art, size, x, y };
    if (style === 'rebound') {
      const back = p.dir ? -p.dir.x : 0;
      this.pushParticle({ ...whole, type: 'whole', vx: (back * 130 + rnd(-110, 110)) * half, vy: -rnd(230, 330), grav: 980, zoom: (0.55 + B * 0.04) * half, rot: rnd(-0.4, 0.4), rotSpeed: rnd(5, 10) * (Math.random() < 0.5 ? -1 : 1), life: 0.95, maxLife: 0.95, fadeTail: 0.2 }, pri);
      return;
    }
    if (style === 'slide' && k >= 1) {
      this.pushParticle({ ...whole, type: 'whole', vx: 0, vy: 14, grav: 70 + rnd(0, 40), zoom: 0, flat: 1, rot: rnd(-0.5, 0.5), rotSpeed: rnd(-0.35, 0.35), life: 1 + B * 0.14, maxLife: 1 + B * 0.14, fadeTail: 0.3 }, pri);
      return;
    }
    const all = this.pieces(p); if (!all.length) return;
    const hard = style === 'shatter'; const n = Math.max(2, Math.round(all.length * k * (this.quality === 'low' ? 0.6 : 1)));
    for (let i = 0; i < n; i++) {
      const f = all[i]; const d = Math.hypot(f.x, f.y) || 0.1; const sp = (hard ? rnd(190, 380) : rnd(110, 260)) * (0.85 + B * 0.07);
      const near = i % 3 === 0;
      this.pushParticle({ type: 'frag', img: f.img, x: x + f.x * size, y: y + f.y * size, vx: ((f.x / d) * sp + (p.dir ? p.dir.x * 70 : 0)) * (p.inBattle ? 0.7 : 1), vy: (f.y / d) * sp * 0.8 - rnd(70, 190), grav: 900, drag: 0.4, zoom: near ? rnd(0.5, 1) * half : rnd(-0.3, 0.1),
        size: f.s * size, rot: 0, rotSpeed: rnd(3, hard ? 15 : 9) * (Math.random() < 0.5 ? -1 : 1), life: rnd(0.55, 0.9) + B * 0.04, maxLife: 1.1, fadeTail: 0.18 }, pri);
    }
  }
  spawnDecal(c, x, y, scale, lifeSec, pri = 1) {
    const style = this.decalStyle(c); if (!style) return;
    const color = this.decalColor(c); const v = c.splatV === undefined ? Math.floor(Math.random() * SPLAT_VARIANTS) : c.splatV;
    const size = Math.min(110, rnd(46, 56) * scale * (style === 'goo' ? 0.84 : 1) * (c.inBattle ? 0.8 : 1)); const wet = style === 'splat' || style === 'goo' || style === 'paint';
    const strands = c.mat.secondary === 'strands'; const drips = [];
    if (wet && scale > 0.6) for (let i = 0, n = (c.mat.secondary === 'drips' || strands ? 3 : 2) + Math.round(scale); i < n; i++) drips.push({ off: rnd(-0.62, 0.62), len: rnd(16, 52) * scale * (strands ? 1.5 : 1), width: rnd(3, 6) * Math.min(1.7, scale), speed: rnd(26, 54), cur: 0, wait: rnd(0.06, 0.4) });
    const lens = [];
    if (style !== 'crack' && style !== 'scorch' && scale > 0.6 && this.quality !== 'low') for (let i = 0, n = 1 + Math.round(scale * 2.4); i < n; i++) { const a = rnd(0, Math.PI * 2); const d = size * rnd(1.7, 3.1); lens.push({ dx: Math.cos(a) * d, dy: Math.sin(a) * d, r: size * rnd(0.12, 0.3), at: rnd(0.05, 0.17), v: i % SPLAT_VARIANTS, rot: a }); }
    this.pushDecal({ x, y, radius: size, color, palette: c.imp.palette, alpha: style === 'crack' ? 0.95 : 0.9, life: lifeSec, maxLife: lifeSec, drips, lens, style, v, rot: style === 'crack' || style === 'frost' ? rnd(0, 6) : rnd(-0.35, 0.35), slip: wet ? 5 + scale * 3 : 0 }, pri);
  }
  flashScreen(color, a, life, x, y) {
    const f = this.post.flash;
    if (f && f.a * (f.life / f.maxLife) > a) return;
    this.post.flash = { color, a: Math.min(0.32, a), life, maxLife: life, x: Number.isFinite(x) ? x : this.width / 2, y: Number.isFinite(y) ? y : this.height * 0.45 };
  }
  spawnRing(x, y, radius, color, life, pri = 2) {
    this.pushParticle({ type: 'ring', x, y, vx: 0, vy: 0, radius, color, life, maxLife: life }, pri);
  }
  spawnWave(x, y, radius, color, life, aberr, pri = 3) {
    this.pushParticle({ type: 'wave', x, y, vx: 0, vy: 0, radius, color, life, maxLife: life, aberr: !!aberr }, pri);
  }
  spawnFloat(text, x, y, color, fontSize, isCrit, pri = 1) {
    if (this.floatingTexts.length >= MAX_FLOATS) this.evictFloat();
    const half = Math.min(this.width / 2, String(text).length * fontSize * 0.32 + 8);
    x = Math.max(half, Math.min(this.width - half, x));
    this.floatingTexts.push({ text, color, x: x + (Math.random() - 0.5) * 16, y, vy: -50, scale: 1.3, fontSize, life: 1.1 + pri * 0.08, maxLife: 1.1 + pri * 0.08, isCrit: !!isCrit, pri });
  }
  evictFloat() {
    let idx = 0; for (let i = 1; i < this.floatingTexts.length; i++) if (this.floatingTexts[i].pri < this.floatingTexts[idx].pri) idx = i;
    this.floatingTexts.splice(idx, 1);
  }
  spawnImpactParticles(imp, x, y, count, pri = 1, mat = null, dir = null) {
    const pal = imp.palette; const push = dir ? imp.speed || 140 : 0;
    const speed = imp.speed || 140;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const sp = speed * rnd(0.35, 1.15);
      const base = { x, y, vx: Math.cos(angle) * sp + (dir ? dir.x * push * 0.4 : 0), vy: Math.sin(angle) * sp + (dir ? dir.y * push * 0.25 : 0), grav: imp.grav || 0, color: pal[i % pal.length] };
      let pt;
      switch (imp.kind) {
        case 'puff': pt = { ...base, type: 'puff', size: rnd(8, 18), grow: rnd(14, 30), vy: base.vy * 0.5 - 20, drag: 1.5, life: rnd(0.5, 0.95), maxLife: 0.95 }; break;
        case 'shard': pt = { ...base, type: 'shard', size: rnd(4, 9), rot: rnd(0, 6), rotSpeed: rnd(-14, 14), life: rnd(0.5, 0.95), maxLife: 0.95 }; break;
        case 'debris':
          if (i < Math.min(9, count) && imp.glyphs) pt = { ...base, type: 'debris', glyph: imp.glyphs[i % imp.glyphs.length], vy: base.vy - 60, size: rnd(16, 26), rot: rnd(0, 6), rotSpeed: rnd(-14, 14), life: rnd(0.7, 1.1), maxLife: 1.1 };
          else pt = { ...base, type: 'splat', size: rnd(3, 6), life: rnd(0.5, 0.8), maxLife: 0.8 };
          break;
        case 'spark': pt = { ...base, type: 'spark', size: rnd(2, 4), life: rnd(0.35, 0.8), maxLife: 0.8 }; break;
        case 'ember': pt = { ...base, type: 'ember', size: rnd(2.5, 5), drag: 1.2, life: rnd(0.6, 1.3), maxLife: 1.3, sway: rnd(0, 6) }; break;
        case 'confetti': pt = { ...base, type: 'confetti', size: rnd(6, 11), rot: rnd(0, 6), rotSpeed: rnd(-12, 12), vy: base.vy - 90, drag: 0.8, life: rnd(0.9, 1.6), maxLife: 1.6 }; break;
        case 'pixel': pt = { ...base, type: 'pixel', size: rnd(4, 10), life: rnd(0.4, 0.9), maxLife: 0.9 }; break;
        case 'bolt': pt = { ...base, type: 'bolt', vx: 0, vy: 0, grav: 0, pts: this.boltPoints(x, y, angle, rnd(40, 110)), life: rnd(0.18, 0.32), maxLife: 0.32 }; break;
        case 'coin': pt = { ...base, type: 'coin', size: rnd(6, 10), vy: base.vy - 160, rot: rnd(0, 6), rotSpeed: rnd(8, 16), life: rnd(0.9, 1.4), maxLife: 1.4 }; break;
        case 'bubble': pt = { ...base, type: 'bubble', size: rnd(4, 11), vy: -rnd(30, 90), vx: base.vx * 0.4, drag: 0.6, life: rnd(0.8, 1.5), maxLife: 1.5, sway: rnd(0, 6) }; break;
        case 'star': pt = { ...base, type: 'star', size: rnd(4, 9), rot: rnd(0, 6), rotSpeed: rnd(-4, 4), drag: 1.2, life: rnd(0.7, 1.2), maxLife: 1.2 }; break;
        case 'implode': { const r = rnd(50, 130); pt = { ...base, type: 'spark', x: x + Math.cos(angle) * r, y: y + Math.sin(angle) * r, vx: -Math.cos(angle) * r * 3.2, vy: -Math.sin(angle) * r * 3.2, grav: 0, size: rnd(2, 4), life: 0.3, maxLife: 0.3 };
          if (i % 3 === 0) this.after(0.3, () => this.pushParticle({ ...base, type: 'spark', size: rnd(2, 5), vx: Math.cos(angle) * sp * 1.4, vy: Math.sin(angle) * sp * 1.4, life: rnd(0.4, 0.7), maxLife: 0.7 }, pri));
          break; }
        default: pt = { ...base, vx: base.vx * 1.35, vy: base.vy * 1.35 - 50, type: 'splat', size: rnd(2.5, 7.5), zoom: i % 4 === 0 ? 1.4 : 0, life: rnd(0.45, 0.85), maxLife: 0.85 };
      }
      if (!this.pushParticle(pt, pri)) break;
    }
    if (imp.shards) for (let i = 0; i < imp.shards.n; i++) {
      const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * 2.6;
      const sp = rnd(90, 220);
      this.pushParticle({ type: 'shard', x, y, vx: Math.cos(angle) * sp, vy: Math.sin(angle) * sp, grav: 360, color: imp.shards.color, size: rnd(5, 10), rot: rnd(0, 6), rotSpeed: rnd(-18, 18), life: rnd(0.6, 0.9), maxLife: 0.9 }, pri);
    }
  }
  boltPoints(x, y, angle, len) {
    const pts = [[x, y]]; const n = 5;
    for (let i = 1; i <= n; i++) { const d = (len * i) / n; const j = (i < n ? rnd(-12, 12) : 0); pts.push([x + Math.cos(angle) * d - Math.sin(angle) * j, y + Math.sin(angle) * d + Math.cos(angle) * j]); }
    return pts;
  }
  spawnSecondary(mat, imp, x, y, B, pri) {
    const k = Math.min(1.6, 0.5 + B * 0.25);
    switch (mat.secondary) {
      case 'bubbles': for (let i = 0; i < 6 * k; i++) this.pushParticle({ type: 'bubble', x: x + rnd(-40, 40), y: y + rnd(-10, 30), vx: rnd(-10, 10), vy: -rnd(30, 80), grav: -10, color: '#cfeeff', size: rnd(3, 9), life: rnd(0.9, 1.6), maxLife: 1.6, sway: rnd(0, 6) }, pri); break;
      case 'float': for (let i = 0; i < 5 * k; i++) this.pushParticle({ type: 'feather', x: x + rnd(-30, 30), y: y + rnd(-30, 10), vx: rnd(-30, 30), vy: rnd(-60, -10), grav: 25, drag: 1.8, color: imp.palette[i % imp.palette.length], size: rnd(6, 11), rot: rnd(0, 6), rotSpeed: rnd(-3, 3), life: rnd(1.2, 2), maxLife: 2, sway: rnd(0, 6) }, pri); break;
      case 'cloud': for (let i = 0; i < 4 * k; i++) this.pushParticle({ type: 'puff', x: x + rnd(-30, 30), y: y + rnd(-5, 25), vx: rnd(-60, 60), vy: rnd(-25, 5), grav: -6, drag: 1.4, color: mat.id === 'gas' ? '#9ab83a' : '#b8a58c', size: rnd(14, 24), grow: rnd(18, 34), life: rnd(0.9, 1.5), maxLife: 1.5 }, pri); break;
      case 'glint': for (let i = 0; i < 3 * k; i++) this.pushParticle({ type: 'star', x: x + rnd(-45, 45), y: y + rnd(-45, 30), vx: 0, vy: -8, grav: 0, color: '#ffffff', size: rnd(5, 10), rot: 0, rotSpeed: 1.5, life: rnd(0.5, 0.9), maxLife: 0.9 }, pri); break;
      case 'frost': for (let i = 0; i < 4 * k; i++) this.pushParticle({ type: 'star', x: x + rnd(-30, 30), y: y + rnd(-30, 30), vx: rnd(-30, 30), vy: rnd(-30, 10), grav: 20, color: '#dff7ff', size: rnd(4, 8), rot: rnd(0, 6), rotSpeed: 2, life: rnd(0.7, 1.2), maxLife: 1.2 }, pri); break;
      case 'sparks': for (let i = 0; i < 8 * k; i++) { const a = -Math.PI / 2 + rnd(-1.3, 1.3); const sp = rnd(160, 340); this.pushParticle({ type: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, grav: 520, color: i % 2 ? '#ffd27a' : '#ffffff', size: rnd(1.6, 3), life: rnd(0.4, 0.8), maxLife: 0.8, bounceY: y + rnd(70, 140) }, pri); } break;
      case 'bolts': for (let i = 0; i < 2 + B; i++) this.after(i * 0.06, () => this.pushParticle({ type: 'bolt', x, y, vx: 0, vy: 0, grav: 0, color: i % 2 ? '#ffffff' : '#9fe8ff', pts: this.boltPoints(x, y, rnd(0, Math.PI * 2), rnd(60, 140) * (0.8 + B * 0.1)), life: 0.22, maxLife: 0.22 }, pri)); break;
      case 'implode': this.spawnRing(x, y, 70 + B * 12, '#ffffff', 0.35, pri); break;
      case 'glitch': for (let i = 0; i < 5 * k; i++) this.pushParticle({ type: 'slice', x: x + rnd(-60, 60), y: y + rnd(-50, 50), vx: rnd(-120, 120), vy: 0, grav: 0, color: imp.palette[i % imp.palette.length], w: rnd(20, 70), size: rnd(3, 8), life: rnd(0.25, 0.5), maxLife: 0.5 }, pri); break;
      case 'embers': for (let i = 0; i < 8 * k; i++) this.pushParticle({ type: 'ember', x: x + rnd(-30, 30), y: y + rnd(-15, 25), vx: rnd(-40, 40), vy: -rnd(40, 120), grav: -30, drag: 0.8, color: i % 3 ? '#ff8a2a' : '#ffd04a', size: rnd(2, 4), life: rnd(0.9, 1.7), maxLife: 1.7, sway: rnd(0, 6) }, pri); break;
      case 'smoke': for (let i = 0; i < 5 * k; i++) this.pushParticle({ type: 'puff', x: x + rnd(-30, 30), y: y + rnd(-10, 20), vx: rnd(-50, 50), vy: -rnd(20, 70), grav: -15, drag: 1.2, color: '#5a5550', size: rnd(14, 26), grow: rnd(20, 40), life: rnd(1, 1.7), maxLife: 1.7 }, pri);
        this.spawnSecondary({ secondary: 'embers' }, imp, x, y, B, pri); break;
      case 'flutter': for (let i = 0; i < 8 * k; i++) this.pushParticle({ type: 'confetti', x: x + rnd(-20, 20), y: y - rnd(0, 30), vx: rnd(-140, 140), vy: -rnd(120, 260), grav: 160, drag: 1.4, color: imp.palette[i % imp.palette.length], size: rnd(6, 10), rot: rnd(0, 6), rotSpeed: rnd(-10, 10), life: rnd(1.3, 2), maxLife: 2 }, pri); break;
      case 'bounce': for (let i = 0; i < 4 * k; i++) { const a = -Math.PI / 2 + rnd(-1, 1); this.pushParticle({ type: 'shard', x, y, vx: Math.cos(a) * rnd(80, 180), vy: Math.sin(a) * rnd(120, 220), grav: 600, color: imp.palette[i % imp.palette.length], size: rnd(4, 8), rot: rnd(0, 6), rotSpeed: rnd(-12, 12), life: rnd(0.9, 1.3), maxLife: 1.3, bounceY: y + rnd(60, 120) }, pri); } break;
      case 'chunks': break;
      default: break;
    }
  }
  spawnRemains(p, x, y, B, pri) {
    const n = 3 + B * 2; const life = p.pa.remainsMs / 1000;
    const glyph = p.imp.glyphs || null;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + rnd(-1.2, 1.2);
      const sp = rnd(120, 260);
      const pt = glyph && i < 4
        ? { type: 'debris', glyph: glyph[i % glyph.length], size: rnd(14, 22) }
        : { type: 'chunk', color: p.imp.palette[i % p.imp.palette.length], size: rnd(4, 8) + B * 0.6 };
      this.pushParticle({ ...pt, x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, grav: 640, rot: rnd(0, 6), rotSpeed: rnd(-8, 8), floorY: Math.min(this.height - 20, y + rnd(40, 230)), life: life + rnd(0, 0.5), maxLife: life + 0.5, fadeTail: 0.6 }, pri);
    }
  }
  beefMeatImpact(x, y, p) {
    const pal = p.imp.palette;
    this.spawnRing(x, y, 150, '#ffd24a', 0.7, 8);
    this.after(0.14, () => this.spawnRing(x, y, 210, '#e0344e', 0.7, 8));
    this.after(0.3, () => this.spawnRing(x, y, 270, '#ffffff', 0.6, 8));
    if (!this.live3D()) for (let i = 0; i < 16; i++) {
      const angle = Math.random() * Math.PI * 2; const sp = rnd(120, 320);
      this.pushParticle({ type: 'chunk', x, y, vx: Math.cos(angle) * sp, vy: Math.sin(angle) * sp - 90, grav: 420, color: pal[i % pal.length], size: rnd(8, 16), rot: rnd(0, 6), rotSpeed: rnd(-10, 10), life: rnd(0.9, 1.5), maxLife: 1.5 }, 8);
    }
    if (!this.g3) this.after(0.25, () => this.spawnImpactParticles(p.imp, x, y, 40, 8));
    this.spawnFloat('BEEF!', x, y - 150, '#ffd24a', 52, true, 8);
  }
  spawnDamageNumber(dmg, x, y, isCrit, finalBlow, labels, sizePx = 20, B = 1) {
    let text = `-${Math.round(dmg)}`;
    let color = B >= 4 ? '#ffd24a' : B >= 3 ? '#ffe9a8' : '#ffffff';
    let fontSize = sizePx;
    if (finalBlow) {
      text = `💀 ${labels && labels.finalBlow ? labels.finalBlow + ' ' : ''}-${Math.round(dmg)}`;
      color = '#e066ff';
      fontSize = Math.max(30, sizePx + 8);
    } else if (isCrit) {
      text = `${labels && labels.crit ? labels.crit + ' ' : ''}-${Math.round(dmg)}`;
      color = '#ffdd33';
      fontSize = sizePx + 5;
    }
    if (this.floatingTexts.length >= MAX_FLOATS) this.evictFloat();
    this.floatingTexts.push({
      text, color, x: x + (Math.random() - 0.5) * 24, y: Math.max(24, y - 40 - B * 6 - (isCrit || finalBlow ? 22 : 0)), vy: -110 + B * 12 - Math.random() * 30, scale: 1, pop: isCrit || finalBlow ? 0.34 : 0.8 + B * 0.1, tilt: rnd(-0.13, 0.13), burst: finalBlow ? '#6a1a9a' : isCrit ? '#e0344e' : null, fontSize, life: 0.95 + B * 0.12, maxLife: 0.95 + B * 0.12, isCrit: !!isCrit || !!finalBlow, pri: B + 1,
    });
  }
  spawnAggregateNumber(p, x, y) {
    const k = p.key;
    const agg = this.aggregates.get(k);
    const dmg = Math.round(p.dmg || 0);
    if (agg && this.floatingTexts.includes(agg.ft) && agg.ft.life > 0.25) {
      agg.total += dmg; agg.n += 1;
      agg.ft.text = `-${agg.total} ×${agg.n}`; agg.ft.life = agg.ft.maxLife; agg.ft.pop = Math.min(1.1, 0.5 + agg.n * 0.06); agg.ft.fontSize = Math.min(30, 20 + agg.n); agg.ft.vy = -40;
      return;
    }
    if (this.floatingTexts.length >= MAX_FLOATS) this.evictFloat();
    const ft = { text: `-${dmg}`, color: '#ffffff', x: x + (Math.random() - 0.5) * 12, y: y - 20, vy: -40, scale: 1.3, fontSize: 20, life: 1.2, maxLife: 1.2, isCrit: false, pri: 1 };
    this.floatingTexts.push(ft);
    this.aggregates.set(k, { ft, total: dmg, n: 1 });
  }
  spawnStatic({ def, prof, pa, x, y, dmg, isCrit, finalBlow, labels }) {
    const B = prof.band.index;
    const lifeMs = 900 + B * 220;
    const name = labels && labels.name && B >= 2 ? labels.name : '';
    const value = Math.round(dmg || def.dmg || 0);
    const num = finalBlow ? `${labels && labels.finalBlow ? labels.finalBlow + ' ' : ''}-${value}` : isCrit ? `${labels && labels.crit ? labels.crit + ' ' : ''}-${value}` : `-${value}`;
    if (this.statics.length > 6) this.statics.shift();
    this.statics.push({ x, y, r: 50 + B * 22, color: prof.material.accent, a: Math.min(0.3, 0.12 + B * 0.035), num, name, size: pa.numberPx, until: nowMs() + lifeMs });
    this.scheduleStatic();
  }
  scheduleStatic() {
    if (this._staticTimer) return;
    const wait = Math.max(0, STATIC_REDRAW_MS - (nowMs() - this._staticLast));
    this._staticTimer = setTimeout(() => {
      this._staticTimer = null;
      this._staticLast = nowMs();
      const t = nowMs();
      this.statics = this.statics.filter((s) => s.until > t);
      this.drawStatics();
      if (this.statics.length) { const next = Math.min(...this.statics.map((s) => s.until)); this._staticTimer = setTimeout(() => { this._staticTimer = null; this.scheduleStatic(); }, Math.max(STATIC_REDRAW_MS, next - t)); }
    }, wait);
  }
  drawStatics() {
    const ctx = this.ctx; if (!ctx || this.running) return;
    ctx.clearRect(0, 0, this.width, this.height);
    for (const s of this.statics) {
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
      g.addColorStop(0, hexA(s.color, s.a)); g.addColorStop(1, hexA(s.color, 0));
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
      this.drawText(s.num, s.x, s.y - 10, s.size, '#ffffff', false, 1);
      if (s.name) this.drawText(s.name, s.x, s.y - 14 - s.size, 13, '#ffe9a8', false, 1);
    }
  }
  spawnVictoryConfetti() {
    if (!this.container || !decorativeMotionAllowed()) return;
    const w = this.width || 360;
    const colors = ['#00e5ff', '#ff0055', '#ffcc00', '#00ff88', '#b026ff', '#ffffff'];
    for (let i = 0; i < 70; i++) {
      this.pushParticle({
        type: 'confetti', x: Math.random() * w, y: -20 - Math.random() * 100, vx: (Math.random() - 0.5) * 120, vy: 120 + Math.random() * 180,
        size: 7 + Math.random() * 6, color: colors[Math.floor(Math.random() * colors.length)], rot: Math.random() * Math.PI * 2, rotSpeed: (Math.random() - 0.5) * 10,
        life: 2.8 + Math.random() * 1.2, maxLife: 4.0,
      }, 5);
    }
    this.ensureLoop();
  }
  update(dt) {
    if (this.freeze > 0) { this.freeze = Math.max(0, this.freeze - dt); return; }
    for (let i = this.delayed.length - 1; i >= 0; i--) {
      const d = this.delayed[i];
      d.t -= dt;
      if (d.t <= 0) { this.delayed.splice(i, 1); try { d.fn(); } catch (e) { /* un fallo visual nunca rompe el LIVE */ } }
    }
    if (this.g3) this.g3.update(dt);
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      if (p.delay > 0) { p.delay -= dt; continue; }
      if (p.prepT < p.prep) {
        if (!p.charged && p.role === 'main') { p.charged = true; if (p.mode !== 'rain' && p.mode !== 'swarm') this.spawnCharge(p, p.start, p.prep); }
        p.prepT += dt; continue;
      }
      p.t += dt / p.dur;
      const pos = this.projPos(p); const prev = p.trail[p.trail.length - 1];
      p.trailT = (p.trailT === undefined ? 1 : p.trailT) + dt; const sample = p.trailT >= 0.014;
      if (sample && prev && !p.impacted) { const dx = pos.x - prev.x; const dy = pos.y - prev.y; const d = Math.hypot(dx, dy); if (d > 0.5) { p.dir = { x: dx / d, y: dy / d }; p.speed = d / p.trailT; } }
      if (sample) { p.trail.push({ x: pos.x, y: pos.y, w: (pos.sc || 1) * this.depth(p) }); p.trailT = 0; } if (p.trail.length > 5 + p.pa.trail * 2 + (p.art ? 3 : 0)) p.trail.shift();
      this.emitTrail(p, pos);
      if (p.mode === 'cluster' && !p.split && p.t >= 0.62 && p.role === 'main') { this.splitCluster(p, pos); this.projectiles.splice(i, 1); continue; }
      if (!p.impacted && p.t >= p.impactAt) { p.impacted = true; this.triggerImpact(p); }
      if (p.t >= 1) {
        if (!p.impacted) this.triggerImpact(p);
        this.projectiles.splice(i, 1);
      }
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) { this.particles.splice(i, 1); continue; }
      if (pt.rest) continue;
      if (pt.drag) { const k = Math.max(0, 1 - pt.drag * dt); pt.vx *= k; pt.vy *= k; }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.grav) pt.vy += pt.grav * dt;
      if (pt.sway !== undefined) pt.x += Math.sin((pt.maxLife - pt.life) * 5 + pt.sway) * 18 * dt;
      if (pt.rotSpeed) pt.rot += pt.rotSpeed * dt;
      if (pt.grow) pt.size += pt.grow * dt;
      if (pt.zoom) pt.size *= 1 + pt.zoom * dt;
      if (pt.floorY !== undefined && pt.y >= pt.floorY && pt.vy > 0) { pt.y = pt.floorY; if (Math.abs(pt.vy) < 90) { pt.rest = true; pt.vx = 0; pt.vy = 0; } else { pt.vy *= -0.32; pt.vx *= 0.6; } }
      if (pt.bounceY !== undefined && pt.y >= pt.bounceY && pt.vy > 0) { pt.vy *= -0.45; pt.vx *= 0.7; pt.bounceY = undefined; }
    }
    for (let i = this.decals.length - 1; i >= 0; i--) {
      const d = this.decals[i];
      d.life -= dt;
      if (d.life <= 0) { this.decals.splice(i, 1); continue; }
      const age = d.maxLife - d.life;
      for (const dp of d.drips) if (age > dp.wait && dp.cur < dp.len) dp.cur += dp.speed * (1.15 - dp.cur / dp.len) * dt;
      if (d.slip) d.y += d.slip * dt;
    }
    const P = this.post;
    if (P.flash) { P.flash.life -= dt; if (P.flash.life <= 0) P.flash = null; }
    if (P.vignette) { P.vignette.life -= dt; if (P.vignette.life <= 0) P.vignette = null; }
    if (P.dim) { P.dim.t += dt; if (P.dim.t >= P.dim.inT + P.dim.hold + P.dim.outT) P.dim = null; }
    for (let i = this.banners.length - 1; i >= 0; i--) { this.banners[i].life -= dt; if (this.banners[i].life <= 0) this.banners.splice(i, 1); }
    for (let i = this.reticles.length - 1; i >= 0; i--) { this.reticles[i].life -= dt; if (this.reticles[i].life <= 0) this.reticles.splice(i, 1); }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      if (ft.life <= 0) { this.floatingTexts.splice(i, 1); continue; }
      ft.y = Math.max(ft.fontSize * 0.75, ft.y + ft.vy * dt);
      ft.vy += 65 * dt;
      if (ft.scale > 1.0) ft.scale = Math.max(1.0, ft.scale - dt * 3.5);
      if (ft.pop !== undefined) ft.popT = ft.pop !== ft.popK ? (ft.popK = ft.pop, 0) : (ft.popT || 0) + dt;
    }
  }
  emitTrail(p, pos) {
    const lvl = p.pa.trail; if (!lvl || p.role === 'copy' && Math.random() < 0.6) return;
    const pri = Math.max(0.5, p.bandIndex - 1);
    const chance = 0.18 * lvl * (this.quality === 'low' ? 0.4 : this.quality === 'medium' ? 0.7 : 1);
    if (p.art && Math.random() < 0.7) { this.pushParticle({ type: 'spark', x: pos.x, y: pos.y, vx: rnd(-40, 40), vy: rnd(-40, 40), grav: 60, color: Math.random() < 0.5 ? '#ffd24a' : '#e0344e', size: rnd(2, 5), life: 0.5, maxLife: 0.5 }, 6); return; }
    if (Math.random() > chance) return;
    const c = p.imp.palette[Math.floor(Math.random() * p.imp.palette.length)];
    switch (p.mat.trail) {
      case 'droplets': this.pushParticle({ type: 'splat', x: pos.x, y: pos.y, vx: rnd(-30, 30), vy: rnd(-10, 30), grav: 300, color: c, size: rnd(1.5, 3.5), life: 0.45, maxLife: 0.45 }, pri); break;
      case 'embers': this.pushParticle({ type: 'ember', x: pos.x, y: pos.y, vx: rnd(-25, 25), vy: rnd(-40, 0), grav: -20, color: Math.random() < 0.5 ? '#ff8a2a' : '#ffd04a', size: rnd(2, 4), life: 0.6, maxLife: 0.6 }, pri); break;
      case 'sparkle': this.pushParticle({ type: 'star', x: pos.x + rnd(-8, 8), y: pos.y + rnd(-8, 8), vx: 0, vy: 0, grav: 30, color: c, size: rnd(3, 6), rot: 0, rotSpeed: 3, life: 0.5, maxLife: 0.5 }, pri); break;
      case 'pixels': this.pushParticle({ type: 'pixel', x: pos.x + rnd(-10, 10), y: pos.y + rnd(-10, 10), vx: 0, vy: 0, grav: 0, color: c, size: rnd(3, 6), life: 0.35, maxLife: 0.35 }, pri); break;
      case 'puffs': this.pushParticle({ type: 'puff', x: pos.x, y: pos.y, vx: 0, vy: -10, grav: 0, color: c, size: rnd(4, 8), grow: 18, life: 0.45, maxLife: 0.45 }, pri); break;
      default: break;
    }
  }
  splitCluster(p, pos) {
    p.split = true;
    const n = Math.min(p.def && PROJECTILES[p.def.projectilePreset] ? (PROJECTILES[p.def.projectilePreset].count || 5) : 5, 6);
    this.spawnRing(pos.x, pos.y, 40, p.imp.ring || p.imp.palette[0], 0.3, p.bandIndex);
    for (let i = 0; i < n; i++) {
      const last = i === n - 1;
      this.projectiles.push({ ...p, mode: 'arc', start: { x: pos.x, y: pos.y }, target: { x: p.target.x + (last ? 0 : rnd(-60, 60)), y: p.target.y + (last ? 0 : rnd(-40, 40)) }, t: 0, dur: 0.22 + i * 0.03, delay: 0, prep: 0, prepT: 0, lift: 30, size: p.size * (last ? 0.9 : 0.55), role: last ? 'main' : 'copy', last, trail: [], split: true, onLand: last ? p.onLand : null, impacted: false });
    }
  }
  render() {
    const ctx = this.ctx;
    if (!ctx) return;
    const W = this.width, H = this.height;
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    const P = this.post;
    const hiQ = this.quality === 'high';
    if (P.dim) {
      const d = P.dim; const k = d.t < d.inT ? d.t / d.inT : d.t < d.inT + d.hold ? 1 : 1 - (d.t - d.inT - d.hold) / d.outT;
      if (this.quality === 'low') { ctx.fillStyle = `rgba(0,0,0,${(d.a * 0.6 * k).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
      else {
        const g = ctx.createRadialGradient(d.x, d.y, 60, d.x, d.y, Math.max(W, H));
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.35, `rgba(0,0,0,${(d.a * 0.6 * k).toFixed(3)})`); g.addColorStop(1, `rgba(0,0,0,${(d.a * k).toFixed(3)})`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
    }
    if (P.flash) {
      const f = P.flash; const fa = f.a * Math.max(0, f.life / f.maxLife);
      const R = Math.max(W, H) * 0.7;
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, R);
      g.addColorStop(0, hexA(f.color, fa)); g.addColorStop(1, hexA(f.color, 0));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    for (const d of this.decals) {
      const age = d.maxLife - d.life;
      const alpha = Math.max(0, d.alpha * (age < 0.5 ? 1 : Math.max(0.36, 1 - (age - 0.5) / (d.maxLife * 0.55))) * Math.min(1, d.life / 0.45));
      this.drawDecal(d, age, alpha);
    }
    if (this.live3D() && this.g3.renderLiquid()) { ctx.globalAlpha = 1; ctx.drawImage(this.g3.canvas, 0, 0, W, H); }
    for (const r of this.reticles) {
      const k = 1 - r.life / r.maxLife; const rad = lerp(r.big ? 130 : 90, 22, easeOutCubic(k));
      ctx.globalAlpha = 0.35 + 0.4 * k; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = r.big ? 3 : 2;
      ctx.beginPath(); ctx.arc(r.x, r.y, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + k * 1.2; ctx.moveTo(r.x + Math.cos(a) * (rad + 6), r.y + Math.sin(a) * (rad + 6)); ctx.lineTo(r.x + Math.cos(a) * (rad + 16), r.y + Math.sin(a) * (rad + 16)); } ctx.stroke();
    }
    const dpr = this.dpr;
    let lights = false;
    ctx.globalCompositeOperation = 'lighter';
    for (const pt of this.particles) if (BACK_LIGHT.has(pt.type)) this.drawParticle(ctx, pt, dpr, hiQ);
    ctx.globalCompositeOperation = 'source-over';
    for (const pt of this.particles) { if (BACK_LIGHT.has(pt.type)) continue; if (LIGHT_TYPES.has(pt.type)) { lights = true; continue; } this.drawParticle(ctx, pt, dpr, hiQ); }
    if (lights) {
      ctx.globalCompositeOperation = 'lighter';
      for (const pt of this.particles) if (LIGHT_TYPES.has(pt.type)) this.drawParticle(ctx, pt, dpr, hiQ);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.globalAlpha = 1;
    for (const p of this.projectiles) {
      if (p.delay > 0) continue;
      const prepping = p.prepT < p.prep;
      let pos;
      if (prepping) {
        const k = clamp01(p.prepT / p.prep);
        const pulse = 1 + Math.sin(k * Math.PI * (p.bandIndex >= 4 ? 4 : 2)) * 0.07;
        const back = Math.sin(k * Math.PI) * 10 * Math.min(2, p.bandIndex / 2);
        pos = { x: p.start.x, y: p.start.y - k * 24 + back, sc: (0.2 + easeOutBack(k) * (p.art ? 0.85 : 0.95)) * pulse, r: p.rot - back * 0.02, alpha: 0.4 + k * 0.6 };
        if (p.bandIndex >= 3) {
          ctx.globalAlpha = (0.12 + 0.18 * k) * (p.bandIndex >= 5 ? 1.4 : 1); ctx.fillStyle = p.art ? '#ffd24a' : (p.imp.ring || p.imp.palette[0]);
          ctx.beginPath(); ctx.arc(pos.x, pos.y, p.size * pos.sc * (0.75 + 0.15 * Math.sin(k * 9)), 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        }
      } else {
        pos = this.projPos(p); pos.sc = (pos.sc || 1) * this.depth(p);
      }
      if (prepping) pos.sc *= Math.min(1.7, this.depth(p));
      if (!prepping && (p.mode === 'slam' || p.mode === 'meteor' || p.mode === 'drop') && p.role === 'main' && p.bandIndex >= 2) {
        const k = clamp01(p.t); ctx.globalAlpha = 0.12 + 0.3 * k; ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.ellipse(p.target.x, p.target.y + p.size * 0.35, p.size * (0.3 + 0.5 * k), p.size * (0.1 + 0.16 * k), 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      }
      if (!prepping && p.trail.length > 1 && p.pa.trail > 0) {
        const glow = p.mat.trail === 'glow' || p.art || p.mat.trail === 'embers';
        this.drawRibbon(p, p.art ? '#ffd24a' : p.imp.ring || p.imp.palette[0], glow);
        if (p.pa.trail >= 3 && p.trail.length > 3 && hiQ && !this.model3(p)) {
          for (const [j, a] of [[p.trail.length - 3, 0.22], [p.trail.length - 5, 0.1]]) { if (j < 0) continue; this.drawProjectileSprite(p, p.trail[j].x, p.trail[j].y, pos.r, p.size * (pos.sc || 1), a); }
        } else if (hiQ && !this.model3(p) && p.speed > 500 && p.trail.length > 1) {
          const j = p.trail[p.trail.length - 2]; this.drawProjectileSprite(p, lerp(j.x, pos.x, 0.35), lerp(j.y, pos.y, 0.35), pos.r, p.size * (pos.sc || 1) * 0.98, 0.3);
        }
        ctx.globalAlpha = 1;
      }
      let x = pos.x, y = pos.y; let a = pos.alpha === undefined ? 1 : pos.alpha;
      if (p.jitter && !prepping) { x += (Math.random() - 0.5) * 18; y += (Math.random() - 0.5) * 18; if (Math.random() < 0.3) a *= 0.45; }
      const m3 = this.model3(p);
      if (m3) this.g3.draw({ id: m3, x, y, size: p.size * BODY3 * (pos.sc || 1), rot: this.g3.pose(m3, pos.r || 0, p.axis), alpha: a });
      else this.drawProjectileSprite(p, x, y, pos.r || 0, p.size * (pos.sc || 1), a, pos.stretchY);
    }
    if (this.live3D() && this.g3.renderModels()) { ctx.globalAlpha = 1; ctx.drawImage(this.g3.canvas, 0, 0, W, H); }
    if (P.vignette) {
      const v = P.vignette; const a = v.a * Math.max(0, v.life / v.maxLife);
      const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a.toFixed(3)})`);
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    for (const ft of this.floatingTexts) this.drawText(ft.text, ft.x, ft.y, ft.fontSize, ft.color, ft.isCrit, clamp01((ft.life / ft.maxLife) * 2.2), ft.scale, ft);
    let by = H * 0.17;
    for (const b of this.banners) { this.drawBanner(b, by); by += b.big || b.kind === 'title' ? 70 : 56; }
    ctx.globalAlpha = 1;
  }
  drawParticle(ctx, pt, dpr, hiQ) {
    let alpha = Math.max(0, pt.life / pt.maxLife);
    if (pt.fadeTail) alpha = Math.min(1, pt.life / pt.fadeTail);
    ctx.globalAlpha = alpha;
    switch (pt.type) {
      case 'splat': {
        const sp = Math.hypot(pt.vx, pt.vy) || 1; const len = Math.min(4.2, 1 + sp / 120); const ux = pt.vx / sp; const uy = pt.vy / sp;
        ctx.globalAlpha = Math.min(1, alpha * 1.8); ctx.strokeStyle = pt.color; ctx.lineCap = 'round';
        ctx.lineWidth = pt.size * 0.5; ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(pt.x - ux * pt.size * len, pt.y - uy * pt.size * len); ctx.stroke();
        ctx.lineWidth = pt.size; ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(pt.x - ux * pt.size * len * 0.35, pt.y - uy * pt.size * len * 0.35); ctx.stroke();
        if (hiQ && pt.size > 3.2) { ctx.fillStyle = '#fff6e2'; ctx.globalAlpha *= 0.65; ctx.beginPath(); ctx.arc(pt.x - pt.size * 0.16, pt.y - pt.size * 0.18, pt.size * 0.17, 0, Math.PI * 2); ctx.fill(); }
        break;
      }
      case 'frag': case 'whole': {
        const img = pt.type === 'frag' ? pt.img : glyphSprite(pt.emoji, pt.filter, pt.art); if (!img) break;
        const s = pt.type === 'frag' ? pt.size : pt.size * GLYPH_BOX;
        ctx.translate(pt.x, pt.y); if (pt.flat) { const k = Math.min(1, (pt.maxLife - pt.life) / 0.12); ctx.scale(1.22 - k * 0.1, 0.78 + k * 0.1); }
        ctx.rotate(pt.rot || 0); ctx.drawImage(img, -s / 2, -s / 2, s, s); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); break;
      }
      case 'glow': {
        const img = glowSprite(pt.color); if (!img) break; const s = pt.size * (1.5 + (1 - alpha) * 0.9); ctx.globalAlpha = alpha * 0.62; ctx.drawImage(img, pt.x - s, pt.y - s, s * 2, s * 2); break;
      }
      case 'rays': {
        const img = raysSprite(pt.color); if (!img) break;
          const k = 1 - alpha; const s = pt.size * (0.55 + 0.6 * easeOutCubic(k * 1.6));
        ctx.globalAlpha = Math.min(1, k * 8) * alpha * 0.5; ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot); ctx.drawImage(img, -s, -s, s * 2, s * 2); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); break;
      }
      case 'spark': case 'charge': {
        ctx.strokeStyle = pt.color; ctx.lineWidth = pt.size; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(pt.x - pt.vx * 0.045, pt.y - pt.vy * 0.045); ctx.stroke();
        this.halo(pt, pt.size * 3.4, alpha * 0.6); break;
      }
      case 'ember': { const img = glowSprite(pt.color); if (img) { const s = pt.size * 3.2; ctx.drawImage(img, pt.x - s, pt.y - s, s * 2, s * 2); } else { ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill(); } break; }
      case 'puff': { const img = puffSprite(pt.color, Math.round(pt.maxLife * 10)); const s = pt.size * 1.45; ctx.globalAlpha = Math.min(1, alpha * 1.3) * 0.8; if (img) ctx.drawImage(img, pt.x - s, pt.y - s, s * 2, s * 2); else { ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill(); } break; }
      case 'bubble':
        ctx.strokeStyle = pt.color; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = alpha * 0.16; ctx.fillStyle = pt.color; ctx.fill();
        ctx.globalAlpha = alpha * 0.85; ctx.fillStyle = '#fff6e2'; ctx.beginPath(); ctx.arc(pt.x - pt.size * 0.35, pt.y - pt.size * 0.38, pt.size * 0.22, 0, Math.PI * 2); ctx.fill(); break;
      case 'pixel':
        ctx.fillStyle = pt.color; ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size); break;
      case 'slice':
        ctx.fillStyle = pt.color; ctx.fillRect(pt.x - pt.w / 2, pt.y - pt.size / 2, pt.w, pt.size); break;
      case 'ring': {
        const k = 1 - alpha; const rad = pt.radius * (0.25 + 0.75 * Math.sqrt(k)); const img = ringSprite(pt.color);
        if (img) { ctx.drawImage(img, pt.x - rad, pt.y - rad, rad * 2, rad * 2); break; }
        ctx.strokeStyle = pt.color; ctx.lineWidth = 6 * alpha + 1; ctx.beginPath(); ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2); ctx.stroke(); break;
      }
      case 'wave': {
        const k = easeOutCubic(1 - alpha); const rad = pt.radius * (0.15 + 0.85 * k);
        ctx.lineWidth = 16 * alpha + 2;
        if (pt.aberr) {
          ctx.globalAlpha = alpha * 0.35; ctx.strokeStyle = '#ff3a5a'; ctx.beginPath(); ctx.arc(pt.x + 3, pt.y, rad, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = '#3ad8ff'; ctx.beginPath(); ctx.arc(pt.x - 3, pt.y, rad, 0, Math.PI * 2); ctx.stroke();
        }
        const img = ringSprite(pt.color); ctx.globalAlpha = alpha * 0.9;
        if (img) { const s = rad * 1.06; ctx.drawImage(img, pt.x - s, pt.y - s, s * 2, s * 2); } else { ctx.strokeStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2); ctx.stroke(); }
        ctx.globalAlpha = alpha * 0.7; ctx.lineWidth = 1.6; ctx.strokeStyle = '#fff6e2'; ctx.beginPath(); ctx.arc(pt.x, pt.y, rad * 0.97, 0, Math.PI * 2); ctx.stroke();
        break;
      }
      case 'bolt': {
        ctx.strokeStyle = pt.color; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(pt.pts[0][0], pt.pts[0][1]); for (let i = 1; i < pt.pts.length; i++) ctx.lineTo(pt.pts[i][0], pt.pts[i][1]); ctx.stroke();
        if (hiQ) { ctx.globalAlpha = alpha * 0.4; ctx.lineWidth = 8; ctx.stroke(); }
        this.halo({ x: pt.pts[0][0], y: pt.pts[0][1], color: pt.color }, 34, alpha * 0.5);
        break;
      }
      case 'shard':
        ctx.fillStyle = pt.color; ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot || 0); ctx.beginPath();
        ctx.moveTo(0, -pt.size); ctx.lineTo(pt.size * 0.6, pt.size * 0.5); ctx.lineTo(-pt.size * 0.6, pt.size * 0.4); ctx.closePath(); ctx.fill();
        if (hiQ) { ctx.fillStyle = 'rgba(10, 6, 12, 0.32)'; ctx.beginPath(); ctx.moveTo(0, -pt.size); ctx.lineTo(pt.size * 0.6, pt.size * 0.5); ctx.lineTo(0, pt.size * 0.1); ctx.closePath(); ctx.fill(); }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); break;
      case 'star': {
        const s = pt.size * (0.6 + 0.4 * Math.sin((1 - alpha) * Math.PI));
        ctx.fillStyle = pt.color; ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot || 0); ctx.beginPath();
        ctx.moveTo(0, -s); ctx.lineTo(s * 0.25, -s * 0.25); ctx.lineTo(s, 0); ctx.lineTo(s * 0.25, s * 0.25); ctx.lineTo(0, s); ctx.lineTo(-s * 0.25, s * 0.25); ctx.lineTo(-s, 0); ctx.lineTo(-s * 0.25, -s * 0.25); ctx.closePath(); ctx.fill();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); this.halo(pt, s * 1.7, alpha * 0.5); break;
      }
      case 'coin': {
        const sx = Math.max(0.15, Math.abs(Math.cos(pt.rot)));
        ctx.fillStyle = pt.color; ctx.beginPath(); ctx.ellipse(pt.x, pt.y, pt.size * sx, pt.size, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#a06a00'; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.globalAlpha = alpha * 0.8; ctx.fillStyle = '#fff6e2'; ctx.beginPath(); ctx.ellipse(pt.x - pt.size * sx * 0.3, pt.y - pt.size * 0.35, pt.size * sx * 0.22, pt.size * 0.3, 0.4, 0, Math.PI * 2); ctx.fill(); break;
      }
      case 'feather':
        ctx.fillStyle = pt.color; ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot || 0); ctx.beginPath(); ctx.ellipse(0, 0, pt.size, pt.size * 0.32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); break;
      case 'chunk':
        ctx.fillStyle = pt.color; ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot || 0); ctx.beginPath();
        ctx.moveTo(-pt.size, -pt.size * 0.4); ctx.lineTo(pt.size * 0.3, -pt.size * 0.9); ctx.lineTo(pt.size, 0); ctx.lineTo(pt.size * 0.2, pt.size * 0.8); ctx.lineTo(-pt.size * 0.8, pt.size * 0.5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(10, 6, 12, 0.28)'; ctx.beginPath(); ctx.moveTo(pt.size, 0); ctx.lineTo(pt.size * 0.2, pt.size * 0.8); ctx.lineTo(-pt.size * 0.8, pt.size * 0.5); ctx.closePath(); ctx.fill();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); break;
      case 'debris':
        ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot || 0); { const img = glyphSprite(pt.glyph); const s = pt.size * GLYPH_BOX; if (img) ctx.drawImage(img, -s / 2, -s / 2, s, s); }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); break;
      case 'confetti':
        ctx.fillStyle = pt.color; ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot); ctx.fillRect(-pt.size * 0.5, -pt.size * 0.25 * Math.abs(Math.cos(pt.rot * 1.7)), pt.size, pt.size * 0.5 * Math.abs(Math.cos(pt.rot * 1.7)) + 0.5);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); break;
      case 'squash': {
        const k = easeOutCubic((1 - alpha) * 1.6); const jx = this.freeze > 0 ? rnd(-2, 2) : 0;
        if (pt.m3 && this.live3D()) { this.g3.draw({ id: pt.m3, x: pt.x + jx, y: pt.y + jx * 0.6, size: pt.size, rot: pt.rot3, sq: squash(clamp01(k), pt.dir) }); break; }
        const img = glyphSprite(pt.emoji, pt.filter, pt.art); if (!img) break;
        const a = pt.dir ? Math.atan2(pt.dir.y, pt.dir.x) : Math.PI / 2; const s = pt.size * GLYPH_BOX;
        ctx.globalAlpha = 1; ctx.translate(pt.x + jx, pt.y + jx * 0.6); ctx.rotate(a); ctx.scale(1 - 0.42 * k, 1 + 0.5 * k); ctx.rotate(-a); ctx.drawImage(img, -s / 2, -s / 2, s, s);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); break;
      }
      default: break;
    }
  }
  depth(p) {
    const t = clamp01(p.t / (p.impactAt || 1));
    switch (p.mode) {
      case 'drop': case 'meteor': return lerp(1.7, 1, t);
      case 'roll': case 'wave': return 1.15;
      case 'boomerang': return p.t > 0.5 ? 1 : lerp(p.near, 1, easeOutCubic(t * 0.9));
      default: return p.split || p.role === 'copy' ? 1 : lerp(p.near, 1, Math.pow(t, 0.62));
    }
  }
  halo(pt, s, a) { const img = this.quality === 'low' ? null : glowSprite(pt.color); if (!img) return; const ctx = this.ctx; ctx.globalAlpha = a; ctx.drawImage(img, pt.x - s, pt.y - s, s * 2, s * 2); }
  drawRibbon(p, color, glow) {
    const ctx = this.ctx; const t = p.trail; const n = t.length; const L = []; const R = [];
    for (let i = 0; i < n; i++) {
      const a = t[Math.max(0, i - 1)]; const b = t[Math.min(n - 1, i + 1)]; const dx = b.x - a.x; const dy = b.y - a.y; const d = Math.hypot(dx, dy) || 1;
      const w = p.size * (glow ? 0.4 : 0.3) * (t[i].w || 1) * (i / (n - 1)); L.push([t[i].x - (dy / d) * w, t[i].y + (dx / d) * w]); R.push([t[i].x + (dy / d) * w, t[i].y - (dx / d) * w]);
    }
    const g = ctx.createLinearGradient(t[0].x, t[0].y, t[n - 1].x, t[n - 1].y); g.addColorStop(0, hexA(color, 0)); g.addColorStop(1, hexA(color, glow ? 0.7 : 0.38));
    if (glow) ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]); for (let i = 1; i < n; i++) ctx.lineTo(L[i][0], L[i][1]); for (let i = n - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]); ctx.closePath(); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }
  drawDecal(d, age, alpha) {
    const ctx = this.ctx; const dpr = this.dpr; const img = splatSprite(d.style, d.color, d.v, d.palette); const pop = age < 0.16 ? 0.72 + 0.28 * easeOutBack(age / 0.16) : 1;
    ctx.globalAlpha = alpha;
    if (!img) { ctx.fillStyle = d.color + '1)'; ctx.beginPath(); ctx.arc(d.x, d.y, d.radius * 0.7, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; return; }
    const c3 = rgbOf(d.color); const rgb = `rgb(${c3[0]}, ${c3[0] > 170 && c3[1] < 80 ? c3[1] + 20 : c3[1]}, ${c3[2]})`;
    for (const dp of d.drips) {
      if (dp.cur <= 0.5) continue;
      const x = d.x + dp.off * d.radius; const y0 = d.y + d.radius * 0.3; const y1 = y0 + d.radius * 0.35 + dp.cur; const w = dp.width;
      ctx.fillStyle = rgb; ctx.beginPath(); ctx.moveTo(x - w, y0); ctx.quadraticCurveTo(x - w * 0.42, y0 + (y1 - y0) * 0.35, x - w * 0.4, y1); ctx.arc(x, y1, w * 0.72, Math.PI, 0, true); ctx.quadraticCurveTo(x + w * 0.42, y0 + (y1 - y0) * 0.35, x + w, y0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255, 246, 226, 0.6)'; ctx.beginPath(); ctx.arc(x - w * 0.24, y1 - w * 0.1, w * 0.2, 0, Math.PI * 2); ctx.fill();
    }
    const s = d.radius * 2.35 * pop; ctx.translate(d.x, d.y); ctx.rotate(d.rot || 0); ctx.drawImage(img, -s, -s, s * 2, s * 2); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const l of d.lens) {
      if (age < l.at) continue; const li = d.style === 'powder' || d.style === 'frost' ? img : dropSprite(d.style === 'paint' ? d.palette[l.v % d.palette.length] : d.color, l.v); if (!li) continue;
      const ls = l.r * 1.7 * (0.6 + 0.4 * easeOutBack((age - l.at) / 0.12)); ctx.translate(d.x + l.dx, d.y + l.dy); ctx.rotate(l.rot); ctx.drawImage(li, -ls, -ls, ls * 2, ls * 2); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ctx.globalAlpha = 1;
  }
  drawProjectileSprite(p, x, y, r, size, alpha, stretchY) {
    const ctx = this.ctx; const dpr = this.dpr;
    ctx.globalAlpha = alpha;
    ctx.translate(x, y); ctx.rotate(r || 0); if (stretchY) ctx.scale(1 / Math.sqrt(stretchY), stretchY);
    const sprite = p.art ? null : glyphSprite(p.emoji, p.filter);
    if (p.art === 'beef_meat') {
      const img = getBeefMeatImage();
      const iw = size * 1.9, ih = iw * BEEF_MEAT_ASPECT;
      if (img) ctx.drawImage(img, -iw / 2, -ih / 2, iw, ih);
      else { ctx.fillStyle = '#c2183a'; ctx.beginPath(); ctx.ellipse(0, 0, iw / 2, ih / 2, 0, 0, Math.PI * 2); ctx.fill(); }
    } else if (sprite) { const s = size * GLYPH_BOX; ctx.drawImage(sprite, -s / 2, -s / 2, s, s); } else {
      if (p.filter && 'filter' in ctx) ctx.filter = p.filter;
      ctx.font = `${Math.round(size)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.emoji, 0, 0);
      if ('filter' in ctx) ctx.filter = 'none';
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
  }
  drawText(text, x, y, size, color, glow, alpha, scale = 1, ft = null) {
    const ctx = this.ctx; const dpr = this.dpr;
    ctx.globalAlpha = alpha;
    ctx.font = `900 ${Math.round(size)}px Outfit, -apple-system, sans-serif`;
    const tw = ctx.measureText(text).width * scale; const maxW = Math.max(60, this.width - 20);
    if (tw > maxW) scale *= maxW / tw;
    const half = (ctx.measureText(text).width * scale) / 2; x = Math.max(10 + half, Math.min(this.width - 10 - half, x));
    ctx.translate(x, y); if (scale !== 1) ctx.scale(scale, scale);
    if (ft && ft.pop) {
      const t = ft.popT || 0; const k = 1 + ft.pop * Math.exp(-t * 13) * Math.cos(t * 20); const room = Math.max(1, (this.width - 12) / Math.max(1, half * 2)); const z = Math.min(k, room); ctx.scale(z, z); if (ft.tilt) ctx.rotate(ft.tilt);
      const b = ft.burst && burstSprite(ft.burst, '#ffd24a'); if (b) { const bw = Math.max((half * 2) / scale + size * 2.6, size * 4); const bh = size * 2.9; ctx.globalAlpha = alpha * 0.92; ctx.drawImage(b, -bw / 2, -bh / 2, bw, bh); ctx.globalAlpha = alpha; }
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
    ctx.lineWidth = Math.max(3, size * 0.16);
    ctx.lineJoin = 'round';
    ctx.strokeText(text, 0, 0);
    ctx.fillStyle = color;
    if (glow) { ctx.shadowColor = '#ffaa00'; ctx.shadowBlur = 12; }
    ctx.fillText(text, 0, 0);
    if (glow) { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  drawBanner(b, y) {
    const ctx = this.ctx; const W = this.width;
    const age = b.maxLife - b.life;
    const kin = clamp01(age / 0.22); const kout = clamp01(b.life / 0.35);
    const a = Math.min(kin, kout);
    const title = b.kind === 'title';
    const fs = title ? Math.min(34, Math.max(22, W / 14)) : b.big ? 24 : 20;
    ctx.font = `900 ${Math.round(fs)}px Outfit, -apple-system, sans-serif`;
    const tw = Math.min(W - 32, ctx.measureText(b.text).width + 40);
    const hgt = fs + (b.sub ? 22 : 12);
    const x = W / 2; const yy = y + (1 - easeOutCubic(kin)) * -18;
    ctx.globalAlpha = a * 0.82; ctx.fillStyle = 'rgba(8, 8, 14, 0.92)';
    const r = 12; const x0 = x - tw / 2; const y0 = yy - hgt / 2;
    ctx.beginPath(); ctx.moveTo(x0 + r, y0); ctx.lineTo(x0 + tw - r, y0); ctx.quadraticCurveTo(x0 + tw, y0, x0 + tw, y0 + r); ctx.lineTo(x0 + tw, y0 + hgt - r); ctx.quadraticCurveTo(x0 + tw, y0 + hgt, x0 + tw - r, y0 + hgt); ctx.lineTo(x0 + r, y0 + hgt); ctx.quadraticCurveTo(x0, y0 + hgt, x0, y0 + hgt - r); ctx.lineTo(x0, y0 + r); ctx.quadraticCurveTo(x0, y0, x0 + r, y0); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = a; ctx.strokeStyle = hexA(b.accent || '#ffd24a', 1); ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = title ? '#ffd24a' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let txt = b.text; while (ctx.measureText(txt).width > tw - 24 && txt.length > 4) txt = txt.slice(0, -2);
    if (txt !== b.text) txt = `${txt.slice(0, -1)}…`;
    ctx.fillText(txt, x, yy - (b.sub ? 8 : 0));
    if (b.sub) { ctx.font = '700 13px Outfit, -apple-system, sans-serif'; ctx.fillStyle = '#d8d8e4'; ctx.fillText(b.sub, x, yy + fs / 2 + 2); }
    ctx.globalAlpha = 1;
  }
  stats() {
    return {
      projectiles: this.projectiles.length, particles: this.particles.length, decals: this.decals.length, floats: this.floatingTexts.length, delayed: this.delayed.length,
      banners: this.banners.length, statics: this.statics.length, running: this.running, quality: this.quality, peak: { ...this.peak },
      fps: { avg: +(1 / this.fps.ema).toFixed(1), worstMs: Math.round(this.fps.worstMs), frames: this.fps.frames, downgrades: this.fps.downgrades }, g3: this.g3 ? this.g3.stats() : null, orch: this.orch.stats(),
    };
  }
}
const fxEngine = new FxEngine();
function createPreviewEngine() { return new FxEngine({ quality: 'medium', eager3D: true }); }
return { detectFxQuality, FxEngine, fxEngine, createPreviewEngine };
})();
export const { FxEngine } = M['ui/fx-engine.js'];
export const { splatSprite } = M['ui/fx-sprites.js'];
export const { IMPACTS } = M['data/throwable-presets.js'];
export const { sfx, ac: audioContext, busFor } = M['core/sound.js'];
export const { getThrowable } = M['data/throwables.js'];
export const { BEEF_MEAT_SVG_INNER } = M['ui/beef-meat-art.js'];
