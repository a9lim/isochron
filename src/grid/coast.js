// The coast across scales (docs/MODEL.md): which water and which land each cell shares with each
// neighbour, and a coarser grid's land and sea kept to it.
//
//   labels     one byte a side, in the grid's order (nbrOff, nbr): the sea piece that meets the
//              neighbour across it in the low four bits, the land piece in the high four (0 none,
//              1–15 the cell's pieces). Two sides of a cell with one label are joined through the
//              cell; a side's piece joins the piece labelled on the neighbour's side facing back.
//   from a mask   (`maskLabels`) one piece of each kind a cell holds. Today's Earth has its sides
//              baked below the grid's scale (tools/earth/coast.py: a strait open, an isthmus land);
//              a seeded planet has its mask, a strait's channel (src/engine/crust.js) both.
//   coarsened  (`coarsen`, synthesis) a coarse cell's pieces are the fine pieces of its own cell and
//              of its edges' midpoints, joined within that set; neighbours share their edge's midpoint,
//              so both sides of a coarse edge carry the pieces holding one of the midpoint's (the one
//              reaching furthest into the two, where it holds several: the same water from both ends).
//   kept       (`keepJoins`, synthesis) a coarse cell is land or sea by its mean, which closes a strait
//              narrower than the cell and opens an isthmus. Each water and each landmass the pieces
//              join must be joined on the coarse grid too: where one falls apart, the cheapest run of
//              cells holding its pieces turns to its kind, the water first (the open ocean is one), then
//              the land. Sea and land can't cross on a hexagonal grid, so a water kept whole parts the
//              lands it should and a landmass kept whole the waters.

const SEA = 0, LAND = 1;
const lab = (b, k) => (k ? b >> 4 : b & 15);
const revs = new WeakMap();

/** For each side i → j, the side j → i. */
export function reverse(g) {
  let r = revs.get(g);
  if (r) return r;
  const { n, nbrOff, nbr } = g;
  r = new Int32Array(nbr.length);
  for (let i = 0; i < n; i++) for (let t = nbrOff[i]; t < nbrOff[i + 1]; t++) {
    const j = nbr[t];
    for (let u = nbrOff[j]; u < nbrOff[j + 1]; u++) if (nbr[u] === i) { r[t] = u; break; }
  }
  revs.set(g, r);
  return r;
}

/** One piece of each kind per cell: sea where `sea` holds at both ends of a side, land where `land` does. */
export function maskLabels(g, sea, land, out = new Uint8Array(g.nbr.length)) {
  const { n, nbrOff, nbr } = g;
  for (let i = 0; i < n; i++) for (let t = nbrOff[i]; t < nbrOff[i + 1]; t++) {
    const j = nbr[t];
    out[t] = (sea[i] && sea[j] ? 1 : 0) | (land[i] && land[j] ? 16 : 0);
  }
  return out;
}

/** Labels on the coarse grid of a transfer (src/grid/transfer.js: nested levels, or a chain). */
export function coarsen(T, L) {
  if (T.chain) return coarsen(T.chain[1], coarsen(T.chain[0], L));
  const F = T.fine, C = T.coarse, nc = T.nc, par = T.par, rf = reverse(F);
  const out = new Uint8Array(C.nbr.length);
  // Each coarse cell's midpoints.
  const mOff = new Int32Array(nc + 1);
  for (let x = nc; x < F.n; x++) { mOff[par[2 * (x - nc)] + 1]++; mOff[par[2 * (x - nc) + 1] + 1]++; }
  for (let u = 0; u < nc; u++) mOff[u + 1] += mOff[u];
  const mids = new Int32Array(mOff[nc]), fill = mOff.slice(0, nc);
  for (let x = nc; x < F.n; x++) { mids[fill[par[2 * (x - nc)]]++] = x; mids[fill[par[2 * (x - nc) + 1]]++] = x; }
  const stamp = new Int32Array(F.n).fill(-1);
  // Each coarse cell's pieces: its set's fine pieces (key 32 x + 16 k + a) joined within it, ranked by
  // their fine pieces' count per kind. `of[u]` maps a fine piece to [rank, count].
  const of = new Array(nc), keys = [], idx = new Map(), up = [];
  const id = key => { let q = idx.get(key); if (q === undefined) { q = keys.length; idx.set(key, q); keys.push(key); up.push(q); } return q; };
  const find = q => { while (up[q] !== q) q = up[q] = up[up[q]]; return q; };
  for (let u = 0; u < nc; u++) {
    keys.length = 0; up.length = 0; idx.clear();
    const set = [u];
    for (let k = mOff[u]; k < mOff[u + 1]; k++) set.push(mids[k]);
    for (const x of set) stamp[x] = u;
    for (const x of set) for (let t = F.nbrOff[x]; t < F.nbrOff[x + 1]; t++) {
      const y = F.nbr[t];
      for (let k = 0; k < 2; k++) {
        const a = lab(L[t], k);
        if (!a) continue;
        const p = id(32 * x + 16 * k + a);
        if (stamp[y] !== u) continue;
        const b = lab(L[rf[t]], k);
        if (b) { const r1 = find(p), r2 = find(id(32 * y + 16 * k + b)); if (r1 !== r2) up[r1] = r2; }
      }
    }
    for (const x of set) stamp[x] = -1;
    const size = new Map();
    for (let q = 0; q < keys.length; q++) { const r = find(q); size.set(r, (size.get(r) || 0) + 1); }
    const rank = new Map();
    for (let k = 0; k < 2; k++) {
      const roots = [...size.keys()].filter(r => ((keys[r] >> 4) & 1) === k).sort((a, b) => size.get(b) - size.get(a) || keys[a] - keys[b]);
      roots.forEach((r, j) => rank.set(r, Math.min(15, j + 1)));
    }
    const m = of[u] = new Map();
    for (let q = 0; q < keys.length; q++) { const r = find(q); m.set(keys[q], [rank.get(r), size.get(r)]); }
  }
  // Each coarse edge's sides: one piece of its midpoint, the same from both ends (the one reaching furthest
  // into the two: a strait or an isthmus running through, before a bay or a cape within it).
  const rc = reverse(C);
  for (let x = nc; x < F.n; x++) {
    const u = par[2 * (x - nc)], v = par[2 * (x - nc) + 1];
    let t = -1;
    for (let o = C.nbrOff[u]; o < C.nbrOff[u + 1]; o++) if (C.nbr[o] === v) { t = o; break; }
    if (t < 0) continue;
    for (let k = 0; k < 2; k++) {
      let bu = 0, bv = 0, bs = -1;
      for (let s = F.nbrOff[x]; s < F.nbrOff[x + 1]; s++) {
        const a = lab(L[s], k);
        if (!a) continue;
        const key = 32 * x + 16 * k + a, pu = of[u].get(key), pv = of[v].get(key), z = pu[1] + pv[1];
        if (z > bs) { bs = z; bu = pu[0]; bv = pv[0]; }
      }
      if (bs < 0) continue;
      out[t] |= k ? bu << 4 : bu;
      out[rc[t]] |= k ? bv << 4 : bv;
    }
  }
  return out;
}

/**
 * Keep the waters and landmasses the labels join whole on grid g: `face` (1 land, 0 sea, per cell)
 * changes where they fall apart, along the runs of least `cost` (per cell, to change it). Returns the
 * cells turned to sea and to land.
 */
export function keepJoins(g, L, face, cost) {
  const { n, nbrOff, nbr } = g, rv = reverse(g);
  // The bodies: pieces joined across sides (key 32 i + 16 k + a).
  const up = new Int32Array(32 * n).map((_, q) => q);
  const find = q => { while (up[q] !== q) q = up[q] = up[up[q]]; return q; };
  for (let i = 0; i < n; i++) for (let t = nbrOff[i]; t < nbrOff[i + 1]; t++) {
    const j = nbr[t];
    if (j < i) continue;
    for (let k = 0; k < 2; k++) {
      const a = lab(L[t], k), b = lab(L[rv[t]], k);
      if (a && b) { const r1 = find(32 * i + 16 * k + a), r2 = find(32 * j + 16 * k + b); if (r1 !== r2) up[r1] = r2; }
    }
  }
  const lock = new Uint8Array(n), turned = { sea: [], land: [] };
  const pass = k => {
    const want = k === LAND ? 1 : 0, list = k === LAND ? turned.land : turned.sea;
    // The grid's components of this kind, as it stands.
    const comp = new Int32Array(n).fill(-1), st = [];
    let nc = 0;
    for (let s = 0; s < n; s++) {
      if (face[s] !== want || comp[s] >= 0) continue;
      comp[s] = nc; st.push(s);
      while (st.length) { const u = st.pop(); for (let t = nbrOff[u]; t < nbrOff[u + 1]; t++) { const v = nbr[t]; if (face[v] === want && comp[v] < 0) { comp[v] = nc; st.push(v); } } }
      nc++;
    }
    const cells = Array.from({ length: nc }, () => []);
    for (let i = 0; i < n; i++) if (comp[i] >= 0) cells[comp[i]].push(i);
    // Each body's components (by the cells of this kind holding its pieces).
    const bodies = new Map();
    for (let i = 0; i < n; i++) {
      if (face[i] !== want) continue;
      for (let t = nbrOff[i]; t < nbrOff[i + 1]; t++) {
        const a = lab(L[t], k);
        if (!a) continue;
        const B = find(32 * i + 16 * k + a);
        let s = bodies.get(B);
        if (!s) bodies.set(B, s = new Set());
        s.add(comp[i]);
      }
    }
    const dist = new Float64Array(n), prev = new Int32Array(n), heap = new MinHeap();
    const merged = new Uint8Array(nc);
    for (const [B, comps] of bodies) {
      if (comps.size < 2) continue;
      const main = [...comps].reduce((a, b) => (cells[b].length > cells[a].length ? b : a));
      const left = new Set(comps); left.delete(main);
      dist.fill(Infinity); prev.fill(-1); heap.clear();
      const seed = c => { merged[c] = 1; for (const i of cells[c]) { dist[i] = 0; prev[i] = -1; heap.push(0, i); } };
      seed(main);
      const inB = (i, t) => { const a = lab(L[t], k); return a && find(32 * i + 16 * k + a) === B; };
      while (heap.n && left.size) {
        const d = heap.top(), u = heap.pop();
        if (d > dist[u]) continue;
        if (face[u] === want && left.has(comp[u])) {
          // Reached another of the body's components: turn the run to it, and grow from both.
          for (let x = u; x >= 0 && dist[x] > 0; x = prev[x]) if (face[x] !== want) { face[x] = want; lock[x] = 1; list.push(x); }
          for (let x = u; x >= 0 && dist[x] > 0; x = prev[x]) { dist[x] = 0; heap.push(0, x); }
          left.delete(comp[u]); seed(comp[u]);
          continue;
        }
        for (let t = nbrOff[u]; t < nbrOff[u + 1]; t++) {
          if (!inB(u, t)) continue;
          const v = nbr[t];
          if (!lab(L[rv[t]], k)) continue;
          if (face[v] !== want && lock[v]) continue;
          const dv = d + (face[v] === want ? 0 : cost[v]);
          if (dv < dist[v]) { dist[v] = dv; prev[v] = u; heap.push(dv, v); }
        }
      }
    }
  };
  pass(SEA); pass(LAND); pass(SEA);
  return turned;
}

/** Land (1) or sea per cell of grid g from the relief `elev` (positive on land), kept to the sides `L`: into `face`; the cells turned. */
export function keepCoast(g, L, elev, face = new Uint8Array(g.n)) {
  const cost = new Float64Array(g.n);
  for (let i = 0; i < g.n; i++) { face[i] = elev[i] > 0 ? 1 : 0; cost[i] = 1 + Math.abs(elev[i]); }
  return keepJoins(g, L, face, cost);
}

/** The sides of grid g from six values a cell (the people's fields' `coast`; a pentagon's sixth unused). */
export function sidesOf(g, coast) {
  const L = new Uint8Array(g.nbr.length);
  for (let i = 0; i < g.n; i++) for (let t = g.nbrOff[i]; t < g.nbrOff[i + 1]; t++) L[t] = coast[6 * i + t - g.nbrOff[i]];
  return L;
}

/** A binary min-heap of (key, value). */
class MinHeap {
  constructor() { this.k = []; this.v = []; this.n = 0; }
  clear() { this.n = 0; this.k.length = 0; this.v.length = 0; }
  top() { return this.k[0]; }
  push(key, val) {
    const K = this.k, V = this.v;
    let i = this.n++;
    while (i > 0) { const p = (i - 1) >> 1; if (K[p] <= key) break; K[i] = K[p]; V[i] = V[p]; i = p; }
    K[i] = key; V[i] = val;
  }
  pop() {
    const K = this.k, V = this.v, top = V[0], n = --this.n;
    if (n > 0) {
      const key = K[n], val = V[n];
      let i = 0;
      for (;;) {
        let c = 2 * i + 1;
        if (c >= n) break;
        if (c + 1 < n && K[c + 1] < K[c]) c++;
        if (K[c] >= key) break;
        K[i] = K[c]; V[i] = V[c]; i = c;
      }
      K[i] = key; V[i] = val;
    }
    return top;
  }
}
