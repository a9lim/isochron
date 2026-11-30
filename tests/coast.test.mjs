// The coast across scales (src/grid/coast.js): a strait and an isthmus one fine cell wide, which a coarse
// grid's mean closes and opens, kept; a sea apart below the grid's scale kept apart.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildGrid } from '../src/grid/icosphere.js';
import { makeTransfer, restrict } from '../src/grid/transfer.js';
import { maskLabels, coarsen, keepCoast } from '../src/grid/coast.js';

const DEG = Math.PI / 180;
const latLon = (g, i) => [Math.asin(g.pos[3 * i + 2]) / DEG, Math.atan2(g.pos[3 * i + 1], g.pos[3 * i]) / DEG];

/** The shortest run of cells from `a` to `b` (breadth first), through cells `ok` allows. */
function run(g, a, b, ok) {
  const prev = new Int32Array(g.n).fill(-2), q = [a];
  prev[a] = -1;
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    if (u === b) break;
    for (let t = g.nbrOff[u]; t < g.nbrOff[u + 1]; t++) { const v = g.nbr[t]; if (prev[v] === -2 && ok(v)) { prev[v] = u; q.push(v); } }
  }
  const out = [];
  for (let x = b; x >= 0; x = prev[x]) out.push(x);
  return out;
}

function nearest(g, lat, lon) {
  let best = -1, bd = Infinity;
  for (let i = 0; i < g.n; i++) { const [a, o] = latLon(g, i), d = Math.hypot(a - lat, (o - lon) * Math.cos(lat * DEG)); if (d < bd) { bd = d; best = i; } }
  return best;
}

function components(g, ok) {
  const c = new Int32Array(g.n).fill(-1);
  let k = 0;
  for (let s = 0; s < g.n; s++) {
    if (!ok(s) || c[s] >= 0) continue;
    const st = [s]; c[s] = k;
    while (st.length) { const u = st.pop(); for (let t = g.nbrOff[u]; t < g.nbrOff[u + 1]; t++) { const v = g.nbr[t]; if (ok(v) && c[v] < 0) { c[v] = k; st.push(v); } } }
    k++;
  }
  return c;
}

test('a strait and an isthmus one fine cell wide stay open and joined on the coarse grid; a sea apart stays apart', () => {
  const F = buildGrid(4), C = buildGrid(3), T = makeTransfer(F, C);
  // The ocean south of the equator; land north, holding a bay (40–70°N, 30°W–30°E) and a closed sea (40–70°N, 120–180°E).
  const sea = new Uint8Array(F.n);
  for (let i = 0; i < F.n; i++) {
    const [a, o] = latLon(F, i);
    sea[i] = a < 0 || (a > 40 && a < 70 && Math.abs(o) < 30) || (a > 40 && a < 70 && o > 120) ? 1 : 0;
  }
  // The strait: a run one cell wide from the bay to the ocean through the land.
  const bay = nearest(F, 41, 0), ocean = nearest(F, -1, 0);
  for (const i of run(F, bay, ocean, () => true)) sea[i] = 1;
  // Two lands in the south, and an isthmus one cell wide between them.
  for (let i = 0; i < F.n; i++) { const [a, o] = latLon(F, i); if (a > -65 && a < -40 && ((o > 60 && o < 95) || (o > 145 && o < 180))) sea[i] = 0; }
  const east = nearest(F, -52, 94), west = nearest(F, -52, 146);
  for (const i of run(F, east, west, v => sea[v] === 1 || v === west)) sea[i] = 0;
  const land = Uint8Array.from(sea, s => 1 - s);
  // The coarse grid's mean (as the people's relief: positive on land), then kept.
  const elev = restrict(T, Float64Array.from(sea, s => (s ? -1 : 1)), new Float64Array(C.n));
  const before = Uint8Array.from(elev, e => (e > 0 ? 1 : 0));
  const Lc = coarsen(T, maskLabels(F, sea, land));
  const face = new Uint8Array(C.n);
  const turned = keepCoast(C, Lc, elev, face);
  const cBay = nearest(C, 55, 0), cOcean = nearest(C, -20, 0), cClosed = nearest(C, 55, 150), cEast = nearest(C, -52, 78), cWest = nearest(C, -52, 162);
  // By the mean, the strait is closed and the isthmus open.
  const s0 = components(C, i => !before[i]), l0 = components(C, i => before[i] === 1);
  assert.notEqual(s0[cBay], s0[cOcean], 'the mean closes the strait (the test is too easy otherwise)');
  assert.notEqual(l0[cEast], l0[cWest], 'the mean opens the isthmus (the test is too easy otherwise)');
  // Kept: the bay joins the ocean, the lands join, and the closed sea stays apart.
  const s1 = components(C, i => !face[i]), l1 = components(C, i => face[i] === 1);
  assert.equal(s1[cBay], s1[cOcean], 'the strait open');
  assert.equal(l1[cEast], l1[cWest], 'the isthmus joined');
  assert.notEqual(s1[cClosed], s1[cOcean], 'the closed sea apart');
  assert.ok(turned.sea.length > 0 && turned.land.length > 0 && turned.sea.length + turned.land.length < 12, `a few cells turned (${turned.sea.length} to sea, ${turned.land.length} to land)`);
});
