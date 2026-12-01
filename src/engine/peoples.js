// Peoples (batch 1c, landing 4; docs/MODEL.md): who people are, beside what they know.
// Marks: standard, synthesis, speculation.
//
// Each cell's identity is a point on a torus of side TOR for each of its ways of life (foragers,
// herders, fishers, farmers, city people), held by that way's people: Barth's groups that last side
// by side by living differently (1969, from memory). A continuum is points varying smoothly over the
// land; a mosaic is ways sharing a cell. A people isn't an object, only a region where points are
// close. The torus is Miasma's antigenic map ported (a9): drawn directly, one axis a hatch's angle and
// the other a hue, so the Culture map is a fill that turns and shifts with identity, and a boundary
// shows only where distant branches meet. Its cost is chance resemblance: in two dimensions unrelated
// peoples can drift into looking alike (synthesis throughout; the values speculation).
//
//   drift       each point random-walks, ID_SIG2 a dimension a year, so two peoples parted drift
//               apart as E d² = 4σ²t on the torus (until it wraps): a language apart (d 1) in ~1.25
//               kyr (Romance's), a family (d ~2.3) in ~6.5 kyr (Bantu's, Austronesian's; from
//               memory); and a founder's kick (ID_KICK a dimension) where migrants settle an empty
//               place, so expansions split as they go (a serial founder effect). A language changes
//               as a community, its innovations spreading through it, so the drift is a field over
//               the land, not each place's alone: ID_WHITE of σ² each way's own in each place, the
//               rest white noise on the grid's levels ID_OCT0 to ID_OCT1 (~7,200, 3,600 and 1,800 km),
//               each interpolated to the places, held to unit variance and given an equal share, a
//               place's ways alike (its language's areal change). Places near each other drift
//               together and far ones apart; a people drifts whole at σ², where each place's own walk
//               had held a people of n places to σ²/n, so with contact strong enough to keep
//               neighbours alike, peoples froze and their way's customs drew the world to one point,
//               and with it weak enough to spread them, neighbours drifted a language apart
//               (synthesis). Finer octaves had left neighbours a 2,000-year step's kick apart in the
//               foragers' era, and peoples a few hundred km across.
//   contact     each point is pulled toward the points its people meet, at R_CONT a year × g(d), g =
//               G_FLOOR + (1 − G_FLOOR)/(1 + (d/D_CONT)²): dialects level fast, unlike peoples
//               converge slowly (a Sprachbund) and never not at all, so neighbours settle a dialect
//               apart and peoples a family apart only where contact thins. Its people meet their own
//               cell's and their ring's, the ring's share 1 − e^{−(ℓ_id/dx)²} by the ring's people and
//               the land's ease (across a strait by e^{−km/ℓ_id}); between two ways of life at X_WAY
//               (people meet and trade across them but seldom marry: Barth), whole between foragers
//               and fishers (both forage) and with the cities, where ways meet. ℓ_id is ID_L0 (a band's
//               marriages and a village's) until learning passes writing's (Z_ID0), then e-fold per
//               Z_IDL (writing's, print's, broadcast's reach: speculation); past it the media pull every
//               point toward the world's mean, R_MEDIA × 1 − e^{−(ℓ_id/L_WORLD)²}, whatever the
//               distance: the world blends once learning spans it (a9), or where a state holds the
//               place, its nation does: the media's pull is toward the holders' own identity by their
//               shares (a9: national broadcasting), each × how alike the place is to its rulers (a
//               nation's media reach those who share its tongue: a colony's aren't its rulers'), the
//               world's mean for the rest. States also pull the places they hold toward their own
//               identity (each state's point, its rulers', drawn toward its capital's people:
//               src/engine/polities.js), R_STATE × the share held × the falloff (a9: softly). With drift, the
//               nearest-neighbour pull is a stepping-stone field, whose identity distance grows as the
//               log of the distance between places in two dimensions (Séguy's curve for dialects,
//               1971; Nerbonne; from memory).
//   ways        each cell's ways of life follow its food (`People.capAt`: the land's, foraged or
//               herded as herders hold it, the sea's, the fields', what energy buys) and its city's
//               share; people change their way as the mix changes and keep who they are, but take a
//               share F_CONV of the way to its customs (each non-urban way's point on the torus, `att`,
//               seeded apart: cultural ecology, a9), and every point of that way drifts toward it at
//               R_ATT (weak: ~100 kyr). Cities have no point of their own: their people's.
//   migrants    carry their points by way of life (`carry`, from the spread and the voyages), so
//               farming's dispersals carry language families.
//   mixing      people joining a way's point move it by a conformist mean: weights w^γ, γ = 1 + d²/(d² +
//               D_MIX²), so near peoples average (people and mean identity kept) and far ones shift
//               toward the larger (Boyd and Richerson's conformist transmission, standard in form).
//   elites      (batch 4b; a9, 3c's Normans) each way's elite has its own point (`eX`, foragers' unused): carried
//               with its migrants, a plain mean by numbers where they join; replaced where a state takes the
//               place, by its fiscal capacity × the share taken (`replace`: a conquest's barons, a colony's
//               officials and planters; indirect rule keeps the old elite), drawn toward its commoners at
//               1/T_DYN + K_CULL ψ (it takes their ways, and stress renews it from below) and toward its ruler's
//               point at κ × the ruler's share / T_REN (its officials and planters sent on from the capital: the
//               recalibration after batch 4c, `Polities.renew`), exactly toward their weighted mean. Read where
//               rulers' likeness is (`eliteSim`: a schooled people resists an unlike elite as an unlike state,
//               src/engine/polities.js) and by each state, whose point follows its capital's elite.
//
// Read back: learning's copying by how alike two places are once learning is written (texts need a
// shared language: each cell's learned identity its city's point, else its largest way's; `copyW`),
// and a common language in trade's kernel (`tradeW`; standard in gravity models of trade, its size
// from memory). Drawn (`drawn`): each cell's largest way's point and its second's (scaled by its
// share), as angles' cosines and sines so the globe interpolates them; counted: the effective number
// of peoples (`count`: Leinster and Cobbold's similarity-sensitive Hill number of order 2, 2012, from
// memory).
import { stream } from '../rng.js';
import { buildGrid } from '../grid/icosphere.js';
import { parents } from '../grid/transfer.js';
import { fastExpNeg } from './fastmath.js';

export const WAYS = 5, CITY = 4;
const KPOL = 3;   // the polities a place keeps (src/engine/polities.js, KP; not imported, which would be circular)
export const WAY = ['foragers', 'herders', 'fishers', 'farmers', 'city'];

/** The shortest way round on a circle of side S. */
export const wrap = (d, S) => d - S * Math.round(d / S);
/** v on the circle [0, S): ((v % S) + S) % S to the bit, its remainders taken only where they aren't v itself (a
 * remainder is exact, so within ±S it is v; and t = r + S lies in (0, 2S], where t % S is t, t − S or 0). */
const mod = (v, S) => { const r = v < S && v > -S ? v : v % S, t = r + S; return t < S ? t : t < 2 * S ? t - S : 0; };
/** Contact's rate's falloff with identity distance d (squared: d2), to its floor g0. */
export const pull = (d2, D, g0 = 0) => g0 + (1 - g0) / (1 + d2 / (D * D));
/**
 * Contact between two ways of life: whole within one, between foragers and fishers (both forage), and
 * with the cities (where ways meet); X_WAY between two others (Barth's boundary).
 */
export const across = (a, b, x) => (a === b || a === CITY || b === CITY || a + b === 2 && a !== 1 ? 1 : x);

export class Peoples {
  /** For a People `pp` (src/engine/people.js): its cells, land graph and parameters. */
  constructor(pp) {
    this.pp = pp;
    const nL = pp.nL, P = pp.P, S = P.TOR;
    this.W = new Float64Array(WAYS * nL);          // people a way
    this.X = new Float64Array(2 * WAYS * nL);      // a way's point on the torus
    this.eX = new Float64Array(2 * WAYS * nL);     // its elite's (batch 4b)
    this.T = new Float64Array(nL);                 // people a cell, as its ways hold them
    this.Xn = new Float64Array(2 * WAYS * nL);     // the step's scratch
    this.lead = new Int32Array(nL).fill(-1);       // each cell's learned identity (a way's slot)
    this.mu = new Float64Array(2);                 // the world's mean identity
    this.rng = stream(pp.planet.seed, 'people:peoples');
    // Each non-urban way's customs: four points on the torus, seeded apart (a half side each way).
    const r = stream(pp.planet.seed, 'people:peoples:ways'), ox = r.uniform() * S, oy = r.uniform() * S;
    this.att = Float64Array.from([0, 0, S / 2, 0, 0, S / 2, S / 2, S / 2], (v, k) => ((v + (k % 2 ? oy : ox)) % S));
    this.nPeoples = 0;
  }

  /** The first people: foragers at the foragers' point. */
  seed(cells) {
    const N = this.pp.Ntot;
    for (const c of cells) { const s = c * WAYS; this.W[s] = N[c]; this.T[c] = N[c]; this.X[2 * s] = this.eX[2 * s] = this.att[0]; this.X[2 * s + 1] = this.eX[2 * s + 1] = this.att[1]; }
  }

  /** Squared distance between two points (slots), the shortest way round. */
  d2(a, b) {
    const S = this.pp.P.TOR, X = this.X, dx = wrap(X[2 * b] - X[2 * a], S), dy = wrap(X[2 * b + 1] - X[2 * a + 1], S);
    return dx * dx + dy * dy;
  }
  /**
   * w people at (x, y) into slot s: a conformist mean (near peoples average, far ones shift toward the larger);
   * their elite's point (ex, ey: theirs if they bring one, else their own) a plain mean by numbers.
   */
  mix(s, w, x, y, ex = x, ey = y) {
    if (!(w > 0)) return;
    const P = this.pp.P, S = P.TOR, W = this.W, X = this.X, eX = this.eX, w0 = W[s];
    if (!(w0 > 0)) { W[s] = w; X[2 * s] = mod(x, S); X[2 * s + 1] = mod(y, S); eX[2 * s] = mod(ex, S); eX[2 * s + 1] = mod(ey, S); return; }
    const dx = wrap(x - X[2 * s], S), dy = wrap(y - X[2 * s + 1], S), d2 = dx * dx + dy * dy, g = 1 + d2 / (d2 + P.D_MIX * P.D_MIX);
    const f = 1 / (1 + Math.pow(w0 / w, g)), fe = w / (w0 + w);
    X[2 * s] = mod(X[2 * s] + f * dx, S); X[2 * s + 1] = mod(X[2 * s + 1] + f * dy, S);
    eX[2 * s] = mod(eX[2 * s] + fe * wrap(ex - eX[2 * s], S), S); eX[2 * s + 1] = mod(eX[2 * s + 1] + fe * wrap(ey - eX[2 * s + 1], S), S);
    W[s] = w0 + w;
  }
  /** Place c's elites replaced by share g with those of a state whose point is x (its conquerors', its colony's officials): each way's elite's point moved g of the way toward x. */
  replace(c, x, g) {
    if (!(g > 0)) return;
    const S = this.pp.P.TOR, eX = this.eX, W = this.W, f = Math.min(1, g);
    for (let k = 1; k < WAYS; k++) {
      const a = c * WAYS + k;
      if (!(W[a] > 0)) continue;
      for (let i = 0; i < 2; i++) { const v = eX[2 * a + i] + f * wrap(x[i] - eX[2 * a + i], S); eX[2 * a + i] = mod(v, S); }
    }
  }
  /** How alike place c's learned identity's people are to their own elite, as `sim` (1 for foragers, who have none). */
  eliteSim(c) {
    const a = this.lead[c];
    if (a < 0 || a % WAYS === 0) return 1;
    const S = this.pp.P.TOR, dx = wrap(this.X[2 * a] - this.eX[2 * a], S), dy = wrap(this.X[2 * a + 1] - this.eX[2 * a + 1], S), D = this.pp.P.D_SIM;
    return 1 / (1 + (dx * dx + dy * dy) / (D * D));
  }
  /**
   * q migrants from cell a to cell b, each way of life in its share (the spread, the voyages); settling
   * an empty place, their points take a founder's kick.
   */
  carry(a, b, q) {
    const W = this.W, X = this.X, s0 = this.T[a];
    if (!(s0 > 0) || !(q > 0)) return;
    const f = Math.min(1, q / s0), settle = !(this.T[b] > 0), kick = settle ? Math.sqrt(this.pp.P.ID_KICK) : 0;
    let moved = 0;
    for (let k = 0; k < WAYS; k++) {
      const sa = a * WAYS + k, w = W[sa];
      if (!(w > 0)) continue;
      const m = w * f;
      W[sa] = w - m; moved += m;
      this.mix(b * WAYS + k, m, X[2 * sa] + (settle ? kick * this.rng.normal() : 0), X[2 * sa + 1] + (settle ? kick * this.rng.normal() : 0), this.eX[2 * sa], this.eX[2 * sa + 1]);
    }
    this.T[a] -= moved; this.T[b] += moved;
  }
  /**
   * q settlers of a's ways into b, a's own left as they were: a sample of a's people, whose numbers leave
   * their market's places elsewhere (People.settlers), mixed into b as `carry` mixes them.
   */
  send(a, b, q) {
    const W = this.W, X = this.X, s0 = this.T[a];
    if (!(s0 > 0) || !(q > 0)) return;
    const f = q / s0, settle = !(this.T[b] > 0), kick = settle ? Math.sqrt(this.pp.P.ID_KICK) : 0;
    let moved = 0;
    for (let k = 0; k < WAYS; k++) {
      const sa = a * WAYS + k, w = W[sa];
      if (!(w > 0)) continue;
      const m = w * f;
      moved += m;
      this.mix(b * WAYS + k, m, X[2 * sa] + (settle ? kick * this.rng.normal() : 0), X[2 * sa + 1] + (settle ? kick * this.rng.normal() : 0), this.eX[2 * sa], this.eX[2 * sa + 1]);
    }
    this.T[b] += moved;
  }
  /** Whether migrants into c are carried: always into a cell with no one, else past ID_EPS of its people. */
  carries(c, q) { return q > this.pp.P.ID_EPS * this.T[c] || !(this.T[c] > 0); }

  /**
   * The drift's octaves (built once): for each level from ID_OCT0 to ID_OCT1 (below the people's), each
   * place's weights on that level's cells (prolongation's, chained: linear within each coarse triangle),
   * held to Σw² = 1 so each octave has unit variance everywhere, and the cells under the land renumbered
   * densely (`need`). Null without a grid (a stand-in's), where the drift is each place's own.
   */
  octaves() {
    if (this.oct !== undefined) return this.oct;
    const pp = this.pp, g = pp.planet && pp.planet.grid, lo = pp.P.ID_OCT0;
    if (!g || !pp.cells || !(g.level > lo)) return (this.oct = null);
    const nL = pp.nL, rows = Array.from({ length: nL }, (_, c) => new Map([[pp.cells[c], 1]])), L = [];
    let fine = g;
    for (let l = g.level - 1; l >= lo; l--) {
      const coarse = buildGrid(l), nc = coarse.n, par = parents(fine, nc), off = new Int32Array(nL + 1), idx = [], w = [], dense = new Map();
      for (let c = 0; c < nL; c++) {
        const m = new Map(), add = (j, v) => m.set(j, (m.get(j) || 0) + v);
        for (const [j, v] of rows[c]) if (j < nc) add(j, v); else { add(par[2 * (j - nc)], v / 2); add(par[2 * (j - nc) + 1], v / 2); }
        rows[c] = m;
        let q = 0;
        for (const v of m.values()) q += v * v;
        for (const [j, v] of m) { if (!dense.has(j)) dense.set(j, dense.size); idx.push(dense.get(j)); w.push(v / Math.sqrt(q)); }
        off[c + 1] = idx.length;
      }
      if (l <= pp.P.ID_OCT1) L.push({ level: l, need: dense.size, off, idx: Int32Array.from(idx), w: Float64Array.from(w), eta: new Float64Array(2 * dense.size) });
      fine = coarse;
    }
    return (this.oct = L.length ? L : null);
  }

  /** Identity's contact length at learning z (km): ID_L0, then e-fold per Z_IDL past Z_ID0, to ID_LMAX. */
  idL(z) { const P = this.pp.P, x = P.ID_L0 * Math.exp(Math.min(Math.max(0, z - P.Z_ID0) / P.Z_IDL, 60)); return x / Math.pow(1 + Math.pow(x / P.ID_LMAX, 4), 0.25); }

  /**
   * The step, every DT_ID years at least (identity moves over generations; the takeoff's steps are
   * days): each cell's ways to its people; ways of life to its food; contact, the customs and the
   * media; drift. Each part is exact over a long step.
   */
  step(dt) {
    this.owed = (this.owed || 0) + dt;
    if (this.owed < this.pp.P.DT_ID) return;
    const due = this.owed;
    this.owed = 0;
    this.advance(due);
  }
  advance(dt) {
    const pp = this.pp, P = pp.P, S = P.TOR, nL = pp.nL, N = pp.Ntot, E = pp.E, W = this.W, X = this.X, T = this.T;
    // The people as the step left them: each cell's ways scaled to its people (births, deaths and
    // migrants not carried scale every way alike); a cell peopled with none takes its most peopled
    // neighbour's largest way's point.
    for (let c = 0; c < nL; c++) {
      const o = c * WAYS;
      if (!(N[c] > 0)) { if (T[c] !== 0) { W.fill(0, o, o + WAYS); T[c] = 0; } continue; }
      let s = 0;
      for (let k = 0; k < WAYS; k++) s += W[o + k];
      if (s > 0) { const f = N[c] / s; for (let k = 0; k < WAYS; k++) W[o + k] *= f; }
      else {
        let best = -1, bn = 0;
        for (let e = E.off[c]; e < E.off[c + 1]; e++) { const d = E.nb[e]; if (T[d] > 0 && N[d] > bn) { bn = N[d]; best = d; } }
        const src = best >= 0 ? this.main(best) : -1;
        this.mix(o, N[c], src >= 0 ? X[2 * src] : this.att[0], src >= 0 ? X[2 * src + 1] : this.att[1], src >= 0 ? this.eX[2 * src] : this.att[0], src >= 0 ? this.eX[2 * src + 1] : this.att[1]);
      }
      T[c] = N[c];
    }
    // Ways of life: each cell's people shared by its food (`People.capAt`) and its city's share;
    // those whose way shrinks take up the ways that grow, keeping who they are but taking F_CONV of
    // the way to the new way's customs.
    const wol = pp.wol, u = pp.cityShare, tgt = [0, 0, 0, 0, 0], cur = [0, 0, 0, 0, 0], att = this.att;
    for (let c = 0; c < nL; c++) {
      if (!(N[c] > 0)) continue;
      const o = c * WAYS, f = 5 * c;
      let tot = 0;
      for (let k = 0; k < 5; k++) tot += wol[f + k];
      if (!(tot > 0)) continue;
      const uc = u ? u[c] : 0;
      for (let k = 0; k < 4; k++) tgt[k] = N[c] * (1 - uc) * wol[f + k] / tot;
      tgt[CITY] = N[c] * (uc + (1 - uc) * wol[f + 4] / tot);
      let def = 0;
      for (let k = 0; k < WAYS; k++) { cur[k] = W[o + k]; def += Math.max(0, tgt[k] - cur[k]); }
      if (!(def > 1e-9 * N[c])) continue;
      for (let j = 0; j < WAYS; j++) {
        const give = cur[j] - tgt[j];
        if (!(give > 1e-12 * N[c])) continue;
        const sj = o + j, xj = X[2 * sj], yj = X[2 * sj + 1];
        W[sj] -= give;
        for (let k = 0; k < WAYS; k++) {
          const dk = tgt[k] - cur[k];
          if (!(dk > 0)) continue;
          // (Cities have no customs of their own: their people keep their points.)
          // (Their elite comes with them: the giving way's.)
          if (k === CITY) this.mix(o + k, give * dk / def, xj, yj, this.eX[2 * sj], this.eX[2 * sj + 1]);
          else this.mix(o + k, give * dk / def, xj + P.F_CONV * wrap(att[2 * k] - xj, S), yj + P.F_CONV * wrap(att[2 * k + 1] - yj, S), this.eX[2 * sj], this.eX[2 * sj + 1]);
        }
      }
    }
    // The world's mean identity (circular, each axis).
    let cx = 0, sx = 0, cy = 0, sy = 0;
    const tw = 2 * Math.PI / S;
    for (let s = 0; s < WAYS * nL; s++) { const w = W[s]; if (!(w > 0)) continue; cx += w * Math.cos(tw * X[2 * s]); sx += w * Math.sin(tw * X[2 * s]); cy += w * Math.cos(tw * X[2 * s + 1]); sy += w * Math.sin(tw * X[2 * s + 1]); }
    const mu = this.mu;
    mu[0] = ((Math.atan2(sx, cx) / tw) % S + S) % S; mu[1] = ((Math.atan2(sy, cy) / tw) % S + S) % S;
    // Contact, each point toward those its people meet (as the step found them), its way's customs and
    // the media, toward their weighted mean, then drift under that pull (an Ornstein–Uhlenbeck step:
    // σ²(1 − e^{−2r dt})/2r a dimension, σ² dt unpulled; added whole after the pull, a 500-year step's
    // walk had left neighbours a step's kick apart however strongly they were held).
    const Xn = this.Xn, dx = pp.dx || 120, Dc = P.D_CONT, invDc2 = 1 / (Dc * Dc), g0 = P.G_FLOOR, g1 = 1 - g0, zl = pp.zl, xw = P.X_WAY, rng = this.rng, pol = P.R_STATE > 0 ? pp.pol : null;
    const invDsim2 = 1 / (P.D_SIM * P.D_SIM), halfS = 0.5 * S, invDx = 1 / dx, invLWorld = 1 / P.L_WORLD;
    const R_CONT = P.R_CONT, R_ATT = P.R_ATT, R_MEDIA = P.R_MEDIA, R_STATE = P.R_STATE, ID_SIG2 = P.ID_SIG2;
    // The drift's octaves: white noise on each coarse level's cells under the land, summed at each place (unit
    // variance a dimension), the place's ways alike: its language's areal change.
    const oct = this.octaves(), fw = oct ? P.ID_WHITE : 1, K = oct ? (this.K || (this.K = new Float64Array(2 * nL))) : null;
    if (oct) {
      for (const o of oct) { const e = o.eta; for (let j = 0; j < e.length; j++) e[j] = rng.normal(); }
      const f = 1 / Math.sqrt(oct.length);
      for (let c = 0; c < nL; c++) {
        if (!(N[c] > 0)) continue;
        let u = 0, v = 0;
        for (const o of oct) { const e = o.eta, nd = o.need; for (let t = o.off[c]; t < o.off[c + 1]; t++) { const j = o.idx[t], q = o.w[t]; u += q * e[j]; v += q * e[nd + j]; } }
        K[2 * c] = f * u; K[2 * c + 1] = f * v;
      }
    }
    // Pre-mark populated ways (> 0.05 * N[d]) per cell as a 5-bit mask so neighbor loops skip empty ways.
    const bigW = this.bigW || (this.bigW = new Uint8Array(nL));
    for (let c = 0; c < nL; c++) {
      const nc = N[c];
      if (!(nc > 0)) { bigW[c] = 0; continue; }
      const thr = 0.05 * nc, o = c * WAYS;
      let mask = 0;
      if (W[o] > thr) mask |= 1;
      if (W[o + 1] > thr) mask |= 2;
      if (W[o + 2] > thr) mask |= 4;
      if (W[o + 3] > thr) mask |= 8;
      if (W[o + 4] > thr) mask |= 16;
      bigW[c] = mask;
    }
    const offE = E.off, nbE = E.nb, hopE = E.hop, kmE = E.km, slopeE = E.slope;
    const polId = pol ? pol.id : null, polS = pol ? pol.s : null, polD = pol ? pol.d : null, polList = pol ? pol.list : null;
    const mu0 = mu[0], mu1 = mu[1];
    for (let c = 0; c < nL; c++) {
      const nc = N[c];
      if (!(nc > 0)) continue;
      const o = c * WAYS, l = this.idL(zl[c]), ldx = l * invDx, lw = l * invLWorld;
      const kap = 1 - fastExpNeg(ldx * ldx), gam = R_MEDIA * (1 - fastExpNeg(lw * lw));
      let ring = 0, deg = 0;
      const e0 = offE[c], e1 = offE[c + 1];
      const fE = this.fE && this.fE.length >= e1 - e0 ? this.fE : (this.fE = new Float64Array(2 * (e1 - e0)));
      const invL = 1 / l;
      for (let e = e0; e < e1; e++) {
        const d = nbE[e], isHop = hopE[e];
        if (!isHop) deg++;
        const f = fE[e - e0] = isHop ? fastExpNeg(kmE[e] * invL) : slopeE[e];
        if (N[d] > 0) ring += N[d] * f;
      }
      const invDeg = deg > 1 ? 1 / deg : 1;
      ring *= invDeg;
      const kr = ring > 0 ? kap * ring / (ring + nc) : 0, ko = 1 - kr, krBase = ring > 0 ? kr * invDeg / ring : 0, invNc = 1 / nc;
      const minW = 1e-12 * nc;
      for (let k = 0; k < WAYS; k++) {
        const a = o + k;
        if (!(W[a] > minW)) continue;
        const xa = X[2 * a], ya = X[2 * a + 1];
        let r = 0, tx = 0, ty = 0;
        for (let j = 0; j < WAYS; j++) {
          if (j === k) continue;
          const wj = W[o + j];
          if (!(wj > 0)) continue;
          const b = o + j;
          let ddx = X[2 * b] - xa, ddy = X[2 * b + 1] - ya;
          if (ddx > halfS) ddx -= S; else if (ddx < -halfS) ddx += S;
          if (ddy > halfS) ddy -= S; else if (ddy < -halfS) ddy += S;
          const ac = (k === CITY || j === CITY || (k + j === 2 && k !== 1)) ? 1 : xw;
          const q = ko * wj * invNc * ac * (g0 + g1 / (1 + (ddx * ddx + ddy * ddy) * invDc2));
          r += q; tx += q * ddx; ty += q * ddy;
        }
        if (kr > 0) {
          for (let e = e0; e < e1; e++) {
            const d = nbE[e], mask = bigW[d];
            if (!mask) continue;
            const ew = krBase * fE[e - e0];
            if (!(ew > 0)) continue;
            const od = d * WAYS;
            for (let j = 0; j < WAYS; j++) {
              if (!(mask & (1 << j))) continue;
              const b = od + j;
              let ddx = X[2 * b] - xa, ddy = X[2 * b + 1] - ya;
              if (ddx > halfS) ddx -= S; else if (ddx < -halfS) ddx += S;
              if (ddy > halfS) ddy -= S; else if (ddy < -halfS) ddy += S;
              const ac = (k === j || k === CITY || j === CITY || (k + j === 2 && k !== 1)) ? 1 : xw;
              const q = ew * W[b] * ac * (g0 + g1 / (1 + (ddx * ddx + ddy * ddy) * invDc2));
              r += q; tx += q * ddx; ty += q * ddy;
            }
          }
        }
        let rs = 0, sx = 0, sy = 0, hm = 0, mx = 0, my = 0;
        if (pol) {
          const pc = KPOL * c, dc = polD[c];
          for (let j = 0; j < KPOL; j++) {
            const qi = polId[pc + j];
            if (qi < 0) break;
            const qx = polList[qi].X;
            let ddx = qx[0] - xa, ddy = qx[1] - ya;
            if (ddx > halfS) ddx -= S; else if (ddx < -halfS) ddx += S;
            if (ddy > halfS) ddy -= S; else if (ddy < -halfS) ddy += S;
            const d2 = ddx * ddx + ddy * ddy, sh = polS[pc + j];
            if (gam > 0 && dc > 0) {
              const f0 = sh / dc / (1 + d2 * invDsim2), f = f0 < 1 - hm ? f0 : 1 - hm;
              hm += f; mx += f * ddx; my += f * ddy;
            }
            const w = R_STATE * sh * (g0 + g1 / (1 + d2 * invDc2));
            rs += w; sx += w * ddx; sy += w * ddy;
          }
        }
        let mdx = mu0 - xa, mdy = mu1 - ya;
        if (mdx > halfS) mdx -= S; else if (mdx < -halfS) mdx += S;
        if (mdy > halfS) mdy -= S; else if (mdy < -halfS) mdy += S;
        mx += (1 - hm) * mdx; my += (1 - hm) * mdy;
        // Contact at R_CONT × its weight, the way's customs at R_ATT, the media at their rate, the states.
        const ra = k === CITY ? 0 : R_ATT, rt = R_CONT * r + ra + gam + rs;
        let ox = 0, oy = 0;
        if (rt > 0) {
          const kk = (1 - fastExpNeg(rt * dt)) / rt;
          let ax = 0, ay = 0;
          if (ra > 0) {
            ax = att[2 * k] - xa; ay = att[2 * k + 1] - ya;
            if (ax > halfS) ax -= S; else if (ax < -halfS) ax += S;
            if (ay > halfS) ay -= S; else if (ay < -halfS) ay += S;
            ax *= ra; ay *= ra;
          }
          ox = kk * (R_CONT * tx + ax + gam * mx + sx);
          oy = kk * (R_CONT * ty + ay + gam * my + sy);
        }
        const z1 = 2 * rt * dt, ou1 = z1 > 1e-6 ? (1 - fastExpNeg(z1)) / (2 * rt) : dt;
        const sd = fw > 0 ? Math.sqrt(fw * ID_SIG2 * ou1) : 0;
        let sf = 0;
        if (K) {
          const r2 = ra + gam + rs, z2 = 2 * r2 * dt, ou2 = z2 > 1e-6 ? (1 - fastExpNeg(z2)) / (2 * r2) : dt;
          sf = Math.sqrt((1 - fw) * ID_SIG2 * ou2);
        }
        Xn[2 * a] = xa + ox + (sd > 0 ? sd * rng.normal() : 0) + (K ? sf * K[2 * c] : 0);
        Xn[2 * a + 1] = ya + oy + (sd > 0 ? sd * rng.normal() : 0) + (K ? sf * K[2 * c + 1] : 0);
      }
    }
    // Each elite toward its commoners at a = 1/T_DYN + K_CULL ψ (its own taking their ways; stress's renewal from below)
    // and toward its ruler's point at b, the ruler's officials, planters and garrisons sent from its capital
    // (Polities.renew), exactly toward their weighted mean.
    const eX = this.eX, psi = pp.classes ? pp.classes.psi : null, ru = pp.pol && pp.pol.list ? pp.pol : null;
    for (let c = 0; c < nL; c++) {
      if (!(N[c] > 0)) { this.lead[c] = -1; continue; }
      const ra = 1 / P.T_DYN + P.K_CULL * (psi ? psi[c] : 0), rb = ru ? ru.renew(c) : 0, rx = rb > 0 ? ru.list[ru.rk].X : null;
      const o = c * WAYS, fe = 1 - fastExpNeg(dt * (ra + rb)), wa = ra / (ra + rb), wb = 1 - wa;
      for (let k = 0; k < WAYS; k++) {
        const a = o + k;
        if (!(W[a] > 1e-12 * N[c])) continue;
        X[2 * a] = mod(Xn[2 * a], S); X[2 * a + 1] = mod(Xn[2 * a + 1], S);
        for (let i = 0; i < 2; i++) { const e = eX[2 * a + i], v = e + fe * (wa * wrap(X[2 * a + i] - e, S) + (rx ? wb * wrap(rx[i] - e, S) : 0)); eX[2 * a + i] = mod(v, S); }
      }
      this.lead[c] = W[o + CITY] > 0 ? o + CITY : this.main(c);
    }
  }

  /** Cell c's most peopled way (its slot). */
  main(c) {
    const W = this.W, o = c * WAYS;
    let best = o;
    for (let s = o + 1; s < o + WAYS; s++) if (W[s] > W[best]) best = s;
    return best;
  }
  /** How alike two cells' learned identities are, 1 at none apart, 1/(1 + (d/D_SIM)²). */
  sim(c, d) {
    const a = this.lead[c], b = this.lead[d];
    return a < 0 || b < 0 ? 1 : 1 / (1 + this.d2(a, b) / (this.pp.P.D_SIM * this.pp.P.D_SIM));
  }
  /** How alike cell c's learned identity is to a point x on the torus (a state's own: src/engine/polities.js), as `sim`. */
  simX(c, x) {
    const a = this.lead[c];
    if (a < 0) return 1;
    const S = this.pp.P.TOR, dx = wrap(this.X[2 * a] - x[0], S), dy = wrap(this.X[2 * a + 1] - x[1], S), D = this.pp.P.D_SIM;
    return 1 / (1 + (dx * dx + dy * dy) / (D * D));
  }
  /**
   * Learning's copying from d into c, by how alike they are (ID_COPY of the way to none), as c's learning
   * comes to texts (past writing's Z_ID0): before them it's oral, and bilingual neighbours carry it as
   * production's tacit copying is carried. (From the first, it held the foragers' mosaic apart and
   * farming came ~10 kyr later.)
   */
  copyW(c, d, k = this.copyK(c)) { return k > 1e-6 ? 1 - k * (1 - this.sim(c, d)) : 1; }
  /** c's own part of `copyW`: how far its learning has come to texts, × ID_COPY. */
  copyK(c) { const P = this.pp.P; return P.ID_COPY * (1 / (1 + Math.exp(-(this.pp.zl[c] - P.Z_ID0) / 0.25))); }
  /** Trade's kernel between two places, by a common language: × (1 + CL sim)/(1 + CL). */
  tradeW(c, d) { const k = this.pp.P.CL_TRADE; return k > 0 ? (1 + k * this.sim(c, d)) / (1 + k) : 1; }

  /**
   * The effective number of peoples: Leinster and Cobbold's similarity-sensitive diversity of order 2,
   * ²D = 1/Σᵢⱼ pᵢ pⱼ Zᵢⱼ, Zᵢⱼ = e^{−d²/(2 D_HILL²)}, over the points binned by D_HILL on the torus (each
   * bin's people at its centre): at most (TOR/D_HILL)² bins, so exact.
   */
  count() {
    const pp = this.pp, P = pp.P, S = P.TOR, h = P.D_HILL, nb = Math.max(1, Math.round(S / h)), W = this.W, X = this.X;
    const bins = new Float64Array(nb * nb);
    let all = 0;
    for (let s = 0; s < WAYS * pp.nL; s++) {
      const w = W[s];
      if (!(w > 0)) continue;
      const i = Math.floor(X[2 * s] / S * nb) % nb, j = Math.floor(X[2 * s + 1] / S * nb) % nb;
      bins[i * nb + j] += w; all += w;
    }
    if (!(all > 0)) return (this.nPeoples = 0);
    const at = [];
    for (let b = 0; b < nb * nb; b++) if (bins[b] > 0) at.push(b);
    const s2 = 2 * h * h, step = S / nb;
    let z = 0;
    for (const a of at) for (const b of at) {
      const dx = wrap(((a / nb | 0) - (b / nb | 0)) * step, S), dy = wrap(((a % nb) - (b % nb)) * step, S);
      z += bins[a] * bins[b] / (all * all) * Math.exp(-(dx * dx + dy * dy) / s2);
    }
    return (this.nPeoples = 1 / z);
  }

  /**
   * The Culture map's fields, four vec4s a cell of the people's grid (the globe's identity fields, the States
   * map's too: src/engine/polities.js, ID): its largest way's point as (cos, sin) of each axis' angle (the hatch's
   * 2θ and the hue's), its second's the same scaled by the second's share of the cell's people, and the fishers'
   * parcels (a share of the cell; `People.drawn`); the fourth unused.
   */
  drawn(out = null) {
    const pp = this.pp, n = pp.planet.grid.n, S = pp.P.TOR, W = this.W, X = this.X, tw = 2 * Math.PI / S;
    out = out || new Float32Array(16 * n); out.fill(0);
    for (let c = 0; c < pp.nL; c++) {
      const o = 16 * pp.cells[c];
      out[o + 8] = pp.fishU ? pp.fishU[c] : 0;
      if (!(pp.Ntot[c] > 0) || !(this.T[c] > 0)) continue;
      let a = -1, b = -1;
      for (let s = c * WAYS; s < c * WAYS + WAYS; s++) { if (!(W[s] > 0)) continue; if (a < 0 || W[s] > W[a]) { b = a; a = s; } else if (b < 0 || W[s] > W[b]) b = s; }
      if (a < 0) continue;
      out[o] = Math.cos(tw * X[2 * a]); out[o + 1] = Math.sin(tw * X[2 * a]); out[o + 2] = Math.cos(tw * X[2 * a + 1]); out[o + 3] = Math.sin(tw * X[2 * a + 1]);
      if (b >= 0) {
        const f = W[b] / this.T[c];
        out[o + 4] = f * Math.cos(tw * X[2 * b]); out[o + 5] = f * Math.sin(tw * X[2 * b]); out[o + 6] = f * Math.cos(tw * X[2 * b + 1]); out[o + 7] = f * Math.sin(tw * X[2 * b + 1]);
      }
    }
    return out;
  }
}
