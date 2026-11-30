// Floods (src/engine/floods.js): a side basin fills from the main river's flood and drains as it falls (backwater),
// and what the floods evaporate is taken from the main river, at most its month's flow.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Floods, FLOODS } from '../src/engine/floods.js';

// A line of cells draining to the sea (0 the sea, 1 and 2 the main river, 3 a low side basin draining into 1).
function world(Qmain) {
  const n = 4, grid = { n };
  const rt = { order: Int32Array.from([0, 1, 2, 3]), count: 4, rcv: Int32Array.from([-1, 0, 1, 1]) };
  const lakes = {
    z: Float64Array.from([0, 0.010, 0.020, 0.012]),   // km: the side basin's ground 2 m above the river's
    ramp: Float64Array.from([0.005, 0.005, 0.005, 0.005]), areaKm: Float64Array.from([1e4, 1e4, 1e4, 1e4]),
    wetY: new Float32Array(n), lakeId: Int32Array.from([-1, -1, -1, -1]), level: new Float64Array(0),
  };
  const Q12 = new Float32Array(12 * n);
  for (let m = 0; m < 12; m++) { Q12[12 * 1 + m] = Qmain[m]; Q12[12 * 2 + m] = 0.9 * Qmain[m]; Q12[12 * 3 + m] = 1; }
  const c = { P12: new Float32Array(12 * n).fill(10), PET12: new Float32Array(12 * n).fill(150), runoffM: new Float32Array(12 * n) };
  return { grid, rt, lakes, Q12, c, sea: Uint8Array.from([1, 0, 0, 0]) };
}

test('a side basin fills from the main river\'s flood and drains as it falls; its evaporation is the main river\'s, at most its flow', () => {
  // The main river: 1,000 m³/s most of the year, a 5,000 flood in months 6–8.
  const Qmain = Array.from({ length: 12 }, (_, m) => (m >= 6 && m <= 8 ? 5000 : 1000));
  const W = world(Qmain), F = new Floods(W.grid).solve(W.rt, W.Q12, W.lakes, W.sea, W.c);
  const Qy = Qmain.reduce((a, b) => a + b) / 12, qb = FLOODS.K_BF * Qy;
  const stage = FLOODS.H_STAGE * (5000 ** FLOODS.F - qb ** FLOODS.F);
  assert.ok(stage > 0.002 && stage < 0.005, `the flood's stage ${(stage * 1000).toFixed(1)} m (the test wants it past the basin's 2 m)`);
  // In the flood the basin's water stands at the main river's (backwater), its own trickle no stage at all.
  const want = Math.min(1, (0.010 + stage - 0.012) / 0.005);
  for (let m = 6; m <= 8; m++) assert.ok(Math.abs(F.shareM[12 * 3 + m] - want) < 1e-6, `month ${m}: the basin ${F.shareM[12 * 3 + m]} flooded against ${want}`);
  for (const m of [0, 3, 10]) assert.equal(F.shareM[12 * 3 + m], 0, `month ${m}: the basin dry`);
  assert.equal(F.shareMax[3], F.shareM[12 * 3 + 7]);
  // Its evaporation (past the land's: PET − (P − runoff), mm, over the flooded area) is taken from the main river where
  // the flood's surface comes from (cell 1), none from the basin's own stream.
  const ev = (150 - 10) * 1e-6 * 1e9 / (3.156e7 / 12);   // m³/s from a km² flooded
  const own = m => (F.shareM[12 * 1 + m] + F.shareM[12 * 3 + m]) * 1e4 * ev;
  for (let m = 6; m <= 8; m++) assert.ok(Math.abs(F.lossM[12 * 1 + m] - own(m)) < 1e-6 * own(m), `month ${m}: the main river's loss ${F.lossM[12 * 1 + m]} against ${own(m)}`);
  assert.equal(F.lossM[12 * 3 + 7], 0);
  // A dry year's flood on a thin river: the floods take no more than the month's flow.
  const thin = world(Qmain.map(q => q / 1000));
  thin.lakes.z[3] = 0.0100005; thin.lakes.ramp.fill(1e-6);
  const G = new Floods(thin.grid).solve(thin.rt, thin.Q12, thin.lakes, thin.sea, thin.c);
  for (let m = 0; m < 12; m++) assert.ok(G.lossM[12 * 1 + m] <= thin.Q12[12 * 1 + m] + 1e-9, `month ${m}: no more than the river carries`);
  assert.ok(G.lossM[12 * 1 + 7] > 0);
});
