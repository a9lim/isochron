// The wind-driven ocean (docs/MODEL.md).
//
// Gyres. The depth-integrated circulation under the annual-mean wind stress,
// steady, in Stommel's form on the sphere (standard):
//     r ∇²ψ + β ∂ψ/∂x = curl τ / ρ₀,   ψ = 0 on every coast,
// which on the unit sphere is ε ∇²ψ + ∂ψ/∂λ = a² curl τ / (2Ω ρ₀), ε = r/2Ω.
// Away from the western shores it is Sverdrup's balance, β V = curl τ/ρ₀;
// along them a boundary layer ε wide carries the return flow, so western
// boundary currents appear in whatever basins the plates have made. (The
// plan named Munk's layer; Stommel's bottom friction makes the same
// intensification with one boundary condition.) ε is set so the layer spans
// two cells. Solved by BiCGSTAB, warm-started, whenever the climate cycles.
//
// Sea-surface temperature. The energy balance gives the ocean's temperature;
// the currents then carry it: steady u·∇(T + T′) + λT′ = κ∇²T′ + upwelling,
// for an anomaly T′ relaxed to the air over half a year. Poleward western
// currents run warm and equatorward eastern ones cold, and where the wind
// drives surface water off a coast (Ekman transport) cold water wells up.
// T′ feeds evaporation, rain and sea ice: the cold coasts make coastal
// deserts. On the equator the trades' Ekman drift turns poleward on both
// sides (f changes sign), so the water between diverges and wells up: the
// cold tongues under the easterlies (standard). Its strength is the drift
// at EQ_W from the equator, τ/(ρ f), through the coast's tanh, spread over
// e^{−(φ/EQ_W)²}, and by the cell's place across its basin from west to east
// (`tilt`): the trades pile the warm water up against the basin's western
// shore, so the thermocline is deep there and shallow in the east, where the
// upwelling brings up cold water (standard: the zonal stress balanced by the
// thermocline's slope; the slope linear here). The ITCZ reads the surface it
// leaves (src/engine/climate.js), so it stands off the cold tongue. The stress
// is src/engine/seaheat.js's (`stressSpeed`: the storms' gusts).

import { shared } from './shared.js';
const R_M = 6.371e6;

import { nearest } from '../grid/icosphere.js';
import { restrict, restrict3, prolong } from '../grid/transfer.js';
import { CLIMATE } from './climate.js';
import { SEAHEAT, stressSpeed, meanStressCells } from './seaheat.js';
import { parallel } from './pool.js';

export const OCEAN = {
  LAYER_CELLS: 2,     // the western boundary layer's width, in cells
  H_SURF: 400,        // m: the layer the surface currents fill
  RELAX: 180,         // days: SST anomalies against the air
  KAPPA: 170,         // km²/day of eddy mixing
  UPWELL: 6,          // K of cooling where the Ekman drift leaves a coast at 1 m²/s
  UPWELL_EQ: 16,      // K of cooling where the trades' Ekman drift leaves the equator at 1 m²/s (at EQ_W), at a basin's eastern shore (`tilt`). Earth (tuned with EQ_W)
  EQ_W: 5.5,          // degrees: the equatorial upwelling's e-folding half-width (Earth)
  MAX_ANOM: 8,        // K
};

export class Ocean {
  /**
   * On `grid` (the climate's coarse grid in the planet: the gyres need no finer
   * cells, and there they cost a tenth as much), publishing ψ, the SST anomaly
   * and the sea's mask on the climate's own grid in `fine`.
   */
  constructor(climate, grid = climate.grid) {
    this.climate = climate;
    const g = this.grid = grid, n = g.n;
    this.coarse = grid !== climate.grid;
    this.psi = new Float64Array(n);       // m³/s
    this.sst = shared(Float32Array, n);       // the anomaly T′, K (shared with the engine's pool: the clouds read it)
    this.vel = new Float32Array(3 * n);   // surface current, m/s
    this.tau = shared(Float64Array, 3 * n);   // annual-mean wind stress, N/m²
    this.curl = new Float64Array(n);
    this.sea = new Uint8Array(n);
    this.ws = {};
    this.stats = { maxSv: 0 };
    const nbrOff = g.nbrOff, pos = g.pos, gw = g.gw;
    // ∂/∂λ by the least-squares gradient along ẑ × r.
    this.dl = new Float64Array(nbrOff[n]);
    for (let i = 0; i < n; i++) {
      const x = pos[3 * i], y = pos[3 * i + 1];
      for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) this.dl[t] = -y * gw[3 * t] + x * gw[3 * t + 1];
    }
    this.eps = OCEAN.LAYER_CELLS * Math.sqrt(4 * Math.PI / n) / 2;
    const fn = climate.grid.n;
    this.fine = this.coarse ? { psi: new Float64Array(fn), sst: shared(Float32Array, fn), sea: new Uint8Array(fn) } : { psi: this.psi, sst: this.sst, sea: this.sea };
    if (this.coarse) {
      // Sweep orders on this grid (the climate's are for its own).
      const lon = i => Math.atan2(pos[3 * i + 1], pos[3 * i]), lat = i => pos[3 * i + 2];
      const idx = Array.from({ length: n }, (_, i) => i);
      const byLon = idx.slice().sort((a, b) => lon(a) - lon(b)), byLat = idx.slice().sort((a, b) => lat(a) - lat(b));
      this.orders = [Int32Array.from(byLon), Int32Array.from(byLon.reverse()), Int32Array.from(byLat), Int32Array.from(byLat.reverse())];
      this.tauF = shared(Float64Array, 3 * fn); this.landC = new Float64Array(n); this.comp = [new Float64Array(fn), new Float64Array(n)]; this.up = [new Float64Array(fn), new Float64Array(fn)];
    }
  }

  /**
   * ψ, the anomaly and the sea on the climate's grid. The anomaly the surface shows is the surface
   * layer's own and SEAHEAT.SURF of the sea heat's water's departure from the air (src/engine/seaheat.js:
   * where the overturning's warm water lies under it, winter's mixing brings its heat up, and the sea
   * stays open over it), so the sea's ice, evaporation and drawing see it.
   */
  publish() {
    if (!this.coarse) return;
    const c = this.climate, f = this.fine, fn = c.grid.n, [psi, sst] = this.up, sh = c.seaHeat, sf = SEAHEAT.SURF;
    if (sh && sh.on && sh.flowSea && sf > 0) {
      const d = this.dTheta || (this.dTheta = new Float64Array(this.grid.n)), th = sh.theta, sea = sh.flowSea, T = c.Tc[0];
      for (let I = 0; I < d.length; I++) d[I] = this.sst[I] + (sea[I] ? sf * (th[I] - T[I]) : 0);
      prolong(c.T, d, sst);
    } else prolong(c.T, this.sst, sst);
    prolong(c.T, this.psi, psi);
    for (let i = 0; i < fn; i++) {
      const sea = c.landMask[i] ? 0 : 1;
      f.sea[i] = sea;
      f.psi[i] = sea ? psi[i] : 0;
      f.sst[i] = sea ? sst[i] : 0;
    }
  }

  /** Annual-mean wind stress and its curl, from the climate's last winds. */
  *forcing() {
    const c = this.climate, g = this.grid, n = g.n, fn = c.grid.n;
    // The stress on the climate's grid (it's nonlinear in the wind; meanStressCells, by chunk on the engine's pool), then on this one.
    const tf = this.coarse ? this.tauF : this.tau;
    yield* parallel('meanStress', meanStressCells, { W: c.windPhase, pos: c.grid.pos, tf, SEAHEAT: { ...SEAHEAT } }, fn);
    if (this.coarse) {
      restrict3(c.T, tf, this.tau);
      const [a] = this.comp;
      for (let i = 0; i < fn; i++) a[i] = c.landMask[i];
      restrict(c.T, a, this.landC);
      for (let i = 0; i < n; i++) this.sea[i] = this.landC[i] > 0.5 ? 0 : 1;
    } else for (let i = 0; i < n; i++) this.sea[i] = c.landMask[i] ? 0 : 1;
    // Curl: circulation round each Voronoi cell over its area (corners are the faces' centres).
    const nbrOff = g.nbrOff, nbr = g.nbr, corner = g.corner, C = g.centre, tau = this.tau;
    for (let i = 0; i < n; i++) {
      const o = nbrOff[i], d = nbrOff[i + 1] - o;
      let circ = 0;
      for (let k = 0; k < d; k++) {
        const j = nbr[o + k];
        const a = corner[o + (k + d - 1) % d], b = corner[o + k];
        const ex = C[3 * b] - C[3 * a], ey = C[3 * b + 1] - C[3 * a + 1], ez = C[3 * b + 2] - C[3 * a + 2];
        circ += 0.5 * ((tau[3 * i] + tau[3 * j]) * ex + (tau[3 * i + 1] + tau[3 * j + 1]) * ey + (tau[3 * i + 2] + tau[3 * j + 2]) * ez);
      }
      this.curl[i] = circ / (g.area[i] * R_M);   // N/m³
    }
  }

  /** The gyres: BiCGSTAB on the sea's cells, coasts at ψ = 0. */
  *gyres() {
    const g = this.grid, n = g.n, nbrOff = g.nbrOff, nbr = g.nbr, ell = g.ell, dist = g.dist, A = g.area, dl = this.dl, sea = this.sea, eps = this.eps;
    const scale = R_M * R_M / (2 * CLIMATE.OMEGA * SEAHEAT.RHO_W);   // the spin: the Moon's tides slow it (tides.js)
    const ws = this.ws;
    for (const k of ['r', 'r0', 'p', 'v', 's', 't', 'b', 'invD', 'diagS', 'ph', 'sh']) if (!ws[k]) ws[k] = new Float64Array(n);
    if (!ws.eW || ws.eW.length !== nbrOff[n]) ws.eW = new Float64Array(nbrOff[n]);
    if (!ws.seaIdx) ws.seaIdx = new Int32Array(n);
    const { r, r0, p, v, s, t, b, invD, diagS, ph, sh, eW, seaIdx } = ws;
    const x = this.psi;
    // Precompute the sea-only operator once: out[i] = diagS[i]*u[i] + sum_k eW[k]*u[nbr[k]] on sea cells.
    let nSea = 0;
    for (let i = 0; i < n; i++) {
      if (!sea[i]) {
        x[i] = 0; b[i] = 0; r[i] = 0; r0[i] = 0; p[i] = 0; v[i] = 0; ph[i] = 0; sh[i] = 0;
        continue;
      }
      seaIdx[nSea++] = i;
      b[i] = scale * this.curl[i];
      const epsA = eps / A[i];
      let sw = 0, sAll = 0;
      for (let k = nbrOff[i], e = nbrOff[i + 1]; k < e; k++) {
        const l = ell[k] / dist[k], w = epsA * l + dl[k];
        sw += l; sAll += w;
        eW[k] = sea[nbr[k]] ? w : 0;
      }
      diagS[i] = -sAll;
      invD[i] = -1 / (epsA * sw);
    }
    const apply = (u, out) => {
      for (let m = 0; m < nSea; m++) {
        const i = seaIdx[m];
        let sum = diagS[i] * u[i];
        for (let k = nbrOff[i], e = nbrOff[i + 1]; k < e; k++) sum += eW[k] * u[nbr[k]];
        out[i] = sum;
      }
    };
    // BiCGSTAB with a Jacobi preconditioner (right-preconditioned).
    apply(x, r);
    let bn = 0;
    for (let m = 0; m < nSea; m++) {
      const i = seaIdx[m];
      r[i] = b[i] - r[i]; r0[i] = r[i]; p[i] = 0; v[i] = 0; bn += b[i] * b[i];
    }
    bn = Math.sqrt(bn) || 1;
    let rho = 1, alpha = 1, omega = 1;
    // Warm-started, at most 80 iterations a cycle: the basins change slowly, and the
    // next cycle carries on from here.
    const maxIt = this.solvedOnce ? 80 : 400;
    this.solvedOnce = true;
    const tolBn2 = (1e-4 * bn) * (1e-4 * bn);
    for (let it = 0; it < maxIt; it++) {
      let rn = 0;
      for (let m = 0; m < nSea; m++) { const i = seaIdx[m]; rn += r0[i] * r[i]; }
      const beta = (rn / rho) * (alpha / omega);
      rho = rn;
      for (let m = 0; m < nSea; m++) { const i = seaIdx[m]; const pi = r[i] + beta * (p[i] - omega * v[i]); p[i] = pi; ph[i] = pi * invD[i]; }
      apply(ph, v);
      let rv = 0;
      for (let m = 0; m < nSea; m++) { const i = seaIdx[m]; rv += r0[i] * v[i]; }
      alpha = rho / rv;
      for (let m = 0; m < nSea; m++) { const i = seaIdx[m]; const si = r[i] - alpha * v[i]; s[i] = si; sh[i] = si * invD[i]; }
      apply(sh, t);
      let ts = 0, tt = 0;
      for (let m = 0; m < nSea; m++) { const i = seaIdx[m]; const ti = t[i]; ts += ti * s[i]; tt += ti * ti; }
      omega = tt > 0 ? ts / tt : 0;
      let res = 0;
      for (let m = 0; m < nSea; m++) {
        const i = seaIdx[m];
        x[i] += alpha * ph[i] + omega * sh[i];
        const ri = s[i] - omega * t[i];
        r[i] = ri; res += ri * ri;
      }
      this.iters = it + 1;
      if (!(res > tolBn2) || !(omega !== 0)) break;
      if (it % 20 === 19) yield;
    }
    let mx = 0;
    for (let m = 0; m < nSea; m++) {
      const i = seaIdx[m];
      if (!Number.isFinite(x[i])) x[i] = 0;
      const ax = Math.abs(x[i]);
      if (ax > mx) mx = ax;
    }
    this.stats.maxSv = mx / 1e6;
  }

  /**
   * Each sea cell within 3 EQ_W of the equator: its place across its basin along its latitude, from
   * 0 at the western shore to 1 at the eastern (½ where the latitude circle is all sea: no shore to
   * hold a tilt), from 1° rows sampled every half degree of longitude. Kept until the sea changes.
   */
  tilt() {
    const g = this.grid, n = g.n, sea = this.sea, top = Math.ceil(3 * OCEAN.EQ_W), M = 720;
    let key = top;
    for (let i = 0; i < n; i++) if (sea[i]) key = (key + (i + 1) * 2654435761) % 4294967291;
    if (this.tiltKey === key) return this.fw;
    const fw = this.fw || (this.fw = new Float32Array(n)), rows = [], s = new Uint8Array(M), dW = new Int32Array(M), dE = new Int32Array(M);
    let guess = 0;
    for (let r = -top; r <= top; r++) {
      const la = r * Math.PI / 180, cl = Math.cos(la), z = Math.sin(la), frac = new Float32Array(M).fill(0.5);
      let land = -1;
      for (let k = 0; k < M; k++) {
        const lo = -Math.PI + 2 * Math.PI * (k + 0.5) / M;
        guess = nearest(g, cl * Math.cos(lo), cl * Math.sin(lo), z, guess);
        s[k] = sea[guess]; if (!s[k]) land = k;
      }
      if (land >= 0) {
        // Sea samples to the west (and east) of each, unbroken, itself included.
        for (let j = 1; j <= M; j++) { const k = (land + j) % M; dW[k] = s[k] ? dW[(k + M - 1) % M] + 1 : 0; }
        for (let j = 1; j <= M; j++) { const k = (land - j + 2 * M) % M; dE[k] = s[k] ? dE[(k + 1) % M] + 1 : 0; }
        for (let k = 0; k < M; k++) if (s[k]) frac[k] = (dW[k] - 0.5) / (dW[k] + dE[k] - 1);
      }
      rows.push(frac);
    }
    for (let i = 0; i < n; i++) {
      fw[i] = 0.5;
      const z = g.pos[3 * i + 2], r = Math.round(Math.asin(Math.max(-1, Math.min(1, z))) * 180 / Math.PI);
      if (!sea[i] || Math.abs(r) > top) continue;
      const lo = Math.atan2(g.pos[3 * i + 1], g.pos[3 * i]), k = Math.min(M - 1, Math.floor((lo + Math.PI) / (2 * Math.PI) * M));
      fw[i] = rows[r + top][k];
    }
    this.tiltKey = key;
    return fw;
  }

  /** Surface currents from ψ, and the SST anomaly they carry. */
  *temperature() {
    const c = this.climate, g = this.grid, n = g.n, nbrOff = g.nbrOff, nbr = g.nbr, pos = g.pos, gw = g.gw, tan = g.tan, ell = g.ell, dist = g.dist, sea = this.sea;
    const vel = this.vel, H = OCEAN.H_SURF;
    for (let i = 0; i < n; i++) {
      if (!sea[i]) { vel[3 * i] = vel[3 * i + 1] = vel[3 * i + 2] = 0; continue; }
      let gx = 0, gy = 0, gz = 0;
      for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) {
        const j = nbr[t], d = (sea[j] ? this.psi[j] : 0) - this.psi[i];
        gx += d * gw[3 * t]; gy += d * gw[3 * t + 1]; gz += d * gw[3 * t + 2];
      }
      // u = k × ∇ψ / H (∇ on the sphere of radius a).
      const x = pos[3 * i], y = pos[3 * i + 1], z = pos[3 * i + 2];
      vel[3 * i] = (y * gz - z * gy) / (R_M * H); vel[3 * i + 1] = (z * gx - x * gz) / (R_M * H); vel[3 * i + 2] = (x * gy - y * gx) / (R_M * H);
    }
    // Upwelling: where the Ekman drift (τ × k / ρf) leaves a coast, and where the trades' leaves the equator.
    const up = this.upwell || (this.upwell = new Float32Array(n));
    const RHO_W = SEAHEAT.RHO_W, fe = 2 * CLIMATE.OMEGA * Math.sin(OCEAN.EQ_W * Math.PI / 180), we = OCEAN.EQ_W * Math.PI / 180;
    const fw = OCEAN.UPWELL_EQ > 0 ? this.tilt() : null;
    for (let i = 0; i < n; i++) {
      up[i] = 0;
      if (!sea[i]) continue;
      const x = pos[3 * i], y = pos[3 * i + 1], z = pos[3 * i + 2];
      const f = 2 * CLIMATE.OMEGA * z, la = Math.asin(Math.max(-1, Math.min(1, z)));
      if (OCEAN.UPWELL_EQ > 0 && Math.abs(la) < 3 * we) {
        // The stress's westward part, and the drift it sends off the equator at EQ_W.
        const h = Math.sqrt(x * x + y * y) || 1, west = (this.tau[3 * i] * y - this.tau[3 * i + 1] * x) / h;
        up[i] = -OCEAN.UPWELL_EQ * fw[i] * Math.tanh(Math.max(0, west) / (RHO_W * fe)) * Math.exp(-(la / we) * (la / we));
      }
      if (Math.abs(f) < 1.5e-5) continue;
      const tx = this.tau[3 * i], ty = this.tau[3 * i + 1], tz = this.tau[3 * i + 2];
      // τ × r̂ / (ρ f): to the right of the wind in the north, left in the south.
      const mx = (ty * z - tz * y) / (RHO_W * f), my = (tz * x - tx * z) / (RHO_W * f), mz = (tx * y - ty * x) / (RHO_W * f);
      let off = 0;
      for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) {
        if (sea[nbr[t]]) continue;
        off = Math.max(off, -(mx * tan[3 * t] + my * tan[3 * t + 1] + mz * tan[3 * t + 2]));   // away from the land
      }
      up[i] += -OCEAN.UPWELL * Math.tanh(off);
    }
    // The steady anomaly, by sweeps (as the moisture's): precompute the static edge advection & diffusion weights once.
    const T = this.coarse ? c.Tc[0] : c.Tf[0], Tp = this.sst, lam = 1 / OCEAN.RELAX, kap = OCEAN.KAPPA, Akm = R_M * R_M / 1e6, Rkm = R_M / 1000, maxA = OCEAN.MAX_ANOM;
    const order = this.orders || c.orders;
    const tw = this.tempW || (this.tempW = { invA: new Float64Array(n), bBase: new Float64Array(n), wSelf: new Float64Array(n), wNbr: new Float64Array(nbrOff[n]) });
    const { invA, bBase, wSelf, wNbr } = tw;
    for (let i = 0; i < n; i++) {
      if (!sea[i]) { Tp[i] = 0; continue; }
      const Ai = g.area[i] * Akm, vix = vel[3 * i], viy = vel[3 * i + 1], viz = vel[3 * i + 2], Ti = T[i];
      let a = Ai * lam, b = Ai * lam * up[i], self = 0;
      for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) {
        const j = nbr[t];
        const u = 0.5 * ((vix + vel[3 * j]) * tan[3 * t] + (viy + vel[3 * j + 1]) * tan[3 * t + 1] + (viz + vel[3 * j + 2]) * tan[3 * t + 2]) * 86.4;
        const wAdv = u < 0 ? -u * ell[t] * Rkm : 0;
        if (sea[j]) {
          const kd = kap * ell[t] / dist[t];
          a += kd + wAdv;
          if (wAdv > 0) b += wAdv * (T[j] - Ti);
          wNbr[t] = kd + wAdv;
        } else {
          a += wAdv; self += wAdv;
          wNbr[t] = 0;
        }
      }
      invA[i] = 1 / a; bBase[i] = b; wSelf[i] = self;
    }
    const nSweeps = this.sstWarm ? 8 : 12;
    this.sstWarm = true;
    for (let sweep = 0; sweep < nSweeps; sweep++) {
      const ord = order[sweep & 3];
      for (let k = 0; k < n; k++) {
        const i = ord[k];
        if (!sea[i]) continue;
        let b = bBase[i] + wSelf[i] * Tp[i];
        for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) b += wNbr[t] * Tp[nbr[t]];
        const v = b * invA[i];
        Tp[i] = v < -maxA ? -maxA : v > maxA ? maxA : v;
      }
      if (sweep % 4 === 3) yield;
    }
  }

  /** Every climate cycle: SST; every third, the wind's forcing and the gyres too. */
  *solve() {
    if ((this.cycles = (this.cycles || 0) + 1) % 3 === 1) {
      yield* this.forcing();
      yield;
      yield* this.gyres();
    }
    yield* this.temperature();
    this.publish();
  }
}
