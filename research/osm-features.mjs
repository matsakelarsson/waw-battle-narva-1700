// Today's ground round Narva and Ivangorod, gathered for the map of
// 30 November 1700 (19 November Julian). Reads the OpenStreetMap extracts in
// downloads/ (sh research/fetch.d/topography.sh; the queries are in queries/):
//   osm-named.json      places, islands, heights, monuments, churches, cemeteries, the falls
//   osm-field.json      the two fortresses, bastions, walls, historic objects, embankments, ditches
//   osm-water.json      the river, streams, canals, the reservoir, dams, weirs, wetlands
//   osm-landcover.json  woods, scrub, grass, farmland
//   osm-roads.json      named streets (candidates for the roads of 1700)
//   osm-modern.json     railways, main roads, the power stations and dam, ash fields, built-up land
// Prints GeoJSON (lon/lat, 5 decimals, lines simplified to about 5 m) of the
// features inside the frame (dem.mjs FRAME); every feature carries `layer`,
// `name`, `source` (the OSM id, ODbL) and, where it applies, `kind` and `note`.
//   node research/osm-features.mjs > research/notes/osm-features.geojson
// notes/topography.md says which of these stand for the ground of 1700.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { kx, ky, FRAME } from './dem.mjs';

const dl = (f) => fileURLToPath(new URL(`downloads/${f}`, import.meta.url));
const inBox = ([lon, lat]) => lon >= FRAME.w && lon <= FRAME.e && lat >= FRAME.s && lat <= FRAME.n;
const osm = (f) => (existsSync(dl(f)) ? JSON.parse(readFileSync(dl(f), 'utf8')).elements : (console.error(`missing downloads/${f}`), []));
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
function simplify(p, tol = 5) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)]; let best = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const ax = (b[0] - a[0]) * kx, ay = (b[1] - a[1]) * ky, qx = (p[i][0] - a[0]) * kx, qy = (p[i][1] - a[1]) * ky;
    const L = ax * ax + ay * ay, t = L ? Math.max(0, Math.min(1, (qx * ax + qy * ay) / L)) : 0, d = Math.hypot(qx - t * ax, qy - t * ay);
    if (d > best) { best = d; k = i; }
  }
  return best > tol ? [...simplify(p.slice(0, k + 1), tol).slice(0, -1), ...simplify(p.slice(k), tol)] : [a, b];
}
const pts = (g) => g.map((q) => [q.lon, q.lat]);
const line = (g) => simplify(pts(g)).map(r5);
const closed = (g) => g.length > 3 && g[0].lon === g.at(-1).lon && g[0].lat === g.at(-1).lat;
const centre = (e) => (e.type === 'node' ? [e.lon, e.lat] : e.center ? [e.center.lon, e.center.lat]
  : e.geometry ? [e.geometry.reduce((s, g) => s + g.lon, 0) / e.geometry.length, e.geometry.reduce((s, g) => s + g.lat, 0) / e.geometry.length]
  : e.bounds ? [(e.bounds.minlon + e.bounds.maxlon) / 2, (e.bounds.minlat + e.bounds.maxlat) / 2] : null);
const out = [];
const add = (layer, name, geometry, source, extra = {}) => out.push({ type: 'Feature', properties: { layer, name, source, ...extra }, geometry });
const src = (e) => `OSM ${e.type} ${e.id} (ODbL)`;
// A way as a polygon if it is closed, else a line; a relation (out geom) as one polygon per outer ring.
function shapes(e) {
  if (e.type === 'way' && e.geometry) return [closed(e.geometry) ? { type: 'Polygon', coordinates: [line(e.geometry)] } : { type: 'LineString', coordinates: line(e.geometry) }];
  if (e.type === 'relation' && e.members) {
    let segs = e.members.filter((m) => m.type === 'way' && m.role !== 'inner' && m.geometry).map((m) => pts(m.geometry));
    const rings = [];
    while (segs.length) {
      let ring = segs.shift();
      for (let grew = true; grew && !(ring.length > 3 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]);) {
        grew = false;
        for (let i = 0; i < segs.length; i++) {
          const s = segs[i], end = ring.at(-1);
          if (s[0][0] === end[0] && s[0][1] === end[1]) ring = ring.concat(s.slice(1));
          else if (s.at(-1)[0] === end[0] && s.at(-1)[1] === end[1]) ring = ring.concat(s.slice(0, -1).reverse());
          else continue;
          segs.splice(i, 1); grew = true; break;
        }
      }
      rings.push(ring);
    }
    return rings.map((r) => (r.length > 3 && r[0][0] === r.at(-1)[0] && r[0][1] === r.at(-1)[1]
      ? { type: 'Polygon', coordinates: [simplify(r).map(r5)] } : { type: 'LineString', coordinates: simplify(r).map(r5) }));
  }
  return [];
}
const touches = (e) => (e.geometry ? e.geometry.some((g) => inBox([g.lon, g.lat])) : e.members ? e.members.some((m) => m.geometry?.some((g) => inBox([g.lon, g.lat]))) : inBox(centre(e) ?? [0, 0]));

// The fortresses, the battle's monuments and the sites of 1700, as OSM maps them
// (OSM has none of the Russian works of 1700).
const SITES = new Map(Object.entries({
  5434281: 'Narva castle (Hermann castle), the castle proper (14th-16th c.)', 5434279: 'Narva castle (Hermann castle) with its outer bailey',
  1243635: 'Ivangorod fortress (1492 onwards), outline', 365521795: 'Victoria bastion (built 1680s-1690s)', 836836176: 'Pax bastion (the old Wrangel bastion, not rebuilt by 1704)',
  42945285: 'Honor bastion', 42216628: 'Gloria bastion', 64320353: 'Triumph bastion', 365508481: 'Fortuna bastion',
  10896627265: 'Kuningavall (King\'s rampart, 16th c.), mapped as an archaeological site', 655579322: 'Ivangorod gate of Ivangorod fortress (17th c.)',
  1089229568: 'Swedish lion monument (1936; recast 2000), "SVECIA MEMOR MDCC"', 1089229639: 'monument of 1900 to the Preobrazhensky and Semyonovsky guards who fell on 19 Nov 1700 (Siivertsi monument), restored 1956',
  1092045427: 'monument to the Russian soldiers who fell in the Great Northern War (the 1704 siege)', 14064750453: 'plaque to the Russian soldiers who fell storming Ivangorod in 1704',
  8733798062: 'point mapped as "Narva lahing" (Battle of Narva)', 13037207425: 'plaque: Narva Znamenskoe cemetery (17th c.), Ivangorod',
  4813856285: 'Pähklamägi, a knoll on the klint edge', 4813856286: 'Veskimägi (Mill hill), a knoll on the klint edge', 4813856313: 'Kantsimägi (Redoubt hill), a knoll on the klint edge',
  618158250: 'Narva falls, west branch', 618158251: 'Narva falls', 1252216892: 'Narva falls (east branch, "Narva kosk")',
  45478248: 'Väikesaar (island below the town)', 45478245: 'Joaoru saar (island below the castle)', 45478215: 'Kuningasaar (island above the falls, in the reservoir today)',
  45478269: 'small island at the south end of old Kamperholm', 22753835: 'island, a remnant of old Kamperholm', 22753838: 'island, a remnant of old Kamperholm',
  233276229: 'Kreenholm (the island between the two branches of the falls), as an inner ring of the river',
  365525099: 'Siivertsi cemetery', 123621347: 'Peetri cemetery (beside the 1900 monument)', 123621351: 'German military cemetery (1940s)',
}));
const seen = new Set();
for (const f of ['osm-field.json', 'osm-named.json', 'osm-water.json']) for (const e of osm(f)) {
  const key = `${e.type}${e.id}`;
  if (!SITES.has(String(e.id)) || seen.has(key)) continue;
  seen.add(key);
  const t = e.tags ?? {}, geoms = e.type === 'node' ? [] : shapes(e);
  const props = { kind: t.historic ?? t.memorial ?? t.place ?? t.natural ?? t.waterway ?? t.landuse ?? t.tourism, osm_name: t.name, note: SITES.get(String(e.id)), ...(t.start_date ? { start_date: t.start_date } : {}) };
  if (geoms.length) for (const g of geoms) add('site', SITES.get(String(e.id)), g, src(e), props);
  else { const c = centre(e); if (c) add('site', SITES.get(String(e.id)), { type: 'Point', coordinates: r5(c) }, src(e), props); }
}
// Kreenholm and the other river islands that OSM maps only as holes in the river.
for (const e of osm('osm-water.json')) {
  if (e.type !== 'relation' || e.id !== 227894) continue;
  for (const m of e.members.filter((m) => m.role === 'inner' && m.geometry)) {
    if (!m.geometry.some((g) => inBox([g.lon, g.lat])) || seen.has(`way${m.ref}`)) continue;
    if (SITES.has(String(m.ref))) { add('site', SITES.get(String(m.ref)), { type: 'Polygon', coordinates: [line(m.geometry)] }, `OSM way ${m.ref} (inner ring of relation 227894, ODbL)`, { kind: 'island', note: SITES.get(String(m.ref)) }); continue; }
    add('island', 'river island', { type: 'Polygon', coordinates: [line(m.geometry)] }, `OSM way ${m.ref} (inner ring of relation 227894, ODbL)`, { kind: 'island' });
  }
}

// Villages, quarters and churches: points.
for (const e of osm('osm-named.json')) {
  const t = e.tags ?? {}, c = centre(e);
  if (!c || !inBox(c) || e.type === 'way' && t.place && !['island', 'islet'].includes(t.place)) continue;
  if (['city', 'town', 'village', 'hamlet', 'suburb', 'neighbourhood', 'quarter', 'locality'].includes(t.place) && t.name)
    add('place', t.name, { type: 'Point', coordinates: r5(c) }, src(e), { place: t.place, ...(t['name:en'] ? { name_en: t['name:en'] } : {}), ...(t['name:ru'] ? { name_ru: t['name:ru'] } : {}), ...(t.old_name ? { old_name: t.old_name } : {}) });
  else if (t.amenity === 'place_of_worship' && t.name) add('church', t.name, { type: 'Point', coordinates: r5(c) }, src(e), { ...(t.religion ? { religion: t.religion } : {}), ...(t.start_date ? { start_date: t.start_date } : {}) });
}

// Water: the Narva, its tributaries, ditches; the reservoir, canals, dams and weirs (modern); wetlands.
for (const e of osm('osm-water.json')) {
  const t = e.tags ?? {};
  if (!touches(e) || SITES.has(String(e.id))) continue;
  let layer, kind;
  if (t.waterway === 'river' || t.waterway === 'stream' || t.waterway === 'drain' || t.waterway === 'ditch') { layer = 'stream'; kind = t.waterway; }
  else if (t.waterway === 'canal') { layer = 'modern'; kind = 'canal'; }
  else if (['dam', 'weir'].includes(t.waterway) || t.man_made === 'dam') { layer = 'modern'; kind = t.waterway ?? 'dam'; }
  else if (t.waterway === 'waterfall') { layer = 'water'; kind = 'waterfall'; }
  else if (t.natural === 'wetland') { layer = 'wetland'; kind = t.wetland ?? 'wetland'; }
  else if (t.natural === 'water' || t.landuse === 'reservoir' || t.landuse === 'basin') {
    kind = t.water ?? t.landuse ?? 'water';
    layer = ['reservoir', 'pond', 'basin', 'wastewater', 'canal', 'fish_pass', 'lake'].includes(kind) && e.id !== 227894 ? 'modern' : 'water';
  } else continue;
  for (const g of shapes(e)) add(layer, t.name ?? kind, g, src(e), { kind, ...(t.tunnel ? { culvert: true } : {}), ...(t.intermittent === 'yes' ? { intermittent: true } : {}) });
}

// Woods and scrub today (for comparison with the woods of 1700).
for (const e of osm('osm-landcover.json')) {
  const t = e.tags ?? {}, kind = t.natural === 'wood' || t.landuse === 'forest' ? 'wood' : t.natural === 'scrub' ? 'scrub' : t.natural === 'heath' ? 'heath' : t.landuse === 'meadow' || t.natural === 'grassland' ? 'grass' : t.landuse === 'farmland' ? 'farmland' : null;
  if (!kind || !touches(e)) continue;
  for (const g of shapes(e)) if (g.type === 'Polygon') add('landcover', t.name ?? kind, g, src(e), { kind });
}

// Streets whose names or lines go back to the roads out of Narva: candidates for the roads of 1700.
const ROADS = new Map(Object.entries({
  'Tallinna mnt': 'the road west to Reval (Tallinn) through Lagena (Laagna): the Swedes\' road in ("le grand chemin de Reval" on the BnF manuscript plan)',
  'Tallinn — Narva': 'the Tallinn road west of the town (the modern trunk road)', 'Vana-Rakvere': 'the old road to Rakvere (Wesenberg) by name', 'Rakvere': 'the road to Rakvere (Wesenberg) by name',
  'Väike-Rakvere': 'by name, off the Rakvere road', 'Joala': 'the road south along the river to Joala and the falls ("the Road leading to Joala", Adlerfeld)', 'Vana-Joala tee': 'the old road to Joala by name',
  'Kreenholmi': 'the road to Kreenholm (19th-century mill town)', 'Jõesuu': 'the road north along the river past Siivertsi and Vepsküla to Narva-Jõesuu', '2. Jõesuu': 'off the Narva-Jõesuu road',
  'Narva — Narva-Jõesuu — Hiiemetsa': 'the road north to Narva-Jõesuu (past the Siivertsi monument)', 'Kulgu': 'to Kulgu (the Pskov and Tartu trade road ran by Kulgu)',
  'Soldina': 'to Soldina (Soldino)', 'Suur-Soldina tee': 'to Soldina', 'Vana-Olgina': 'the old road to Olgina', 'Peetri plats': 'Peter\'s square (the old town)',
  'Peterburi mnt': 'the St Petersburg road (from the bridge westward, the old main street)', 'Кингисеппское шоссе': 'the road east from Ivangorod to Yamburg (Kingisepp), the Russians\' road of supply and retreat',
  'Петроградская улица': 'Ivangorod: the road to St Petersburg', 'Kalda': 'along the river bank', 'Kose': 'by the falls ("kosk")',
}));
for (const e of osm('osm-roads.json')) {
  const t = e.tags ?? {};
  if (e.type !== 'way' || !e.geometry || !ROADS.has(t.name) || !touches(e)) continue;
  add('old-road', t.name, { type: 'LineString', coordinates: line(e.geometry) }, src(e), { note: ROADS.get(t.name), highway: t.highway });
}

// Modern works the relief should not show, or should be smoothed over.
for (const e of osm('osm-modern.json')) {
  const t = e.tags ?? {};
  const kind = t.power === 'plant' ? 'power-plant' : t.power === 'substation' ? 'substation' : t.landuse === 'quarry' || t.landuse === 'landfill' ? t.landuse
    : ['embankment', 'dyke', 'spoil_heap', 'dam', 'bridge'].includes(t.man_made) ? t.man_made : t.natural === 'spoil_heap' ? 'spoil_heap'
    : ['rail', 'abandoned', 'disused', 'construction'].includes(t.railway) ? `railway-${t.railway}` : ['motorway', 'trunk', 'primary', 'secondary'].includes(t.highway) ? t.highway
    : t.aeroway ? `aeroway-${t.aeroway}` : t.landuse === 'military' ? 'military' : ['residential', 'industrial', 'garages', 'construction', 'railway', 'brownfield', 'retail', 'commercial'].includes(t.landuse) ? `built-${t.landuse}`
    : ['stadium', 'pitch', 'sports_centre'].includes(t.leisure) ? `levelled-${t.leisure}` : null;
  if (!kind || !touches(e)) continue;
  if (kind === 'levelled-pitch' && e.geometry && e.geometry.length < 6) continue;   // small pitches: noise at 5-30 m
  for (const g of shapes(e)) add('modern', t.name ?? kind, g, src(e), { kind, ...(t.cutting ? { cutting: t.cutting } : {}), ...(t.embankment ? { embankment: t.embankment } : {}), ...(t.start_date ? { start_date: t.start_date } : {}) });
}

console.log(JSON.stringify({ type: 'FeatureCollection', features: out }));
