// Dust wired into the planet (docs/MODEL.md). The balance itself is
// src/engine/dust.js (emission, transport, deposition; tested alone); this is
// where it takes its sources from the rest of the planet and where what it
// deposits goes. It runs inside the climate's cycle: each of the six points
// of the year packs its sources after that point's winds and rain
// (`phase`), and after the six the balance is solved (on the engine's GPU in
// the page, src/gpu/dust.js; by Gauss–Seidel headless) and routed (`route`).
//
//   sources      (synthesis) the source strength S of a land cell is the union
//                of three shares, each a share of the cell:
//                  bare, dry ground: the plants' bare share (src/engine/
//                  vegetation.js, `dust`; the zones' arid share before the
//                  cover is known) × its dryness, a taper on the soil's
//                  relative water at that point of the year from 0.35 to 0.55
//                  (GOCART's cutoff at a surface wetness of 0.5, softened:
//                  standard form, the root zone's bucket standing in for the
//                  surface's few centimetres);
//                  dry lake beds: the lakes' salt flats (src/engine/lakes.js),
//                  weighted SALT× (Earth's largest sources are dry lakes and
//                  the alluvium of closed basins, Prospero and others 2002,
//                  from memory; the weight is speculation);
//                  glacial outwash: the share 1 − e^{−q/OUT_Q} of a cell where
//                  the ice's meltwater leaves it at q m/yr (src/engine/ice.js,
//                  `outwash`, eased over OUT_TAU), whatever the soil's water
//                  (an outwash plain's silt dries between its floods).
//                All of it is zero at sea, under ice, under the snow of that
//                point of the year (the albedo's snow share) and on a lake's
//                open water, and it needs loose grains: × 1 − e^{−h/LOOSE},
//                h the regolith (src/engine/regolith.js), so bare rock gives
//                nothing and a source the wind has stripped is held to what
//                weathering makes (the top level-7 sources lift 20–40× it). The soil's water raises the threshold too, as
//                GOCART's u_t(w) = u_t0 (1.2 + 0.2 log₁₀ w), held at u_t0 for
//                ground drier than w = 0.1 (from memory).
//   gusts        (speculation) the gusts stand for the weather the climate's
//                template doesn't have, so their rms scales with each
//                hemisphere's equator-to-60° contrast at that point of the
//                year against GUST_DT: storms grow as the meridional gradient
//                (Eady's rate, standard). The template's highs and lows have
//                fixed depths, so without this a glacial would be no windier.
//   snow, ice    (from memory, rough) dust in snow darkens it: the surface's
//                albedo falls by DARK_A (c/DARK_C)^DARK_P at a concentration c
//                of the year's deposition over its snowfall (~0.02 at 100 ppm,
//                ~0.1 at 1,000 ppm; at most DARK_MAX), and the climate's
//                planetary albedo sees half a surface contrast (VEG.PLANETARY,
//                as the cover's), on snow, sea ice and the ice sheets alike.
//   ice melt     (synthesis) the ice's degree-day factors carry the shortwave's
//                share of the melt energy (SW_SHARE): a surface darker by Δα
//                absorbs (1 − α + Δα)/(1 − α) of it, so each factor rises by
//                SW_SHARE·Δα/(1 − α), snow's at α = 0.8 and ice's at 0.5. Dirty
//                margins melt faster.
//   iron         (Martin's hypothesis; the form synthesis) dust is ~3.5% iron,
//                ~2% of it soluble (from memory). The sea's cold box is its
//                high-nutrient, low-chlorophyll water (src/engine/
//                oceancarbon.js: it keeps a preformed ~0.8 of its phosphate),
//                so iron raises its uptake: × (1 + K) r/(r + K), r the iron
//                reaching the cold box's water against the opening's and K =
//                IRON_K (at the opening the uptake runs at 1/(1 + K) of its
//                iron-replete rate: speculation). The warm box strips its
//                nutrients whatever the iron, so iron there changes nothing.
//   loess        what settles on land is loess, laid into the regolith (src/
//                engine/regolith.js) and the crust; what lands at sea is
//                pelagic sediment on the crust; the sources lose their net
//                deflation from their regolith, at most what it holds, and
//                what was taken is what is laid down, so the crust's mass is
//                kept whether or not the balance has converged (`budget`).
//                The regolith's opening counts the deflation (`deflation`).
//   forcing      dust.js's top-of-atmosphere forcing, at each cell's albedo,
//                into the energy balance's absorbed sunlight.
//
// Everything routed is the last cycle's: the climate reads its darkening and
// forcing at the next cycle, the ice's mass balance when the climate's version
// moves, the sea its iron after the cycle.
import { Dust, NP, DUST } from './dust.js';
import { CLIMATE } from './climate.js';
import { VEG, dust as bareShare } from './vegetation.js';
import { monthPhase } from './orbit.js';
import { shared } from './shared.js';
import { parallel } from './pool.js';

export const AEOLIAN = {
  W_DRY: [0.35, 0.55],    // the soil's relative water over which emission tapers out
  SALT: 3,                // a salt flat's weight against bare, dry ground
  OUT_Q: 1,               // m/yr of meltwater over a cell at which outwash covers 1 − 1/e of it
  OUT_TAU: 1000,          // yr: the outwash's rates eased over this
  ICE: 10,                // m of ice past which nothing is lifted
  LOOSE: 0.05,            // m: the regolith over which a source has loose grains to give (1 − e^{−h/LOOSE})
  GUST_DT: 26,            // K: the equator-to-60° contrast at which the gusts' rms is DUST.GUST (the settled opening's, ~26 K)
  GUST_EXP: 1,
  DARK_A: 0.02, DARK_C: 100e-6, DARK_P: 0.7, DARK_MAX: 0.2,   // the snow's darkening by its dust (surface albedo)
  SNOW_MIN: 20,           // mm/yr: the least snowfall a concentration is taken over
  SW_SHARE: 0.5, ALB_SNOW: 0.8, ALB_ICE: 0.5,                 // the degree-day factors' shortwave share; clean surfaces' albedos
  FE: 0.035, FE_SOL: 0.02, // iron's share of dust, and its soluble share
  IRON_K: 1,              // the cold box's iron limitation (see the header)
  RHO_ROCK: 2700,         // kg/m³: the regolith's metres are rock's
  RHO_LOESS: 1500,        // kg/m³: loess as it stands (reported)
  CPU_SWEEPS: 32, CPU_TOL: 1e-4,   // headless: Gauss–Seidel sweeps warm (×4 cold), and the change to stop at
};

const R_M = 6.371e6, R2 = R_M * R_M;
const ramp = (x, a, b) => { const t = (x - a) / (b - a); return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); };

/**
 * The sources at point p of the year on cells [a, b) (Aeolian.phaseSteps, and the engine's pool's
 * kernel: src/engine/kernels.js): the gust's rms, each hemisphere's blended across the tropics; the
 * source strength S and its threshold wind; the year's mean of S and of each share. Returns the
 * source-weighted gust's sums.
 */
export function sourceCells(x, a, b) {
  const { p, T, L, elev, H, ft, fg, z, Sm, Smax, wetL, salt, outRate, rh, lat, pm, sN, sS, lapse, A, U_T, gust, ut, S, pt, sourceAnn } = x, NZ = 16;
  const iceLim = A.ICE, w0d = A.W_DRY[0], w1d = A.W_DRY[1], saltW = A.SALT, invOutQ = 1 / A.OUT_Q, invLoose = 1 / A.LOOSE;
  const radToDeg = 180 / Math.PI, invNP = 1 / NP, nPm = pm.length, m0 = pm[0], m1 = nPm > 1 ? pm[1] : -1;
  const dS = sN - sS;
  let gs = 0, gw = 0;
  for (let i = a; i < b; i++) {
    if (p === 0) { pt[3 * i] = 0; pt[3 * i + 1] = 0; pt[3 * i + 2] = 0; }
    if (!L[i] || (H && H[i] > iceLim)) {
      S[i] = 0;
      if (p === 0) sourceAnn[i] = 0;
      continue;
    }
    const Ts = T[i] - lapse * elev[i];
    const open = (1 - ramp(-Ts, -1, 5)) * (1 - (wetL[i] || 0));
    if (!(open > 0)) {
      S[i] = 0;
      if (p === 0) sourceAnn[i] = 0;
      continue;
    }
    const w = ramp(lat[i] * radToDeg, -15, 15);
    const gi = sS + dS * w;
    gust[i] = gi;
    // The soil's relative water at this point of the year (the closure's months in it).
    let wet = 0;
    const sm = Smax[i];
    if (sm > 0) {
      if (nPm === 2) wet = 0.5 * (Sm[12 * i + m0] + Sm[12 * i + m1]) / sm;
      else if (nPm === 1) wet = Sm[12 * i + m0] / sm;
      else if (nPm > 2) { let w0 = 0; for (let k = 0; k < nPm; k++) w0 += Sm[12 * i + pm[k]]; wet = w0 / (nPm * sm); }
    }
    const bare = ft ? bareShare(ft[i], fg[i]) : z[NZ * i + 4] + 0.5 * z[NZ * i + 5];
    const dry = bare * (1 - ramp(wet, w0d, w1d));
    const flat = salt && salt[i] > 0 ? Math.min(1, saltW * salt[i]) : 0;
    const or = outRate[i], out = or > 0 ? 1 - Math.exp(-or * invOutQ) : 0;
    const rhi = rh ? rh[i] : 1, loose = rh ? (rhi > 0.8 ? 1 : 1 - Math.exp(-rhi * invLoose)) : 1;
    const si = open * loose * (1 - (1 - dry) * (1 - flat) * (1 - out));
    S[i] = si;
    const w6 = open * loose * invNP;
    pt[3 * i] += w6 * dry; pt[3 * i + 1] += w6 * flat; pt[3 * i + 2] += w6 * out;
    ut[i] = wet > 0.1 ? U_T * (1.2 + 0.2 * Math.log10(wet)) : U_T;
    if (si > 0) { gs += si * gi; gw += si; }
    sourceAnn[i] = p === 0 ? si * invNP : sourceAnn[i] + si * invNP;
  }
  return [gs, gw];
}

/**
 * The deposition's effects on cells [a, b) (Aeolian.effects, and the engine's pool's kernel): dust in the
 * year's snow (the deposition over the snowfall, mm/yr = kg m⁻² yr⁻¹), the darkening it gives (into `da`
 * and, on the planetary albedo, `dark`), the degree-day factors' scale, and the crust's net budget.
 */
export function effectCells(x, a, b) {
  const { dep, emit, T12, P12, A, PLANETARY, conc, dark, ddf, net, da } = x;
  const snowMin = A.SNOW_MIN, darkMax = A.DARK_MAX, darkA = A.DARK_A, invDarkC = 1 / A.DARK_C, darkP = A.DARK_P;
  const kSnow = A.SW_SHARE / (1 - A.ALB_SNOW), kIce = A.SW_SHARE / (1 - A.ALB_ICE);
  for (let i = a; i < b; i++) {
    const dp = dep[i];
    net[i] = dp - emit[i];
    if (!(dp > 0)) {
      conc[i] = 0; da[i] = 0; dark[i] = 0;
      ddf[2 * i] = 1; ddf[2 * i + 1] = 1;
      continue;
    }
    let snow = 0;
    const o = 12 * i;
    for (let m = 0; m < 12; m++) { const T = T12[o + m]; if (T < 2) snow += P12[o + m] * (T <= -2 ? 1 : (2 - T) * 0.25); }
    const cc = conc[i] = dp / (snow > snowMin ? snow : snowMin);
    const d = da[i] = Math.min(darkMax, darkA * Math.pow(cc * invDarkC, darkP));
    dark[i] = -PLANETARY * d;
    ddf[2 * i] = 1 + kSnow * d;
    ddf[2 * i + 1] = 1 + kIce * d;
  }
}

export class Aeolian {
  /** On the planet's layers: { grid, tec, climate, ice, lakes, regolith, life }; opts override AEOLIAN and (DUST) the balance's. */
  constructor({ grid, tec, climate, ice = null, lakes = null, regolith = null, life = null }, opts = {}) {
    Object.assign(this, { grid, tec, climate, ice, lakes, regolith, life });
    const A = this.A = { ...AEOLIAN, ...(opts.AEOLIAN || {}) };
    this.dust = new Dust(grid, opts.DUST || {});     // its emission constant DUST.C is the calibration
    const n = this.n = grid.n;
    this.areaM = Float64Array.from(grid.area, a => a * R2);
    // (These six shared with the engine's pool: the sources are a kernel, `sourceCells`.)
    this.source = shared(Float32Array, n);        // S at the point of the year being packed
    this.ut = shared(Float32Array, n);            // m/s
    this.gust = shared(Float32Array, n);          // m/s
    this.sourceAnn = shared(Float32Array, n);     // the year's mean S (figures, tests)
    this.parts = shared(Float32Array, 3 * n);     // the year's mean of each share: bare and dry, salt flats, outwash (the figure's attribution)
    this.outRate = shared(Float32Array, n);       // m/yr of the ice's meltwater leaving it at each cell, eased
    this.dark = shared(Float32Array, n);          // the climate's planetary albedo change on snow and ice (≤ 0)
    this.forcing = new Float32Array(n);       // W/m², into the energy balance
    this.ddf = shared(Float32Array, 2 * n).fill(1);   // the ice's degree-day factors' scale: snow, ice
    this.conc = shared(Float32Array, n);          // dust in the year's snow, kg/kg
    this.load = new Float32Array(n);          // kg/m², the year's mean load (drawn)
    this.net = shared(Float32Array, n);           // kg m⁻² yr⁻¹: deposition less emission (the crust's budget)
    this.gpu = null;                          // src/gpu/dust.js on the engine's device, in the page
    this.solved = 0;                          // balances solved
    this.ref = null;                          // the opening's iron to the cold box
    this.iron = 1;                            // the cold box's uptake factor
    this.ironFlux = 0;                        // mol/yr of soluble iron to the sea
    this.monthPh = Array.from({ length: 12 }, (_, m) => Math.floor(((monthPhase(m) % 1) + 1) % 1 * NP) % NP);
    this.phaseMonths = Array.from({ length: NP }, (_, p) => { const a = []; for (let m = 0; m < 12; m++) if (this.monthPh[m] === p) a.push(m); return a; });
    const gBands = [[], [], []], gArea = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      const la = climate.lat[i] * 180 / Math.PI;
      const b = Math.abs(la) < 10 ? 0 : la > 55 && la < 65 ? 1 : la < -55 && la > -65 ? 2 : -1;
      if (b >= 0) { gBands[b].push(i); gArea[b] += grid.area[i]; }
    }
    this.gustBands = gBands.map(a => Int32Array.from(a));
    this.gustAreas = gArea;
    this.stats = { emission: 0, deposition: 0, lifetime: 0, burden: 0, tau: 0, forcing: 0, land: 0, sea: 0, ice: 0, iron: 1, source: 0, loess: 0, dark: 0, gust: DUST.GUST };
    climate.dust = this;
    if (regolith) regolith.aeolian = this;
    if (life) life.dust = this;
  }

  /** The ice's glacial integrals from the regolith's update (src/engine/regolith.js): the outwash's rate, eased. */
  glacial(G, years) {
    if (!(years > 0) || !G || !G.outwash) return;
    const k = 1 - Math.exp(-years / this.A.OUT_TAU), r = this.outRate, A = this.areaM, w = G.outwash;
    for (let i = 0; i < this.n; i++) r[i] += (w[i] / A[i] / years - r[i]) * k;
  }

  /**
   * The sources at point p of the year, after the climate's winds and rain there (Climate.phase):
   * T is the sea-level temperature at that point (the climate's), and the climate's carrying
   * wind (`carry`) is valid only now.
   */
  phase(p, T) { const it = this.phaseSteps(p, T); while (!it.next().done); }
  /** `phase` in pieces (the climate's cycle yields between them). */
  *phaseSteps(p, T) {
    const c = this.climate;
    let gs = 0, gw = 0;
    for (const r of yield* parallel('dustSources', sourceCells, this.sourceArgs(p, T), this.n)) { gs += r[0]; gw += r[1]; }
    this.stats.gust = gw > 0 ? gs / gw : DUST.GUST;
    yield;
    yield* this.dust.phaseSteps(p, { wind: c.windPhase[p], carry: c.carry, rain: c.Pph[p], source: this.source, ut: this.ut, gust: this.gust });
  }
  /** Point p's arguments for `sourceCells`, with each hemisphere's equator-to-60° contrast for the gusts. */
  sourceArgs(p, T) {
    const c = this.climate, A = this.A, n = this.n, g = this.grid, S = this.source, ut = this.ut, gust = this.gust;
    const L = c.landMask, elev = c.elevPos, H = this.ice ? this.ice.H : null, cv = c.cover, z = c.zones;
    const soil = c.soil, Sm = soil.out.S, Smax = soil.Smax, wetL = c.lakeWet, salt = this.lakes ? this.lakes.salt : null;
    const lapse = CLIMATE.LAPSE;
    // Each hemisphere's equator-to-60° contrast at this point of the year, for the gusts.
    const area = g.area, gb = this.gustBands, ga = this.gustAreas;
    let s0 = 0, s1 = 0, s2 = 0;
    const b0 = gb[0], b1 = gb[1], b2 = gb[2];
    for (let k = 0; k < b0.length; k++) { const i = b0[k]; s0 += area[i] * T[i]; }
    for (let k = 0; k < b1.length; k++) { const i = b1[k]; s1 += area[i] * T[i]; }
    for (let k = 0; k < b2.length; k++) { const i = b2[k]; s2 += area[i] * T[i]; }
    const eq = s0 / ga[0], dN = Math.max(5, eq - s1 / ga[1]), dS = Math.max(5, eq - s2 / ga[2]);
    const sN = DUST.GUST * Math.pow(dN / A.GUST_DT, A.GUST_EXP), sS = DUST.GUST * Math.pow(dS / A.GUST_DT, A.GUST_EXP);
    const x = { p, T, L, elev, H, ft: cv ? cv.ft : null, fg: cv ? cv.fg : null, z, Sm, Smax, wetL, salt, outRate: this.outRate, rh: this.regolith ? this.regolith.h : null,
      lat: c.lat, pm: this.phaseMonths[p], sN, sS, lapse, A: { ...A }, VEG: { ...VEG }, U_T: DUST.U_T, gust, ut, S, pt: this.parts, sourceAnn: this.sourceAnn };
    return x;
  }

  /** The balance after the six points of the year (a generator in the climate's cycle), then the routing. */
  *solve() {
    const d = this.dust;
    if (this.gpu) yield this.gpu.solve();
    else {
      // Headless, Gauss–Seidel: CPU_SWEEPS warm (four times as many cold), or until the loads move
      // less than CPU_TOL of the largest (a sweep is ~5 ms at level 6).
      const A = this.A, sweeps = d.warm ? A.CPU_SWEEPS : 4 * A.CPU_SWEEPS;
      for (let s = 0; s < sweeps; s += 8) { const r = d.solve(Math.min(8, sweeps - s), A.CPU_TOL); if (r.change < A.CPU_TOL) break; yield; }
      d.warm = true;
    }
    yield;
    yield* this.routeSteps();
    this.solved++;
  }

  /** The balance's outputs (at the albedo the forcing's sign reads: the climate's at each cell's annual mean), routed. */
  route() { const it = this.routeSteps(); while (!it.next().done); }
  *routeSteps() {
    const c = this.climate, n = this.n, alb = this.alb || (this.alb = shared(Float32Array, n));
    for (let i = 0; i < n; i++) alb[i] = c.albedo(i, c.Tf[0][i]);
    yield* this.dust.finishSteps(alb);
    yield;
    yield* this.effectsSteps();
  }

  /** The deposition routed: the snow's darkening, the ice's melt, the forcing; the stats. */
  *effectsSteps() {
    const c = this.climate, A = this.A, n = this.n, L = c.landMask, H = this.ice ? this.ice.H : null;
    const o = this.dust.out, s = this.dust.stats;
    this.forcing.set(o.forcing);
    this.load.set(o.loadAnn);
    // Each cell's (effectCells, by chunk on the engine's pool), then the sums in order.
    const darkF = this.darkF || (this.darkF = shared(Float64Array, n));
    yield* parallel('dustEffects', effectCells, { dep: o.depAnn, emit: o.emitAnn, T12: c.T12, P12: c.P12, A: { ...A }, PLANETARY: VEG.PLANETARY, conc: this.conc, dark: this.dark, ddf: this.ddf, net: this.net, da: darkF }, n);
    let land = 0, sea = 0, ice = 0, dsum = 0, dA = 0, src = 0, eb = 0, es = 0, eo = 0;
    for (let i = 0; i < n; i++) {
      const a = this.areaM[i], dep = o.depAnn[i], da = darkF[i];
      const iced = H && H[i] > A.ICE;
      if (iced) { ice += a * dep; dsum += a * da; dA += a; } else if (L[i]) land += a * dep; else sea += a * dep;
      src += a * this.sourceAnn[i] * (L[i] ? 1 : 0);
      // The emission by source, in proportion to each share.
      const pt = this.parts, ps = pt[3 * i] + pt[3 * i + 1] + pt[3 * i + 2], e = a * o.emitAnn[i];
      if (e > 0 && ps > 0) { eb += e * pt[3 * i] / ps; es += e * pt[3 * i + 1] / ps; eo += e * pt[3 * i + 2] / ps; }
    }
    c.dustDark = this.dark; c.dustForcing = this.forcing;
    if (this.ice) this.ice.dustDDF = this.ddf;
    const Tg = 1e-9;
    Object.assign(this.stats, {
      emission: s.emission, deposition: s.deposition, lifetime: s.lifetime, burden: s.burden, tau: s.tau, forcing: s.forcing,
      wet: s.wet, land: land * Tg, sea: sea * Tg, ice: ice * Tg, dark: dA > 0 ? dsum / dA : 0, source: src / 1e12,
      fromBare: eb * Tg, fromSalt: es * Tg, fromOutwash: eo * Tg,
    });
  }

  /**
   * The dust's budget over `years` (m of rock per cell, signed): each source loses its net
   * deflation (emission less what lands back on it) from its layer `h` (m), at most the layer
   * (the wind doesn't abrade rock: a source whose layer is gone is held to its weathering, see
   * LOOSE), and what was taken is laid down where the dust settled, in proportion to the
   * deposition (loess on land, the sea's dust on its floor). The balance's emission and
   * deposition agree once it has converged; this keeps the crust's mass exactly either way.
   */
  budget(years, h) {
    const n = this.n, out = this.dz || (this.dz = new Float64Array(n)), o = this.dust.out, A = this.areaM, rho = this.A.RHO_ROCK;
    out.fill(0);
    if (!o || !(years > 0)) return out;
    let taken = 0, laid = 0;
    for (let i = 0; i < n; i++) {
      const net = o.depAnn[i] - o.emitAnn[i];
      if (net < 0) { const d = Math.min(-net * years / rho, Math.max(0, h[i])); out[i] = -d; taken += d * A[i]; }
      else laid += net * A[i];
    }
    const k = laid > 0 ? taken / laid : 0;
    for (let i = 0; i < n; i++) { const net = o.depAnn[i] - o.emitAnn[i]; if (net > 0) out[i] = net * k; }
    this.stats.loess = taken / Math.max(1e-30, years) * rho * 1e-9;   // Tg/yr moved
    return out;
  }

  /** The net deflation at cell i (m of rock a year) the last balance gave, for the regolith's opening. */
  deflation(i) {
    const o = this.dust.out;
    return o ? Math.max(0, o.emitAnn[i] - o.depAnn[i]) / this.A.RHO_ROCK : 0;
  }

  /**
   * Iron to the sea's cold box (cells at or below the cold box's edge temperature `edge`, sst
   * per cell), against the opening's: the cold box's uptake factor. Until the sea settles
   * (`opening`), what reaches it is the reference and the factor is 1.
   */
  ironTo(sst, edge, opening) {
    const A = this.A, n = this.n, L = this.climate.landMask, dep = this.dust.out ? this.dust.out.depAnn : null;
    if (!dep) return this.iron;
    let cold = 0, all = 0;
    for (let i = 0; i < n; i++) {
      if (L[i]) continue;
      const m = this.areaM[i] * dep[i];
      all += m; if (sst[i] <= edge) cold += m;
    }
    this.ironFlux = all * A.FE * A.FE_SOL / 0.055845;     // mol/yr of soluble iron to the sea
    if ((opening || !this.ref) && cold > 0) this.ref = { cold };
    const r = this.ref ? cold / this.ref.cold : 1, K = A.IRON_K;
    this.iron = (1 + K) * r / (r + K);
    this.stats.iron = this.iron; this.stats.ironCold = r;
    return this.iron;
  }
}
