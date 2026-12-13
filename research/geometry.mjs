// The ground and the period features of battle.yaml, from notes/topography.md:
// the Narva as it ran in 1700 (today's river below the falls, the old bed above
// the dam), the wet lowland below the klint, the woods west of Hermansberg and
// round Vepsküla, the Russian camps, the line of circumvallation with its
// central fort and redoubts, the inner line, the siege batteries, the floating
// bridge to Kamperholm, Narva's bastions and Ivangorod, the roads, and the
// modern works left out of the relief. Writes downloads/geometry.json:
// { areas, features, excludes }, each a list of YAML flow lines for
// assemble.mjs, and downloads/wet.json/.bin (the river). Needs downloads/
// (fetch.sh).
//   node research/geometry.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makeGrid } from './grid.mjs';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const json = (f) => JSON.parse(readFileSync(here(f), 'utf8'));
const DTM = json('downloads/topo-dtm.json');
const FRAME = { w: DTM.w, s: DTM.s, e: DTM.e, n: DTM.n };
const G = makeGrid(FRAME, 20);
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
const flat = (pts) => `[${pts.map((p) => `[${r5(p).join(', ')}]`).join(', ')}]`;
const poly = (rings) => `[${rings.map(flat).join(', ')}]`;
const q = JSON.stringify;
const areas = [], features = [], excludes = [];
const inBox = ([lon, lat], [w, s, e, n]) => lon >= w && lon <= e && lat >= s && lat <= n;
const inFrame = (p) => inBox(p, [FRAME.w + 0.001, FRAME.s + 0.001, FRAME.e - 0.001, FRAME.n - 0.001]);

// ---- Height (lidar DTM-1 at 5 m on the west bank, GEDTM30 on the east), sampled at each 20 m cell.
const dtm = (() => {
  const b = readFileSync(here('downloads/topo-dtm.bin')), d = new Float32Array(b.buffer, b.byteOffset, b.length / 4);
  return (lon, lat) => { const i = Math.floor(((lon - DTM.w) / (DTM.e - DTM.w)) * DTM.nx), j = Math.floor(((DTM.n - lat) / (DTM.n - DTM.s)) * DTM.ny); return i < 0 || j < 0 || i >= DTM.nx || j >= DTM.ny ? NaN : d[j * DTM.nx + i]; };
})();
const H = new Float32Array(G.NX * G.NY);
for (let c = 0; c < H.length; c++) { const [lon, lat] = G.lonlat(c); H[c] = dtm(lon, lat); }

// ---- OpenStreetMap features as extracted by osm-features.mjs (notes/osm-features.geojson).
const geo = json('notes/osm-features.geojson').features;
const lines = (f) => (f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.type === 'MultiLineString' ? f.geometry.coordinates : []);
const polys = (f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : []);
const layer = (l, kind) => geo.filter((f) => f.properties.layer === l && (kind == null || f.properties.kind === kind));
const bySource = (s) => geo.filter((f) => f.properties.source.startsWith(s + ' '));
const clip = (l) => { const out = []; let cur = []; for (const p of l) { if (inFrame(p)) cur.push(p); else { if (cur.length > 1) out.push(cur); cur = []; } } if (cur.length > 1) out.push(cur); return out; };

// ---- The river (topography.md 2.3, 4). Below the dam of 1955-56 today's water (the river relation
// with Kreenholm and the islands as holes, and the old east branch above the falls); above it the
// reservoir is left out of the relief and the river drawn as a 200 m band along its old line.
const DAM_LAT = 59.3532;
const riverG = G.grid();
for (const src of ['OSM relation 227894', 'OSM relation 5434435']) for (const f of bySource(src)) for (const p of polys(f)) G.fill(riverG, p, 1);
for (let c = 0; c < riverG.length; c++) if (G.lonlat(c)[1] < DAM_LAT) riverG[c] = 0;
const narvaLines = layer('stream', 'river').filter((f) => /Narva|Нарва/.test(f.properties.name)).flatMap(lines);
for (const l of narvaLines) for (let k = 1; k < l.length; k++) if (l[k][1] < DAM_LAT + 0.0008 || l[k - 1][1] < DAM_LAT + 0.0008) G.stroke(riverG, [l[k - 1], l[k]], 5);
// Kamperholm, the island of Peter's quarters and the bridge's far end: a bar along the right bank of which only islets are left
// (OSM ways 45478269, 22753835, 22753838; topography.md 2.3). Drawn as land 100 m wide along them.
const KAMPERHOLM = [[28.1668, 59.4082], [28.1600, 59.4120], [28.1500, 59.4175], [28.1430, 59.4200]];
const kampG = G.grid(); G.stroke(kampG, KAMPERHOLM, 2);
for (let c = 0; c < riverG.length; c++) if (kampG[c]) riverG[c] = 0;

// ---- The Russian works (topography.md 2.4, fitted from the 1911 plan, ±250-500 m).
// The line of circumvallation, north to south: from the river by Vepsküla past the bridge, up the klint, the
// central fort on the end of Hermansberg, then south-east to the river above the falls at Joala.
const LINE = [[28.1440, 59.4138], [28.1530, 59.4098], [28.1605, 59.4058], [28.1621, 59.3950], [28.1655, 59.3856], [28.1679, 59.3803], [28.1714, 59.3759],
  [28.1728, 59.3720], [28.1797, 59.3678], [28.1857, 59.3642], [28.1915, 59.3622], [28.1960, 59.3606]];
// The inner line facing the town: 600 sazhen behind the outer on the right, 120 in the centre, 41-50 on the left (Bespalov via ru Wikipedia).
const INNER = [[28.1858, 59.3988], [28.1800, 59.3940], [28.1730, 59.3900], [28.1700, 59.3860], [28.1722, 59.3808], [28.1735, 59.3770], [28.1745, 59.3734],
  [28.1810, 59.3690], [28.1868, 59.3655], [28.1925, 59.3635], [28.1966, 59.3618]];
const FORT = [28.1655, 59.3856];
const square = ([lon, lat], side, turn = 0) => { const r = side / Math.SQRT2, a0 = (turn * Math.PI) / 180;
  return [0, 1, 2, 3, 0].map((k) => { const a = a0 + Math.PI / 4 + (k * Math.PI) / 2; return [lon + (r * Math.sin(a)) / G.kx, lat + (r * Math.cos(a)) / G.ky]; }); };

// ---- Camps between the lines (topography.md 2.5): Golovin's on the right, Trubetskoy's in the centre, Weide's on the left, and the huts by the bridge.
const blob = ([lon, lat], r, n = 14, sx = 1, sy = 1) => {
  let h = Math.abs(Math.round(lon * 1e5) * 31 + Math.round(lat * 1e5)) % 2147483647 || 1;
  const rnd = () => ((h = (h * 16807) % 2147483647) / 2147483647);
  const ks = Array.from({ length: n }, () => 0.75 + rnd() * 0.4);
  const ring = ks.map((k, i) => { const a = (i / n) * Math.PI * 2; return [lon + (r * sx * k * Math.cos(a)) / G.kx, lat + (r * sy * k * Math.sin(a)) / G.ky]; });
  return [...ring, ring[0]];
};
const CAMPS = [
  ['Golovin\'s camp', ['Golovin\'s quarter'], [28.1700, 59.3960], 330, 1.0, 1.5, 'Golovin\'s division of new regiments, the right of the army, between the lines on the plateau above the klint'],
  ['Trubetskoy\'s camp', ['Trubetskoy\'s quarter', 'Trubetskoy\'s division'], [28.1720, 59.3812], 200, 1.0, 1.6, 'Prince Trubetskoy\'s Novgorod division behind the central fort: earth huts and wooden houses (Hallart\'s Nr. 4)'],
  ['Weide\'s camp', ['Weide\'s quarter', 'Weide\'s division'], [28.1830, 59.3690], 250, 1.6, 0.8, 'Weide\'s division, the left of the army, behind the line toward Joala'],
  ['Huts by the bridge', ['the wagon fort', 'the wagenburg', 'the huts'], [28.1675, 59.4025], 180, 1.4, 0.9, 'Houses and barracks of the right wing and the artillery park on the lowland by the bridge, where the Guards made their wagon fort'],
];
const campG = G.grid();
for (const [, , at, r, sx, sy] of CAMPS) G.fill(campG, [blob(at, r, 14, sx, sy)], 1);

// ---- Woods (topography.md 2.6, 2.8, 5): the wood west of Hermansberg the Swedes came out of, gone by 1863;
// woods round Vepsküla and the bridge on the 1911 plan.
const rough = (ring) => { let h = 7; const rnd = () => ((h = (h * 16807) % 2147483647) / 2147483647) - 0.5; const out = [];
  for (let i = 1; i < ring.length; i++) { const [a, b] = [ring[i - 1], ring[i]], dx = (b[0] - a[0]) * G.kx, dy = (b[1] - a[1]) * G.ky, L = Math.hypot(dx, dy), n = Math.max(1, Math.round(L / 120));
    for (let k = 0; k < n; k++) { const f = k / n, j = k ? rnd() * 100 : 0; out.push([a[0] + (b[0] - a[0]) * f + (-dy / L) * j / G.kx, a[1] + (b[1] - a[1]) * f + (dx / L) * j / G.ky]); } }
  return [...out, out[0]]; };
const LAGENA_WOOD = [[28.0720, 59.3500], [28.1050, 59.3500], [28.1180, 59.3580], [28.1230, 59.3680], [28.1180, 59.3745], [28.1080, 59.3770], [28.0950, 59.3820], [28.0720, 59.3840], [28.0720, 59.3500]];
const VEPS_WOOD = [[28.1150, 59.4060], [28.1300, 59.4020], [28.1400, 59.4050], [28.1420, 59.4110], [28.1330, 59.4170], [28.1180, 59.4180], [28.1150, 59.4060]];
const SOUTH_WOOD = [[28.1300, 59.3560], [28.1480, 59.3540], [28.1600, 59.3600], [28.1560, 59.3660], [28.1420, 59.3690], [28.1310, 59.3650], [28.1300, 59.3560]];
const woodG = G.grid();
for (const w of [LAGENA_WOOD, VEPS_WOOD, SOUTH_WOOD]) G.fill(woodG, [rough(w)], 1);

// ---- The wet lowland below the klint north-west of the town (the king's morass): land below 9 m west of the river.
const marshG = G.grid();
for (let c = 0; c < marshG.length; c++) { const p = G.lonlat(c); if (H[c] < 9 && !riverG[c] && inBox(p, [28.145, 59.390, 28.192, 59.425])) marshG[c] = 1; }
// The town of Narva inside its bastions, and Ivangorod.
const TOWN = [[28.1950, 59.3770], [28.1938, 59.3800], [28.1958, 59.3832], [28.2018, 59.3834], [28.2045, 59.3815], [28.2042, 59.3786], [28.2030, 59.3755], [28.1985, 59.3740], [28.1950, 59.3770]];
const IVANGOROD = [[28.2050, 59.3765], [28.2095, 59.3768], [28.2105, 59.3735], [28.2060, 59.3725], [28.2045, 59.3745], [28.2050, 59.3765]];
const townG = G.grid(); G.fill(townG, [TOWN], 1); G.fill(townG, [IVANGOROD], 1);
for (const g of [woodG, marshG]) for (let c = 0; c < g.length; c++) if (riverG[c] || campG[c] || townG[c]) g[c] = 0;

// ---- Ground areas, in drawing order.
const ha = (g) => Math.round(g.reduce((a, b) => a + b, 0) * G.CELL * G.CELL / 1e4);
for (const p of G.polygons(marshG, 0.5, 15)) areas.push(`      - { kind: marsh, polygons: ${poly(p)}, text: "Wet meadow and morass on the lowland below the klint, unfrozen under the snow: the king fell into it twice with his horse, the water to his neck.", source: "Lidar DTM-1 below 9 m; Adlerfeld 1742 I p. 35; Posse; Sperling (topography.md 2.8; chronology.md B13)", estimate: true, why: "Drawn as all the lowland below 9 m between the klint and the river; no source gives its outline" }`);
for (const [name, aliases, at, r, sx, sy, text] of CAMPS) areas.push(`      - { kind: camp, name: ${q(name)}, label: ${q(name)}, aliases: ${q(aliases)}, polygons: [${flat(blob(at, r, 14, sx, sy))}], text: ${q(text + '.')}, source: "Ustrialov 1863 IV.1 p. 18; ru Wikipedia; the 1911 plan, fitted (topography.md 2.5)", estimate: true, why: "Where the camp stood between the lines is known only roughly; drawn round the plan's quarter" }`);
for (const p of G.polygons(woodG, 1, 20)) areas.push(`      - { kind: woods, polygons: ${poly(p)}, text: "Pine and spruce wood: the Swedes came out of the wood west of Hermansberg in battle order.", source: "Ustrialov 1863 IV.1 p. 45 and n. 15 ('this wood no longer exists'); Adlerfeld 1742 I pp. 35-36; the 1911 plan (topography.md 2.6, 2.8)", estimate: true, why: "No outline survives; drawn from the 1911 plan's woods within about 500 m" }`);

// ---- Features.
const riverPolys = G.polygons(riverG, 0.5, 10);
features.push(`    - { kind: water, name: "Narva", aliases: ["the Narva", "the river", "the Narova", "Narva river"], polygons: [${riverPolys.flat().map(flat).join(', ')}], text: "The Narva, 150-300 m wide, fast and open in late November: above the town it falls 6.5 m at Joala on either side of Kreenholm island, and runs in rapids for 3 km below.", source: "OpenStreetMap (ODbL) relation 227894 below the dam; et Wikipedia 'Narva jõgi', 'Narva juga' (topography.md 2.3)", estimate: true, why: "Today's river below the falls; above the dam of 1955-56 the old bed as a 200 m band along the old line" }`);
features.push(`    - { kind: earthwork, name: "Russian line", aliases: ["the lines", "the Russian lines", "the line of circumvallation", "the rampart", "the entrenchment"], lines: [${flat(LINE)}], text: "The Russian line of circumvallation, over seven versts from Vepsküla to Joala: a high rampart with a breastwork, a deep ditch with water in it, chevaux-de-frise and a palisade, held by barely 24,000 men two or three deep.", source: "Ustrialov 1863 IV.1 p. 45; Adlerfeld 1742 I p. 32; Hallart; the 1911 plan, fitted (topography.md 2.4)", estimate: true, why: "The trace of the 1911 plan fitted on six points, about ±250 m near the town and ±400-600 m at the ends" }`);
features.push(`    - { kind: earthwork, name: "Inner line", aliases: ["the line of contravallation", "the inner line"], lines: [${flat(INNER)}], text: "The inner line facing the town, against sallies from the garrison; the camps stood between the two lines.", source: "Bespalov 1998 pp. 41-42 via ru Wikipedia (the distances); the Welsch and Wolf plans (topography.md 2.4)", estimate: true, why: "Drawn at the distances from the outer line that Bespalov gives; no plan of it has been fitted" }`);
features.push(`    - { kind: earthwork, name: "Central fort", aliases: ["the great battery", "the high battery", "the fort"], lines: [${flat(square(FORT, 80, 20))}], text: "A small fort on the height in the centre of the line, at the end of Hermansberg, with 16 guns: the great bastion and battery of Hallart's plan, Nr. 32.", source: "Ustrialov 1863 IV.1 p. 45; Hallart (chronology.md B2, B12; topography.md 2.4)", estimate: true, why: "Its size is a guess; placed where the fitted line crosses the ridge" }`);
for (const [i, at] of [[28.1728, 59.3720], [28.1857, 59.3642]].entries()) features.push(`    - { kind: earthwork, name: ${q(`Redoubt ${i + 1}`)}, named: false, lines: [${flat(square(at, 50, 30))}], text: "A redoubt in the southern half of the line.", source: "The 1911 plan, fitted (topography.md 2.4)", estimate: true, why: "Placed from the plan, ±400 m" }`);
for (const at of [FORT]) features.push(`    - { kind: battery, name: "Central battery", named: false, at: ${q(r5(at))}, text: "Sixteen guns in the central fort.", source: "Ustrialov 1863 IV.1 p. 45" }`);
// Siege batteries against Triumph and Kristervall by the castle, the false attack against Fama and Gloria, and the battery on the hill beyond Ivangorod.
for (const [name, at, text] of [
  ['Siege battery', [28.1912, 59.3762], 'Russian breaching battery against the Triumph bastion and Kristervall by the castle.'],
  ['Siege battery', [28.1925, 59.3732], 'Russian battery and approaches before the bastions by the castle.'],
  ['Siege battery', [28.1905, 59.3818], 'Russian battery of the false attack against the Fama and Gloria bastions.'],
  ['Chapel battery', [28.2240, 59.3770], 'Russian battery on the hill by the Russian chapel, 550 sazhen beyond Ivangorod, firing on the bridge and into Ivangorod.'],
]) features.push(`    - { kind: battery, name: ${q(name)}, named: false, at: ${q(r5(at))}, text: ${q(text)}, source: "Ustrialov 1863 IV.1 p. 18 (topography.md 2.2, 2.4)", estimate: true, why: "The plans draw the batteries 200-500 m from the bastions; placed within about 300 m" }`);
// The floating bridge to Kamperholm: broken under the fugitives about 14:45; mended in the night for the capitulated right wing.
const BRIDGE = [[28.1697, 59.4040], [28.1662, 59.4084]];
features.push(`    - { kind: road, name: "Floating bridge", aliases: ["the bridge", "the floating bridge", "Kamperholm bridge"], lines: [${flat(BRIDGE)}], width_m: 8, until: "1700-11-30T14:45", text: "The Russians' floating bridge from the left bank to Kamperholm island, where Peter had his quarters: their one way back over the river.", source: "Ustrialov 1863 IV.1 pp. 18, 49; Adlerfeld 1742 I pp. 34-35; the 1911 plan, fitted (topography.md 2.3)", estimate: true, why: "The plan's bridge, fitted to within about 250 m; 100 m from the guards' monument of 1900" }`);
features.push(`    - { kind: road, name: "Floating bridge, mended", named: false, aliases: ["the mended bridge"], lines: [${flat(BRIDGE)}], width_m: 6, from: "1700-11-30T23:30", text: "The bridge, broken in the evening, mended from about eleven at night for the capitulated right wing to cross; it was ready at four in the morning.", source: "Ustrialov 1863 IV.1 p. 49; Sperling; Adlerfeld (chronology.md B21)", estimate: true, why: "As the bridge before" }`);
// Narva's bastions (OSM), the town, the castle; Ivangorod.
for (const f of layer('site', 'citywalls')) features.push(`    - { kind: wall, name: ${q(f.properties.name.replace(/ \(.*\)$/, ''))}, named: false, lines: [${flat(f.geometry.coordinates)}], source: ${q(`${f.properties.source}; et Wikipedia 'Narva bastionid' (topography.md 2.1)`)} }`);
features.push(`    - { kind: town, name: "Narva", aliases: ["the town", "the fortress", "Narva fortress"], polygon: ${flat(TOWN)}, text: "The Swedish fortress town of Narva on the high left bank, its new bastions still being built; held through ten weeks of siege by Colonel Henning Rudolf Horn with about 1,800 men and the burghers.", source: "et Wikipedia 'Narva bastionid'; OpenStreetMap bastions (topography.md 2.1); forces.md 3", estimate: true, why: "The outline drawn through the bastions that stood in 1700" }`);
features.push(`    - { kind: castle, name: "Hermann castle", aliases: ["the castle"], at: [28.2017, 59.3758], source: "OSM relation 5434281 (topography.md 2.1)" }`);
features.push(`    - { kind: castle, name: "Ivangorod", aliases: ["Ivangorod fortress"], at: [28.2073, 59.3747], text: "The Russian-built fortress of 1492 facing Narva across the river, Swedish since 1612 and held by the garrison.", source: "OSM relation 1243635 (topography.md 2.2)" }`);
// Villages of 1700 (topography.md 2.8).
for (const [name, aliases, at, r] of [['Vepsküla', ['Vepskyla', 'Megschile'], [28.1431, 59.4150], 120], ['Joala', ['Joola', 'Juala'], [28.2004, 59.3646], 140], ['Olgina', [], [28.1279, 59.3945], 110], ['Popovka', [], [28.2062, 59.3893], 120]])
  features.push(`    - { kind: village, name: ${q(name)}${aliases.length ? `, aliases: ${q(aliases)}` : ''}, polygon: ${flat(blob(at, r, 10))}, source: "et Wikipedia; the 1911 plan; OpenStreetMap places (topography.md 2.8)", estimate: true, why: "A handful of wooden houses round today's place; the country round had been laid waste" }`);
// Roads (topography.md 2.7).
const ROADS = [
  [['Tallinna mnt', 'Tallinn — Narva', 'Rakvere', 'Vana-Rakvere'], 'Reval road', ['the Reval road', 'the great road'], 'The great road from Reval and Wesenberg by Lagena, along the crest of Hermansberg into the lines at the central fort: the Swedes\' road.'],
  [['Jõesuu'], 'Jõesuu road', ['the river road'], 'North from the town along the river past the bridge to Vepsküla.'],
  [['Joala', 'Vana-Joala tee'], 'Joala road', [], 'South from the town along the river to Joala and the falls.'],
  [['Кингисеппское шоссе'], 'Yamburg road', [], 'From Ivangorod east to Yamburg and Novgorod: the Russians\' road home.'],
];
for (const [osm, name, aliases, text] of ROADS) {
  const fs = layer('old-road').filter((f) => osm.includes(f.properties.name));
  const ls = fs.flatMap(lines).flatMap(clip).map((l) => G.simplify(l, 10)).filter((l) => l.length > 1);
  if (ls.length) features.push(`    - { kind: track, name: ${q(name)}${aliases.length ? `, aliases: ${q(aliases)}` : ''}, lines: [${ls.map(flat).join(', ')}], width_m: 6, text: ${q(text)}, source: "Today's ${osm.join(', ')} (OpenStreetMap, ODbL, ${fs.length} ways) (topography.md 2.7)", estimate: true, why: "A street that keeps the old road's line" }`);
}
features.push(`    - { kind: hill, name: "Hermansberg", aliases: ["Hermannsberg", "the Hermansberg"], at: [28.1360, 59.3815], text: "A broad ridge running up to the centre of the Russian line, 2-4 m above the plateau: the Swedes drew up on it and Appelman's guns fired from it.", source: "Lidar DTM-1; the Wolf plan; sv Wikipedia (topography.md 2.6)" }`);
features.push(`    - { kind: monument, name: "Guards' monument", named: false, at: [28.1693, 59.4052], text: "Today: the monument of 1900 to the Preobrazhensky and Semyonovsky guards who fell here.", source: "OSM node 1089229639 (topography.md 2.9)" }`);

// ---- Modern works left out of the relief (topography.md 4).
const exG = G.grid();
const half = (m) => Math.max(0, Math.round(m / 2 / G.CELL));
for (const f of layer('modern')) {
  const k = f.properties.kind;
  if (/^railway-(rail|abandoned|disused)$/.test(k)) for (const l of lines(f)) G.stroke(exG, l, half(50));
  else if (k === 'embankment') for (const l of lines(f)) G.stroke(exG, l, half(50));
  else if (k === 'trunk') for (const l of lines(f)) G.stroke(exG, l, half(30));
  else if (['dam', 'weir', 'canal'].includes(k)) { for (const l of lines(f)) G.stroke(exG, l, half(50)); for (const p of polys(f)) G.fill(exG, p, 1); }
  else if (/^(pond|reservoir|basin|quarry|landfill|lake|wastewater|power-plant|military|levelled-|aeroway-|built-(industrial|construction|garages|railway|brownfield))/.test(k)) { for (const p of polys(f)) G.fill(exG, p, 1); if (/^aeroway-runway$/.test(k)) for (const l of lines(f)) G.stroke(exG, l, half(60)); }
}
for (const src of ['OSM relation 5434434']) for (const f of bySource(src)) for (const p of polys(f)) G.fill(exG, p, 1);
for (let c = 0; c < exG.length; c++) if (riverG[c] && G.lonlat(c)[1] >= DAM_LAT) exG[c] = 0;   // the river below the dam stays as it is
for (const p of G.polygons(exG, 0.05, 15)) excludes.push(`      - { name: "Modern work", polygon: ${flat(p[0])}, source: "OpenStreetMap (ODbL): the reservoir and dams of 1955-56, the hydroelectric station and its canal, the Balti power station and its ash fields, railways and embankments, the main road, quarries, ponds, the sewage works, works and sports grounds (topography.md 4)" }`);

writeFileSync(here('downloads/geometry.json'), JSON.stringify({ areas, features, excludes }));
writeFileSync(here('downloads/wet.json'), JSON.stringify({ frame: FRAME, cell: G.CELL, nx: G.NX, ny: G.NY }));
// The bridge is dry: units crossing it are not in the river (check.mjs, units.mjs).
const wetG = Uint8Array.from(riverG), bridgeG = G.grid(); G.stroke(bridgeG, BRIDGE, 2);
for (let c = 0; c < wetG.length; c++) if (bridgeG[c]) wetG[c] = 0;
writeFileSync(here('downloads/wet.bin'), wetG);
console.error(`river ${ha(riverG)} ha, marsh ${ha(marshG)} ha, woods ${ha(woodG)} ha, camps ${ha(campG)} ha; excludes ${excludes.length}; areas ${areas.length}, features ${features.length}`);
