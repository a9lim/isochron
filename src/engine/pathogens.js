// Pathogens (batch 4a; docs/MODEL.md, docs/ROADMAP.md): what people catch from their animals and from
// each other. Marks: standard, synthesis, speculation; the whole is synthesis and its values speculation,
// the sources from memory.
//
// A table like the crops' packages (a9): each pathogen is born at an origin, where people meet animals
// (their herds, the wild), with traits drawn broadly at its birth: how well it passes (R0), how long a case
// is infectious (D, a week to a chronic infection's years), how fast immunity wanes (ω), how many of the
// never-exposed it kills (its virulence v), how much of its passing needs a vector that wants warm, wet
// months (x), and how strongly it lives on outside people (its reservoir r) in a host, the herds or the
// wild by what its origin had, whose range is a climate envelope about its origin's (as a crop package's
// suitability is), joined to the origin by land within R_ENV σ of it (`range`, batch 4b: a host doesn't cross
// the climates it can't live in, so the Old World's tropical hosts and the New's stay apart). Nothing names a kind: a crowd disease, a plague and a fever are regions of these
// traits, and the world selects which persist (the stages from an animal's pathogen to a human one:
// Wolfe, Dunavan and Diamond 2007, from memory). Most die out at once.
//
//   passing      at place c, R = R0 κ_c [(1 − x) + x vec_c]: κ the crowding, (ρ/(ρ + RHO_PATH))^Q_PATH ×
//                (1 + K_CITY u), ρ the people a km² and u the city's share of its food (synthesis); vec the
//                vectors' climate (People's H.path, warmth × wetness).
//   immunity     each place's susceptible share s of each pathogen. Births come in susceptible (less the
//                vaccinated, cov), immunity wanes at ω, infection takes them:
//                ds/dt = b (1 − cov − s) + ω (1 − s) − λ Z(R s) s,
//                Z(y) an epidemic's final size at reproduction y, z = 1 − e^{−y z} (Kermack and McKendrick,
//                standard), λ the epidemics' rate. Backward Euler over the step (the steps run from days to
//                2,000 years), exact where λ is none; the step's infections are backward Euler's own flux.
//   persistence  at the endemic balance a pool of N hosts holds I* = N (b + ω)(1 − 1/R) D infectious
//                (standard), and the pathogen persists as p = σ(ln(I*/I_MIN)/W_P): I_MIN from measles'
//                critical community size (~2.5–5 × 10⁵: Bartlett 1957, from memory), so an acute disease
//                needs a great connected people and a chronic one (D long) or one whose immunity wanes
//                persists among fewer. The pool is a trading market (src/engine/routes.js, one with fields)
//                with its trade partners' people by the kernel (the K_PATH it meets most, Routes.ppart) (faster travel merges the pools: Cliff and
//                Haggett on Iceland's measles, from memory); elsewhere a place and its land neighbours (a
//                band's contacts reach no further). It persists only where it is: p × (1 − e^{−I}), I the
//                pool's infectious at the step's start. Persisting, λ = Λ_END: s settles near 1/R, children
//                carry it, and its deaths are b (1 − 1/R) v.
//   introduction where it doesn't persist, epidemics come with infectious travellers: λ = Λ_I × Σ contact ×
//                prevalence (infections a person a year × D) over the trade's partners (contact as
//                knowledge's copying reads it, Routes.part, × e^{−T/(D G_TRANS)}: a traveller must arrive while
//                the infection lasts, T the journey (Routes.years: coasting craft's slow voyages, the ocean-going ship's
//                by navigation, steam's) and G_TRANS the generations a ship's company
//                or a caravan carries on the way, so an acute disease crosses an ocean only as ships grow fast:
//                Cliff and Haggett's measles reaching the islands with steam, from memory; the partners' hosts in
//                persistence alike) and the land neighbours in other pools (K_LAND
//                κ κ' over the neighbours), the reservoir's spillover Λ_R r env host, and its origin's pool
//                at its birth. Where a pool's introductions are rarer than one a step, each step draws
//                whether one came (a seeded stream, people:pathogens), and an epidemic of final size Z
//                strikes at once; otherwise they're the mean. So plagues come as events, and endemic
//                diseases as rates.
//   naive        each place's share e that has had it (or been vaccinated): births come in naive but for the
//                vaccinated, infection takes the naive at the susceptibles' rate,
//                de/dt = b (cov − e) + λ Z(R s) (1 − e),
//                and the naive are always among the susceptibles (1 − e ≤ s; the rest of them are those
//                whose immunity waned).
//   deaths       v (1 + K_COLL S^Q_COLL (1 − med)) a first case and K_RE of that a case again (partial immunity:
//                a waning pathogen's reinfections are milder; synthesis), S the place's virgin soil: its grown
//                taken sick for the first time by cases brought in, ι (1 − e e^{b A_NURSE})⁺ × the never-exposed's
//                attack (ι the introductions' share of the force, 1 in an introduction's epidemic: an endemic
//                pool's own cases are none; the exposed taken to be the grown first: no ages), with its recent
//                pathogens' fading over T_SICK (a crowd's endemic pathogens take its children; a pathogen new to
//                the place, or gone longer than a life, all ages at once) (virgin-soil epidemics' excess: the
//                sick nurse the sick and the fields go untended, worst when the diseases come together, as the
//                Old World's came to the Americas within decades; Crosby, from memory; med medicine's reach,
//                People.modern: care and industry's logistics end it), at
//                most every case; a rate over the step, × medicine. People's `demography` already stood for the
//                diseases a people usually bears (up to F_DIS of its deaths, the well-fed floor's and the
//                density's), so the pathogens' deaths take the place of each place's usual, its own pathogens'
//                deaths over T_USUAL, by a soft maximum: they move the people where they pass it (a plague, a
//                people meeting diseases it never had), and a people whose diseases settle in recovers as its
//                usual rises to meet them. The elites die of it as the commoners do.
//   vaccination  cov = V_COV × medicine's reach (People.modern) × e^{−ω/Ω_VAC}: lasting immunity can be
//                given. Past 1 − 1/R wherever it passes, a pathogen goes (eradication).
//   carried      migrants carry their susceptibility as they carry who they are (People.diffuse, flee,
//                voyages, captives): settlers from where a pathogen is endemic come immune, and those they meet don't.
//   strangers    (batch 4b; Curtin's settler mortality, from memory) a stranger from place a at place b dies at
//                m = Σ f_b v [n_a (1 + K_ADULT) + K_RE (s_a − n_a)] a year, f_b = inf/s the force of infection on b's
//                susceptible, n_a = 1 − e_a a's naive share (an adult's first case, as a virgin people's) and
//                s_a − n_a those whose immunity waned, × a's medicine (People.mortF) and quinine past Z_QUIN; a tour
//                of T_TOUR years keeps 1/(1 + m T_TOUR) of those sent (a garrison, its officials, settlers' first
//                years: `seasoning`), so the states' power projected (src/engine/polities.js) and the settlers
//                crossing the sea (People.diffuse) go where their people survive.
//   births       a hazard a year at each place, H_SPILL × N × (its herds + K_WILD × its wild hosts) × κ, the
//                wild hosts W_WILD + (1 − W_WILD) vec (the warm, wet tropics hold the most: the pathogens'
//                latitudinal gradient, standard). One that can't pass at its origin (R ≤ 1) with no
//                reservoir there is stillborn. The table holds P_MAX; one with no case for T_IDLE is gone, and
//                when it's full a new one takes the least active's slot if that one held under N_EVICT cases a year.
import { stream } from '../rng.js';
import { fastExpNeg } from './fastmath.js';

// The final size, tabulated: Z(y) for y from 1 to ZX in steps of (ZX − 1)/ZN, the threshold's series below 1 + ZS.
const ZN = 1 << 15, ZX = 64, ZS = 0.01, ZT = new Float64Array(ZN + 1), ZI = ZN / (ZX - 1);
/** The positive root of z = 1 − e^{−y z} (y > 1; none at or below 1), by Newton from 1 (f is convex: monotone). */
export function finalSizeExact(y) {
  if (!(y > 1)) return 0;
  let z = 1;
  for (let i = 0; i < 200; i++) {
    const e = Math.exp(-y * z), zn = z - (z - 1 + e) / (1 - y * e);
    if (!(Math.abs(zn - z) > 1e-15)) return zn;
    z = zn;
  }
  return z;
}
for (let k = 1; k <= ZN; k++) ZT[k] = finalSizeExact(1 + k / ZI);
/** An epidemic's final size at reproduction y: the share of the susceptibles it infects. */
export function finalSize(y) {
  if (!(y > 1)) return 0;
  if (y >= ZX) return 1 - Math.exp(-y);
  const d = y - 1;
  if (d < ZS) return d * (2 - d * (8 / 3 - d * 28 / 9));   // the threshold's series
  const x = d * ZI, k = x | 0, f = x - k;
  return ZT[k] + f * (ZT[k + 1] - ZT[k]);
}
/** dZ/dy at y, from z (implicit differentiation: z(1 − z)/(1 − y(1 − z)); 2 at the threshold). */
function dFinal(y, z) {
  if (!(z > 1e-6)) return y > 1 ? 2 : 0;
  const d = 1 - y * (1 - z);
  return d > 1e-9 ? z * (1 - z) / d : 2;
}

/**
 * The susceptible share after a step dt: ds/dt = b (1 − cov − s) + ω (1 − s) − λ Z(R s) s. Exact where λ is
 * none or R ≤ 1 (linear), else backward Euler (g(s) = s − s0 − dt (…) is increasing, its root in [0, 1]:
 * Newton within a bracket).
 */
export function susceptible(s0, dt, b, om, cov, lam, R) {
  const a = b + om, src = b * (1 - cov) + om;
  if (!(lam > 0) || !(R > 1)) {
    if (!(a > 0)) return s0;
    if (s0 === 1 && cov === 0) return 1;
    const se = src / a;
    return se + (s0 - se) * Math.exp(-a * dt);
  }
  // If both s0 and the linear equilibrium se lie at or below 1/R, then R * s <= 1 throughout the step so Z(R * s) === 0 identically.
  if (R * s0 <= 1) {
    if (!(a > 0)) return s0;
    const se = src / a;
    if (R * se <= 1) return se + (s0 - se) * Math.exp(-a * dt);
  }
  let lo = 0, hi = 1, s = s0 < 0 ? 0 : s0 > 1 ? 1 : s0;
  for (let i = 0; i < 30; i++) {
    const y = R * s, z = finalSize(y), g = s - s0 - dt * (src - a * s - lam * z * s);
    if (g > 0) hi = s; else lo = s;
    if ((g > -1e-6 && g < 1e-6) || hi - lo < 1e-6) break;
    const gp = 1 + dt * (a + lam * (z + s * R * (y > 1 ? dFinal(y, z) : 0)));
    let sn = s - g / gp;
    if (!(sn > lo && sn < hi)) sn = 0.5 * (lo + hi);
    s = sn;
  }
  return s;
}

/** A pool's chance of keeping a pathogen circulating: σ(ln(I⋆ / I_MIN)/W_P), I⋆ = N (b + ω)(1 − 1/R) D its infectious at the endemic balance. */
export function persistence(N, b, om, R, D, P) {
  if (!(R > 1) || !(N > 0)) return 0;
  const I = N * (b + om) * (1 - 1 / R) * D, x = P.I_MIN / I;
  return 1 / (1 + (P.W_P === 0.5 ? x * x : Math.pow(x, 1 / P.W_P)));
}

const lnU = (r, a, b) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * r.uniform());
const S_EPS = 1e-3;   // the susceptible share below which the force of infection on them is read at it (strangers)

export class Pathogens {
  /** For a People `pp` (src/engine/people.js). */
  constructor(pp) {
    this.pp = pp;
    const nL = pp.nL, K = pp.P.P_MAX;
    this.K = K;
    this.live = [];                              // the table's living pathogens, each with its slot
    this.past = [];                              // those gone (their traits and toll: the surveys')
    this.slots = new Array(K).fill(null);
    this.s = new Float64Array(K * nL).fill(1);   // each slot's susceptible share a place (slot-major: j nL + c)
    this.e = new Float64Array(K * nL);           // its share that has had it or been vaccinated (not naive)
    this.inf = new Float64Array(K * nL);         // its infections a person a year over the last step
    this.d = new Float64Array(nL);               // deaths a person a year, before medicine, over the step
    this.usual = new Float64Array(nL);           // each place's usual: its pathogens' deaths over T_USUAL (People's demography: what its deaths already stood for)
    this.sick = new Float64Array(nL);            // each place's recent virgin soil: the never-exposed shares its arrivals took sick, fading over T_SICK (the excess's)
    this.sickNew = new Float64Array(nL);         // and this step's, added at its end
    this.dtLast = 0;
    this.kap = new Float64Array(nL); this.med = new Float64Array(nL); this.wild = new Float64Array(nL); this.anim = new Float64Array(nL); this.hz = new Float64Array(nL); this.lam = new Float64Array(nL); this.Rc = new Float64Array(nL);
    this.acc = 0;                                // the years owed (stepped every DT_PATH at least: their state moves over years)
    this.rng = stream(pp.planet.seed, 'people:pathogens');
    this.n = 0; this.born = 0; this.still = 0; this.full = 0; this.gone = 0;   // ids given, those that took hold, stillborn, with no slot, gone
    this.deaths = 0;                             // the step's deaths (people, before medicine)
    // Migrants' accumulators over a spread's substep (`flow`, `settle`).
    this.inN = new Float64Array(nL); this.outN = new Float64Array(nL); this.inS = new Float64Array(K * nL); this.inE = new Float64Array(K * nL);
    this.mark = new Uint8Array(nL); this.touched = new Int32Array(nL); this.nT = 0;
    this._stepVer = 0; this._strVer = -1; this._strNm = -1;
  }

  /** The herds' and the wild's host here (0–1) for a pathogen whose host is the herds by hw. */
  host(c, hw) { return hw * this.anim[c] + (1 - hw) * this.wild[c]; }
  /** A pathogen's host envelope at c: Gaussian in the climate about its origin's (CLIM_S × ENV_W). */
  env(q, c) {
    const x = this.pp.H.clim, S = this.pp.P.CLIM_S, w = this.pp.P.ENV_W;
    let d2 = 0;
    for (let k = 0; k < 4; k++) { const d = (x[4 * c + k] - q.clim[k]) / (S[k] * w); d2 += d * d; }
    return Math.exp(-0.5 * d2);
  }
  /**
   * A reservoir's host's range (batch 4b): the places joined to its origin by land through its climate envelope
   * (env past e^{−R_ENV²/2}: a host doesn't cross the climates it can't live in, so the tropics' wild hosts of
   * the Old World and the New stay apart). 1 in range, 0 out.
   */
  range(q) {
    const pp = this.pp, E = pp.E, nL = pp.nL, lo = Math.exp(-0.5 * pp.P.R_ENV * pp.P.R_ENV), out = new Uint8Array(nL), ev = new Float32Array(nL), st = [q.c];
    out[q.c] = 1; ev[q.c] = 1;
    while (st.length) {
      const c = st.pop();
      for (let e = E.off[c]; e < E.off[c + 1]; e++) {
        const d = E.nb[e];
        if (E.hop[e] || out[d]) continue;
        const v = this.env(q, d);
        if (!(v > lo)) continue;
        out[d] = 1; ev[d] = v; st.push(d);
      }
    }
    q.envVal = ev;
    return out;
  }
  /** R at c, from its crowding. */
  R(q, c) { return q.R0 * this.kap[c] * (1 - q.x + q.x * this.pp.H.path[c]); }

  /** New pathogens over dt: spillovers where people meet animals, each with traits drawn at its birth. */
  births(dt, poolOf) {
    const pp = this.pp, P = pp.P, nL = pp.nL, N = pp.Ntot, hz = this.hz, r = this.rng;
    let Ht = 0;
    for (let c = 0; c < nL; c++) { const h = N[c] > 0 ? P.H_SPILL * N[c] * (this.anim[c] + P.K_WILD * this.wild[c]) * this.kap[c] : 0; hz[c] = h; Ht += h; }
    if (!(Ht > 0)) return;
    // How many over the step (Poisson, at most SPILL_MAX).
    const L = Math.exp(-Ht * dt);
    let n = 0;
    for (let p = r.uniform(); p > L && n < P.SPILL_MAX; p *= r.uniform()) n++;
    for (let i = 0; i < n; i++) {
      let x = r.uniform() * Ht, c = 0;
      for (; c < nL - 1; c++) { x -= hz[c]; if (x <= 0) break; }
      const an = this.anim[c], wl = P.K_WILD * this.wild[c];
      const q = {
        id: this.n++, t: pp.t, c, slot: -1,
        R0: Math.exp(Math.log(P.R0_MED) + P.R0_SIG * r.normal()), D: lnU(r, P.D_PATH[0], P.D_PATH[1]), om: lnU(r, P.OM_PATH[0], P.OM_PATH[1]),
        v: lnU(r, P.V_PATH[0], P.V_PATH[1]), x: r.uniform(), r: r.uniform() < P.F_RES ? lnU(r, P.R_RES, 1) : 0, hw: an + wl > 0 ? an / (an + wl) : 0,
        clim: Float32Array.from(pp.H.clim.subarray(4 * c, 4 * c + 4)), last: pp.t, cases: 0, dead: 0, peak: 0, rate: Infinity,
      };
      if (!(this.R(q, c) > 1) && !(q.r * this.host(c, q.hw) > P.R_EPS)) { this.still++; continue; }
      if (q.r > 0) q.range = this.range(q);
      // A full table gives a new pathogen the slot of its least active, if that one's last step held fewer than N_EVICT cases a year.
      let j = this.slots.indexOf(null);
      if (j < 0) {
        let w = null;
        for (const x of this.live) if (!w || x.rate < w.rate) w = x;
        if (!w || !(w.rate < P.N_EVICT)) { this.full++; continue; }
        this.retire(w); j = w.slot;
      }
      q.slot = j; this.slots[j] = q; this.live.push(q); this.born++;
      q.seed = poolOf(c);   // its origin's pool has its first epidemic this step
    }
  }

  /**
   * The step (People.step, before births and deaths): new pathogens, then each one's susceptibles over dt,
   * its infections and its deaths; `d` the deaths a person a year (before medicine) for `demography`.
   * `rt` the routes (null before any market).
   */
  step(dt0, rt) {
    const pp = this.pp, P = pp.P, nL = pp.nL, N = pp.Ntot, H = pp.H, E = pp.E, b = pp.bR, u = pp.cityShare, kap = this.kap;
    // Every DT_PATH years at least (1.5 yr during sub-year industrial/AI steps); the deaths' rate held between.
    const minDt = pp.t > 0 && pp.econ && pp.econ.on && dt0 < 1 ? Math.max(P.DT_PATH, 1.5) : P.DT_PATH;
    this.acc += dt0;
    if (this.acc < minDt) return;
    const dt = this.acc;
    this.acc = 0;
    this._stepVer++;
    // The usual moves toward the last step's deaths over T_USUAL (exact), before this step's are found; the recent
    // virgin soil fades over T_SICK.
    if (this.dtLast > 0) { const k = Math.exp(-this.dtLast / P.T_USUAL), d = this.d, us = this.usual; for (let c = 0; c < nL; c++) us[c] = d[c] + (us[c] - d[c]) * k; }
    { const k = Math.exp(-dt / P.T_SICK), sk = this.sick; for (let c = 0; c < nL; c++) sk[c] *= k; this.sickNew.fill(0); }
    this.dtLast = dt;
    for (let c = 0; c < nL; c++) {
      const rho = N[c] / H.area[c];
      kap[c] = N[c] > 0 ? Math.pow(rho / (rho + P.RHO_PATH), P.Q_PATH) * (1 + P.K_CITY * (u ? u[c] : 0)) : 0;
      this.wild[c] = P.W_WILD + (1 - P.W_WILD) * H.path[c];
      this.anim[c] = N[c] > 0 ? pp.animHere(c) : 0;
      this.med[c] = N[c] > 0 && pp.econ.on ? pp.modern(c) : 0;
    }
    // The pools: a trading market's people (src/engine/routes.js: those with fields, Routes.active), and
    // elsewhere each place with its land neighbours (a band's contacts reach no further).
    const routes = !!(rt && rt.ppart && rt.mN && rt.mF && rt.mN.length === rt.nm), mo = routes ? rt.marketOf : null, off = routes ? rt.nm : 0, np = off + nL;
    const pool = this.pool || (this.pool = new Int32Array(nL));
    for (let c = 0; c < nL; c++) pool[c] = routes && rt.mF[mo[c]] > 0 ? mo[c] : off + c;
    this.births(dt, c => pool[c]);
    this.d.fill(0); this.deaths = 0;
    if (!this.live.length) return;
    const sc = this.sc && this.sc.np === np ? this.sc : (this.sc = { np, N: new Float64Array(np), B: new Float64Array(np), K0: new Float64Array(np), K1: new Float64Array(np), A: new Float64Array(np), L: new Float64Array(np), p: new Float64Array(np), pre: new Float64Array(np), ev: new Int8Array(np), activePools: new Int32Array(np) });
    const pN = sc.N, pB = sc.B, pK0 = sc.K0, pK1 = sc.K1, pA = sc.A, pL = sc.L, pP = sc.p, pre = sc.pre, ev = sc.ev, lam = this.lam, s = this.s, e = this.e, inf = this.inf, r = this.rng;
    const KP = routes ? rt.C.K_PATH : 0, NM = routes ? rt.C.N_MEET : 0, pk = routes ? rt.ppart.k : null, pw = routes ? rt.ppart.w : null, mN = routes ? rt.mN : null;
    // Each place's land neighbours in other pools, and their weights, K_LAND κ κ' over its neighbours (once a step).
    const nbO = this.nbO || (this.nbO = new Int32Array(nL + 1)), nbI = this.nbI || (this.nbI = new Int32Array(E.off[nL])), nbW = this.nbW || (this.nbW = new Float64Array(E.off[nL]));
    const alive = this.alive || (this.alive = new Int32Array(nL));
    const nbSum = this.nbSum || (this.nbSum = new Float64Array(nL));
    const vec = H.path, eA = this.eA || (this.eA = new Float64Array(nL));
    pN.fill(0); pB.fill(0); pK0.fill(0); pK1.fill(0);
    let m = 0, nAlive = 0;
    for (let c = 0; c < nL; c++) {
      nbO[c] = m;
      const nc = N[c];
      if (!(nc > 0)) continue;
      alive[nAlive++] = c;
      const k = pool[c], kc = kap[c];
      pN[k] += nc; pB[k] += nc * b[c];
      const nkc = nc * kc;
      pK0[k] += nkc; pK1[k] += nkc * vec[c];
      eA[c] = Math.exp(b[c] * P.A_NURSE);
      let dg = 0, nbs = 0;
      for (let ei = E.off[c], ee = E.off[c + 1]; ei < ee; ei++) if (!E.hop[ei]) { dg++; nbs += N[E.nb[ei]]; }
      nbSum[c] = nbs;
      if (dg > 0) {
        const fac = P.K_LAND * kc / dg;
        for (let ei = E.off[c], ee = E.off[c + 1]; ei < ee; ei++) {
          if (E.hop[ei]) continue;
          const nb = E.nb[ei];
          if (!(N[nb] > 0) || pool[nb] === k) continue;
          nbI[m] = nb; nbW[m] = fac * kap[nb]; m++;
        }
      }
    }
    nbO[nL] = m;
    const actPools = sc.activePools;
    let nActPools = 0;
    for (let k = 0; k < np; k++) if (pN[k] > 0) actPools[nActPools++] = k;
    // Each trading market's partners' journey (years): cached until trade/routes refresh.
    const Tk = routes ? (this.Tk && this.Tk.length === rt.nm * KP ? this.Tk : (this.Tk = new Float64Array(rt.nm * KP))) : null;
    if (routes) {
      const tkKey = `${rt.nm}|${rt.tTrade}|${rt.key}`;
      if (this.tkKey !== tkKey) {
        const mS = rt.mS, mZ = rt.mZ, nu = rt.mNu;
        for (let k = 0; k < rt.nm; k++) for (let i = 0; i < KP; i++) {
          const j = pk[k * KP + i];
          if (j < 0) break;
          Tk[k * KP + i] = rt.years(k, j, nu ? Math.max(nu[k], nu[j]) : 0, mS ? Math.max(mS[k], mS[j]) : 0, rt.reach(Math.max(mZ[k], mZ[j])));
        }
        this.tkKey = tkKey;
      }
    }
    const Rc = this.Rc, anim = this.anim, wild = this.wild, med = this.med, sick = this.sick, sickNew = this.sickNew, dArr = this.d;
    const L_INTRO = P.L_INTRO, L_RES = P.L_RES, L_END = P.L_END, V_COV = P.V_COV, K_COLL = P.K_COLL, Q_COLL = P.Q_COLL, K_RE = P.K_RE, G_TRANS = P.G_TRANS;
    for (const q of this.live) {
      const o = q.slot * nL, D = q.D, om = q.om, R0 = q.R0, x1 = 1 - q.x, x = q.x, qr = q.r, qhw = q.hw, qhw1 = 1 - qhw;
      const qRange = q.range, qEnv = q.envVal;
      const hasCases = q.rate > 0 || q.seed >= 0;
      for (let pi = 0; pi < nActPools; pi++) { const k = actPools[pi]; pA[k] = 0; pL[k] = 0; }
      if (hasCases) {
        for (let ai = 0; ai < nAlive; ai++) {
          const c = alive[ai], ic = inf[o + c];
          if (ic > 0) pA[pool[c]] += N[c] * ic;
        }
        const invDG = 1 / (D * G_TRANS);
        // Each pool's persistence (its hosts in contact) and its partners' prevalence.
        for (let pi = 0; pi < nActPools; pi++) {
          const k = actPools[pi], nk = pN[k];
          // (Where the pool has none infectious its persistence is none, × 1 − e^0, so its hosts in contact aren't
          // needed, and only the partners that have it add to its prevalence: the same sums, skipping their zeros.)
          let Nc = nk, pr = 0;
          const here = pA[k] > 0;
          if (k < off) {
            const base = k * KP;
            for (let i = 0; i < KP; i++) {
              const j = pk[base + i];
              if (j < 0) break;
              const has = pN[j] > 0 && pA[j] > 0;
              if (!here && !has) continue;
              // A traveller must arrive while the infection lasts: e^{−T/(D G_TRANS)}, the party carrying G_TRANS generations.
              const w = pw[base + i] * fastExpNeg(Tk[base + i] * invDG);
              Nc += w * (mN[j] + NM);
              if (has) pr += w * pA[j] / pN[j] * D;
            }
          } else if (here) { Nc += nbSum[k - off]; }
          // Persisting needs it there: the pool's infectious at the step's start, I = Σ N inf D, as a soft
          // presence 1 − e^{−I}.
          if (here) {
            const Rk = R0 * (x1 * pK0[k] + x * pK1[k]) / nk;
            pP[k] = persistence(Nc, pB[k] / nk, om, Rk, D, P) * (1 - fastExpNeg(pA[k] * D));
          } else pP[k] = 0;
          pre[k] = pr;
        }
      } else {
        for (let pi = 0; pi < nActPools; pi++) { const k = actPools[pi]; pP[k] = 0; pre[k] = 0; }
      }
      // Each place's introductions a year from outside its pool: its pool's partners, its land neighbours in
      // other pools, the reservoir.
      if (hasCases || qr > 0) {
        for (let ai = 0; ai < nAlive; ai++) {
          const c = alive[ai], k = pool[c];
          let l = 0;
          if (hasCases) {
            let ln = 0;
            for (let i = nbO[c], ee = nbO[c + 1]; i < ee; i++) ln += nbW[i] * inf[o + nbI[i]];
            l = L_INTRO * (pre[k] + ln * D);
          }
          if (qr > 0 && (!qRange || qRange[c])) {
            const hs = qhw * anim[c] + qhw1 * wild[c];
            if (hs > 0) l += L_RES * qr * hs * (qEnv ? qEnv[c] : this.env(q, c));
          }
          lam[c] = l;
          if (l > 0) pL[k] += N[c] * l;
        }
      } else {
        for (let ai = 0; ai < nAlive; ai++) lam[alive[ai]] = 0;
      }
      // Each pool's introductions as events (rarer than one a step) or as their mean.
      for (let pi = 0; pi < nActPools; pi++) {
        const k = actPools[pi];
        ev[k] = -1;
        const le = (1 - pP[k]) * pL[k] / pN[k];
        if (k === q.seed) ev[k] = 1;
        else if (le * dt < 1) ev[k] = le > 0 && r.uniform() < 1 - Math.exp(-le * dt) ? 1 : 0;
      }
      q.seed = -1;
      // Each place's susceptibles over the step; its infections and deaths.
      let cases = 0, dead = 0;
      const vacE = Math.exp(-om / P.OM_VAC), vCovE = V_COV * vacE, invDt = 1 / dt;
      for (let c = 0; c < nL; c++) {
        const nc = N[c];
        if (!(nc > 0)) { inf[o + c] = 0; continue; }
        const k = pool[c], p = pP[k], evk = ev[k], s0 = s[o + c], e0 = e[o + c];
        const lmf = p * L_END + (evk < 0 ? (1 - p) * lam[c] : 0), cov = vCovE * med[c];
        // Fast path: no force of infection and no epidemic event — pure linear birth/waning/vaccination relaxation.
        if (lmf === 0 && evk !== 1) {
          inf[o + c] = 0;
          if (s0 === 1 && e0 === 0 && cov === 0) continue;
          const bc = b[c], a = bc + om, src = bc * (1 - cov) + om;
          let s1;
          if (!(a > 0)) s1 = s0;
          else if (s0 === 1 && cov === 0) s1 = 1;
          else { const se = src / a; s1 = se + (s0 - se) * fastExpNeg(a * dt); }
          let e1 = (e0 + dt * bc * cov) / (1 + dt * bc);
          const m1 = 1 - s1;
          if (e1 < m1) e1 = m1;
          if (e1 > 1) e1 = 1;
          s[o + c] = s1; e[o + c] = e1;
          continue;
        }
        const R = R0 * kap[c] * (x1 + x * vec[c]), bc = b[c];
        // The step's infections are backward Euler's own flux, dt λ Z(R s₁) s₁ (vaccination isn't infection),
        // the naive's dt λ Z (1 − e₁) of them; the never-exposed share by backward Euler at the same rate.
        let s1, z1 = 0;
        {
          const a = bc + om, src = bc * (1 - cov) + om;
          if (!(lmf > 0) || !(R > 1)) {
            if (!(a > 0)) s1 = s0;
            else if (s0 === 1 && cov === 0) s1 = 1;
            else { const se = src / a; s1 = se + (s0 - se) * fastExpNeg(a * dt); }
          } else if (R * s0 <= 1 && (a <= 0 || R * (src / a) <= 1)) {
            if (!(a > 0)) s1 = s0;
            else { const se = src / a; s1 = se + (s0 - se) * fastExpNeg(a * dt); }
          } else {
            let lo = 0, hi = 1, sv = s0 < 0 ? 0 : s0 > 1 ? 1 : s0;
            for (let it = 0; it < 20; it++) {
              const y = R * sv;
              let z;
              if (y <= 1) z = 0;
              else if (y >= ZX) z = 1 - fastExpNeg(y);
              else {
                const dy = y - 1;
                if (dy < ZS) z = dy * (2 - dy * (8 / 3 - dy * 28 / 9));
                else { const xf = dy * ZI, ki = xf | 0; z = ZT[ki] + (xf - ki) * (ZT[ki + 1] - ZT[ki]); }
              }
              z1 = z;
              const g = sv - s0 - dt * (src - a * sv - lmf * z * sv);
              if (g > 0) hi = sv; else lo = sv;
              if ((g > -1e-4 && g < 1e-4) || hi - lo < 1e-4) break;
              let dz = 0;
              if (y > 1) {
                if (!(z > 1e-6)) dz = 2;
                else { const dd0 = 1 - y * (1 - z); dz = dd0 > 1e-9 ? z * (1 - z) / dd0 : 2; }
              }
              const gp = 1 + dt * (a + lmf * (z + sv * R * dz));
              let sn = sv - g / gp;
              if (!(sn > lo && sn < hi)) sn = 0.5 * (lo + hi);
              const ds = sn - sv;
              sv = sn;
              if (ds > -1e-4 && ds < 1e-4) {
                const y2 = R * sv;
                if (y2 <= 1) z1 = 0;
                else if (y2 >= ZX) z1 = 1 - fastExpNeg(y2);
                else {
                  const dy2 = y2 - 1;
                  if (dy2 < ZS) z1 = dy2 * (2 - dy2 * (8 / 3 - dy2 * 28 / 9));
                  else { const xf2 = dy2 * ZI, ki2 = xf2 | 0; z1 = ZT[ki2] + (xf2 - ki2) * (ZT[ki2 + 1] - ZT[ki2]); }
                }
                break;
              }
            }
            s1 = sv;
          }
        }
        const lz = lmf > 0 && R > 1 ? lmf * z1 : 0;
        let e1 = (e0 + dt * (bc * cov + lz)) / (1 + dt * (bc + lz));
        let I = dt * lz * s1, In = dt * lz * (1 - e1);
        if (evk === 1 && R * s1 > 1) {
          const y = R * s1;
          let z;
          if (y >= ZX) z = 1 - fastExpNeg(y);
          else {
            const dy = y - 1;
            if (dy < ZS) z = dy * (2 - dy * (8 / 3 - dy * 28 / 9));
            else { const xf = dy * ZI, ki = xf | 0; z = ZT[ki] + (xf - ki) * (ZT[ki + 1] - ZT[ki]); }
          }
          const x0 = s1 * z, xn = (1 - e1 > 0 ? 1 - e1 : 0) * z;
          s1 -= x0; e1 += xn; I += x0; In += xn;
        }
        if (!(I > 0)) I = 0;
        if (In < 0) In = 0; else if (In > I) In = I;
        const m1 = 1 - s1;
        if (e1 < m1) e1 = m1;
        if (e1 > 1) e1 = 1;
        s[o + c] = s1; e[o + c] = e1; inf[o + c] = I * invDt;
        const intro = evk === 1 ? 1 : evk < 0 && lmf > 0 ? (1 - p) * lam[c] / lmf : 0;
        const vs = intro > 0 ? intro * Math.max(0, 1 - e0 * eA[c]) * Math.min(1, In / Math.max(1e-12, 1 - e0)) : 0;
        const sk0 = sick[c] + vs, sk = sk0 < 1 ? sk0 : 1;
        const coll = sk > 0 ? 1 + K_COLL * (Q_COLL === 2 ? sk * sk : Math.pow(sk, Q_COLL)) * (1 - med[c]) : 1;
        let dd = q.v * coll * (In + K_RE * (I - In));
        if (dd > I) dd = I;
        sickNew[c] += vs;
        dArr[c] += dd * invDt; cases += I * nc; dead += dd * nc;
      }
      q.cases += cases; q.dead += dead; this.deaths += dead; q.rate = cases * invDt;
      if (q.rate > q.peak) q.peak = q.rate;
      if (cases >= 1) q.last = pp.t + dt;
    }
    { const sk = this.sick, sn = this.sickNew; for (let c = 0; c < nL; c++) sk[c] += sn[c]; }
    // Those with no case for T_IDLE are gone; their slots are cleared for the next.
    for (let i = this.live.length - 1; i >= 0; i--) if (pp.t + dt - this.live[i].last > P.T_IDLE) this.retire(this.live[i]);
  }

  /** A pathogen gone: its slot cleared for the next (its traits and toll kept for the surveys). */
  retire(q) {
    const nL = this.pp.nL, o = q.slot * nL;
    this.s.fill(1, o, o + nL); this.e.fill(0, o, o + nL); this.inf.fill(0, o, o + nL);
    this.slots[q.slot] = null; this.live.splice(this.live.indexOf(q), 1); this.gone++; this.past.push(q);
  }

  /** n migrants from a into b within a spread's substep (People.diffuse): their susceptibility, settled at its end. */
  flow(a, b, n) {
    if (!this.live.length) return;
    const nL = this.pp.nL;
    if (!this.mark[b]) { this.mark[b] = 1; this.touched[this.nT++] = b; }
    if (!this.mark[a]) { this.mark[a] = 1; this.touched[this.nT++] = a; }
    this.inN[b] += n; this.outN[a] += n;
    for (const q of this.live) { const o = q.slot * nL; this.inS[o + b] += n * this.s[o + a]; this.inE[o + b] += n * this.e[o + a]; }
  }
  /** The substep's migrants mixed in, against the people N before it: s = (s (N − out) + in s')/(N − out + in), e alike. */
  settle(N) {
    if (!this.nT) return;
    const nL = this.pp.nL;
    for (let i = 0; i < this.nT; i++) {
      const c = this.touched[i], n = this.inN[c];
      if (n > 0) {
        const st = Math.max(0, N[c] - this.outN[c]);
        for (const q of this.live) {
          const o = q.slot * nL + c;
          this.s[o] = (this.s[o] * st + this.inS[o]) / (st + n); this.e[o] = (this.e[o] * st + this.inE[o]) / (st + n);
          this.inS[o] = 0; this.inE[o] = 0;
        }
      }
      this.inN[c] = 0; this.outN[c] = 0; this.mark[c] = 0;
    }
    this.nT = 0;
  }
  /** n people from a into b, holding Nb, at once (refugees, a voyage's founders). */
  mix(a, b, n, Nb) {
    const live = this.live;
    if (!live.length || !(n > 0)) return;
    const nL = this.pp.nL, m = Math.max(0, Nb), mn = m + n, s = this.s, e = this.e;
    for (let i = 0; i < live.length; i++) {
      const o = live[i].slot * nL;
      s[o + b] = (s[o + b] * m + n * s[o + a]) / mn; e[o + b] = (e[o + b] * m + n * e[o + a]) / mn;
    }
  }

  /**
   * Each market's hazard to strangers, by slot (K × nm, slot-major): its people's mean force of infection
   * on the susceptible, inf/s, × virulence (People-weighted over its places).
   */
  strangers(rt) {
    const pp = this.pp, nL = pp.nL, nm = rt.nm, N = pp.Ntot, mo = rt.marketOf, K = this.K;
    if (this._stepVer > 0 && this._strVer === this._stepVer && this._strNm === nm && this.hS && this.hS.length === K * nm) return this.hS;
    const h = this.hS && this.hS.length === K * nm ? this.hS : (this.hS = new Float64Array(K * nm));
    const w = this.hW && this.hW.length === nm ? this.hW : (this.hW = new Float64Array(nm));
    h.fill(0); w.fill(0);
    for (let c = 0; c < nL; c++) if (N[c] > 0) w[mo[c]] += N[c];
    for (const q of this.live) {
      const o = q.slot * nL, om = q.slot * nm;
      for (let c = 0; c < nL; c++) { const n = N[c]; if (n > 0 && this.inf[o + c] > 0) h[om + mo[c]] += n * q.v * this.inf[o + c] / Math.max(this.s[o + c], S_EPS); }
      for (let m = 0; m < nm; m++) if (w[m] > 0) h[om + m] /= w[m];
    }
    this._strVer = this._stepVer; this._strNm = nm;
    return h;
  }
  /** A stranger's case from place a's people, by slot (K): its naive share's first case (1 + K_ADULT) and its waned share's K_RE. */
  vulnerable(a, out = new Float64Array(this.K)) {
    const P = this.pp.P, nL = this.pp.nL;
    out.fill(0);
    for (const q of this.live) { const o = q.slot * nL + a, n = 1 - this.e[o]; out[q.slot] = n * (1 + P.K_ADULT) + P.K_RE * Math.max(0, this.s[o] - n); }
    return out;
  }
  /** The share of strangers from place a who outlast a tour of T_TOUR years at place b: 1/(1 + m T_TOUR), m their deaths a year there (× `mf`, their medicine). */
  seasoning(a, b, mf) {
    if (!this.live.length || !(mf > 0)) return 1;
    const P = this.pp.P, nL = this.pp.nL;
    let m = 0;
    for (const q of this.live) {
      const ob = q.slot * nL + b, f = this.inf[ob];
      if (!(f > 0)) continue;
      const oa = q.slot * nL + a, n = 1 - this.e[oa];
      m += q.v * f / Math.max(this.s[ob], S_EPS) * (n * (1 + P.K_ADULT) + P.K_RE * Math.max(0, this.s[oa] - n));
    }
    return 1 / (1 + m * mf * P.T_TOUR);
  }

  /** The pathogens circulating: those with a case in the last step. */
  circulating() { let n = 0; for (const q of this.live) if (q.last > this.pp.t - 1e-9) n++; return n; }
}
