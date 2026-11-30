// Today's Earth's climate against Earth's (tools/earth/obs.py's observations on the grid): the climate
// as tools/climate-check.mjs runs it (the cover, the lakes and the rivers' floods, the regolith, the gyres, the year's
// spread; the ice sheets held), settled, then scored over land by region (January, July and the
// year's temperature, the year's rain, the Köppen groups), the sea's surface and its ice by latitude,
// and the Köppen classes (the observations classified with the sim's own thresholds, hard, as the
// sim's months are).
// The rain's trough by 10° sector and point of the year against GPCP's (obs.py's pall), in degrees of latitude.
// The top of the atmosphere against CERES EBAF (obs.py's sdn, sup, supc, olr, olrc): the sunlight
// reflected and the outgoing longwave, clear and all-sky, per cell through the year (the energy
// balance's 24 samples, two a month), by cell and by 10° zone, and the clouds' forcing.
// usage: node tools/earth/climate-score.mjs [overrides-json for CLIMATE]   env: VEGO, SEAO, AIRO, CLOUDO, SOILO and OCEANO (overrides-json for VEG, SEAHEAT, AIRHEAT, CLOUDS, SOIL and OCEAN), LEVEL (6), MAX (40), QUIET=1 (summary only)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { buildGrid } from '../../src/grid/icosphere.js';
import { Tectonics, channel } from '../../src/engine/plates.js';
import { Landscape } from '../../src/engine/landscape.js';
import { Climate, CLIMATE } from '../../src/engine/climate.js';
import { Year } from '../../src/engine/year.js';
import { Lakes } from '../../src/engine/lakes.js';
import { Floods, solveRivers } from '../../src/engine/floods.js';
import { Regolith } from '../../src/engine/regolith.js';
import { Vegetation, VEG } from '../../src/engine/vegetation.js';
import { coverClimate } from '../../src/engine/life.js';
import { Ocean, OCEAN } from '../../src/engine/ocean.js';
import { Ice } from '../../src/engine/ice.js';
import { loadEarth, earthGenesis, earthIce } from '../../src/engine/earth.js';
import { SEAHEAT } from '../../src/engine/seaheat.js';
import { AIRHEAT } from '../../src/engine/airheat.js';
import { CLOUDS, shortwave, longwave } from '../../src/engine/clouds.js';
import { SOIL } from '../../src/engine/soil.js';
import { monthPhase } from '../../src/engine/orbit.js';

Object.assign(CLIMATE, JSON.parse(process.argv[2] || '{}'));
Object.assign(VEG, JSON.parse(process.env.VEGO || '{}'));
Object.assign(SEAHEAT, JSON.parse(process.env.SEAO || '{}'));
Object.assign(AIRHEAT, JSON.parse(process.env.AIRO || '{}'));
Object.assign(CLOUDS, JSON.parse(process.env.CLOUDO || '{}'));
Object.assign(SOIL, JSON.parse(process.env.SOILO || '{}'));
Object.assign(OCEAN, JSON.parse(process.env.OCEANO || '{}'));
const LEVEL = +(process.env.LEVEL || 6), QUIET = !!process.env.QUIET;
const cache = fileURLToPath(new URL('./.cache/', import.meta.url));
const meta = JSON.parse(readFileSync(`${cache}obs-${LEVEL}.json`, 'utf8'));
const raw = readFileSync(`${cache}obs-${LEVEL}.f32`);
const obsArr = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
const O = {};
meta.fields.forEach((k, f) => { O[k] = obsArr.subarray(f * meta.n * 12, (f + 1) * meta.n * 12); });

// ── The climate, settled ──
const g = buildGrid(LEVEL), tec = new Tectonics(g), land = new Landscape(tec);
const earth = earthGenesis(tec, 'earth', await loadEarth());
const clim = new Climate(tec, land);
clim.ice = new Ice(tec, clim); earthIce({ tec, ice: clim.ice, grid: g }, earth); land.reroute();
clim.ocean = new Ocean(clim, clim.coarse);
clim.year = new Year(clim);
const lakes = new Lakes(g); clim.lakes = lakes; lakes.reroute(tec.elev, tec.sea, null, null, channel(tec, new Float64Array(g.n)));
const floods = clim.floods = new Floods(g), rivers = {};   // the rivers' floods, open water to the climate as on the planet
const reg = new Regolith(tec, land, clim); land.preview(); reg.init();
const veg = new Vegetation(g.n, g.area);
const t0 = performance.now();
for (let k = 1; k <= +(process.env.MAX || 40); k++) {
  clim.solve(1); reg.update(0); lakes.equilibrium(clim.runoff, clim.peAnn, 1);
  solveRivers(g, land, lakes, clim, tec.sea, tec.seaLevel, floods, null, null, rivers);
  coverClimate(veg, clim, CLIMATE.CO2); veg.equilibrate(); clim.cover = { ft: veg.ft, fg: veg.fg };
  if (clim.stats.settled) break;
}
const s = clim.stats, n = g.n, R2 = 6371 * 6371;
const lat = i => Math.asin(g.pos[3 * i + 2]) * 180 / Math.PI, lon = i => Math.atan2(g.pos[3 * i + 1], g.pos[3 * i]) * 180 / Math.PI;

// ── Köppen, hard, as the sim's thresholds have them (climate.js, finishSteps) ──
const GROUP = 'AAAABBCCCDDDEE';
function koppen(tm, pm, north) {
  let mat = 0, map = 0, th = -99, tc = 99, pdry = 1e9, ps = 0, pw = 0, psd = 1e9, pwd = 1e9, psw = 0, pww = 0;
  for (let m = 0; m < 12; m++) {
    mat += tm[m] / 12; map += pm[m]; th = Math.max(th, tm[m]); tc = Math.min(tc, tm[m]); pdry = Math.min(pdry, pm[m]);
    if ((m >= 3 && m <= 8) === north) { ps += pm[m]; psd = Math.min(psd, pm[m]); psw = Math.max(psw, pm[m]); }
    else { pw += pm[m]; pwd = Math.min(pwd, pm[m]); pww = Math.max(pww, pm[m]); }
  }
  if (th < 10) return th < 0 ? 13 : 12;
  const pth = 2 * mat + (ps >= 0.7 * map ? 28 : pw >= 0.7 * map ? 0 : 14);
  if (map < 10 * pth) return map < 5 * pth ? 4 : 5;
  const dryS = psd < 40 && psd < pww / 3, dryW = pwd < psw / 10;
  const second = dryS ? 1 : dryW ? 2 : 0;
  if (tc >= 18) return pdry >= 60 ? 0 : pdry >= 100 - map / 25 ? 1 : psd < pwd ? 3 : 2;
  return (tc > 0 ? 6 : 9) + second;
}

// ── Per cell: the sim's months and the observations' ──
// Seas (lat0, lat1, lon0, lon1; a range across 180° wraps): the year's surface and its ice.
const SEAS = [
  ['N Atlantic 40-55', 40, 55, -70, -10], ['Labrador 52-66', 52, 66, -65, -45], ['Nordic 60-76', 60, 76, -30, 20], ['Barents 68-80', 68, 80, 20, 60],
  ['N Pacific 40-55', 40, 55, 145, -125], ['Bering/Okhotsk 52-66', 52, 66, 140, -160], ['S Ocean 50-65', -65, -50, -180, 180], ['S Atlantic 20-40', -40, -20, -50, 10],
  ['E Pacific 3S-3N', -3, 3, -140, -90], ['W Pacific 5S-5N', -5, 5, 140, 170],
];
const SR = SEAS.map(() => ({ a: 0, t: 0, o: 0, i: 0, io: 0 }));
const REGIONS = [
  ['W Europe', 40, 60, -10, 30], ['E Europe', 45, 60, 30, 60], ['Siberia', 55, 70, 60, 140], ['C Asia', 35, 50, 50, 80],
  ['Mid East', 25, 40, 35, 60], ['Tibet', 28, 38, 80, 100], ['India', 8, 28, 68, 90], ['E China', 22, 40, 100, 122],
  ['SE Asia', -10, 20, 95, 125], ['Sahara', 18, 32, -15, 30], ['Sahel', 10, 18, -15, 35], ['Congo', -5, 5, 12, 30],
  ['E Africa', -12, 5, 30, 42], ['S Africa', -35, -15, 15, 35], ['N Australia', -20, -10, 120, 150], ['Aus interior', -32, -20, 120, 145],
  ['E N America', 30, 50, -95, -70], ['W N America', 30, 50, -125, -105], ['Canada', 50, 65, -120, -70], ['Amazon', -10, 3, -72, -50],
  ['S S America', -45, -25, -70, -55], ['Greenland', 65, 82, -55, -20], ['Antarctica', -90, -65, -180, 180],
];
const reg0 = () => ({ a: 0, tj: [0, 0], tl: [0, 0], ty: [0, 0], py: [0, 0], gs: new Float64Array(5), go: new Float64Array(5) });
const R = REGIONS.map(reg0), ALL = reg0();
const conf = Array.from({ length: 5 }, () => new Float64Array(5));
let agree = 0, agreeG = 0, la = 0, e2y = 0, e2j = 0, e2l = 0, bias = 0, lp2 = 0, e2s = 0, ph2 = 0, ph1 = 0, phw = 0, sa = 0, e2ss = 0, sph1 = 0, sphw = 0;
// The year's first harmonic of monthly values: its amplitude (K) and the day it peaks (months centred at (m + ½)/12).
const harmonic = v => { let c = 0, s = 0; for (let m = 0; m < 12; m++) { const w = 2 * Math.PI * (m + 0.5) / 12; c += v[m] * Math.cos(w); s += v[m] * Math.sin(w); } return [Math.hypot(c, s) / 6, ((Math.atan2(s, c) / (2 * Math.PI) + 1) % 1) * 365]; };
const tm = new Float64Array(12), pm = new Float64Array(12), to = new Float64Array(12), po = new Float64Array(12);
const zband = Array.from({ length: 18 }, () => ({ la: 0, lt: 0, lo: 0, sa: 0, st: 0, so: 0, ia: 0, is: 0, io: 0 }));
for (let i = 0; i < n; i++) {
  const a = g.area[i] * R2, b = Math.min(17, Math.floor((lat(i) + 90) / 10));
  if (clim.landMask[i] && O.landw[12 * i] > 0.5 && Number.isFinite(O.tland[12 * i])) {
    let ty = 0, yo = 0, py = 0, pyo = 0;
    for (let m = 0; m < 12; m++) {
      tm[m] = clim.T12[12 * i + m]; pm[m] = clim.P12[12 * i + m]; to[m] = O.tland[12 * i + m]; po[m] = O.pland[12 * i + m];
      ty += tm[m] / 12; yo += to[m] / 12; py += pm[m]; pyo += po[m];
    }
    const north = lat(i) >= 0, ks = koppen(tm, pm, north), ko = koppen(to, po, north), gs = 'ABCDE'.indexOf(GROUP[ks]), go = 'ABCDE'.indexOf(GROUP[ko]);
    la += a; if (ks === ko) agree += a; if (gs === go) agreeG += a; conf[go][gs] += a;
    const jan = north ? 0 : 6, jul = north ? 6 : 0;
    e2y += a * (ty - yo) ** 2; e2j += a * (tm[jan] - to[jan]) ** 2; e2l += a * (tm[jul] - to[jul]) ** 2; bias += a * (ty - yo);
    lp2 += a * Math.log((py + 50) / (pyo + 50)) ** 2;
    // The seasons' shape: every month's departure from its year (amplitude and phase alike), and the peak's day weighted by the observed swing.
    for (let m = 0; m < 12; m++) e2s += a * ((tm[m] - ty) - (to[m] - yo)) ** 2 / 12;
    { const [, ds] = harmonic(tm), [Ao, dobs] = harmonic(to), d = ((ds - dobs + 547.5) % 365) - 182.5; ph2 += a * Ao * d * d; ph1 += a * Ao * d; phw += a * Ao; }
    const add = r => { r.a += a; r.tj[0] += a * tm[0]; r.tj[1] += a * to[0]; r.tl[0] += a * tm[6]; r.tl[1] += a * to[6]; r.ty[0] += a * ty; r.ty[1] += a * yo; r.py[0] += a * py; r.py[1] += a * pyo; r.gs[gs] += a; r.go[go] += a; };
    add(ALL);
    REGIONS.forEach(([, l0, l1, o0, o1], k) => { const L = lat(i), Lo = lon(i); if (L >= l0 && L < l1 && Lo >= o0 && Lo < o1) add(R[k]); });
    zband[b].la += a; zband[b].lt += a * ty; zband[b].lo += a * yo;
  } else if (!clim.landMask[i] && Number.isFinite(O.sst[12 * i])) {
    let ty = 0, yo = 0, ice = 0, iceO = 0;
    for (let m = 0; m < 12; m++) {
      ty += (clim.T12[12 * i + m] + (clim.ocean ? clim.ocean.fine.sst[i] : 0)) / 12; yo += O.sst[12 * i + m] / 12;
      iceO += (O.icec[12 * i + m] > 0.15 ? 1 : 0) / 12;
    }
    ice = clim.snowAnn[i];
    // The sea's seasons where it stays open all year: every month's departure from its year, and the peak's day.
    if (iceO === 0 && clim.snowAnn[i] < 0.01) {
      const sm = new Float64Array(12), so = new Float64Array(12);
      for (let m = 0; m < 12; m++) { sm[m] = clim.T12[12 * i + m] + (clim.ocean ? clim.ocean.fine.sst[i] : 0); so[m] = O.sst[12 * i + m]; }
      for (let m = 0; m < 12; m++) e2ss += a * ((sm[m] - ty) - (so[m] - yo)) ** 2 / 12;
      const [, ds] = harmonic(sm), [Ao, dob] = harmonic(so), d = ((ds - dob + 547.5) % 365) - 182.5;
      sa += a; sph1 += a * Ao * d; sphw += a * Ao;
    }
    SEAS.forEach(([, l0, l1, o0, o1], k) => { const L = lat(i), Lo = lon(i); if (L >= l0 && L < l1 && (o0 <= o1 ? Lo >= o0 && Lo < o1 : Lo >= o0 || Lo < o1)) { const q = SR[k]; q.a += a; q.t += a * Math.max(-1.8, ty); q.o += a * yo; q.i += a * ice; q.io += a * iceO; } });
    zband[b].sa += a; zband[b].st += a * Math.max(-1.8, ty); zband[b].so += a * yo;
    zband[b].ia += a; zband[b].is += a * ice; zband[b].io += a * iceO;
  }
}
// ── The top of the atmosphere: the sim's fluxes at the energy balance's samples against CERES's months ──
const toa = (() => {
  const Q = clim.insolationRows(), NS = 24, cl = CLOUDS.ON ? clim.clouds : null, sst = clim.ocean ? clim.ocean.fine.sst : null;
  const forcing = clim.externalForcing() + CLIMATE.F_OLR;
  const sim = { sup: new Float64Array(n), supc: new Float64Array(n), olr: new Float64Array(n), olrc: new Float64Array(n), sdn: new Float64Array(n) };
  const ob = { sup: new Float64Array(n), supc: new Float64Array(n), olr: new Float64Array(n), olrc: new Float64Array(n), sdn: new Float64Array(n) };
  for (let i = 0; i < n; i++) {
    const l = clim.row[i], w = clim.roww[i], tp = !clim.landMask[i] && sst ? sst[i] : 0, [al, ah] = cl ? cl.layerAlbedo(i) : [0, 0];
    for (let k = 0; k < NS; k++) {
      const tau = (k + 0.5) / NS, q = Q[l * NS + k] * (1 - w) + Q[(l + 1) * NS + k] * w, Tsl = clim.tAt(i, tau);
      const a = clim.albedo(i, Tsl + tp), Lc = CLIMATE.A + CLIMATE.B * (Tsl - clim.olrDrop(i)) - forcing;
      let aa = a, La = Lc;
      if (cl) { const [lo, hi] = cl.at(i, tau); aa = shortwave(a, lo, al, hi, ah); La = Lc - longwave(Lc + forcing, hi); }
      sim.sdn[i] += q / NS; sim.supc[i] += q * a / NS; sim.sup[i] += q * aa / NS; sim.olrc[i] += Lc / NS; sim.olr[i] += La / NS;
    }
    for (const key of Object.keys(ob)) { let v = 0; for (let m = 0; m < 12; m++) v += O[key][12 * i + m] / 12; ob[key][i] = v; }
  }
  const keys = ['sup', 'supc', 'olr', 'olrc'], e2 = Object.fromEntries(keys.map(k => [k, 0])), mean = { s: {}, o: {} };
  let A = 0;
  const zb = Array.from({ length: 18 }, () => ({ a: 0, s: Object.fromEntries(keys.map(k => [k, 0])), o: Object.fromEntries(keys.map(k => [k, 0])) }));
  for (const k of [...keys, 'sdn']) { mean.s[k] = 0; mean.o[k] = 0; }
  for (let i = 0; i < n; i++) {
    if (!keys.every(k => Number.isFinite(ob[k][i]))) continue;
    const a = g.area[i], z = zb[Math.min(17, Math.floor((lat(i) + 90) / 10))];
    A += a; z.a += a;
    for (const k of keys) { e2[k] += a * (sim[k][i] - ob[k][i]) ** 2; z.s[k] += a * sim[k][i]; z.o[k] += a * ob[k][i]; }
    for (const k of [...keys, 'sdn']) { mean.s[k] += a * sim[k][i]; mean.o[k] += a * ob[k][i]; }
  }
  for (const k of [...keys, 'sdn']) { mean.s[k] /= A; mean.o[k] /= A; }
  const zr = k => Math.sqrt(zb.reduce((t, z) => t + (z.a ? z.a * ((z.s[k] - z.o[k]) / z.a) ** 2 : 0), 0) / A);
  const rms = Object.fromEntries(keys.map(k => [k, Math.sqrt(e2[k] / A)]));
  // The clouds' forcing (clear less all-sky), each cell's, and its rms.
  let c2s = 0, c2l = 0;
  for (let i = 0; i < n; i++) {
    if (!keys.every(k => Number.isFinite(ob[k][i]))) continue;
    const a = g.area[i];
    c2s += a * ((sim.supc[i] - sim.sup[i]) - (ob.supc[i] - ob.sup[i])) ** 2;
    c2l += a * ((sim.olrc[i] - sim.olr[i]) - (ob.olrc[i] - ob.olr[i])) ** 2;
  }
  return { sim, ob, zb, mean, rms, zsw: zr('sup'), zlw: zr('olr'), zswc: zr('supc'), zlwc: zr('olrc'), cs: Math.sqrt(c2s / A), cl: Math.sqrt(c2l / A) };
})();
// ── The rain's trough: per 10° sector and point of the year, its latitude within ±30° (each 2° band's mean
// rain, as a soft maximum: weights (P/P_max)⁴), the sim's rain at the point against GPCP's months in it;
// rms over the sectors and points, and over the sectors mostly land or sea (their share of ±20°) ──
const trough = (() => {
  const NP = 6, ph = Array.from({ length: 12 }, (_, m) => Math.floor(((monthPhase(m) % 1) + 1) % 1 * NP) % NP);
  const at = rain => {
    const s = new Float64Array(36 * 30), a = new Float64Array(36 * 30), out = new Float64Array(36);
    for (let i = 0; i < n; i++) { const L = lat(i); if (L < -30 || L >= 30) continue; const v = rain(i); if (!Number.isFinite(v)) continue;
      const k = clim.sector[i] * 30 + Math.floor((L + 30) / 2); s[k] += v * g.area[i]; a[k] += g.area[i]; }
    for (let q = 0; q < 36; q++) {
      let mx = 0; for (let b = 0; b < 30; b++) mx = Math.max(mx, a[q * 30 + b] ? s[q * 30 + b] / a[q * 30 + b] : 0);
      let w = 0, l = 0; for (let b = 0; b < 30; b++) { const x = (a[q * 30 + b] ? s[q * 30 + b] / a[q * 30 + b] / mx : 0) ** 4; w += x; l += x * (-29 + 2 * b); }
      out[q] = l / w;
    }
    return out;
  };
  const land = new Float64Array(36), all = new Float64Array(36);
  for (let i = 0; i < n; i++) { const L = lat(i); if (L < -20 || L >= 20) continue; all[clim.sector[i]] += g.area[i]; if (clim.landMask[i]) land[clim.sector[i]] += g.area[i]; }
  const e = { all: [0, 0], land: [0, 0], sea: [0, 0] };
  for (let p = 0; p < NP; p++) {
    const months = [...Array(12).keys()].filter(m => ph[m] === p);
    const o = at(i => months.reduce((t, m) => t + O.pall[12 * i + m], 0)), sm = at(i => clim.Pph[p][i]);
    for (let q = 0; q < 36; q++) {
      const d2 = (sm[q] - o[q]) ** 2, f = land[q] / all[q];
      e.all[0] += d2; e.all[1]++;
      if (f > 0.4) { e.land[0] += d2; e.land[1]++; } else if (f < 0.1) { e.sea[0] += d2; e.sea[1]++; }
    }
  }
  return Object.fromEntries(Object.entries(e).map(([k, [s, c]]) => [k, Math.sqrt(s / c)]));
})();
// Machine-readable (JSON=1): the summary, the zonal sea surface and sea ice errors, and each region's.
{
  let se = 0, sw = 0, ie = 0, iw = 0;
  for (const z of zband) {
    if (z.sa) { se += z.sa * (z.st / z.sa - z.so / z.sa) ** 2; sw += z.sa; }
    if (z.ia) { ie += z.ia * (z.is / z.ia - z.io / z.ia) ** 2; iw += z.ia; }
  }
  var J = {
    settled: s.settled, meanT: s.meanT, meanP: s.meanP, landP: s.landP,
    rmsY: Math.sqrt(e2y / la), rmsJ: Math.sqrt(e2j / la), rmsL: Math.sqrt(e2l / la), rmsS: Math.sqrt(e2s / la), phase: Math.sqrt(ph2 / phw), phaseBias: ph1 / phw, bias: bias / la, rain: Math.sqrt(lp2 / la),
    seaS: Math.sqrt(e2ss / sa), seaPhase: sph1 / sphw,
    trough: trough.all, troughLand: trough.land, troughSea: trough.sea,
    sea: Math.sqrt(se / sw), ice: Math.sqrt(ie / iw), koppen: agree / la, group: agreeG / la,
    seas: Math.sqrt(SR.reduce((s, q) => s + (q.a ? (q.t / q.a - q.o / q.a) ** 2 : 0), 0) / SR.filter(q => q.a).length),
    groups: [...'ABCDE'].map((c, k) => [ALL.gs[k] / ALL.a, ALL.go[k] / ALL.a]),
    toa: { sw: toa.rms.sup, lw: toa.rms.olr, swc: toa.rms.supc, lwc: toa.rms.olrc, zsw: toa.zsw, zlw: toa.zlw, zswc: toa.zswc, zlwc: toa.zlwc, cs: toa.cs, cl: toa.cl,
      swcre: [toa.mean.s.supc - toa.mean.s.sup, toa.mean.o.supc - toa.mean.o.sup], lwcre: [toa.mean.s.olrc - toa.mean.s.olr, toa.mean.o.olrc - toa.mean.o.olr],
      net: [toa.mean.s.sdn - toa.mean.s.sup - toa.mean.s.olr, toa.mean.o.sdn - toa.mean.o.sup - toa.mean.o.olr], cover: clim.clouds ? clim.clouds.stats.cover : 0 },
    regions: Object.fromEntries(REGIONS.map(([name], k) => { const r = R[k]; return r.a ? [name, { jan: (r.tj[0] - r.tj[1]) / r.a, jul: (r.tl[0] - r.tl[1]) / r.a, year: (r.ty[0] - r.ty[1]) / r.a, rain: r.py[0] / Math.max(1, r.py[1]) }] : [name, null]; })),
  };
}
if (process.env.JSON) { console.log(JSON.stringify(J)); process.exit(0); }
const f1 = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d) : '—');
const groups = r => [...'ABCDE'].map((c, k) => `${c}${Math.round(100 * r.gs[k] / r.a)}/${Math.round(100 * r.go[k] / r.a)}`).join(' ');
const sum = `land T rms: year ${f1(Math.sqrt(e2y / la))} K (bias ${f1(bias / la)}), Jan ${f1(Math.sqrt(e2j / la))}, Jul ${f1(Math.sqrt(e2l / la))}, seasons ${f1(Math.sqrt(e2s / la))} (peak ${f1(ph1 / phw, 0)} ± ${f1(Math.sqrt(ph2 / phw), 0)} days) · rain log-ratio rms ${f1(Math.sqrt(lp2 / la), 2)} · Köppen class ${f1(100 * agree / la, 0)}%, group ${f1(100 * agreeG / la, 0)}%`;
console.log(`settled ${s.settled || 'not'} (${((performance.now() - t0) / 1000).toFixed(0)} s) · mean ${f1(s.meanT)} °C · rain ${f1(s.meanP, 0)} mm/yr (land ${f1(s.landP, 0)}) · lakes ${f1(lakes.built ? lakes.stats().area / 1e6 : NaN, 2)} M km²`);
{ const o = clim.seaHeat, L = [-50, -30, 0, 26, 45, 60, 70], h = o.transport(L);
  console.log(`sea: overturning ${f1(o.stats.sv)} Sv (channels' Ekman S ${f1(o.ek.S)} N ${f1(o.ek.N)}; sinking ${f1(o.deep)} °C), gyres ${f1(o.stats.gyre)} Sv at most, ${o.stats.sweeps} sweeps · its heat north, PW: ${L.map((la, k) => `${la}° ${h[k].toFixed(2)}`).join(', ')}`); }
{ const a = clim.airHeat;
  console.log(`air: H ${f1(AIRHEAT.H, 2)} km, the year's rotational wind ${f1(a.stats.urms)} m/s rms, ψ in ${a.stats.it} iterations`); }
console.log(sum);
console.log(`the open sea's seasons: ${f1(Math.sqrt(e2ss / sa), 2)} K rms, peaking ${f1(sph1 / sphw, 0)} days from OISST's`);
console.log(`the rain's trough against GPCP's, by sector and season: ${f1(trough.all)}° rms (land ${f1(trough.land)}°, sea ${f1(trough.sea)}°)`);
console.log(`groups (sim/obs % of land): ${groups(ALL)}`);
{ const m = toa.mean, c = clim.clouds ? clim.clouds.stats : null;
  console.log(`top of the atmosphere, sim/CERES W/m²: reflected ${f1(m.s.sup)}/${f1(m.o.sup)} (clear ${f1(m.s.supc)}/${f1(m.o.supc)}), OLR ${f1(m.s.olr)}/${f1(m.o.olr)} (clear ${f1(m.s.olrc)}/${f1(m.o.olrc)}); cloud forcing SW ${f1(m.s.sup - m.s.supc)}/${f1(m.o.sup - m.o.supc)}, LW ${f1(m.s.olrc - m.s.olr)}/${f1(m.o.olrc - m.o.olr)}${c ? `; cover ${f1(100 * c.cover, 0)}% (low ${f1(100 * c.lo, 0)}, high ${f1(100 * c.hi, 0)})` : ''}`);
  console.log(`  rms by cell: reflected ${f1(toa.rms.sup)} (clear ${f1(toa.rms.supc)}), OLR ${f1(toa.rms.olr)} (clear ${f1(toa.rms.olrc)}), cloud forcing SW ${f1(toa.cs)} LW ${f1(toa.cl)}; by zone: reflected ${f1(toa.zsw)} (clear ${f1(toa.zswc)}), OLR ${f1(toa.zlw)} (clear ${f1(toa.zlwc)})`); }
if (!QUIET) {
  console.log('region          Jan sim/obs     Jul sim/obs     year sim/obs   rain sim/obs mm   groups sim/obs %');
  REGIONS.forEach(([name], k) => {
    const r = R[k]; if (!r.a) return;
    const v = x => x / r.a;
    console.log(`${name.padEnd(14)} ${f1(v(r.tj[0])).padStart(6)} ${f1(v(r.tj[1])).padStart(6)}   ${f1(v(r.tl[0])).padStart(6)} ${f1(v(r.tl[1])).padStart(6)}   ${f1(v(r.ty[0])).padStart(6)} ${f1(v(r.ty[1])).padStart(6)}   ${f1(v(r.py[0]), 0).padStart(5)} ${f1(v(r.py[1]), 0).padStart(5)}    ${groups(r)}`);
  });
  console.log('region          absorbed sim/obs   OLR sim/obs   cloud forcing SW sim/obs   LW sim/obs');
  REGIONS.forEach(([name, l0, l1, o0, o1]) => {
    let a = 0; const v = { ab: [0, 0], olr: [0, 0], cs: [0, 0], cl: [0, 0] };
    for (let i = 0; i < n; i++) { const L = lat(i), Lo = lon(i); if (!(L >= l0 && L < l1 && Lo >= o0 && Lo < o1) || !Number.isFinite(toa.ob.olr[i])) continue;
      const w = g.area[i]; a += w;
      for (const [k, S] of [[0, toa.sim], [1, toa.ob]]) { v.ab[k] += w * (S.sdn[i] - S.sup[i]); v.olr[k] += w * S.olr[i]; v.cs[k] += w * (S.sup[i] - S.supc[i]); v.cl[k] += w * (S.olrc[i] - S.olr[i]); } }
    if (a) console.log(`${name.padEnd(14)}   ${f1(v.ab[0] / a, 0).padStart(5)} ${f1(v.ab[1] / a, 0).padStart(5)}       ${f1(v.olr[0] / a, 0).padStart(5)} ${f1(v.olr[1] / a, 0).padStart(5)}        ${f1(v.cs[0] / a, 0).padStart(5)} ${f1(v.cs[1] / a, 0).padStart(5)}           ${f1(v.cl[0] / a, 0).padStart(5)} ${f1(v.cl[1] / a, 0).padStart(5)}`);
  });
  console.log('zonal (10°)  reflected sim/obs (clear)    OLR sim/obs (clear)');
  toa.zb.forEach((z, b) => { if (!z.a) return; const v = (o, k) => f1(o[k] / z.a, 0).padStart(4);
    console.log(`${String(-90 + 10 * b).padStart(4)}..${String(-80 + 10 * b).padStart(3)}   ${v(z.s, 'sup')} ${v(z.o, 'sup')} (${v(z.s, 'supc')} ${v(z.o, 'supc')})   ${v(z.s, 'olr')} ${v(z.o, 'olr')} (${v(z.s, 'olrc')} ${v(z.o, 'olrc')})`); });
  console.log('zonal (10°)     land year sim/obs   sea surface sim/obs   sea ice share sim/obs');
  zband.forEach((z, b) => {
    const l = -90 + 10 * b;
    console.log(`${String(l).padStart(4)}..${String(l + 10).padStart(3)}      ${z.la ? `${f1(z.lt / z.la).padStart(6)} ${f1(z.lo / z.la).padStart(6)}` : '     —      —'}       ${z.sa ? `${f1(z.st / z.sa).padStart(6)} ${f1(z.so / z.sa).padStart(6)}` : '     —      —'}        ${z.ia ? `${f1(100 * z.is / z.ia, 0).padStart(4)} ${f1(100 * z.io / z.ia, 0).padStart(4)}` : ''}`);
  });
  if (!QUIET) {
  console.log('sea               surface sim/obs   ice share sim/obs');
  SEAS.forEach(([name], k) => { const q = SR[k]; if (q.a) console.log(`${name.padEnd(20)} ${f1(q.t / q.a).padStart(6)} ${f1(q.o / q.a).padStart(6)}   ${f1(100 * q.i / q.a, 0).padStart(4)} ${f1(100 * q.io / q.a, 0).padStart(4)}`); });
}
console.log('Köppen groups, observed (rows) as simulated (columns), % of the row:');
  conf.forEach((row, k) => { const t = row.reduce((x, y) => x + y, 0); if (t) console.log(`  ${"ABCDE"[k]}  ` + Array.from(row, v => f1(100 * v / t, 0).padStart(4)).join("")); });
}
