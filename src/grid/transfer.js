// Transfer between nested levels of the geodesic grid. A level's cells are the
// first cells of the next level, and every other fine cell is the midpoint of
// a coarse edge: its two parents are its only neighbours that are coarse.
//   prolong   coarse → fine: copy, and average the parents at midpoints
//   restrict  fine → coarse: the area-weighted transpose (full weighting), so
//             a flux per unit area keeps its integral
// Levels further apart chain through the levels between.
import { buildGrid } from './icosphere.js';

/** Parent pairs for the fine cells past the coarse count: Int32Array(2 (nf − nc)). */
export function parents(fine, nc) {
  const { n, nbrOff, nbr } = fine;
  const par = new Int32Array(2 * (n - nc));
  for (let i = nc; i < n; i++) {
    let k = 0;
    for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) {
      const j = nbr[t];
      if (j < nc) { if (k < 2) par[2 * (i - nc) + k] = j; k++; }
    }
    if (k !== 2) throw new Error(`transfer: cell ${i} has ${k} coarse neighbours`);
  }
  return par;
}

/** A pair of levels: fine grid, coarse count, parents and restriction weights (or a chain of them). */
export function makeTransfer(fine, coarse) {
  if (fine.level - coarse.level > 1) {
    const mid = buildGrid(fine.level - 1);
    return { fine, coarse, nc: coarse.n, chain: [makeTransfer(fine, mid), makeTransfer(mid, coarse)], tmp: new Float64Array(mid.n) };
  }
  const nc = coarse.n, par = parents(fine, nc);
  const wsum = new Float64Array(nc);
  for (let i = 0; i < nc; i++) wsum[i] = fine.area[i];
  for (let i = nc; i < fine.n; i++) {
    const a = 0.5 * fine.area[i];
    wsum[par[2 * (i - nc)]] += a; wsum[par[2 * (i - nc) + 1]] += a;
  }
  return { fine, coarse, nc, par, wsum };
}

export function prolong(T, c, f) {
  if (T.chain) return prolong(T.chain[0], prolong(T.chain[1], c, T.tmp), f);
  const { nc, par, fine } = T;
  for (let i = 0; i < nc; i++) f[i] = c[i];
  for (let i = nc; i < fine.n; i++) f[i] = 0.5 * (c[par[2 * (i - nc)]] + c[par[2 * (i - nc) + 1]]);
  return f;
}

export function restrict(T, f, c) {
  if (T.chain) return restrict(T.chain[1], restrict(T.chain[0], f, T.tmp), c);
  const { nc, par, fine, wsum } = T;
  const A = fine.area;
  for (let i = 0; i < nc; i++) c[i] = A[i] * f[i];
  for (let i = nc; i < fine.n; i++) {
    const v = 0.5 * A[i] * f[i];
    c[par[2 * (i - nc)]] += v; c[par[2 * (i - nc) + 1]] += v;
  }
  for (let i = 0; i < nc; i++) c[i] /= wsum[i];
  return c;
}

/** Area-weighted restriction of an interleaved 3-vector field (fine 3n → coarse 3nc) in one pass. */
export function restrict3(T, f, c) {
  if (T.chain) {
    const tmp = T.tmp3 || (T.tmp3 = new Float64Array(3 * T.chain[0].nc));
    return restrict3(T.chain[1], restrict3(T.chain[0], f, tmp), c);
  }
  const { nc, par, fine, wsum } = T, n = fine.n, A = fine.area;
  for (let i = 0; i < nc; i++) {
    const a = A[i], o = 3 * i;
    c[o] = a * f[o]; c[o + 1] = a * f[o + 1]; c[o + 2] = a * f[o + 2];
  }
  for (let i = nc; i < n; i++) {
    const a = 0.5 * A[i], o = 3 * i, vx = a * f[o], vy = a * f[o + 1], vz = a * f[o + 2];
    const p0 = 3 * par[2 * (i - nc)], p1 = 3 * par[2 * (i - nc) + 1];
    c[p0] += vx; c[p0 + 1] += vy; c[p0 + 2] += vz;
    c[p1] += vx; c[p1 + 1] += vy; c[p1 + 2] += vz;
  }
  for (let i = 0; i < nc; i++) {
    const inv = 1 / wsum[i], o = 3 * i;
    c[o] *= inv; c[o + 1] *= inv; c[o + 2] *= inv;
  }
  return c;
}

/** The transpose of `prolong` (coarse ← fine, summed, not averaged): Pᵀf. Pᵀ of the fine areas is each coarse cell's weight under prolongation. */
export function prolongT(T, f, c) {
  if (T.chain) return prolongT(T.chain[1], prolongT(T.chain[0], f, new Float64Array(T.chain[0].nc)), c);
  const { nc, par, fine } = T;
  for (let i = 0; i < nc; i++) c[i] = f[i];
  for (let i = nc; i < fine.n; i++) {
    const v = 0.5 * f[i];
    c[par[2 * (i - nc)]] += v; c[par[2 * (i - nc) + 1]] += v;
  }
  return c;
}
