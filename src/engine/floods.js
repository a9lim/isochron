// Floods (docs/MODEL.md): a river's stage, its water surface carried up its tributaries, and the ground
// under it, month by month: the floodplains, a lake a river backs into (a Tonle Sap), and what they evaporate.
//
//   stage      (hydraulic geometry, standard: Leopold and Maddock 1953, depth ∝ Q^F at a station, F ~0.4
//              from memory) a river fills its channel at bankfull, K_BF × its year's mean discharge
//              (synthesis: bankfull is the ~1.5-year flood, standard, and a month's mean the scale of a
//              year's flood), and above it spreads over its floodplain H_STAGE (Q^F − Q_bf^F) deep
//              (H_STAGE synthesis: ~7 m for a Mekong's 2.5-fold month, ~5 m for the Nile's pre-dam flood,
//              their seasons' rise above the mean stage ~6–8 m, from memory).
//   surface    from the mouths up the rivers' drainage (src/engine/lakes.js, `drainage`: receivers first),
//              w = max(the cell's own ground + stage, its receiver's w, its lake's level): water stands
//              no lower than the river it drains to (backwater), so a lake whose outlet the main river
//              tops in its flood fills from it and drains back as it falls (the Tonle Sap's reversal),
//              and low ground along a big river floods with its stage. The sea backs nothing up.
//   flooded    each cell's ground spans [z, z + ramp] (the lakes' hypsometry: z its lowest, where water
//              runs), so the share under w is (w − z)/ramp; the flood is what of it the lake's own year
//              (`wetY`) doesn't already hold. None on ice.
//   water      the flooded share evaporates as open water: past what the land would have (its potential
//              evaporation less the rain the land kept, P − runoff), taken from the river whose stage the
//              surface came from (the backwater's main river), at most that month's flow there: a river
//              that floods a flat basin carries less out of it (the Sudd's, the Inner Niger's, the
//              Okavango's ending in it).
//   months     twelve, a climatology from the climate's months, solved with the rivers (Planet.rivers).
//
// Lengths in km (the lakes' heights), areas km², discharge m³/s, the months' water mm.

import { monthIndex } from './year.js';
import { drainage, distributaries } from './lakes.js';
import { accumulatePass, drawnPass } from './landscape.js';

export const FLOODS = {
  F: 0.4,             // the stage's exponent in discharge (at-a-station depth, from memory)
  H_STAGE: 3.5e-4,    // km per (m³/s)^F: the stage above bankfull
  K_BF: 1.25,         // bankfull's discharge over the year's mean
};

const SEC_MONTH = 3.156e7 / 12;

export class Floods {
  constructor(grid) {
    const n = this.n = grid.n;
    this.grid = grid;
    this.shareM = new Float32Array(12 * n);   // the flooded share past the lake's own, by month
    this.shareY = new Float32Array(n);        // … its year's mean (the climate's open water)
    this.shareMax = new Float32Array(n);      // … its year's most (the floodplain the people work and fish)
    this.lossM = new Float32Array(12 * n);    // m³/s: the floods' evaporation, at the river it's taken from, by month
    this.lossQ = new Float32Array(n);         // … the year's mean
    this.w = new Float64Array(n); this.src = new Int32Array(n); this.Qy = new Float64Array(n);
    this.stats = { area: new Float64Array(12), loss: 0 };
  }

  /**
   * The months' floods: `rt` the rivers' drainage (src/engine/lakes.js), `Q12` their discharge by month
   * (m³/s, twelve a cell), `lakes` the lakes (their ground z, ramp and levels), `sea` the ocean's mask,
   * `c` the climate (its months' rain P12, potential evaporation PET12, mm, and runoff runoffM, m), `iceH`
   * the ice (m).
   */
  solve(rt, Q12, lakes, sea, c, iceH = null) {
    const n = this.n, { order, count, rcv } = rt, z = lakes.z, ramp = lakes.ramp, A = lakes.areaKm, lw = lakes.wetY;
    const { F, H_STAGE, K_BF } = FLOODS, w = this.w, src = this.src, Qy = this.Qy;
    const shareM = this.shareM, lossM = this.lossM, P12 = c.P12, E12 = c.PET12, R12 = c.runoffM;
    shareM.fill(0); lossM.fill(0); this.stats.area.fill(0);
    for (let i = 0; i < n; i++) { let s = 0; for (let m = 0; m < 12; m++) s += Q12[12 * i + m]; Qy[i] = s / 12; }
    for (let m = 0; m < 12; m++) {
      for (let k = 0; k < count; k++) {
        const i = order[k];
        if (sea[i]) { w[i] = -Infinity; src[i] = -1; continue; }
        const q = Q12[12 * i + m], qb = K_BF * Qy[i], s = q > qb ? H_STAGE * (q ** F - qb ** F) : 0;
        let wi = z[i] + s, si = s > 0 ? i : -1;
        const r = rcv[i];
        if (r >= 0 && w[r] > wi) { wi = w[r]; si = src[r]; }
        const L = lakes.lakeId[i];
        if (L >= 0 && lakes.level[L] > wi) { wi = lakes.level[L]; si = -1; }
        w[i] = wi; src[i] = si;
        if (si < 0 || (iceH && iceH[i] > 1)) continue;
        const x = wi - z[i], R = ramp[i], f = x <= 0 ? 0 : x >= R ? 1 : x / R, e = f - lw[i];
        if (!(e > 0)) continue;
        shareM[12 * i + m] = e;
        this.stats.area[m] += e * A[i];
        // Its evaporation past the land's (mm), on its area (km²): km³ → m³/s over the month, at its river.
        const o = 12 * i + m, ev = Math.max(0, E12[o] - (P12[o] - 1000 * R12[o]));
        lossM[12 * si + m] += e * A[i] * ev * 1e-6 * 1e9 / SEC_MONTH;
      }
    }
    let tot = 0;
    for (let i = 0; i < n; i++) {
      let y = 0, mx = 0, l = 0;
      for (let m = 0; m < 12; m++) {
        const o = 12 * i + m, e = shareM[o];
        y += e; if (e > mx) mx = e;
        if (lossM[o] > Q12[o]) lossM[o] = Q12[o];   // no more than the month's flow there
        l += lossM[o];
      }
      this.shareY[i] = y / 12; this.shareMax[i] = mx; this.lossQ[i] = l / 12; tot += l / 12;
    }
    this.stats.loss = tot * 3.156e7 * 1e-9;   // km³ a year
    this.version = (this.version || 0) + 1;
    return this;
  }

  /** The flooded share in the month of the year's fraction t (from the March equinox: year.js, `monthIndex`), or its year's mean where t is null. */
  month(t, out = new Float32Array(this.n)) {
    if (t == null) { out.set(this.shareY); return out; }
    const m = monthIndex(((t % 1) + 1) % 1);
    for (let i = 0; i < this.n; i++) out[i] = this.shareM[12 * i + m];
    return out;
  }
}

/**
 * The rivers as Planet.rivers solves them, for anything that runs the climate without a Planet (the tools'
 * harnesses): the lakes' drainage with its distributaries, the months' flow, the floods, and the year's own flow
 * less what they evaporate (`Qn`, m³/s). `R` keeps the arrays between calls.
 */
export function solveRivers(grid, land, lakes, climate, sea, seaLevel, floods, iceR = null, iceH = null, R = {}) {
  const n = grid.n, A = land.areaKm, base = land.base, run = climate.runoff, toM3s = 1e6 / 3.156e7;   // km² · m a year → m³/s
  const w = R.w || (R.w = new Float64Array(n)), q = R.q || (R.q = new Float64Array(n)), Qn = R.Qn || (R.Qn = new Float32Array(n));
  R.rt = drainage(grid, land, lakes, iceR);
  for (let i = 0; i < n; i++) w[i] = base[i] ? 0 : A[i] * run[i];
  // The deltas' and fans' distributaries, from the year's flow down the main courses.
  accumulatePass(R.rt, w, q);
  for (let i = 0; i < n; i++) q[i] *= toM3s;
  distributaries(grid, lakes, R.rt, q, sea, seaLevel);
  // The floods from the months' flow, and the rivers' own flow less what they evaporate.
  if (lakes.built && climate.runoffM) {
    R.Q12 = land.monthly(climate.runoffM, R.rt);
    const lq = floods.solve(R.rt, R.Q12, lakes, sea, climate, iceH).lossQ;
    for (let i = 0; i < n; i++) if (lq[i] > 0) w[i] -= lq[i] / toM3s;
    drawnPass(R.rt, w, q);
  } else accumulatePass(R.rt, w, q);
  for (let i = 0; i < n; i++) Qn[i] = base[i] ? 0 : q[i] * toM3s;
  return R;
}
