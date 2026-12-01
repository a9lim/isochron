// Fast lookup tables for hot per-cell and per-edge loops in the simulation engine.
// Linearly interpolated tables in L1 cache (< 16 KB each), relative error < 1e-5.

const EXP_N = 2048;
const EXP_MAX = 16;
const EXP_SCALE = EXP_N / EXP_MAX;
const EXP_TAB = new Float64Array(EXP_N + 2);
for (let i = 0; i <= EXP_N + 1; i++) EXP_TAB[i] = Math.exp(-i / EXP_SCALE);

/** Fast e^{-x} for x >= 0 (linear LUT on [0, 16], max rel error ~7e-6; exact fallback on (16, 30], 0 past 30). */
export function fastExpNeg(x) {
  if (x <= 0) return 1;
  if (x >= EXP_MAX) return x > 30 ? 0 : Math.exp(-x);
  const f = x * EXP_SCALE;
  const k = f | 0;
  return EXP_TAB[k] + (f - k) * (EXP_TAB[k + 1] - EXP_TAB[k]);
}

/** Fast logistic 1 / (1 + e^{-x}), symmetric, max error < 4e-6. */
export function fastSig(x) {
  if (x >= 0) {
    if (x >= EXP_MAX) return 1;
    const f = x * EXP_SCALE, k = f | 0;
    const e = EXP_TAB[k] + (f - k) * (EXP_TAB[k + 1] - EXP_TAB[k]);
    return 1 / (1 + e);
  }
  const ax = -x;
  if (ax >= EXP_MAX) return ax > 30 ? 0 : 1 / (1 + Math.exp(ax));
  const f = ax * EXP_SCALE, k = f | 0;
  const e = EXP_TAB[k] + (f - k) * (EXP_TAB[k + 1] - EXP_TAB[k]);
  return e / (1 + e);
}

// Normal partial expectation G(v) = v Φ(v) + φ(v) on [-6, 6] (2048 bins, max error < 3e-6).
const PG_N = 2048;
const PG_LO = -6;
const PG_HI = 6;
const PG_SCALE = PG_N / (PG_HI - PG_LO);
const PG_TAB = new Float64Array(PG_N + 2);
const INV_SQRT2PI = 1 / Math.sqrt(2 * Math.PI);
function exactPartialG(v) {
  const phi = Math.exp(-0.5 * v * v) * INV_SQRT2PI;
  const x = Math.abs(v) * Math.SQRT1_2, t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  const Phi = 0.5 * (1 + (v >= 0 ? erf : -erf));
  return v * Phi + phi;
}
for (let i = 0; i <= PG_N + 1; i++) PG_TAB[i] = exactPartialG(PG_LO + i / PG_SCALE);

/** Fast normal partial expectation G(v) = v Φ(v) + φ(v) (max abs error < 3e-6). */
export function fastPartialG(v) {
  if (v <= PG_LO) return 0;
  if (v >= PG_HI) return v;
  const f = (v - PG_LO) * PG_SCALE;
  const k = f | 0;
  return PG_TAB[k] + (f - k) * (PG_TAB[k + 1] - PG_TAB[k]);
}
