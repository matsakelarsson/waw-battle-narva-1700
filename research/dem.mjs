// The ground round Narva and Ivangorod, for the map of 30 November 1700
// (19 November Julian, 20 November in the Swedish calendar), and heights and
// profiles for notes/topography.md. Three models:
//  - the Estonian Land and Spatial Development Board's (Maa- ja Ruumiamet,
//    until 2025 Maa-amet) lidar terrain model DTM-1 (1 m, bare earth, heights
//    in EH2000), read through its open WCS (teenus.maaamet.ee/ows/wcs-dtm,
//    coverage dtm-1, "Fees: none, AccessConstraints: none"; licence: the
//    Board's open-data licence, attribution "Maa- ja Ruumiamet"), averaged by
//    the server to 5 m cells in L-EST97 (EPSG:3301). It covers Estonia only:
//    the west bank and the river up to the border line;
//  - GEDTM30 v1.2 (OpenLandMap / OpenGeoHub, Ho et al. 2025, PeerJ 13:e19673;
//    CC BY 4.0), a global bare-earth model at 1 arc-second (30.9 m north-south,
//    15.8 m east-west here), made by machine learning from GLO-30, ALOS AW3D30,
//    ICESat-2 and GEDI: for the east bank (Ivangorod, Russia), where no lidar
//    model is open;
//  - Copernicus GLO-30 (30 m surface model, what tools/terrain.mjs falls back
//    on), the tile N59 E028 in ../.terrain-cache/, for comparison only.
// `fetch-dtm` joins the first two into one lon/lat grid over FRAME,
// downloads/topo-dtm.{json,bin} (the format tools/terrain.mjs reads through
// battle.yaml terrain.relief.elevation.grid: first row the north edge,
// nx x ny little-endian float32 metres, cell centres mid-cell): cells of
// 1/3" east-west by 1/6" north-south (5.2 x 5.1 m). A cell takes the Estonian
// model (bilinear in L-EST97) where it has data, else GEDTM30 (bilinear) plus
// the median offset EH2000 - GEDTM30 measured on the Estonian side, and,
// within about 500 m of the lidar's edge, the local difference carried across
// so that the seam leaves no step.
//   node research/dem.mjs at lon,lat [lon,lat ...]          height at each point
//   node research/dem.mjs top lon,lat radius_m [label]       highest cell within radius_m
//   node research/dem.mjs low lon,lat radius_m [label]       lowest cell within radius_m
//   node research/dem.mjs line lon,lat lon,lat [step_m]      heights along a line
//   node research/dem.mjs compare lon,lat [...]              joined grid, Estonian lidar, GEDTM30 and GLO-30 at each point
//   node research/dem.mjs fetch-dtm                          fetch the models and write the joined grid
// at/top/low/line read the joined grid; add --glo or --gedtm to read those instead.
import { fileURLToPath } from 'node:url';
import { fromArrayBuffer, fromFile, fromUrl } from 'geotiff';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const UA = 'battle-map-research/1.0';
export const kx = 111320 * Math.cos((59.37 * Math.PI) / 180), ky = 111440;
const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const cache = here('../.terrain-cache/');
// The ground's frame (notes/topography.md, "The view"): Narva and Ivangorod,
// the river from Kamperholm and Siivertsi (north) to above the Joala falls and
// Kreenholm (south), the Russian lines from Vepsküla to Joala, the heights west
// of them where the Swedes formed, and the road in from Lagena, with a margin.
export const FRAME = { w: 28.07, e: 28.27, s: 59.33, n: 59.43 };
const CX = 3, CY = 6;   // cells per arc-second east-west and north-south
const WCS = 'https://teenus.maaamet.ee/ows/wcs-dtm?service=WCS&request=GetCoverage&version=2.0.1&coverageid=dtm-1&format=image/tiff';
const DTM_URL = 'https://s3.opengeohub.org/global/dtm/v1.2/gedtm_rf_m_30m_s_20060101_20151231_go_epsg.4326.3855_v1.2.tif';

// L-EST97 (EPSG:3301): Lambert conformal conic, two standard parallels, GRS80.
const A = 6378137, Fl = 1 / 298.257222101, E = Math.sqrt(2 * Fl - Fl * Fl), D = Math.PI / 180;
const mm = (p) => Math.cos(p) / Math.sqrt(1 - E * E * Math.sin(p) ** 2);
const tt = (p) => Math.tan(Math.PI / 4 - p / 2) / ((1 - E * Math.sin(p)) / (1 + E * Math.sin(p))) ** (E / 2);
const P1 = (59 + 20 / 60) * D, P2 = 58 * D, P0 = 57.51755393055556 * D;
const N = (Math.log(mm(P1)) - Math.log(mm(P2))) / (Math.log(tt(P1)) - Math.log(tt(P2))), FF = mm(P1) / (N * tt(P1) ** N), R0 = A * FF * tt(P0) ** N;
export function toLest(lon, lat) { const r = A * FF * tt(lat * D) ** N, th = N * (lon - 24) * D; return [500000 + r * Math.sin(th), 6375000 + R0 - r * Math.cos(th)]; }

// The Estonian 5 m tiles: 2 km squares in L-EST97, cached in downloads/maa-dtm/.
const TILE = 2000, CELL = 5, LEST_EAST = 740000;   // the coverage ends at easting 740 000
const tileFile = (x, y) => here(`downloads/maa-dtm/dtm5-${x / 1000}-${y / 1000}.tif`);
function lestBox() {
  const c = [[FRAME.w, FRAME.s], [FRAME.w, FRAME.n], [FRAME.e, FRAME.s], [FRAME.e, FRAME.n]].map(([a, b]) => toLest(a, b));
  const fl = (v) => Math.floor(v / TILE) * TILE, ce = (v) => Math.ceil(v / TILE) * TILE;
  return { x0: fl(Math.min(...c.map((p) => p[0]))), x1: Math.min(LEST_EAST, ce(Math.max(...c.map((p) => p[0])))),
    y0: fl(Math.min(...c.map((p) => p[1]))), y1: ce(Math.max(...c.map((p) => p[1]))) };
}
async function fetchMaa() {
  const b = lestBox();
  mkdirSync(here('downloads/maa-dtm'), { recursive: true });
  let n = 0;
  for (let y = b.y0; y < b.y1; y += TILE) for (let x = b.x0; x < b.x1; x += TILE) {
    const f = tileFile(x, y);
    if (existsSync(f) && !process.env.REFETCH) continue;
    const url = `${WCS}&subset=x(${x},${x + TILE})&subset=y(${y},${y + TILE})&scalefactor=${1 / CELL}&interpolation=AVERAGE`;
    for (let tries = 1; ; tries++) {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      const buf = Buffer.from(await res.arrayBuffer());
      if (res.ok && buf.subarray(0, 2).toString() !== '<?') { writeFileSync(f, buf); break; }
      if (tries >= 3) throw new Error(`${res.status} ${url}: ${buf.subarray(0, 300)}`);
      await new Promise((ok) => setTimeout(ok, 5000 * tries));
    }
    n++;
  }
  console.error(`Maa- ja Ruumiamet DTM: ${n} tiles fetched, ${((b.x1 - b.x0) / TILE) * ((b.y1 - b.y0) / TILE)} in all`);
}
let maa;
async function maaMosaic() {
  if (maa) return maa;
  const b = lestBox(), W = (b.x1 - b.x0) / CELL, H = (b.y1 - b.y0) / CELL, data = new Float32Array(W * H).fill(NaN);
  for (let y = b.y0; y < b.y1; y += TILE) for (let x = b.x0; x < b.x1; x += TILE) {
    const f = tileFile(x, y);
    if (!existsSync(f)) continue;
    const img = await (await fromArrayBuffer(new Uint8Array(readFileSync(f)).buffer)).getImage();
    const [r] = await img.readRasters(), w = img.getWidth(), h = img.getHeight(), [bx0, , , by1] = img.getBoundingBox();
    const i0 = Math.round((bx0 - b.x0) / CELL), j0 = Math.round((b.y1 - by1) / CELL);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const v = r[j * w + i];
      // no data is 0 (the lidar blocks end a few hundred metres into Russia)
      if (v > -50 && v < 400 && v !== 0) data[(j0 + j) * W + i0 + i] = v;
    }
  }
  // The server's 5 m averages next to no-data cells mix in its zeros: drop a
  // two-cell rim round every gap.
  for (let pass = 0; pass < 2; pass++) {
    const gap = data.map((v) => Number.isNaN(v));
    for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) {
      const k = j * W + i;
      if (!gap[k] && (gap[k - 1] || gap[k + 1] || gap[k - W] || gap[k + W] || gap[k - W - 1] || gap[k - W + 1] || gap[k + W - 1] || gap[k + W + 1])) data[k] = NaN;
    }
  }
  return (maa = { ...b, W, H, data });
}
function maaAt(m, lon, lat) {
  const [x, y] = toLest(lon, lat), fx = (x - m.x0) / CELL - 0.5, fy = (m.y1 - y) / CELL - 0.5;
  const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j;
  if (i < 0 || j < 0 || i >= m.W - 1 || j >= m.H - 1) return NaN;
  const at = (a, c) => m.data[c * m.W + a];
  return at(i, j) * (1 - u) * (1 - v) + at(i + 1, j) * u * (1 - v) + at(i, j + 1) * (1 - u) * v + at(i + 1, j + 1) * u * v;   // NaN if any corner has none
}

// GEDTM30: the frame's window of the global COG by HTTP range requests, cached
// as downloads/topo-gedtm30.{json,bin} (the same grid format).
async function fetchGedtm() {
  if (existsSync(here('downloads/topo-gedtm30.bin')) && !process.env.REFETCH) return;
  const tiff = await fromUrl(DTM_URL, { headers: { 'User-Agent': UA }, allowFullFile: false, blockSize: 1 << 16 });
  const img = await tiff.getImage(0);
  const [x0, , , y1] = img.getBoundingBox(), [rx, ry] = img.getResolution();   // ry < 0
  const px0 = Math.floor((FRAME.w - x0) / rx) - 2, px1 = Math.ceil((FRAME.e - x0) / rx) + 2;
  const py0 = Math.floor((y1 - FRAME.n) / -ry) - 2, py1 = Math.ceil((y1 - FRAME.s) / -ry) + 2;
  const nx = px1 - px0, ny = py1 - py0, out = new Float32Array(nx * ny);
  console.error(`GEDTM30: reading ${nx} x ${ny} cells of ${(rx * 3600).toFixed(3)}"`);
  for (let r = py0; r < py1; r += 128) {
    const r1 = Math.min(py1, r + 128);
    for (let tries = 1; ; tries++) {
      try { const [strip] = await img.readRasters({ window: [px0, r, px1, r1] }); out.set(strip, (r - py0) * nx); break; }
      catch (err) { if (tries >= 5) throw err; console.error(`GEDTM30: rows ${r}-${r1} failed (${err.cause?.code ?? err.message}), retry ${tries}`); await new Promise((ok) => setTimeout(ok, 5000 * tries)); }
    }
  }
  for (let k = 0; k < out.length; k++) if (!(out[k] > -100 && out[k] < 1e4)) out[k] = NaN;
  const r8 = (v) => +v.toFixed(8);
  writeFileSync(here('downloads/topo-gedtm30.bin'), Buffer.from(out.buffer));
  writeFileSync(here('downloads/topo-gedtm30.json'), JSON.stringify({ w: r8(x0 + px0 * rx), e: r8(x0 + px1 * rx), n: r8(y1 + py0 * ry), s: r8(y1 + py1 * ry), nx, ny, source: DTM_URL }));
}
const grids = {};
function grid(name) {
  if (grids[name]) return grids[name];
  const meta = JSON.parse(readFileSync(here(`downloads/${name}.json`), 'utf8')), buf = readFileSync(here(`downloads/${name}.bin`));
  return (grids[name] = { ...meta, data: new Float32Array(buf.buffer, buf.byteOffset, buf.length / 4) });
}
function gridAt(g, lon, lat, nearest = false) {
  const x = ((lon - g.w) / (g.e - g.w)) * g.nx - 0.5, y = ((g.n - lat) / (g.n - g.s)) * g.ny - 0.5;
  if (x < -0.5 || y < -0.5 || x > g.nx - 0.5 || y > g.ny - 0.5) return NaN;
  if (nearest) return g.data[Math.min(g.ny - 1, Math.round(y)) * g.nx + Math.min(g.nx - 1, Math.round(x))];
  const i = Math.max(0, Math.min(g.nx - 2, Math.floor(x))), j = Math.max(0, Math.min(g.ny - 2, Math.floor(y))), u = x - i, v = y - j, at = (a, b) => g.data[b * g.nx + a];
  return at(i, j) * (1 - u) * (1 - v) + at(i + 1, j) * u * (1 - v) + at(i, j + 1) * (1 - u) * v + at(i + 1, j + 1) * u * v;
}

let glo;
async function gloTile() {
  if (glo) return glo;
  const name = 'Copernicus_DSM_COG_10_N59_00_E028_00_DEM', file = `${cache}${name}.tif`;
  if (!existsSync(file)) {
    mkdirSync(cache, { recursive: true });
    const url = `https://copernicus-dem-30m.s3.amazonaws.com/${name}/${name}.tif`;
    console.error(`downloading ${url}`);
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  const img = await (await fromFile(file)).getImage();
  const [w0, , , n0] = img.getBoundingBox(), [rx, ry] = img.getResolution();
  return (glo = { w0, n0, rx, ry, W: img.getWidth(), data: await img.readRasters({ interleave: true }) });
}

export async function height(lon, lat, model = 'dtm') {
  if (model === 'glo') { const t = await gloTile(), i = Math.floor((lon - t.w0) / t.rx), j = Math.floor((lat - t.n0) / t.ry); return t.data[j * t.W + i]; }
  if (model === 'maa') return maaAt(await maaMosaic(), lon, lat);
  const v = gridAt(grid(model === 'gedtm' ? 'topo-gedtm30' : 'topo-dtm'), lon, lat, model === 'dtm');
  if (!Number.isFinite(v) && model === 'dtm') throw new Error(`${lon},${lat} is outside the grid`);
  return v;
}

async function fetchDtm() {
  await fetchMaa();
  await fetchGedtm();
  const m = await maaMosaic(), g = grid('topo-gedtm30');
  const nx = Math.round((FRAME.e - FRAME.w) * 3600 * CX), ny = Math.round((FRAME.n - FRAME.s) * 3600 * CY);
  const out = new Float32Array(nx * ny), fromMaa = new Uint8Array(nx * ny), diffs = [];
  for (let j = 0; j < ny; j++) {
    const lat = FRAME.n - (j + 0.5) / (3600 * CY);
    for (let i = 0; i < nx; i++) {
      const lon = FRAME.w + (i + 0.5) / (3600 * CX), v = maaAt(m, lon, lat);
      if (Number.isFinite(v)) { out[j * nx + i] = v; fromMaa[j * nx + i] = 1; if (i % 6 === 0 && j % 6 === 0) diffs.push(v - gridAt(g, lon, lat)); }
      else out[j * nx + i] = NaN;
    }
  }
  diffs.sort((a, b) => a - b);
  const offset = diffs[diffs.length >> 1], q = (p) => +diffs[Math.floor(p * diffs.length)].toFixed(2);
  let filled = 0, bad = 0;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i;
    if (fromMaa[k]) continue;
    const v = gridAt(g, FRAME.w + (i + 0.5) / (3600 * CX), FRAME.n - (j + 0.5) / (3600 * CY));
    if (Number.isFinite(v)) { out[k] = v + offset; filled++; } else bad++;
  }
  // The seam: GEDTM30 differs from the lidar by up to 3 m from place to place,
  // which would leave a step along the edge of the lidar blocks. The local
  // difference (lidar - GEDTM30 - offset, averaged over about 150 m of lidar
  // cells) is carried across the seam and fades out over about 500 m.
  const corr = new Float32Array(nx * ny), known = new Uint8Array(fromMaa), R = 15;
  const S = new Float64Array((nx + 1) * (ny + 1)), C = new Float64Array((nx + 1) * (ny + 1));
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, d = fromMaa[k] ? out[k] - offset - gridAt(g, FRAME.w + (i + 0.5) / (3600 * CX), FRAME.n - (j + 0.5) / (3600 * CY)) : 0;
    const ok = fromMaa[k] && Number.isFinite(d) ? 1 : 0, s = (j + 1) * (nx + 1) + i + 1;
    S[s] = (ok ? d : 0) + S[s - 1] + S[s - nx - 1] - S[s - nx - 2]; C[s] = ok + C[s - 1] + C[s - nx - 1] - C[s - nx - 2];
  }
  const box = (A, i, j) => { const i0 = Math.max(0, i - R), i1 = Math.min(nx, i + R + 1), j0 = Math.max(0, j - R), j1 = Math.min(ny, j + R + 1); return A[j1 * (nx + 1) + i1] - A[j0 * (nx + 1) + i1] - A[j1 * (nx + 1) + i0] + A[j0 * (nx + 1) + i0]; };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (fromMaa[j * nx + i]) { const c = box(C, i, j); corr[j * nx + i] = c ? box(S, i, j) / c : 0; }
  for (let pass = 0; pass < 100; pass++) {   // 100 cells of about 5 m
    const next = [];
    for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const k = j * nx + i;
      if (known[k]) continue;
      let s = 0, n = 0;
      for (const q of [k - 1, k + 1, k - nx, k + nx]) if (known[q]) { s += corr[q]; n++; }
      if (n) next.push(k, (s / n) * 0.985);
    }
    if (!next.length) break;
    for (let t = 0; t < next.length; t += 2) { corr[next[t]] = next[t + 1]; known[next[t]] = 1; }
  }
  for (let k = 0; k < nx * ny; k++) if (!fromMaa[k] && known[k]) out[k] += corr[k];
  const meta = { w: FRAME.w, e: FRAME.e, n: FRAME.n, s: FRAME.s, nx, ny, cell_arcsec: [1 / CX, 1 / CY].map((v) => +v.toFixed(4)), cell_m: [+(kx / 3600 / CX).toFixed(2), +(ky / 3600 / CY).toFixed(2)],
    cells_lidar: nx * ny - filled - bad, cells_gedtm30: filled, nodata_cells: bad,
    gedtm30_offset_m: +offset.toFixed(2), lidar_minus_gedtm30_m: { p10: q(0.1), p50: q(0.5), p90: q(0.9), n: diffs.length },
    source: `Estonian lidar DTM-1 (${WCS}), averaged to 5 m, west bank and river to the border; GEDTM30 v1.2 (${DTM_URL}) + offset elsewhere`,
    licence: 'Maa- ja Ruumiamet (Estonian Land and Spatial Development Board) open data, attribution required; GEDTM30: CC BY 4.0, Ho, Hengl et al. (2025), PeerJ 13:e19673, doi:10.5281/zenodo.15689805' };
  writeFileSync(here('downloads/topo-dtm.bin'), Buffer.from(out.buffer));
  writeFileSync(here('downloads/topo-dtm.json'), JSON.stringify(meta));
  console.log('downloads/topo-dtm.bin', JSON.stringify(meta));
}

const ll = (s) => s.split(',').map(Number);
async function main() {
  const args = process.argv.slice(2), model = args.includes('--glo') ? 'glo' : args.includes('--gedtm') ? 'gedtm' : 'dtm';
  const [cmd, ...rest] = args.filter((a) => !a.startsWith('--'));
  const r1 = (v) => Math.round(v * 10) / 10;
  if (cmd === 'fetch-dtm') return fetchDtm();
  if (cmd === 'at') for (const p of rest) { const [lo, la] = ll(p); console.log(p, r1(await height(lo, la, model))); }
  else if (cmd === 'compare') for (const p of rest) {
    const [lo, la] = ll(p), [d, e, g, c] = [await height(lo, la), await height(lo, la, 'maa'), await height(lo, la, 'gedtm'), await height(lo, la, 'glo')];
    console.log(p, 'grid', r1(d), 'lidar', r1(e), 'GEDTM30', r1(g), 'GLO-30', r1(c), 'GLO-lidar', r1(c - e));
  } else if (cmd === 'top' || cmd === 'low') {
    const [lo, la] = ll(rest[0]), R = Number(rest[1]), st = 5;
    let best = null;
    for (let dy = -R; dy <= R; dy += st) for (let dx = -R; dx <= R; dx += st) {
      if (dx * dx + dy * dy > R * R) continue;
      const p = [lo + dx / kx, la + dy / ky], z = await height(p[0], p[1], model);
      if (!Number.isFinite(z)) continue;
      if (!best || (cmd === 'top' ? z > best.z : z < best.z)) best = { z, p };
    }
    console.log(rest[2] ?? '', cmd, best.p.map((v) => v.toFixed(5)).join(','), r1(best.z));
  } else if (cmd === 'line') {
    const [a, b] = [ll(rest[0]), ll(rest[1])], st = Number(rest[2] ?? 100);
    const L = Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky), n = Math.max(1, Math.round(L / st));
    for (let k = 0; k <= n; k++) { const t = k / n, p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; console.log(Math.round(t * L), p.map((v) => v.toFixed(5)).join(','), r1(await height(p[0], p[1], model))); }
  } else console.error('usage: see the header of research/dem.mjs');
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
