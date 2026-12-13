// The units and people of battle.yaml and their tracks from the late morning
// of 30 November to the noon of 1 December 1700 (Gregorian), from
// notes/forces.md §§ 3-8 (who, how many, how wide), notes/people.md (who rode
// with whom, and what befell them), notes/chronology.md (B1-B23) and
// notes/time-of-day.md § 6 (the clock, local mean time). Where a unit stood
// between the moments the sources tell is a sketch.
//
// Every place is in metres east (x) and north (y) of the central fort of the
// Russian line (topography.md 2.4). Times are "HH:MM" on 30 November, or
// "nHH:MM" on 1 December.
//
// Run by assemble.mjs; prints JSON { units, people } of YAML text, and warns
// on stderr of a track out of time order or a point in the river.
import { readFileSync } from 'node:fs';
import { kx, ky } from './dem.mjs';

const warn = (m) => process.stderr.write(m + '\n');
const minutes = (s) => { const n = s.startsWith('n'), [h, m] = s.replace('n', '').split(':'); return +h * 60 + +m + (n ? 1440 : 0); };
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;
const stamp = (m) => (m >= 1440 ? `1700-12-01T${hhmm(m - 1440)}` : `1700-11-30T${hhmm(m)}`);
const O = [28.1655, 59.3856];
const LL = ([x, y]) => [O[0] + x / kx, O[1] + y / ky];
const M = ([lon, lat]) => [(lon - O[0]) * kx, (lat - O[1]) * ky];
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const bearing = (a, b) => ((Math.atan2(b[0] - a[0], b[1] - a[1]) * 180) / Math.PI + 360) % 360;
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const deg = (v) => ((Math.atan2(v[0], v[1]) * 180) / Math.PI + 360) % 360;

// ---- The Russian line (geometry.mjs LINE), north (Vepsküla) to south (Joala), and positions along it.
const LINE = [[28.1440, 59.4138], [28.1530, 59.4098], [28.1605, 59.4058], [28.1621, 59.3950], [28.1655, 59.3856], [28.1679, 59.3803], [28.1714, 59.3759],
  [28.1728, 59.3720], [28.1797, 59.3678], [28.1857, 59.3642], [28.1915, 59.3622], [28.1960, 59.3606]].map(M);
const SEG = []; { let s = 0; for (let i = 1; i < LINE.length; i++) { const L = dist(LINE[i - 1], LINE[i]); SEG.push({ a: LINE[i - 1], b: LINE[i], s0: s, L }); s += L; } }
const LINE_LEN = SEG.at(-1).s0 + SEG.at(-1).L;
/** The point s metres along the line from Vepsküla, the unit vector along it (southward) and the outward one (toward the Swedes). */
function along(s) {
  const g = SEG.find((x) => s <= x.s0 + x.L) || SEG.at(-1), k = (s - g.s0) / g.L;
  const t = [(g.b[0] - g.a[0]) / g.L, (g.b[1] - g.a[1]) / g.L];
  return { p: [g.a[0] + (g.b[0] - g.a[0]) * k, g.a[1] + (g.b[1] - g.a[1]) * k], t, out: [t[1], -t[0]] };
}
/** A place s metres along the line, d metres inside it (negative: outside). */
const inside = (s, d) => { const a = along(s); return add(a.p, mul(a.out, -d)); };
const facingOut = (s) => Math.round(deg(along(s).out));
/** A regiment's band along the parapet from s0 to s1: centre, facing and frontage. */
const band = (s0, s1, back = 14) => { const a = inside(s0, back), b = inside(s1, back); return { at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f: facingOut((s0 + s1) / 2), w: dist(a, b) }; };

// Places (topography.md 2.3-2.6, from geometry.mjs).
const BRIDGE_L = M([28.1697, 59.4040]), BRIDGE_I = M([28.1662, 59.4084]);
const HUTS = M([28.1675, 59.4025]);              // the huts by the bridge: the wagon fort
const TOWN = M([28.1990, 59.3790]);
const JOALA = M([28.2004, 59.3646]);
const S_FORT = SEG[3].s0 + SEG[3].L, HQ0 = inside(S_FORT, 75);
const S_STENBOCK = 1950, S_MAIDEL = 2860, S_VELLINGK = 4480;   // the three break-ins (chronology.md B6; forces.md § 8.4)

// ---- Units. pts: [time, [x, y], facing (null: the way it moves), frontage, depth, state, note?, strength?].
const units = [];
const U = (id, side, name, short, type, echelon, strength, commander, pts) => { const u = { id, side, name, short, type, echelon, strength, commander, pts }; units.push(u); return u; };
const unit = (id) => units.find((u) => u.id === id);

// ======================= Swedes =======================
/** A place in an attack on break-in s: `back` metres before the line (outside), `right` metres to the right as the attack faces. */
const atk = (s, back, right = 0) => { const a = along(s), r = [-a.out[1], a.out[0]]; return add(add(a.p, mul(a.out, back)), mul(r, -right)); };
const atkFacing = (s) => Math.round(deg(mul(along(s).out, -1)));
// Where each unit stood on Hermansberg at 11:00 (two lines, facing east) and as it came out of the wood at 10:30.
const HB = (y, line = 0) => [-1350 - line * 180 + y * 0.12, y];
const MARCH = [-1500, -1000];

/** The common opening of every Swedish field unit: out of the wood, in order of battle on Hermansberg, to its place for the attack. */
const opening = (hb, w, d, attackAt, af, aw, ad) => [
  ['10:30', add(hb, MARCH), null, Math.min(w, 40), Math.max(d, 80), 'moving', null],
  ['11:00', hb, 90, w, d, 'formed'],
  ['12:00', hb, 90, w, d, 'formed'],
  ['13:00', attackAt, af, aw, ad, 'formed'],
  ['13:58', attackAt, af, aw, ad, 'formed'],
];

// --- The right wing: Vellingk; Posse leads the foot (forces.md 7.1). In lines, one behind another, at the break-in south of the fort.
const RW = [
  // id, name, short, men, commander, [hb y, line], back in the attack, right, frontage, depth
  ['se-lg-gren', 'Life Guard grenadier battalion, with Lieutenant Rehnskiöld\'s 50 grenadiers at the head', 'Guard gren.', 425, 'sperling', [-700, 0], 0, 0, 110, 12],
  ['se-lg-1', 'Life Guard: Palmquist\'s, Numers\'s and Ehrensteen\'s battalions', 'Guard I', 755, 'posse', [-950, 0], 45, 0, 190, 10],
  ['se-lg-2', 'Life Guard: C. M. Posse\'s and Sparre\'s battalions', 'Guard II', 380, 'posse', [-950, 1], 90, 0, 100, 10],
  ['se-halsinge-1', 'Hälsinge regiment, 1st battalion (Knorring)', 'Hälsinge I', 285, 'vellingk', [-1200, 0], 135, -45, 75, 10],
  ['se-vastm-wrangel', 'Västmanland regiment, Casimir Wrangel\'s battalion', 'Västm. Wrangel', 185, 'vellingk', [-1200, 1], 135, 45, 50, 10],
  ['se-tiesenhausen', 'Tiesenhausen\'s three-man foot (Finns)', 'Tiesenhausen', 360, 'vellingk', [-1450, 0], 180, -90, 90, 10],
  ['se-halsinge-2', 'Hälsinge regiment, 2nd battalion (Wulff)', 'Hälsinge II', 285, 'vellingk', [-1450, 1], 180, 0, 75, 10],
  ['se-vastm-kurck', 'Västmanland regiment, Kurck\'s battalion', 'Västm. Kurck', 185, 'vellingk', [-1700, 0], 180, 85, 50, 10],
];
const AFR = atkFacing(S_VELLINGK);
for (const [id, name, short, men, cmd, [hy, hl], back, right, w, d] of RW) {
  const guard = id.startsWith('se-lg');
  const pts = [
    ...opening(HB(hy, hl), w, d, atk(S_VELLINGK, 900 + back, right), AFR, w, d),
    ['14:00', atk(S_VELLINGK, 880 + back, right), AFR, w, d, 'moving', id === 'se-lg-gren' ? 'Two rockets: the attack goes in under a squall of snow at its back' : null],
    ['14:10', atk(S_VELLINGK, 20 + back, right), AFR, w, d, 'engaged', id === 'se-lg-gren' ? 'Fascines into the ditch, nine feet wide and six deep; over the chevaux-de-frise' : null],
    ['14:16', atk(S_VELLINGK, -60 + back * 0.5, right), AFR, w, d, 'engaged', id === 'se-lg-gren' ? 'In "in the time of two Lord\'s Prayers" (Hallart): the streltsy and Trubetskoy\'s regiments give way' : null],
  ];
  if (guard) {
    // The Guard turns north along the inside of the line, then against the wagon fort; at night Posse takes over the Russian posts.
    const k = { 'se-lg-gren': 0, 'se-lg-1': 1, 'se-lg-2': 2 }[id];
    pts.push(
      ['14:35', inside(4050 + k * 60, 120 + k * 10), 345, w, d, 'engaged', k === 0 ? 'Vellingk turns his Guards against the Russian right as well (Hallart)' : null],
      ['15:05', inside(3400 + k * 60, 150), 345, w, d, 'engaged'],
      ['15:40', inside(2700 + k * 60, 180), 350, w, d, 'moving'],
      ['16:15', add(HUTS, [-k * 150, -300]), 0, w, d, 'engaged', k === 0 ? 'Called to the wagon fort: the king orders the Guard to attack it' : null],
      ['16:50', add(HUTS, [-k * 150, -300]), 0, w, d, 'engaged', k === 0 ? 'In the dark the Guard and the Dalecarlians fire on each other' : null],
      ['17:05', add(HUTS, [-k * 150, -330]), 0, w, d, 'formed'],
      ['23:20', add(HUTS, [-k * 150, -330]), 0, w, d, 'formed', k === 2 ? 'Posse takes over the Russian posts with two Guard battalions' : null],
      ['n12:00', add(HUTS, [-k * 150, -330]), 0, w, d, 'formed'],
    );
  } else {
    // The rest of the right wing turns south against Weide's division and fights it "intill aftonen" (Cronstedt).
    const k = { 'se-halsinge-1': 0, 'se-vastm-wrangel': 1, 'se-tiesenhausen': 2, 'se-halsinge-2': 3, 'se-vastm-kurck': 4 }[id];
    const at = inside(5150, 60 + k * 85);
    const f = Math.round(deg(along(5150).t));
    pts.push(
      ['14:35', inside(4850, 60 + k * 85), f, w, d, 'engaged', k === 3 ? 'Major Wulff and the Hälsingar go at the Russian left, 9,000 strong (Cronstedt)' : null],
      ['15:00', at, f, w, d, 'engaged'],
      ['16:50', at, f, w, d, 'engaged', k === 3 ? 'Out of powder, they take cartridges from the Russian tents (Cronstedt)' : null],
      ['17:05', at, f, w, d, 'formed'],
      ['n12:00', at, f, w, d, 'formed'],
    );
  }
  U(id, 'se', name, short, 'infantry', 'battalion', men, cmd, pts);
}

// --- The left wing: Rehnskiöld. Maidel's two columns at the high work north of the fort, Stenbock's attack farther north (forces.md 7.3).
const MAIDEL = [
  // id, name, short, men, commander, column (-1 right, 1 left), place in it
  ['se-nv-roos', 'Närke-Värmland regiment, 1st battalion (Roos)', 'Närke-Värml. I', 366, 'maidel', -1, 0],
  ['se-nv-fock', 'Närke-Värmland regiment, 2nd battalion (Fock)', 'Närke-Värml. II', 366, 'maidel', -1, 1],
  ['se-vastm-feilitzen', 'Västmanland regiment, Feilitzen\'s battalion', 'Västm. Feilitzen', 278, 'maidel', -1, 2],
  ['se-fin-sass', 'Finnish battalion (Sass)', 'Finns: Sass', 233, 'maidel', -1, 3],
  ['se-dal-grundel', 'Dalarna regiment, 2nd battalion (Grundel)', 'Dalarna II', 330, 'maidel', 1, 0],
  ['se-fin-mellin', 'Finnish battalion (Mellin)', 'Finns: Mellin', 233, 'maidel', 1, 1],
  ['se-fin-lode', 'Finnish battalion (Lode)', 'Finns: Lode', 233, 'maidel', 1, 2],
  ['se-fin-berg', 'Finnish battalion (Berg)', 'Finns: Berg', 233, 'maidel', 1, 3],
];
const AFM = atkFacing(S_MAIDEL);
for (const [id, name, short, men, cmd, col, n] of MAIDEL) {
  const right = -col * 70, back = n * 55, hb = HB(80 + (col < 0 ? 0 : 300) + Math.floor(n / 2) * 150, n % 2), w = 35, d = 40;
  const k = (col < 0 ? 0 : 4) + n;
  const wag = add(HUTS, [-270 - (k % 4) * 10 + (k >= 4 ? -120 : 0), -190 + (k % 4) * 110 + (k >= 4 ? 40 : 0)]);
  const pts = [
    ...opening(hb, men / 4, 10, atk(S_MAIDEL, 900 + back, right), AFM, w, d),
    ['14:00', atk(S_MAIDEL, 880 + back, right), AFM, w, d, 'moving'],
    ['14:12', atk(S_MAIDEL, 20 + back, right), AFM, w, d, 'engaged', k === 0 ? 'Maidel\'s columns at Golovin\'s front by the battery (Adlerfeld)' : null],
    ['14:20', atk(S_MAIDEL, -60 + back, right), AFM, w, d, 'engaged'],
    ['14:45', inside(2300 - (k % 4) * 105, 90 + (k >= 4 ? 110 : 0)), 340, men / 4, 10, 'engaged', k === 0 ? 'The left wing drives the Russian right along the entrenchment toward the river and the bridge' : null],
    ['15:20', inside(1750 - (k % 4) * 105, 120 + (k >= 4 ? 110 : 0)), 345, men / 4, 10, 'engaged'],
    ['15:45', wag, 60, men / 4, 10, 'engaged'],
    ['16:50', wag, 60, men / 4, 10, 'engaged', id === 'se-dal-grundel' ? 'In the dark the Dalecarlians and the Guard fire on each other (Posse)' : null],
    ['17:05', wag, 60, men / 4, 10, 'formed'],
  ];
  if (col < 0 && n < 2) {
    // At night Maidel and Stenbock clear Trubetskoy's camp hut by hut and take the hill of the great battery (Adlerfeld; sv Wikipedia).
    const camp = inside(3650 + n * 140, 260);
    pts.push(['18:30', wag, 60, men / 4, 10, 'formed'], ['19:15', camp, 180, men / 4, 10, 'engaged', n === 0 ? 'At night: through Trubetskoy\'s camp hut by hut, and onto the hill of the great battery' : null], ['20:30', camp, 180, men / 4, 10, 'engaged'], ['20:45', camp, 180, men / 4, 10, 'formed'], ['n12:00', camp, 180, men / 4, 10, 'formed']);
  } else pts.push(['n12:00', wag, 60, men / 4, 10, 'formed']);
  U(id, 'se', name, short, 'infantry', 'battalion', men, cmd, pts);
}
// Stenbock: Dalarna's 1st battalion with the grenadiers, and Hastfehr's Finns with the fascines.
const AFS = atkFacing(S_STENBOCK);
for (const [id, name, short, men, n] of [['se-dal-stenbock', 'Dalarna regiment, 1st battalion, with its grenadier platoon (Stenbock)', 'Dalarna I', 330, 0], ['se-fin-hastfehr', 'Hastfehr\'s three-man battalion with the fascines', 'Hastfehr', 186, 1]]) {
  const w = 40, d = 45, back = n * 60;
  const pts = [
    ...opening(HB(1150 + n * 120, n), men / 4, 10, atk(S_STENBOCK, 900 + back, 0), AFS, w, d),
    ['14:00', atk(S_STENBOCK, 880 + back, 0), AFS, w, d, 'moving'],
    ['14:13', atk(S_STENBOCK, 20 + back, 0), AFS, w, d, 'engaged', n === 0 ? 'Stenbock storms the great work on the Russian right, to cut the way to the bridge' : null],
    ['14:22', atk(S_STENBOCK, -60 + back, 0), AFS, w, d, 'engaged'],
    ['14:50', inside(1450 - n * 120, 160 + n * 30), 340, men / 4, 10, 'engaged'],
  ];
  if (n === 0) pts.push(
    ['15:40', inside(1250, -120), 30, men / 4, 10, 'formed', 'Up and outside the entrenchment by the baggage and guns'],
    ['16:00', inside(1250, -120), 30, men / 4, 10, 'formed', 'The Duke de Croÿ, Hallart, Langen and Blumberg give themselves up to Stenbock'],
    ['16:40', add(HUTS, [-330, 400]), 140, men / 4, 10, 'engaged'],
    ['17:05', add(HUTS, [-330, 400]), 140, men / 4, 10, 'formed'],
    ['18:30', add(HUTS, [-330, 400]), 140, men / 4, 10, 'formed'],
    ['18:50', inside(1700, -120), 180, men / 4, 10, 'moving'],
    ['19:15', inside(3950, 300), 180, men / 4, 10, 'engaged', 'With Maidel through Trubetskoy\'s camp'],
    ['20:30', inside(3950, 300), 180, men / 4, 10, 'engaged'],
    ['20:45', inside(3950, 300), 180, men / 4, 10, 'formed'],
    ['n12:00', inside(3950, 300), 180, men / 4, 10, 'formed'],
  );
  else pts.push(['15:30', add(HUTS, [-200, 440]), 160, men / 4, 10, 'engaged'], ['16:50', add(HUTS, [-200, 440]), 160, men / 4, 10, 'engaged'], ['17:05', add(HUTS, [-200, 440]), 160, men / 4, 10, 'formed'], ['n12:00', add(HUTS, [-200, 440]), 160, men / 4, 10, 'formed']);
  U(id, 'se', name, short, 'infantry', 'battalion', men, 'stenbock', pts);
}

// --- Cavalry (forces.md 7.2, 7.4).
// Right wing (Wachtmeister): behind the right attack, then outside the line to the south, cutting off Weide.
for (const [id, name, short, type, men, k] of [['se-r-karelian', 'Karelian cavalry, Karelian dragoons and three-man horse', 'Karelians', 'cavalry', 1021, 0], ['se-r-livdrag', 'Life Dragoons, four companies', 'Life Dragoons', 'dragoons', 257, 1], ['se-nyland', 'Nyland cavalry', 'Nyland', 'cavalry', 650, 2]]) {
  const w = Math.round(men / 5), d = 20;
  const hb = [-1700, -1950 - k * 260];
  const out = inside(5500 + k * 450, -260);
  U(id, 'se', name, short, type, 'regiment', men, 'wachtmeister', [
    ['10:30', add(hb, MARCH), null, 40, 150, 'moving'],
    ['11:00', hb, 90, w, d, 'formed'],
    ['12:00', hb, 90, w, d, 'formed'],
    ['13:00', atk(S_VELLINGK, 1300, -250 + k * 200), AFR, w, d, 'formed'],
    ['14:05', atk(S_VELLINGK, 1300, -250 + k * 200), AFR, w, d, 'formed'],
    ['14:30', atk(S_VELLINGK, 500, -800 + k * 170), AFR, w, d, 'moving', k === 0 ? 'The horse follows to break in sword in hand; it rides round outside the line to the south' : null],
    ['15:00', out, facingOut(5500 + k * 450) - 180, w, d, 'engaged', k === 0 ? 'Drives the fugitives back into the lines and cuts Weide off from the open country' : null],
    ['16:50', out, facingOut(5500 + k * 450) - 180, w, d, 'engaged'],
    ['17:05', out, facingOut(5500 + k * 450) - 180, w, d, 'formed'],
    ['n12:00', out, facingOut(5500 + k * 450) - 180, w, d, 'formed'],
  ]);
}
// The king's own: the drabants and the left wing's Life Dragoons, at full gallop into the entrenchment "through morass and all" (Sperling).
U('se-drabants', 'se', 'Drabant Corps, two squadrons', 'Drabants', 'cavalry', 'squadron', 158, 'charles', [
  ['10:30', add([-1550, 1250], MARCH), null, 30, 80, 'moving'],
  ['11:00', [-1550, 1250], 90, 60, 15, 'formed'],
  ['13:00', atk(S_MAIDEL, 1150, -300), AFM, 60, 15, 'formed'],
  ['14:00', atk(S_MAIDEL, 1150, -300), AFM, 60, 15, 'formed'],
  ['14:20', inside(2350, -40), AFM, 60, 15, 'engaged', 'With the king, in by a gap in the line'],
  ['14:40', inside(2150, 220), 20, 60, 15, 'engaged', 'Down to the river, driving all before them toward the bridge'],
  ['15:05', add(HUTS, [-30, -640]), 0, 60, 15, 'engaged'],
  ['15:25', add(HUTS, [-60, -380]), 0, 60, 15, 'engaged', 'Leijonhufvud and four drabants shot by the king on the way to the wagon fort'],
  ['15:45', add(HUTS, [-110, -440]), 20, 60, 15, 'formed'],
  ['16:20', add(HUTS, [-110, -440]), 20, 60, 15, 'formed'],
  ['17:00', add(HUTS, [-600, -900]), 200, 40, 30, 'moving'],
  ['17:20', inside(2000, -350), 90, 60, 15, 'formed', 'Back outside the lines for the night'],
  ['n08:00', inside(2000, -350), 90, 60, 15, 'formed'],
  ['n08:40', inside(2600, -250), 90, 60, 15, 'formed', 'Where Weide\'s men file past the king'],
  ['n12:00', inside(2600, -250), 90, 60, 15, 'formed'],
]);
U('se-l-livdrag', 'se', 'Life Dragoons, four companies (the left wing)', 'Life Dragoons (L)', 'dragoons', 'regiment', 257, 'charles', [
  ['10:30', add([-1700, 1450], MARCH), null, 30, 100, 'moving'],
  ['11:00', [-1700, 1450], 90, 60, 20, 'formed'],
  ['13:00', atk(S_MAIDEL, 1250, -480), AFM, 60, 20, 'formed'],
  ['14:00', atk(S_MAIDEL, 1250, -480), AFM, 60, 20, 'formed'],
  ['14:22', inside(2250, -80), 0, 60, 20, 'engaged', 'Left outside the lines by the king to catch those who flee, under fire from the whole line'],
  ['14:50', inside(1550, -180), 330, 60, 20, 'engaged'],
  ['16:50', inside(1550, -180), 330, 60, 20, 'engaged'],
  ['17:05', inside(1550, -180), 330, 60, 20, 'formed'],
  ['n12:00', inside(1550, -180), 330, 60, 20, 'formed'],
]);
// The left wing's other horse and the reserve, on the field outside the lines ("på fältet cavalleriet").
for (const [id, name, short, type, men, cmd, hb, at, note] of [
  ['se-l-karelian', 'Karelian dragoons and three-man horse, four companies', 'Karelians (L)', 'dragoons', 321, 'rehnskiold', [-1650, 1700], inside(700, -350), 'On the left flank toward Vepsküla and the river'],
  ['se-abo', 'Åbo county cavalry', 'Åbo', 'cavalry', 750, 'ribbing', [-1850, 800], inside(2500, -650), 'The reserve, behind the left wing'],
  ['se-estonians', 'Estonian recruited cavalry and the Estonian nobility\'s squadron', 'Estonians', 'cavalry', 900, 'ribbing', [-1850, 300], inside(3300, -700), 'The reserve, behind the left wing'],
]) {
  const w = Math.round(men / 5), f = Math.round(bearing(at, inside(2400, 0)));
  U(id, 'se', name, short, type, 'regiment', men, cmd, [
    ['10:30', add(hb, MARCH), null, 40, 150, 'moving'],
    ['11:00', hb, 90, w, 20, 'formed'],
    ['13:00', at, f, w, 20, 'formed', note],
    ['n12:00', at, f, w, 20, 'formed'],
  ]);
}
// The guns: Siöblad's 21 on a small rise before the left, Appelman's 16 on Hermansberg (forces.md 7.5).
for (const [id, name, short, men, cmd, at] of [['se-art-left', 'Left battery, 21 guns', 'Siöblad\'s guns', 190, 'sjoblad', [-1050, 950]], ['se-art-right', 'Right battery, 16 guns, on Hermansberg', 'Appelman\'s guns', 145, 'appelman', [-1000, -520]]]) {
  U(id, 'se', name, short, 'artillery', 'battalion', men, cmd, [
    ['10:30', add(at, [-1500, -900]), null, 30, 120, 'moving'],
    ['11:00', at, 90, 250, 25, 'engaged', 'The guns open at about 11 o\'clock on the lines and the troops outside them'],
    ['13:58', at, 90, 250, 25, 'engaged'],
    ['14:02', at, 90, 250, 25, 'formed', 'The guns fall silent as the infantry goes in'],
    ['n12:00', at, 90, 250, 25, 'formed'],
  ]);
}
U('se-garrison', 'se', 'Narva garrison: the Ingermanland regiment and the armed burghers', 'Garrison', 'infantry', 'regiment', 1800, 'horn-rh', [
  ['10:30', TOWN, 250, 420, 350, 'formed'],
  ['14:20', TOWN, 250, 420, 350, 'engaged', 'Fires into the siege works'],
  ['16:30', TOWN, 250, 420, 350, 'formed'],
  ['n12:00', TOWN, 250, 420, 350, 'formed'],
]);

// ======================= Russians =======================
// The regiments in the line, north to south (forces.md 7.6, with the merges of § 7.6): [id, name, short, type, men, commander, s0, s1, fate].
const RU = [
  ['ru-preobr', 'Preobrazhensky Guard regiment', 'Preobrazhensky', 'infantry', 1700, 'blumberg', 0, 430, 'guard'],
  ['ru-semen', 'Semyonovsky Guard regiment', 'Semyonovsky', 'infantry', 1250, 'golovin-a', 430, 800, 'guard'],
  ['ru-fliverk', 'Fliverk\'s regiment', 'Fliverk', 'infantry', 1000, 'fliverk', 800, 1150, 'roll'],
  ['ru-schnevenz', 'Schnevenz\'s dragoons, on foot', 'Schnevenz', 'dragoons', 850, null, 1150, 1450, 'roll'],
  ['ru-ivanitsky', 'Ivanitsky\'s regiment', 'Ivanitsky', 'infantry', 1100, 'ivanitsky', 1450, 1850, 'stenbock'],
  ['ru-mevs-bils', 'Mevs\'s and Bils\'s regiments', 'Mevs, Bils', 'infantry', 1900, null, 1850, 2350, 'stenbock'],
  ['ru-bolman-treiden', 'Bolman\'s and Matvei Treiden\'s regiments', 'Bolman, M. Treiden', 'infantry', 2200, 'bolman', 2350, 2950, 'maidel'],
  ['ru-i-treiden', 'Ivan Treiden\'s regiment', 'I. Treiden', 'infantry', 1150, null, 2950, 3500, 'maidel'],
  ['ru-kulom', 'Kulom\'s regiment', 'Kulom', 'infantry', 600, 'kulom', 3500, 3750, 'centre'],
  ['ru-bruce', 'Roman Bruce\'s regiment', 'Bruce', 'infantry', 650, 'trubetskoy', 3750, 4000, 'centre'],
  ['ru-novgorod-streltsy', 'Novgorod streltsy: Zakhary Westhof\'s and Miron Bashev\'s regiments', 'Novgorod streltsy', 'musketeers', 1300, null, 4000, 4350, 'centre'],
  ['ru-moscow-streltsy', 'Moscow streltsy: Strekalov\'s, Elchaninov\'s and Sukharev\'s regiments', 'Moscow streltsy', 'musketeers', 1070, null, 4350, 4600, 'south'],
  ['ru-devson', 'Devson\'s regiment', 'Devson', 'infantry', 1100, 'devson', 4600, 4950, 'south'],
  ['ru-gordon', 'Alexander Gordon\'s regiment', 'Gordon', 'infantry', 1000, 'gordon', 4950, 5300, 'gordon'],
  ['ru-lima', 'Lima\'s (Lefort\'s) regiment', 'Lima', 'infantry', 950, 'lima', 5300, 5550, 'weide'],
  ['ru-gulits', 'Gulits\'s dragoons, on foot', 'Gulits', 'dragoons', 720, null, 5550, 5750, 'weide'],
  ['ru-werden-balk', 'Werden\'s and Nikolai Balk\'s regiments', 'Werden, N. Balk', 'infantry', 2100, null, 5750, 6150, 'weide'],
  ['ru-schweden', 'Von Schweden\'s regiment', 'Schweden', 'infantry', 1150, null, 6150, 6450, 'weide'],
  ['ru-junger-balk', 'Junger\'s and Fyodor Balk\'s regiments', 'Junger, F. Balk', 'infantry', 1950, null, 6450, 6750, 'weide'],
  ['ru-delden', 'The two von Deldens\' regiments', 'Delden', 'infantry', 2150, 'w-delden', 6750, 7000, 'weide'],
];
// Rallying places. The Russian right packs in round the huts by the bridge; the left draws together by Joala, its back to the river.
const WAGON = { 'ru-preobr': [-90, -40], 'ru-semen': [20, -170], 'ru-fliverk': [130, -10], 'ru-schnevenz': [170, -110], 'ru-ivanitsky': [40, 90], 'ru-mevs-bils': [-120, 100],
  'ru-bolman-treiden': [80, 170], 'ru-i-treiden': [200, 80], 'ru-kulom': [260, -50], 'ru-bruce': [-20, 230], 'ru-novgorod-streltsy': [-160, 220] };
const LAAGER = { 'ru-moscow-streltsy': [1150, -1580], 'ru-devson': [1300, -1500], 'ru-gordon': [1450, -1620], 'ru-lima': [1050, -1750], 'ru-gulits': [1200, -1800],
  'ru-werden-balk': [1380, -1880], 'ru-schweden': [1150, -2000], 'ru-junger-balk': [1380, -2080], 'ru-delden': [1600, -2050] };
// The way out after the capitulation: the right wing over the mended bridge at 04:00 with its arms; the left, disarmed, past the king to the bridge from 08:30.
const NORTH_WAY = [[1250, -1300], [1100, -600], [700, 400], [450, 1300], add(BRIDGE_L, [0, -40])];
let crossIx = 0, fileIx = 0;
for (const [id, name, short, type, men, cmd, s0, s1, fate] of RU) {
  const b = band(s0, s1), w = Math.round(b.w), d = 10;
  const pts = [['10:30', b.at, b.f, w, d, 'formed', id === 'ru-preobr' ? 'The army on the lines at the alarm, two or three deep, with no second line or reserve (Hallart)' : null]];
  const toWagon = (t, state, note) => [t, add(HUTS, WAGON[id]), 250, Math.min(w, 110), 25, state, note];
  if (fate === 'guard') {
    pts.push(['14:40', b.at, b.f, w, d, 'engaged'], ['15:00', add(HUTS, WAGON[id]), 260, 160, 25, 'engaged', id === 'ru-preobr' ? 'The two Guard regiments hold behind chevaux-de-frise and the wagons of the artillery park by the river' : null],
      ['17:00', add(HUTS, WAGON[id]), 260, 160, 25, 'engaged'], ['17:10', add(HUTS, WAGON[id]), 260, 160, 25, 'formed', id === 'ru-preobr' ? 'At six a lieutenant-colonel comes out to ask for terms' : null]);
  } else if (['roll', 'stenbock', 'maidel', 'centre'].includes(fate)) {
    const hit = { roll: '14:38', stenbock: '14:10', maidel: '14:10', centre: '14:10' }[fate];
    const run = minutes(hit) + 8, arrive = run + Math.round(dist(b.at, HUTS) / 120);
    pts.push([hit, b.at, b.f, w, d, 'engaged', fate === 'centre' && id === 'ru-kulom' ? 'The Swedes break in: "the Germans have betrayed us!"' : null], [hhmm(run), b.at, b.f, w, d, 'routed'],
      [hhmm(arrive), add(HUTS, WAGON[id]), 250, Math.min(w, 110), 25, 'routed', id === 'ru-mevs-bils' ? 'Golovin\'s new regiments run for the floating bridge, which breaks under them: many drown' : null],
      toWagon(hhmm(arrive + 15), 'engaged'), toWagon('17:00', 'engaged'), toWagon('17:10', 'formed'));
  }
  if (WAGON[id]) {
    // Over the mended bridge with arms and colours, from 04:00, the Guards first.
    const t0 = 1440 + 240 + crossIx * 22; crossIx++;
    pts.push(toWagon(hhmm(t0 - 1440).replace(/^/, 'n'), 'formed'), [`n${hhmm(t0 + 8 - 1440)}`, add(BRIDGE_L, [0, -30]), 330, 30, 120, 'moving', crossIx === 1 ? 'The right wing marches off over the mended bridge with its arms (and, by Hallart and the Journal, its colours)' : null],
      [`n${hhmm(t0 + 16 - 1440)}`, BRIDGE_I, 330, 30, 120, 'moving'], [`n${hhmm(t0 + 18 - 1440)}`, BRIDGE_I, 330, 30, 120, 'gone']);
  }
  if (LAAGER[id]) {
    const struck = fate === 'south' || fate === 'gordon';
    if (struck) pts.push(['14:10', b.at, b.f, w, d, 'engaged', id === 'ru-gordon' ? 'Weide\'s headquarters overrun; Major Korret with 20 men retakes a redoubt and turns its guns on the Swedish flank' : null], ['14:22', b.at, b.f, w, d, 'routed'],
      ['14:45', LAAGER[id], 315, Math.min(w, 200), 20, 'routed']);
    else pts.push(['14:25', b.at, b.f, w, d, 'engaged', id === 'ru-lima' ? 'Weide\'s division, thrown into confusion at one end, rallies and beats the Swedes off' : null]);
    pts.push(['15:05', LAAGER[id], 315, Math.min(w, 200), 20, 'engaged'], ['16:50', LAAGER[id], 315, Math.min(w, 200), 20, 'engaged'], ['17:05', LAAGER[id], 315, Math.min(w, 200), 20, 'formed', id === 'ru-lima' ? 'Weide\'s division, about 11,000, stands by Joala all night' : null],
      ['n07:30', LAAGER[id], 315, Math.min(w, 200), 20, 'formed', id === 'ru-lima' ? 'Weide surrenders at discretion' : null]);
    // Disarmed, in file past the king to the bridge, plundered as they go; still passing at noon.
    const t0 = 1440 + 510 + fileIx * 14; fileIx++;
    let t = t0, at = LAAGER[id];
    pts.push([`n${hhmm(t - 1440)}`, at, 0, 30, 140, 'moving', fileIx === 1 ? 'Weide\'s men file past the king bareheaded, without arms or colours, and are plundered as they go' : null]);
    for (const p of NORTH_WAY) { t += Math.round(dist(at, p) / 45); at = p; if (t > 1440 + 720) break; pts.push([`n${hhmm(t - 1440)}`, p, null, 30, 140, 'moving']); }
    if (t <= 1440 + 700) pts.push([`n${hhmm(t + 10 - 1440)}`, BRIDGE_I, 330, 30, 140, 'moving'], [`n${hhmm(t + 12 - 1440)}`, BRIDGE_I, 330, 30, 140, 'gone']);
  }
  U(id, 'ru', name, short, type, 'regiment', men, cmd, pts);
}
// The great battery in the central fort, taken in the storm.
U('ru-art-centre', 'ru', 'The great battery in the central fort, 16 guns', 'Great battery', 'artillery', 'battalion', 80, 'krage', [
  ['10:30', [40, 10], facingOut(3567), 70, 25, 'formed'],
  ['11:00', [40, 10], facingOut(3567), 70, 25, 'engaged', 'Answers the Swedish guns, "but without effect" (Sperling)'],
  ['14:12', [40, 10], facingOut(3567), 70, 25, 'engaged'],
  ['14:20', [40, 10], facingOut(3567), 70, 25, 'destroyed', 'Taken'],
]);
// Sheremetev's levy horse at the south end: at the break-in it flees and swims the Narva above the falls (forces.md § 8.5).
for (const [id, name, short, men, at, k] of [['ru-gosudarev', 'The Sovereign\'s regiment: the Moscow court ranks', 'Gosudarev polk', 2700, [1500, -2300], 0], ['ru-smolensk', 'Smolensk gentry and Rydvansky\'s reiters', 'Smolensk', 2000, [1780, -2100], 1]]) {
  U(id, 'ru', name, short, 'cavalry', 'regiment', men, 'sheremetev', [
    ['10:30', at, 270, 270, 30, 'formed'],
    ['14:20', at, 270, 270, 30, 'formed'],
    ['14:28', at, 180, 60, 250, 'routed', k === 0 ? 'At the first news of the break-in the horse takes flight' : null],
    ['14:42', [1480 + k * 40, -3150 - k * 80], 160, 60, 250, 'routed'],
    ['14:46', [2160 + k * 40, -3200 - k * 80], 100, 60, 250, 'routed', k === 0 ? 'Into the Narva 500-600 paces above the falls: more than 1,000 drown (Journal; Hallart)' : null],
    ['15:10', [3300, -3300 - k * 150], 90, 60, 250, 'routed'],
    ['15:15', [3300, -3300 - k * 150], 90, 60, 250, 'gone'],
  ]);
}
U('ru-siege', 'ru', 'Troops in the siege works before Narva: Fyodor Bashev\'s and Yuri Westhof\'s streltsy, von Belt\'s regiment and detachments', 'Siege works', 'infantry', 'regiment', 2500, null, [
  ['10:30', add(TOWN, [-500, -150]), 70, 400, 40, 'formed'],
  ['14:20', add(TOWN, [-500, -150]), 70, 400, 40, 'engaged', 'Under fire from the garrison'],
  ['16:30', add(TOWN, [-500, -150]), 70, 400, 40, 'formed'],
  ['n08:00', add(TOWN, [-500, -150]), 70, 400, 40, 'formed', 'Disarmed in the morning'],
  ['n08:15', [1100, -600], 0, 30, 160, 'moving'],
  ['n08:40', [700, 400], 340, 30, 160, 'moving'],
  ['n09:01', [450, 1300], 340, 30, 160, 'moving'],
  ['n09:17', add(BRIDGE_L, [0, -40]), 330, 30, 160, 'moving'],
  ['n09:24', BRIDGE_I, 330, 30, 160, 'moving'],
  ['n09:26', BRIDGE_I, 330, 30, 160, 'gone'],
]);
U('ru-ivangorod', 'ru', 'Before Ivangorod, on the right bank: Kozodavlev\'s Pskov streltsy and the Novgorod reiters', 'Before Ivangorod', 'musketeers', 'regiment', 1500, null, [
  ['10:30', [3050, -800], 260, 350, 40, 'formed'],
  ['15:20', [3050, -800], 260, 350, 40, 'formed'],
  ['15:40', [3400, -1000], 90, 40, 300, 'moving', 'Those on the Ivangorod side make off eastward'],
  ['16:10', [4400, -900], 80, 40, 300, 'moving'],
  ['16:15', [4400, -900], 80, 40, 300, 'gone'],
]);
U('ru-hq', 'ru', 'The Duke de Croÿ\'s staff: Hallart, Langen, Blumberg and the foreign officers', 'Croÿ\'s staff', 'headquarters', 'company', 30, 'croy', [
  ['10:30', HQ0, 270, 40, 40, 'formed', 'At the great battery: the enemy in sight, first a few horse, then the infantry; three heavy guns fire the alarm'],
  ['10:50', HQ0, 270, 40, 40, 'formed'],
  ['11:20', inside(5800, 60), 270, 40, 40, 'moving', 'Croÿ rides the whole line to the water'],
  ['11:40', inside(3700, 95), 300, 40, 40, 'moving', 'Back from the left wing at the sound of the cannonade'],
  ['13:55', HQ0, 270, 40, 40, 'formed'],
  ['14:20', inside(3000, 120), 340, 40, 40, 'moving'],
  ['14:50', add(HUTS, [-150, 30]), 300, 40, 40, 'formed', 'Croÿ and Hallart try to make the right wing stand behind the wagons; no officer can gather twenty men'],
  ['15:30', add(HUTS, [-150, 30]), 300, 40, 40, 'formed'],
  ['15:52', inside(1220, -60), 270, 40, 40, 'moving', 'Out of the entrenchment along the Narva by a marshy way, into the Swedes\' rear'],
  ['16:00', inside(1240, -90), 220, 40, 40, 'formed'],
  ['16:02', inside(1240, -90), 220, 40, 40, 'gone'],
]);

// ======================= People =======================
// [id, name, role, side, track [[time, unit] | [time, [x, y]]], events [[time, kind, text, at?]]]
const people = [];
const P = (id, name, role, side, track, events = []) => people.push({ id, name, role, side, track, events });
/** Where unit `id` is at time t (straight between its points), in metres. */
function where(id, t) {
  const u = unit(id), m = minutes(t), pts = u.pts.map((p) => [minutes(p[0]), p[1]]).sort((a, b) => a[0] - b[0]);
  let i = 0; while (i < pts.length - 1 && pts[i + 1][0] <= m) i++;
  const [a, b] = [pts[i], pts[i + 1]]; if (!b) return a[1];
  const k = Math.max(0, Math.min(1, (m - a[0]) / (b[0] - a[0]))); return [a[1][0] + (b[1][0] - a[1][0]) * k, a[1][1] + (b[1][1] - a[1][1]) * k];
}
const ev = (t, kind, text, at) => [t, kind, text, typeof at === 'string' ? where(at, t) : at];
const KING_DITCH = add(HUTS, [-90, -400]);

P('charles', 'Charles XII, king of Sweden', 'King, eighteen years old; with the left wing and his drabants', 'se', [
  ['10:30', 'se-drabants'], ['15:28', 'se-drabants'], ['15:32', KING_DITCH], ['15:50', KING_DITCH], ['16:00', 'se-drabants'], ['n12:00', 'se-drabants']], [
  ev('11:00', 'action', 'Sees the town\'s tower and the Russian lines and resolves to attack at once; the field word "Med Guds hjälp" goes round the army (Sperling; Posse).', 'se-drabants'),
  ev('14:20', 'action', 'At full gallop with the Life Dragoons into the entrenchment "through morass and all" (Sperling).', 'se-drabants'),
  ev('15:32', 'action', 'Riding for the wagon fort he falls with Axel Hård into a deep ditch; two Finns pull him out without his sword and one boot (Sperling; Posse).', KING_DITCH),
  ev('21:00', 'action', 'Receives Dolgorukov, Alexander of Imereti and Golovin and grants the right wing free passage with its arms (Journal; Ustrialov).', 'se-drabants'),
]);
P('rehnskiold', 'Carl Gustaf Rehnskiöld', 'Lieutenant general, the left wing; made the plan', 'se', [['10:30', 'se-l-livdrag'], ['13:00', 'se-nv-roos'], ['n12:00', 'se-nv-roos']], [
  ev('14:45', 'wounded', 'Wounded leading the left wing (sv and ru Wikipedia; the time is not known).', 'se-nv-roos'),
]);
P('vellingk', 'Otto Vellingk', 'General, the right wing', 'se', [['10:30', 'se-halsinge-1'], ['n12:00', 'se-halsinge-1']], [
  ev('n02:00', 'action', 'Receives Weide\'s letter offering to surrender (Ustrialov; sv Wikipedia).', 'se-halsinge-1'),
  ev('n07:30', 'action', 'Takes the surrender of Weide\'s division at discretion (Wrede; Adlerfeld).', 'se-halsinge-1'),
]);
P('posse', 'Knut Posse', 'Major general, colonel of the Life Guard; led the right wing\'s foot', 'se', [['10:30', 'se-lg-1'], ['23:00', 'se-lg-1'], ['23:05', 'se-lg-2'], ['n12:00', 'se-lg-2']], [
  ev('23:20', 'action', 'Takes over the Russian posts with the Guard and holds the bridge while the Russian right crosses (Sperling).', 'se-lg-2'),
]);
P('wachtmeister', 'Bleckert Wachtmeister', 'Lieutenant general, the right wing\'s horse', 'se', [['10:30', 'se-nyland']]);
P('maidel', 'Georg Johan Maidel', 'Major general, the left wing\'s two columns', 'se', [['10:30', 'se-nv-roos']], [
  ev('14:30', 'wounded', 'Wounded (sv and ru Wikipedia; the time is not known).', 'se-nv-roos'),
]);
P('stenbock', 'Magnus Stenbock', 'Colonel of the Dalarna regiment; the attack on the far left', 'se', [['10:30', 'se-dal-stenbock']], [
  ev('14:20', 'wounded', '"Slightly shot in the foot, but nothing that harms" (Sperling).', 'se-dal-stenbock'),
  ev('16:00', 'action', 'The Duke de Croÿ, Hallart, Langen and Blumberg surrender to him; he takes them to the king himself (Journal; sv Wikipedia).', 'se-dal-stenbock'),
]);
P('ribbing', 'Johan Ribbing', 'Major general, colonel of the Nyland cavalry; the left wing\'s reserve', 'se', [['10:30', 'se-abo'], ['15:00', 'se-abo']], [
  ev('15:00', 'killed', 'Shot dead (sv Wikipedia; the time and place are not known). The night before he had measured the depth of the Russian ditch.', 'se-abo'),
]);
P('arvid-horn', 'Arvid Horn', 'Major general, captain-lieutenant of the drabants; the second squadron', 'se', [['10:30', 'se-drabants']], [
  ev('15:10', 'action', 'Two horses shot under him; loses his sword and is given the king\'s own (sv Wikipedia).', 'se-drabants'),
]);
P('leijonhufvud', 'Knut Leijonhufvud', 'Adjutant general, made so that morning', 'se', [['10:30', 'se-drabants'], ['15:25', 'se-drabants']], [
  ev('11:00', 'action', 'Carries the orders and the field word round the army (Sperling).', 'se-drabants'),
  ev('15:25', 'killed', 'Shot by the king on the way to the wagon fort, with the drabants Wrangel, Klingkenström, Reutercrantz and Güntersberg (Sperling).', 'se-drabants'),
]);
P('hard', 'Axel Hård', 'The king\'s stablemaster', 'se', [['10:30', 'se-drabants'], ['15:28', 'se-drabants'], ['15:32', add(KING_DITCH, [15, 10])], ['15:50', add(KING_DITCH, [15, 10])], ['16:00', 'se-drabants']], [
  ev('15:32', 'action', 'In the ditch with the king; calls in Finnish to two soldiers, who pull them out (Posse).', add(KING_DITCH, [15, 10])),
]);
P('sjoblad', 'Johan Siöblad', 'General Feldzeugmeister: the artillery; the left battery', 'se', [['10:30', 'se-art-left']]);
P('appelman', 'Gustaf Gabriel Appelman', 'Major of artillery: the right battery on Hermansberg', 'se', [['10:30', 'se-art-right']]);
P('sperling', 'Carl Henrik Sperling', 'Captain, the Guard grenadier battalion at the head of the right attack', 'se', [['10:30', 'se-lg-gren']], [
  ev('14:16', 'wounded', 'Wounded in the storm (Sperling\'s list).', 'se-lg-gren'),
]);
P('palmquist', 'Carl Palmquist', 'Lieutenant colonel of the Guard, its 1st battalion', 'se', [['10:30', 'se-lg-1']], [
  ev('14:16', 'wounded', 'Wounded in the neck (Sperling\'s list).', 'se-lg-1'),
]);
P('cederhielm', 'Josias Cederhielm', 'Secretary of the field chancery; adjutant to Stenbock that evening', 'se', [['10:30', 'se-dal-stenbock']], [
  ev('15:58', 'action', 'With three or four men takes Lieutenant General Hallart prisoner, and keeps his sword (Cederhielm).', 'se-dal-stenbock'),
]);
P('horn-rh', 'Henning Rudolf Horn', 'Colonel, commandant of Narva', 'se', [['10:30', 'se-garrison']], [
  ev('n11:00', 'action', 'The captured generals are brought to his house under escort (Ustrialov; Hallart).', 'se-garrison'),
]);

P('croy', 'Charles Eugène, duc de Croÿ', 'Field marshal; given the command when the tsar left two days before', 'ru', [['10:30', 'ru-hq'], ['16:00', 'ru-hq'], ['16:02', 'se-dal-stenbock'], ['n10:30', 'se-dal-stenbock'], ['n11:00', 'se-garrison'], ['n12:00', 'se-garrison']], [
  ev('10:30', 'action', 'From the great battery fires three guns as the alarm; takes the Swedes for the vanguard of a larger army (Hallart; Croÿ to Guiscard).', 'ru-hq'),
  ev('16:00', 'captured', 'Gives his sword to Colonel Stenbock (Journal). A bullet had torn his cloak.', 'ru-hq'),
]);
P('hallart', 'Ludwig Nicolaus von Hallart', 'Saxon lieutenant general, the engineer directing the siege', 'ru', [['10:30', 'ru-hq'], ['16:00', 'ru-hq'], ['16:02', 'se-dal-stenbock'], ['n10:30', 'se-dal-stenbock'], ['n11:00', 'se-garrison'], ['n12:00', 'se-garrison']], [
  ev('15:58', 'captured', 'Taken by Cederhielm and gives himself up to Stenbock on parole (Hallart; Cederhielm).', 'ru-hq'),
]);
P('langen', 'Baron von Langen', 'Saxon major general and envoy', 'ru', [['10:30', 'ru-hq'], ['16:00', 'ru-hq'], ['16:02', 'se-dal-stenbock'], ['n10:30', 'se-dal-stenbock'], ['n11:00', 'se-garrison'], ['n12:00', 'se-garrison']], [
  ev('16:00', 'captured', 'Surrenders with Croÿ (Journal).', 'ru-hq'),
]);
P('blumberg', 'Ernst von Blumberg', 'Colonel of the Preobrazhensky Guard', 'ru', [['10:30', 'ru-preobr'], ['14:40', 'ru-preobr'], ['15:00', 'ru-hq'], ['16:00', 'ru-hq'], ['16:02', 'se-dal-stenbock'], ['n12:00', 'se-dal-stenbock']], [
  ev('15:00', 'leaves', 'Leaves his regiment for Croÿ\'s party: "not as a prisoner, but rather of his own will, leaving his command" (Journal).', 'ru-preobr'),
  ev('16:00', 'captured', 'Surrenders with Croÿ (Journal).', 'ru-hq'),
]);
P('dolgorukov', 'Prince Yakov Dolgorukov', 'General commissary; with Croÿ in the command', 'ru', [['10:30', 'ru-preobr'], ['21:00', 'ru-preobr']], [
  ev('16:10', 'command', 'Takes command in the wagon fort (sv Wikipedia).', 'ru-preobr'),
  ev('20:00', 'action', 'Sends Prince Kozlovsky to the Swedes; he is killed on the way (Journal).', 'ru-preobr'),
  ev('21:00', 'captured', 'Goes to the king with Alexander of Imereti and Golovin and is kept (Ustrialov).', 'ru-preobr'),
]);
P('golovin-a', 'Avtamon Golovin', 'General of infantry, the right wing; the Guards under him', 'ru', [['10:30', 'ru-semen'], ['21:00', 'ru-semen']], [
  ev('21:00', 'captured', 'To the king with Dolgorukov and kept (Ustrialov).', 'ru-semen'),
]);
P('buturlin', 'Ivan Buturlin', 'Major general, with the Guards', 'ru', [['10:30', 'ru-preobr'], ['n04:00', 'ru-preobr']], [
  ev('20:30', 'action', 'Sent to the Swedes to make terms: the right wing to march off with its arms (Journal; Ustrialov).', 'ru-preobr'),
  ev('n04:00', 'captured', 'Kept by the Swedes when the right wing crosses (Journal).', 'ru-preobr'),
]);
P('alexander', 'Prince Alexander of Imereti', 'General Feldzeugmeister: the artillery', 'ru', [['10:30', 'ru-semen'], ['21:00', 'ru-semen']], [
  ev('21:00', 'captured', 'To the king with Dolgorukov and kept; he died a prisoner in Stockholm in 1711.', 'ru-semen'),
]);
P('weide', 'Adam Weide', 'General, the left wing', 'ru', [['10:30', 'ru-gordon'], ['14:45', 'ru-gordon'], ['14:50', 'ru-lima'], ['n12:00', 'ru-lima']], [
  ev('14:20', 'wounded', 'Gravely wounded, a bullet in the side, when his headquarters is overrun (Journal; Ustrialov).', 'ru-gordon'),
  ev('n02:00', 'action', 'Writes to Vellingk offering to surrender (Ustrialov).', 'ru-lima'),
  ev('n07:30', 'captured', 'Surrenders at discretion; his men give up arms and colours (Journal).', 'ru-lima'),
]);
P('trubetskoy', 'Prince Ivan Trubetskoy', 'Governor of Novgorod; the centre', 'ru', [['10:30', 'ru-bruce'], ['21:00', 'ru-bruce']], [
  ev('14:15', 'action', 'His division is driven off first (Journal).', 'ru-bruce'),
  ev('21:00', 'captured', 'Kept a prisoner till 1718.', 'ru-bruce'),
]);
P('sheremetev', 'Boris Sheremetev', 'Boyar, commanding the levy horse', 'ru', [['10:30', 'ru-gosudarev'], ['15:10', 'ru-gosudarev']], [
  ev('14:46', 'leaves', 'Swims the Narva with his horse above the falls (Journal; Hallart); by his own reports he rode south to Syrensk (Velikanov).', 'ru-gosudarev'),
]);
P('korret', 'Abram Korret', 'Major of Gordon\'s regiment', 'ru', [['10:30', 'ru-gordon']], [
  ev('14:15', 'action', 'With 20 men retakes the redoubt, turns its guns on the Swedes\' flank, and is driven back to Devson\'s (his report, via Velikanov).', 'ru-gordon'),
]);
P('gordon', 'Alexander Gordon', 'Colonel', 'ru', [['10:30', 'ru-gordon'], ['21:00', 'ru-gordon']], [
  ev('14:20', 'wounded', 'Wounded and taken (Ustrialov).', 'ru-gordon'),
]);
P('krage', 'Casimir Krage', 'Colonel of artillery, at the great battery', 'ru', [['10:30', 'ru-art-centre'], ['14:20', 'ru-art-centre']], [
  ev('14:20', 'captured', 'Taken (Ustrialov; Adlerfeld).', 'ru-art-centre'),
]);
for (const [id, name, u, t] of [['fliverk', 'Matvei Fliverk', 'ru-fliverk', '14:40'], ['bolman', 'Ostafy Bolman', 'ru-bolman-treiden', '14:12'], ['kulom', 'Ivan Kulom', 'ru-kulom', '14:12'], ['devson', 'Peter Devson', 'ru-devson', '14:12']])
  P(id, name, 'Colonel', 'ru', [['10:30', u], [t, u]], [ev(t, 'killed', 'Killed when his regiment\'s part of the line is broken (Journal\'s list; the time is not known).', u)]);
P('ivanitsky', 'Karl Ivanitsky', 'Colonel', 'ru', [['10:30', 'ru-ivanitsky']], [ev('14:12', 'wounded', 'Wounded and taken (Ustrialov).', 'ru-ivanitsky')]);
P('lima', 'Yuri Lima', 'Colonel of the Lefort regiment', 'ru', [['10:30', 'ru-lima']]);
P('w-delden', 'Vilim von Delden', 'Colonel', 'ru', [['10:30', 'ru-delden']], [ev('14:30', 'wounded', 'Wounded and taken (Ustrialov).', 'ru-delden')]);

// ---- Print: units (carrying frontage and depth on; a column turning into a line deploys in its last minutes), then people.
const DEPLOY = 4;
const wet = (() => { const m = JSON.parse(readFileSync(new URL('downloads/wet.json', import.meta.url), 'utf8')), b = readFileSync(new URL('downloads/wet.bin', import.meta.url));
  return ([lon, lat]) => { const i = Math.floor(((lon - m.frame.w) / (m.frame.e - m.frame.w)) * m.nx), j = Math.floor(((m.frame.n - lat) / (m.frame.n - m.frame.s)) * m.ny); return i >= 0 && j >= 0 && i < m.nx && j < m.ny && b[j * m.nx + i]; }; })();
const fmt = ([lon, lat]) => `[${lon.toFixed(5)}, ${lat.toFixed(5)}]`;
const out = [];
for (const u of units) {
  out.push(`  - id: ${u.id}\n    side: ${u.side}\n    name: ${JSON.stringify(u.name)}\n    short: ${JSON.stringify(u.short)}\n    type: ${u.type}\n    echelon: ${u.echelon}\n    strength: ${u.strength}${u.commander ? `\n    commander: ${u.commander}` : ''}\n    track:`);
  let fr = null, d = null;
  const pts = u.pts.map(([t, at, facing, f, dd, state, note, strength]) => { if (f != null) fr = f; if (dd != null) d = dd; return { m: minutes(t), at, facing, fr, d, state, note, strength }; });
  const all = [];
  pts.forEach((p, i) => {
    const q = pts[i - 1];
    if (q && (q.d > q.fr) !== (p.d > p.fr) && p.m - q.m > 2 * DEPLOY) {
      all.push(q.d > q.fr ? { ...q, m: p.m - DEPLOY, at: p.at, facing: p.facing, state: q.state === 'formed' ? 'moving' : q.state, note: null, strength: null }
        : { ...p, m: q.m + DEPLOY, at: q.at, facing: q.facing, state: q.state === 'formed' ? 'moving' : q.state, note: null, strength: null });
    }
    all.push(p);
  });
  all.forEach((p, i) => { const n = all[i + 1]; if (n && p.state === 'formed' && dist(p.at, n.at) > 60) p.state = 'moving'; });
  all.forEach((p, i) => { if (p.facing == null) { const n = all.slice(i + 1).find((x) => dist(x.at, p.at) > 5); const b = all[i - 1]; p.facing = Math.round(n ? bearing(p.at, n.at) : b ? b.facing : 0); } });
  let last = -Infinity;
  for (const p of all) {
    if (p.m <= last) warn(`${u.id} ${hhmm(p.m % 1440)}: out of time order`);
    last = p.m;
    const ll = LL(p.at);
    if (wet(ll) && p.state !== 'gone') warn(`${u.id} ${hhmm(p.m % 1440)}: in the river`);
    out.push(`      - { t: "${stamp(p.m)}", at: ${fmt(ll)}, facing: ${((Math.round(p.facing) % 360) + 360) % 360}, frontage_m: ${Math.round(p.fr)}, depth_m: ${Math.round(p.d)}, state: ${p.state}${p.strength != null ? `, strength: ${p.strength}` : ''}${p.note ? `, note: ${JSON.stringify(p.note)}` : ''} }`);
  }
}
const pout = [];
for (const p of people) {
  pout.push(`  - id: ${p.id}\n    name: ${JSON.stringify(p.name)}\n    role: ${JSON.stringify(p.role)}\n    side: ${p.side}\n    track:`);
  let last = -Infinity;
  for (const [t, w] of p.track) { if (minutes(t) <= last) warn(`${p.id} ${t}: out of time order`); last = minutes(t); pout.push(`      - { t: "${stamp(minutes(t))}", ${typeof w === 'string' ? `with: ${w}` : `at: ${fmt(LL(w))}`} }`); }
  if (p.events.length) { pout.push('    events:'); for (const [t, kind, text, at] of p.events) pout.push(`      - { t: "${stamp(minutes(t))}", kind: ${kind}, text: ${JSON.stringify(text)}${at ? `, at: ${fmt(LL(at))}` : ''} }`); }
}
console.log(JSON.stringify({ units: out.join('\n'), people: pout.join('\n') }));
warn(`${units.length} units, ${people.length} people; line ${Math.round(LINE_LEN)} m`);
