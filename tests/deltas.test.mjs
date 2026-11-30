// Distributaries (src/engine/lakes.js, `distributaries`): a big river on its coastal plain splits toward a second
// course of its own to the sea, the drainage stays ordered (no cell before one it drains to), and the water is kept.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildGrid } from '../src/grid/icosphere.js';
import { distributaries, DELTAS } from '../src/engine/lakes.js';
import { accumulatePass } from '../src/engine/landscape.js';

test('a big river splits on its coastal plain, the drainage stays ordered, and the water is kept', () => {
  const g = buildGrid(4), n = g.n, lat = i => Math.asin(g.pos[3 * i + 2]);
  // The sea south of the equator; a plain rising a metre a degree to the north, on which each cell drains to its lowest neighbour.
  const sea = Uint8Array.from({ length: n }, (_, i) => (lat(i) < 0 ? 1 : 0));
  const z = Float64Array.from({ length: n }, (_, i) => (sea[i] ? -0.1 : 0.001 * lat(i) * 180 / Math.PI));
  const rcv = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    if (sea[i]) continue;
    let best = -1, bz = z[i];
    for (let t = g.nbrOff[i]; t < g.nbrOff[i + 1]; t++) { const j = g.nbr[t]; if (z[j] < bz) { bz = z[j]; best = j; } }
    rcv[i] = best;
  }
  // Receivers first, as the rivers' drainage orders them.
  const order = Int32Array.from({ length: n }, (_, i) => i).sort((a, b) => z[a] - z[b]);
  const rt = { rcv, order, count: n, pass: new Float32Array(n).fill(1), ice: null, rcv2: null, split: null };
  const lakes = { z, regOf: new Int32Array(n).fill(-1), lakeId: new Int32Array(n).fill(-1), level: new Float64Array(0) };
  // A big river: every cell's runoff small, one column's large, all of it reaching the coast.
  const w = new Float64Array(n);
  for (let i = 0; i < n; i++) if (!sea[i]) w[i] = Math.abs(Math.atan2(g.pos[3 * i + 1], g.pos[3 * i])) < 0.05 ? 5 * DELTAS.Q : 1;
  const Q = accumulatePass(rt, w, new Float64Array(n));
  distributaries(g, lakes, rt, Q, sea, 0);
  assert.ok(rt.splits > 0, 'the big river splits');
  assert.equal(rt.count, n, 'every cell ordered (no loop)');
  for (let i = 0; i < n; i++) {
    if (rt.rcv2[i] < 0) continue;
    assert.ok(Q[i] >= DELTAS.Q && z[i] <= DELTAS.Z && rt.split[i] > 0 && rt.split[i] <= 0.5, `a split at ${i}: Q ${Q[i]}, ground ${z[i]} km, share ${rt.split[i]}`);
    assert.notEqual(rt.rcv2[i], rt.rcv[i]);
  }
  // Each cell after every cell it drains to.
  const at = new Int32Array(n);
  for (let k = 0; k < n; k++) at[rt.order[k]] = k;
  for (let i = 0; i < n; i++) for (const r of [rt.rcv[i], rt.rcv2[i]]) if (r >= 0) assert.ok(at[r] < at[i], `cell ${i} before its receiver ${r}`);
  // The water is kept: what reaches the sea is all the runoff, and the split river's two courses carry it between them.
  const q = accumulatePass(rt, w, new Float64Array(n));
  let mouths = 0, rain = 0;
  for (let i = 0; i < n; i++) { if (sea[i]) mouths += q[i]; else rain += w[i]; }
  assert.ok(Math.abs(mouths - rain) < 1e-9 * rain, `to the sea ${mouths} against ${rain}`);
  const s = rt.rcv2.findIndex(r => r >= 0);
  assert.ok(Math.abs(q[s] * rt.split[s] - (q[rt.rcv2[s]] - (w[rt.rcv2[s]] + inflowBut(rt, q, rt.rcv2[s], s)))) < 1e-9 * q[s], 'the distributary takes its share');
});

/** What reaches cell r from its donors other than s. */
function inflowBut(rt, q, r, s) {
  let v = 0;
  for (let i = 0; i < rt.rcv.length; i++) {
    if (i === s) continue;
    if (rt.rcv[i] === r) v += q[i] * (rt.rcv2[i] >= 0 ? 1 - rt.split[i] : 1);
    if (rt.rcv2[i] === r) v += q[i] * rt.split[i];
  }
  return v;
}
