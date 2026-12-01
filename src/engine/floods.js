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
// Fast accurate LUT for x^F on [1, 17] (spacing 1/128: max linear interp error < 2e-7 for F = 0.4).
let POW_F = NaN, POW_TAB = null;
const POW_SPAN = 16, POW_INV = 128, POW_N = POW_SPAN * POW_INV + 1;
function getPowTab(F) {
  if (POW_F === F && POW_TAB) return POW_TAB;
  POW_F = F;
  POW_TAB = Float64Array.from({ length: POW_N }, (_, k) => Math.pow(1 + k / POW_INV, F));
  return POW_TAB;
}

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
    this.landOrder = new Int32Array(n);
    this.posInLo = new Int32Array(n).fill(-1);
    this.dirtyShare = new Int32Array(n); this.nDirtyShare = 0; this.shareMark = new Uint8Array(n);
    this.dirtyLoss = new Int32Array(n); this.nDirtyLoss = 0; this.lossMark = new Uint8Array(n);
    this.stats = { area: new Float64Array(12), loss: 0 };
  }

  /**
   * The months' floods: `rt` the rivers' drainage (src/engine/lakes.js), `Q12` their discharge by month
   * (m³/s, twelve a cell), `lakes` the lakes (their ground z, ramp and levels), `sea` the ocean's mask,
   * `c` the climate (its months' rain P12, potential evaporation PET12, mm, and runoff runoffM, m), `iceH`
   * the ice (m).
   */
  solve(rt, Q12, lakes, sea, c, iceH = null) {
    const n = this.n, { order, count, rcv } = rt, activeFrom = rt.activeFrom || 0;
    const z = lakes.z, ramp = lakes.ramp, A = lakes.areaKm, lw = lakes.wetY, lakeId = lakes.lakeId, level = lakes.level;
    const { F, H_STAGE, K_BF } = FLOODS, Qy = this.Qy;
    const shareM = this.shareM, lossM = this.lossM, P12 = c.P12, E12 = c.PET12, R12 = c.runoffM;
    const dShare = this.dirtyShare, sMark = this.shareMark, dLoss = this.dirtyLoss, lMark = this.lossMark;
    // Clear only cells that were flooded or lost water on the previous call.
    for (let k = 0; k < this.nDirtyShare; k++) {
      const i = dShare[k], o = 12 * i;
      shareM[o] = shareM[o+1] = shareM[o+2] = shareM[o+3] = shareM[o+4] = shareM[o+5] =
        shareM[o+6] = shareM[o+7] = shareM[o+8] = shareM[o+9] = shareM[o+10] = shareM[o+11] = 0;
      this.shareY[i] = 0; this.shareMax[i] = 0; sMark[i] = 0;
    }
    for (let k = 0; k < this.nDirtyLoss; k++) {
      const i = dLoss[k], o = 12 * i;
      lossM[o] = lossM[o+1] = lossM[o+2] = lossM[o+3] = lossM[o+4] = lossM[o+5] =
        lossM[o+6] = lossM[o+7] = lossM[o+8] = lossM[o+9] = lossM[o+10] = lossM[o+11] = 0;
      this.lossQ[i] = 0; lMark[i] = 0;
    }
    this.nDirtyShare = 0; this.nDirtyLoss = 0;
    const areaStats = this.stats.area;
    areaStats.fill(0);
    // Compact non-sea active cells and map global cell -> compact index k in [0, nL).
    const lo = this.landOrder, pos = this.posInLo;
    let nL = 0;
    for (let k = activeFrom; k < count; k++) {
      const i = order[k];
      if (!sea[i]) { pos[i] = nL; lo[nL++] = i; }
    }
    let wk = this._wk, sk = this._sk, lsK = this._lsK;
    if (!wk || wk.length < 12 * nL) {
      const sz12 = 12 * Math.max(nL, 1);
      wk = this._wk = new Float64Array(sz12);
      sk = this._sk = new Int32Array(sz12);
      lsK = this._lsK = new Float32Array(sz12);
    }
    // Single fused topological pass over all 12 months per cell: contiguous Q12/shareM/E12/P12/R12 access,
    // zero intermediate stage/share/source arrays, and compact cell-major backwater (wk[12*k + m], sk[12*k + m]).
    const ptab = getPowTab(F), evScale = 1e3 / SEC_MONTH;
    let nDS = 0, nDL = 0;
    for (let k = 0; k < nL; k++) {
      const i = lo[k], o = 12 * i, k12 = 12 * k;
      const zi = z[i], Ri = ramp[i], invR = Ri > 0 ? 1 / Ri : 0, lwi = lw[i], Ai = A[i];
      const r = rcv[i], r12 = r >= 0 && !sea[r] ? 12 * pos[r] : -1;
      const L = lakeId[i], lk = L >= 0 ? level[L] : -Infinity;
      const iced = iceH && iceH[i] > 1;
      let s = 0, mxQ = 0;
      for (let m = 0; m < 12; m++) { const v = Q12[o + m]; s += v; if (v > mxQ) mxQ = v; }
      const qy = s * (1 / 12), qb = K_BF * qy;
      Qy[i] = qy;
      const over = mxQ > qb;
      const hq = over ? H_STAGE * Math.pow(qb, F) : 0, invQb = over ? 1 / qb : 0;
      let y = 0, mxS = 0;
      for (let m = 0; m < 12; m++) {
        lsK[k12 + m] = 0;
        let st = 0;
        if (over) {
          const q = Q12[o + m];
          if (q > qb) {
            const x = q * invQb - 1;
            let pf;
            if (x < POW_SPAN) {
              const u = x * POW_INV, j = u | 0;
              pf = ptab[j] + (ptab[j + 1] - ptab[j]) * (u - j);
            } else pf = Math.pow(q * invQb, F);
            st = hq * (pf - 1);
          }
        }
        let wi = zi + st, si = st > 0 ? k : -1;
        if (r12 >= 0) {
          const wr = wk[r12 + m];
          if (wr > wi) { wi = wr; si = sk[r12 + m]; }
        }
        if (lk > wi) { wi = lk; si = -1; }
        wk[k12 + m] = wi; sk[k12 + m] = si;
        if (si < 0 || iced) continue;
        const x = wi - zi, f = x <= 0 ? 0 : x >= Ri ? 1 : x * invR, e = f - lwi;
        if (!(e > 0)) continue;
        shareM[o + m] = e;
        y += e; if (e > mxS) mxS = e;
        const eA = e * Ai;
        areaStats[m] += eA;
        const om = o + m, ev = E12[om] - (P12[om] - 1000 * R12[om]);
        if (ev > 0) {
          lsK[12 * si + m] += eA * ev * evScale;
          const sCell = lo[si];
          if (!lMark[sCell]) { lMark[sCell] = 1; dLoss[nDL++] = sCell; }
        }
      }
      if (mxS > 0) {
        sMark[i] = 1; dShare[nDS++] = i;
        this.shareY[i] = y * (1 / 12); this.shareMax[i] = mxS;
      }
    }
    this.nDirtyShare = nDS; this.nDirtyLoss = nDL;
    let tot = 0;
    for (let t = 0; t < nDL; t++) {
      const i = dLoss[t], k = pos[i], o = 12 * i, k12 = 12 * k;
      let l = 0;
      for (let m = 0; m < 12; m++) {
        let lm = lsK[k12 + m];
        const qm = Q12[o + m];
        if (lm > qm) lm = qm;
        lossM[o + m] = lm;
        l += lm;
      }
      const lq = l * (1 / 12);
      this.lossQ[i] = lq; tot += lq;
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
  R.rt = drainage(grid, land, lakes, iceR, R.rt);
  for (let i = 0; i < n; i++) w[i] = base[i] ? 0 : A[i] * run[i];
  // The deltas' and fans' distributaries, from the year's flow down the main courses.
  accumulatePass(R.rt, w, q);
  for (let i = 0; i < n; i++) q[i] *= toM3s;
  distributaries(grid, lakes, R.rt, q, sea);
  // The floods from the months' flow, and the rivers' own flow less what they evaporate.
  if (lakes.built && climate.runoffM) {
    R.Q12 = land.monthly(climate.runoffM, R.rt, null, null, R.Q12);
    const lq = floods.solve(R.rt, R.Q12, lakes, sea, climate, iceH).lossQ;
    const invToM3s = 1 / toM3s;
    for (let k = 0; k < floods.nDirtyLoss; k++) { const i = floods.dirtyLoss[k]; if (lq[i] > 0) w[i] -= lq[i] * invToM3s; }
    drawnPass(R.rt, w, q);
  } else accumulatePass(R.rt, w, q);
  for (let i = 0; i < n; i++) Qn[i] = base[i] ? 0 : q[i] * toM3s;
  return R;
}
