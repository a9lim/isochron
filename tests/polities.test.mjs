// States (src/engine/polities.js) on a line of farming places: cohesion exactly, Boulding's radius, the border at
// equal power, the reach of power projected (by steam and by sail) and nationalism's cut, the media's pull,
// balancing, the elites replaced, supply cut off, the machines' arms.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Polities, asabiya, balance, KP } from '../src/engine/polities.js';
import { Peoples, wrap } from '../src/engine/peoples.js';
import { PEOPLE, People, industrialStep, newEconomy } from '../src/engine/people.js';


/** A stand-in People: n farming places on a line, N people each, cost c0 a step along it, reach L. */
function line({ n = 200, N = 1e4, c0 = 100, L = 2000, J = 0, at = 99, params = {} }) {
  const lists = Array.from({ length: n }, (_, c) => [c - 1, c + 1].filter(d => d >= 0 && d < n));
  const off = new Int32Array(n + 1);
  for (let c = 0; c < n; c++) off[c + 1] = off[c] + lists[c].length;
  const m = off[n], E = { off, nb: new Int32Array(m), hop: new Uint8Array(m), slope: new Float64Array(m).fill(1), km: new Float64Array(m).fill(100) };
  for (let c = 0; c < n; c++) lists[c].forEach((d, k) => { E.nb[off[c] + k] = d; });
  const P = { ...PEOPLE, R_FORM: 0, R_ASA: 0, D_ASA: 0, C_POL0: L, K_POL: 0, L_POLMAX: Infinity, K_EXIT: 0, K_RUG: 0, W_DEATH: 0, B_LOC: 0.05, COH0: 0.5, K_BAL: 0, H_SUP: 0, ...params };   // no frontier, no war's toll, no balancing, supply whole wherever held (only a cut stops it), cohesion ten times the resistance: the geometry alone
  const wol = new Float32Array(5 * n);
  for (let c = 0; c < n; c++) wol[5 * c + 3] = 1;
  const pp = {
    nL: n, P, E, t: 0, packages: [1], planet: { seed: 'polities' }, Ntot: new Float64Array(n).fill(N), K: new Float64Array(n).fill(N),
    zc: new Float64Array(n), zl: new Float64Array(n), ind: new Float32Array(n), city: null, wol, cityShare: null, dx: 100,
    H: { slope: new Float64Array(n), area: new Float64Array(n).fill(1e4) }, nav: () => 0, mortF: () => 1,
    goods: new Float64Array(n), works: new Float64Array(n), wk: { T: new Float64Array(n), C: new Float64Array(n), P: new Float64Array(n), G: new Float64Array(n), R: new Float64Array(n) }, wi: { F: new Float64Array(n), L: new Float64Array(n), P: new Float64Array(n), D: new Float64Array(n), B: new Float64Array(n) },
  };
  // Each place's catchment: the places within M of it along the line, itself first, the strait's cost J
  // added across it.
  const cost = (a, b) => Math.abs(a - b) * c0 + (Math.min(a, b) <= at && Math.max(a, b) > at ? J : 0), M = 60;
  const cof = new Int32Array(n + 1), cix = [], cc = [];
  for (let a = 0; a < n; a++) {
    const near = [];
    for (let b = Math.max(0, a - M); b <= Math.min(n - 1, a + M); b++) near.push(b);
    near.sort((x, y) => cost(a, x) - cost(a, y));
    for (const b of near) { cix.push(b); cc.push(cost(a, b)); }
    cof[a + 1] = cix.length;
  }
  const eS = new Float32Array(m);   // the local routes' cost of each directed edge (a herders' state's riders: Polities.ridden)
  for (let c = 0; c < n; c++) for (let o = off[c]; o < off[c + 1]; o++) eS[o] = cost(c, E.nb[o]);
  pp.routes = {
    key: 1, nm: n, marketOf: Int32Array.from({ length: n }, (_, c) => c), nodeOf: Int32Array.from({ length: n }, (_, c) => c), ownCost: new Float32Array(n),
    catch: { off: cof, idx: Int32Array.from(cix), cS: Float32Array.from(cc), cI: Float32Array.from(cc) }, cost, between: (a, b) => cost(a, b), reach: () => 0, edgeS: eS, edgeI: eS,
  };
  pp.ids = new Peoples(pp);
  for (let c = 0; c < n; c++) { pp.ids.W[5 * c + 3] = N; pp.ids.T[c] = N; }
  pp.pol = new Polities(pp);
  return pp;
}
/** A state founded at c holding the places within r of it (as `found` unites its catchment). */
const seat = (pol, c, r = 10) => { const k = pol.list.length; pol.found(c, 1); for (let b = c - r; b <= c + r; b++) if (b !== c) pol.claim(b, k, 1); return k; };
/** The share of each place held by polity k. */
const held = (pol, k, n) => Array.from({ length: n }, (_, c) => { for (let j = 0; j < KP; j++) if (pol.id[KP * c + j] === k) return pol.s[KP * c + j]; return 0; });
/** Where a profile falls through a half, from the left (interpolated). */
const half = (s, from = 0, dir = 1) => {
  for (let c = from; c >= 0 && c + dir >= 0 && c + dir < s.length; c += dir) if (s[c] >= 0.5 && s[c + dir] < 0.5) return c + dir * (s[c] - 0.5) / (s[c] - s[c + dir]);
  return NaN;
};

test('cohesion is the logistic with decay, exactly', () => {
  // dA/dt = a A (1 − A) − b A against a fine Euler integration, growing and decaying.
  for (const [a, b, A0] of [[0.02, 0.002, 0.3], [0.004, 0.01, 0.6], [0.01, 0.01, 0.2]]) {
    let A = A0;
    const dt = 1e-2;
    for (let t = 0; t < 500; t += dt) A += dt * (a * A * (1 - A) - b * A);
    const x = asabiya(A0, a, b, 500);
    assert.ok(Math.abs(x - A) < 1e-4, `${x} against ${A}`);
    assert.ok(Math.abs(asabiya(A0, a, b, 250) - asabiya(asabiya(A0, a, b, 100), a, b, 150)) < 1e-12, 'one step or two');
  }
});

test("a lone state's edge is where its power meets the region's (Boulding's radius)", () => {
  // A state's power at a place is its arms among the region × cohesion × e^{−x/L} from its capital, the
  // region's resistance B_LOC × all its arms, by one kernel: at a sharp edge on even land the state holds
  // half the region, so the edge is at x = L ln(cohesion/2B_LOC), whatever the state's size (in the sharp
  // limit, γ large: at γ 3 the edge is soft over ~L/γ, and a little nearer). On the line's places the half
  // a sharp edge holds is q/(1 + q), q = e^{−c₀/L}.
  const n = 200, c0 = 100, L = 1000, coh = 0.5, B = 0.05;   // every place's cohesion, held (no frontier acts: R_ASA, D_ASA none), and the resistance (line's)
  for (const r of [5, 25]) {
    const pp = line({ n, c0, L, params: { POL_G: 12 } }), pol = pp.pol;
    seat(pol, 100, r);
    for (let k = 0; k < 600; k++) { pol.advance(10); pp.t += 10; }
    const q = Math.exp(-c0 / L), s = held(pol, 0, n), right = half(s, 100, 1) - 100, left = 100 - half(s, 100, -1), want = L * Math.log(coh * q / ((1 + q) * B)) / c0;
    assert.ok(Math.abs(right - want) < 0.15 && Math.abs(left - want) < 0.15, `${right}, ${left} against ${want}`);
  }
});

test('the border between two states is where their projected powers are equal', () => {
  // Each holds half the region at the border, so there A₁ e^{−x₁/L} = A₂ e^{−x₂/L}: from the midpoint of
  // their capitals, (L/2) ln(A₁/A₂) toward the weaker cohesion, whatever their sizes (sharp limit).
  const n = 200, c0 = 100, L = 4000;
  for (const coh of [0.3, 0.5]) {
    const pp = line({ n, c0, L, params: { POL_G: 12 } }), pol = pp.pol;
    seat(pol, 60); seat(pol, 140);
    for (let c = 0; c < 100; c++) pol.S[c] = coh;
    for (let k = 0; k < 800; k++) { pol.advance(10); pp.t += 10; }
    const s0 = held(pol, 0, n), b = half(s0, 60, 1), q0 = pol.list[0], q1 = pol.list[1];
    const want = 100 + (L / 2) * Math.log(q0.coh / q1.coh) / c0;
    assert.ok(Math.abs(b - want) < 0.3, `${b} against ${want}`);
  }
});

test("power projected past a state's own people holds to LP ln(coh F/B), and a schooled people's resists strangers", () => {
  // A capital at one end, its own reach nil past it: a place far out is held only by the troops raised
  // there, F_PROJ of its region's arms × the state's cohesion × e^{−x/LP}, against its resistance B_LOC ×
  // the same arms, so the edge (half held, sharp γ) is at x* = LP ln(coh F k/B), k = (1 + K_KIN s)/(1 + K_KIN)
  // its people's likeness s to the capital's, × e^{−K_SELF (1 − s)} once schooled past Z_NAT (whose
  // cohesion's floor, the nation's, the state's then is).
  const n = 120, c0 = 100, LP = 3000, F = 0.5, B = 0.05, s = 0.5;
  for (const zl of [0, 20]) {
    const pp = line({ n, c0, L: 10, params: { POL_G: 12, F_PROJ: F, L_PROJ: LP } }), pol = pp.pol, ids = pp.ids, P = pp.P;
    pp.zl.fill(zl);
    for (let c = 0; c < n; c++) { ids.lead[c] = 5 * c + 3; ids.X[2 * (5 * c + 3)] = ids.eX[2 * (5 * c + 3)] = c ? P.D_SIM : 0; }   // likeness 1/(1 + 1) to the capital's (each place's elite at its people's)
    pp.ind.fill(1);   // all industry, so the projection's reach is L_PROJ/(1 + I_PROJ) (and everyone delivers)
    seat(pol, 0, 0);
    for (let k = 0; k < 300; k++) { pol.advance(10); pp.t += 10; }
    const nat = 1 / (1 + Math.exp(-(zl - P.Z_NAT) / P.W_NAT)), k = (1 + P.K_KIN * s) / (1 + P.K_KIN) * Math.exp(-P.K_SELF * nat * (1 - s));
    const want = LP / (1 + P.I_PROJ) * Math.log(pol.list[0].coh * F * k / B) / c0, got = half(held(pol, 0, n), 1, 1);
    assert.ok(Math.abs(got - want) < 0.2, `schooled ${zl}: ${got} against ${want}`);
  }
});

test('power projects by sail only as the capital navigates: none below it, and at L_PROJ_S past it', () => {
  // As the projection by steam, with no industry and the capital's navigation ν: LP = L_PROJ_S ν, so the edge is
  // at L_PROJ_S ν ln(coh F k/B) (k the likeness's, unschooled), and with no navigation nothing past its own reach.
  const n = 120, c0 = 100, LS = 3000, F = 0.5, B = 0.05;
  for (const nu of [0, 1]) {
    const pp = line({ n, c0, L: 10, params: { POL_G: 12, F_PROJ: F, L_PROJ_S: LS } }), pol = pp.pol, ids = pp.ids, P = pp.P;
    pp.nav = () => nu;
    for (let c = 0; c < n; c++) { ids.lead[c] = 5 * c + 3; ids.X[2 * (5 * c + 3)] = ids.eX[2 * (5 * c + 3)] = c ? P.D_SIM : 0; }
    seat(pol, 0, 0);
    for (let k = 0; k < 300; k++) { pol.advance(10); pp.t += 10; }
    const got = half(held(pol, 0, n), 1, 1);
    if (!nu) { assert.ok(held(pol, 0, n).slice(3).every(x => x < 1e-6), 'no reach by sail below navigation'); continue; }
    const want = LS * Math.log(pol.list[0].coh * F * 0.75 / B) / c0;
    assert.ok(Math.abs(got - want) < 0.2, `by sail: ${got} against ${want}`);
  }
});

test('balancing: nothing where rivals field nothing, half where rivals it far outweighs field as much', () => {
  assert.equal(balance(5, []), 1);
  assert.equal(balance(5, [0, 0]), 1);
  // Rivals it far outweighs, together fielding what it does: φ → 1 each, so 1/(1 + 1).
  const many = Array(1e4).fill(1e-4);
  assert.ok(Math.abs(balance(1, many) - 0.5) < 1e-6, `${balance(1, many)}`);
  // A peer weighs half its own (φ(1) = ½); one far stronger hardly any (it fights the state straight).
  assert.ok(Math.abs(balance(1, [1]) - 1 / 1.5) < 1e-12);
  assert.ok(balance(1, [1e4]) > 0.9999);
  // Monotone: more rivals, less balance.
  assert.ok(balance(1, [0.3, 0.3]) < balance(1, [0.3]));
});

test('a state taking a place replaces its elite by its capacity × the share taken, and makes no people', () => {
  // Two states on the line, their peoples and elites apart ((0, 0) left, (1, 0) right). Whatever the right takes
  // of the left's, the elites there move toward its point by κ × the share gained, none of the people's points
  // move, and no one is made or lost (no war's toll here).
  const n = 200, pp = line({ n, L: 3000, params: { POL_G: 3 } }), pol = pp.pol, ids = pp.ids, P = pp.P;
  for (let c = 0; c < n; c++) { ids.lead[c] = 5 * c + 3; ids.X[2 * (5 * c + 3)] = ids.eX[2 * (5 * c + 3)] = c >= 100 ? 1 : 0; }
  const a = seat(pol, 60, 30), b = seat(pol, 140, 30);
  pol.list[b].coh *= 3;   // the right far stronger: it takes the left's march
  const X0 = ids.X.slice(), N0 = pp.Ntot.reduce((x, y) => x + y, 0);
  ids.replace(70, pol.list[b].X, 0.25);
  assert.ok(Math.abs(ids.eX[2 * (5 * 70 + 3)] - 0.25) < 1e-12 && ids.X[2 * (5 * 70 + 3)] === 0, 'a quarter of the way, the people unmoved');
  ids.eX[2 * (5 * 70 + 3)] = 0;
  const s0 = held(pol, b, n), a0 = held(pol, a, n);
  pol.advance(10);
  const s1 = held(pol, b, n), a1 = held(pol, a, n), kap = pol.list[b].kap;
  let moved = 0;
  for (let c = 40; c < 100; c++) {
    if (a1[c] > a0[c]) continue;   // (where both gained, the left's gain draws its elite back toward its own)
    const g = Math.max(0, s1[c] - s0[c]), want = Math.min(1, kap * g);
    assert.ok(Math.abs(ids.eX[2 * (5 * c + 3)] - want) < kap * P.S_MIN, `place ${c}: ${ids.eX[2 * (5 * c + 3)]} against ${want}`);   // (a gain pruned below S_MIN replaced its sliver)
    moved += g;
  }
  assert.ok(moved > 0.01, `the right took ${moved}`);
  for (let i = 0; i < X0.length; i++) assert.equal(ids.X[i], X0[i]);
  assert.equal(pp.Ntot.reduce((x, y) => x + y, 0), N0);
  assert.ok(pol.list[a].died === null);
});

test('within one pool, capital goes where it earns: income a worker e^{θΔz/(1−α)} apart, and a state takes N_TAX', () => {
  // Two places alike but for knowledge Δz: at the steady state the pool's investment holds φ ∝ A^{1/(1−α)} ℓ,
  // so output a worker is A φ^α ℓ^{−α} ∝ e^{θΔz/(1−α)}. Then a state holding the second sends N_TAX of its
  // output to its capital, the first.
  const P = { ...PEOPLE }, dz = 0.4, nL = 2;
  const pp = { P, nL, Ntot: Float64Array.of(1e6, 1e6), ind: Float32Array.of(1, 1), zc: Float64Array.of(7 + dz, 7), lfp: Float64Array.of(0.5, 0.5),
    wi: { F: Float64Array.of(25, 25), L: new Float64Array(nL), P: new Float64Array(nL), U: new Float64Array(nL), D: new Float64Array(nL), B: new Float64Array(nL) },
    goods: new Float64Array(nL), Out: new Float64Array(nL), fos: new Float64Array(nL), wk: { T: new Float64Array(nL), C: new Float64Array(nL), P: new Float64Array(nL), G: new Float64Array(nL), R: new Float64Array(nL) }, railRoom: () => 0, workRoom: () => 0, syncCapital: People.prototype.syncCapital,
    pol: { id: new Int32Array(KP * nL).fill(-1), s: new Float64Array(KP * nL), list: [] } };
  const E = { Y: 100, sA: 0, Ef: 0, lamE: 0, burned: 0, Kf: 50, Kc: 0, Kq: 0, Kr: 0, Ke: [0, 0, 0, 0] }, Lh = 1e6, K0 = () => ({ F: E.Kf, D: 0, B: 0, P: 0 });
  for (let k = 0; k < 400; k++) { pp.goods.fill(0); People.prototype.regional.call(pp, E, Lh, 1, K0(), 10); }
  const want = Math.exp(P.THETA_I * dz / (1 - P.ALPHA));
  assert.ok(Math.abs(pp.goods[0] / pp.goods[1] / want - 1) < 1e-6, `${pp.goods[0] / pp.goods[1]} against ${want}`);
  const y0 = pp.goods[0], y1 = pp.goods[1];
  pp.pol.list.push({ cap: 0 }); pp.pol.id[KP * 1] = 0; pp.pol.s[KP * 1] = 1;
  pp.goods.fill(0); People.prototype.regional.call(pp, E, Lh, 1, K0(), 10);
  assert.ok(Math.abs(pp.goods[1] - (1 - P.N_TAX) * y1) < 1e-9 * y1 && Math.abs(pp.goods[0] - y0 - P.N_TAX * y1) < 1e-9 * y1);
});

test("the world's output is its places': each earns what its own capital and work make, so capital standing apart is output lost", () => {
  // Three places unlike in knowledge, organization, capital and work (the third has work and no capital). Through
  // the world's step on the places' TFP (People.placeShares), each place's income is its own fc A(z) K^α L^{1−α}
  // at the energy all get alike, and the world's output their sum.
  const P = { ...PEOPLE, FOSSIL: 1e9 }, nL = 3, a = P.ALPHA, z = [7.6, 7.2, 7.4], fc = [0.9, 0.7, 1], N = [1e6, 3e6, 2e6], F = [60, 20, 0];
  const pp = { P, nL, Ntot: Float64Array.from(N), ind: Float32Array.of(1, 1, 1), zc: Float64Array.from(z), lfp: Float64Array.of(0.5, 0.5, 0.5),
    classes: { fC: Float64Array.from({ length: 5 * nL }, (_, i) => (i % 5 === 4 ? fc[(i - 4) / 5] : 1)) },
    wi: { F: Float64Array.from(F), L: new Float64Array(nL), P: new Float64Array(nL), U: new Float64Array(nL), D: new Float64Array(nL), B: new Float64Array(nL) },
    goods: new Float64Array(nL), Out: new Float64Array(nL), fos: new Float64Array(nL), wk: { T: new Float64Array(nL), C: new Float64Array(nL), P: new Float64Array(nL), G: new Float64Array(nL), R: new Float64Array(nL) }, railRoom: () => 0, workRoom: () => 0, syncCapital: People.prototype.syncCapital,
    pol: { id: new Int32Array(KP * nL).fill(-1), s: new Float64Array(KP * nL), list: [] } };
  const E = newEconomy(P), Lh = 0.5 * (N[0] + N[1] + N[2]), zb = (N[0] * z[0] + N[1] * z[1] + N[2] * z[2]) / (N[0] + N[1] + N[2]);
  E.on = true; E.Kf = 80; E.Ke[0] = 1e9;
  const sh = People.prototype.placeShares.call(pp, E, Lh), K0 = { F: E.Kf, D: 0, B: 0, P: 0 };
  industrialStep(E, { Lh, z: zb, A: P.A_I0 * Math.exp(P.THETA_I * (sh.zmax - P.Z_IND)) * sh.so }, 1, P);
  People.prototype.regional.call(pp, E, Lh, 1, K0, 1, sh);
  let sum = 0;
  for (let c = 0; c < nL; c++) {
    const own = fc[c] * P.A_I0 * Math.exp(P.THETA_I * (z[c] - P.Z_IND)) * F[c] ** a * (0.5 * N[c]) ** (1 - a) * E.avail;
    assert.ok(Math.abs(pp.goods[c] - own) < 1e-9 * E.Y, `place ${c}: ${pp.goods[c]} against its own ${own}`);
    sum += own;
  }
  assert.ok(Math.abs(E.Y - sum) < 1e-9 * E.Y && pp.goods[2] === 0, `the world's ${E.Y} against its places' ${sum}`);
  // Capital at its efficient shares (each place's gw = (fc A)^{1/(1−α)} ℓ of their sum) makes the efficient sum
  // soE = (Σ gw)^{1−α} exactly, which the capital standing apart falls short of: the return the world's
  // investment reads (a seed's factories in one place, its workers spread, had read under its cost).
  assert.ok(sh.so < sh.soE, `apart ${sh.so} against the efficient ${sh.soE}`);
  const gw = Array.from(pp.rW), G = gw.reduce((x, y) => x + y, 0);
  gw.forEach((g, c) => { pp.wi.F[c] = 80 * g / G; });
  const eff = People.prototype.placeShares.call(pp, E, Lh);
  assert.ok(Math.abs(eff.so - eff.soE) < 1e-12 * eff.soE && Math.abs(eff.soE - sh.soE) < 1e-12 * eff.soE, `at the efficient shares ${eff.so} against ${eff.soE}`);
});

test("industry's works stay where they're built: the places' stocks are the world's, railways among them, and what war breaks the world loses", () => {
  // The world built 10 sy of fixed capital past its wear over the step: the places' factories and railways
  // (railways first, at most F_RAIL of it, toward their room) take exactly that, and a factory broken is
  // the world's capital less.
  const P = { ...PEOPLE }, nL = 2, dt = 10;
  const pp = { P, nL, Ntot: Float64Array.of(1e6, 1e6), ind: Float32Array.of(1, 1), zc: Float64Array.of(7.2, 7), lfp: Float64Array.of(0.5, 0.5), t: 0,
    wi: { F: Float64Array.of(25, 25), L: new Float64Array(nL), P: new Float64Array(nL), U: new Float64Array(nL), D: new Float64Array(nL), B: new Float64Array(nL) },
    goods: new Float64Array(nL), Out: new Float64Array(nL), fos: new Float64Array(nL), wk: { T: new Float64Array(nL), C: new Float64Array(nL), P: new Float64Array(nL), G: new Float64Array(nL), R: new Float64Array(nL) },
    railRoom: () => 40, workRoom: () => 0, syncCapital: People.prototype.syncCapital,
    pol: { id: new Int32Array(KP * nL).fill(-1), s: new Float64Array(KP * nL), list: [] } };
  const E = { Y: 100, sA: 0, Ef: 0, lamE: 0, burned: 0, Kf: 50 * Math.exp(-P.DELTA_F * dt) + 10, Kc: 0, Kq: 0, Kr: 0, Ke: [0, 0, 0, 0] }, Kf = E.Kf;
  People.prototype.regional.call(pp, E, 1e6, 1, { F: 50, D: 0, B: 0, P: 0 }, dt);
  const sum = () => pp.wi.F[0] + pp.wi.F[1] + pp.wi.L[0] + pp.wi.L[1];
  assert.ok(Math.abs(sum() - Kf) < 1e-9 * Kf && Math.abs(E.Kf - Kf) < 1e-9 * Kf, `the places' ${sum()} against the world's ${Kf}`);
  const rail = pp.wi.L[0] + pp.wi.L[1];
  assert.ok(rail > 0 && rail <= P.F_RAIL * 10 + 1e-9, `railways ${rail} of the 10 built, at most F_RAIL of it`);
  const lost = 0.5 * pp.wi.F[1];
  pp.wi.F[1] -= lost; pp.syncCapital(E);
  assert.ok(Math.abs(E.Kf - (Kf - lost)) < 1e-9 * Kf, 'what war broke, the world lost');
});

test('states that meet keep apart in look, the smaller giving way', () => {
  // Three states of one look (hue and tone): 0–80 and 81–140 meet, 160–199 past a stateless gap meets
  // neither. The middle one, smaller than its neighbour, draws a look apart from it (another tone, or a hue
  // well round the circle); the others keep theirs.
  const pp = line({}), pol = pp.pol;
  seat(pol, 40, 40); seat(pol, 110, 29); seat(pol, 180, 19);
  pol.d.fill(1);
  pol.list.forEach((q, k) => Object.assign(q, { N: [3, 1, 2][k], hue: 0.3, tone: 0 }));
  pol.recolour();
  const [a, b, c] = pol.list, gap = x => { const d = Math.abs(x - 0.3) % 1; return Math.min(d, 1 - d); };
  assert.deepEqual([a.hue, a.tone, c.hue, c.tone], [0.3, 0, 0.3, 0]);
  assert.ok(b.tone !== 0 || gap(b.hue) > 0.15, `${b.hue}, ${b.tone}`);
});

test("the media pull a nation's places toward its capital, whatever the distance", () => {
  // Learning past the world's reach: the media's pull, R_MEDIA × (1 − e^{−(ℓ/L_WORLD)²}), is toward the
  // holders' capitals where a state holds a place (a9), so a place three apart (more than a family) closes
  // e-fold at that rate, not the contact's falloff; the world's mean would be the two points' midpoint.
  const pp = line({ n: 2, params: { R_CONT: 0, R_ATT: 0, R_STATE: 0, ID_SIG2: 0, ID_L0: 1e9, ID_LMAX: 1e9 } }), ids = pp.ids, pol = pp.pol, P = pp.P;
  pp.zl.fill(20);
  pol.found(0, 1);
  pol.id[KP * 1] = 0; pol.s[KP * 1] = 1; pol.d[0] = pol.d[1] = 1;
  ids.X[2 * (5 + 3)] = 3;
  ids.lead[0] = 3; ids.lead[1] = 5 + 3;
  const dt = 50, l = ids.idL(20), gam = P.R_MEDIA * (1 - Math.exp(-((l / P.L_WORLD) ** 2)));
  ids.advance(dt);
  const d1 = Math.abs(wrap(ids.X[2 * 8] - ids.X[2 * 3], P.TOR)), want = 3 * Math.exp(-gam * dt);
  assert.ok(Math.abs(d1 - want) < 1e-6, `${d1} against ${want}`);
});

test('industry crosses a contested march almost as it crosses a border, and freely where schooled', () => {
  // Places 1 and 2 held two-thirds and a third by two states, crosswise, so they share 4/9 of their holders.
  // Read linearly, a march let industry and its techniques through at about that, and the model's soft borders
  // (most marches share ~⅓) left B_IND without effect; sharpened (s^Q_IND), it passes little more than a
  // border does, and all of it once the receiving place's learning is past Z_ABS.
  const pp = line({ n: 4 }), pol = pp.pol, P = pp.P;
  const a = seat(pol, 0, 0), b = seat(pol, 3, 0);
  pol.claim(1, a, 2 / 3); pol.claim(1, b, 1 / 3); pol.claim(2, b, 2 / 3); pol.claim(2, a, 1 / 3);
  pol.d.fill(1);
  const apart = People.prototype.apart.bind(pp);
  pp.zl.fill(P.Z_ABS - 3);
  const march = apart(1, 2), border = apart(0, 3), home = apart(0, 0);
  assert.ok(Math.abs(pol.border(1, 2, 0) - 4 / 9) < 1e-9, `the march shares ${pol.border(1, 2, 0)}`);
  assert.ok(border < 1.01 * P.B_IND * home && march < 2 * P.B_IND * home, `a border ${border.toFixed(4)} and a march ${march.toFixed(4)} against B_IND ${P.B_IND} at home ${home.toFixed(3)}`);
  pp.zl.fill(P.Z_ABS + 3);
  assert.ok(apart(1, 2) > 0.99 && apart(0, 3) > 0.99, `schooled: ${apart(1, 2).toFixed(4)}, ${apart(0, 3).toFixed(4)}`);
});

test("rivalry lifts a place's ideas by its holders' rivals at most K_RIVAL, even where its deliverers have gone and a share outlives them", () => {
  const pp = line({ params: { K_RIVAL: 0.2 } }), pol = pp.pol, n = pp.nL;
  seat(pol, 50, 50); seat(pol, 150, 49);   // two peer states meeting between 100 and 101
  pol.advance(1);
  // Place 45 turns to foraging, its deliverers a trace, while its state's share relaxes over T_WAR.
  pp.ids.W[5 * 45 + 3] = 1e-12 * pp.Ntot[45]; pp.ids.W[5 * 45] = pp.Ntot[45];
  pol.advance(1);
  const top = Math.max(...pol.rv);
  assert.ok(pol.d[45] < 1e-9 && pol.rv[45] > 1 && top <= 1 + 0.2 + 1e-12, `rv at 45 ${pol.rv[45]}, the most ${top}`);
});

test("two neighbouring places emptied but for a trace of their ways weigh no frontier, and keep their cohesion", () => {
  const pp = line({ params: { R_ASA: 0.07, D_ASA: 0.005 } }), pol = pp.pol;
  seat(pol, 50, 20);
  for (const c of [120, 121]) { pp.Ntot[c] = 0; pp.ids.T[c] = 1e-7; pp.ids.W[5 * c + 3] = 1e-7; }
  pol.advance(1);
  assert.ok(pol.fr.every(Number.isFinite) && pol.S.every(Number.isFinite), `fr ${pol.fr[120]}, S ${pol.S[120]}`);
});

test('the border norm slows conquest of a state\'s land, not the claiming of land no state holds', () => {
  // Two states, the media spanning the world (the norm ~1): a step later, the larger state's gain at a stateless
  // place is the same with the norm as without it, and at a place the other state holds it is aN/a of it,
  // (1 − e^{−dt/(T_WAR (1 + K_NORM norm))})/(1 − e^{−dt/T_WAR}), exactly.
  const n = 200, run = K => {
    const pp = line({ n, params: { K_NORM: K } }), pol = pp.pol;
    pp.zl.fill(20);
    const a = seat(pol, 90, 15), b = seat(pol, 112, 3);
    pol.advance(5);
    return { pol, s: held(pol, a, n), b };
  };
  const on = run(10), off = run(0), T = PEOPLE.T_WAR, norm = on.pol.norm;
  assert.ok(norm > 0.9, `the media's span ${norm}`);
  assert.ok(off.s[107] > 0 && on.s[107] === off.s[107], `stateless: ${on.s[107]} against ${off.s[107]}`);
  const ratio = (1 - Math.exp(-5 / (T * (1 + 10 * norm)))) / (1 - Math.exp(-5 / T));
  assert.ok(off.s[110] > 0 && Math.abs(on.s[110] / off.s[110] - ratio) < 1e-9, `held by another: ${on.s[110] / off.s[110]} against ${ratio}`);
});

test("a successor takes its parent's holdings nearer its seat, keeping everyone's allegiance", () => {
  // A state seated at 60 holding the whole line; a city at 140 secedes. Each place the successor's catchment
  // reaches splits by how much nearer it is to the new seat, e^{−x_new/L} / (e^{−x_new/L} + e^{−x_old/L}): half
  // and half at the midpoint, 100, and nothing is made or lost.
  const n = 200, c0 = 100, L = 4000, pp = line({ n, c0, L }), pol = pp.pol;
  pol.d.fill(1);
  const k = seat(pol, 60, 200);
  pol.list[k].L = pol.reachAt(0);
  pol.secede(140, k, (q, b) => Math.abs(q.cap - b) * c0);
  const a = held(pol, k, n), b = held(pol, k + 1, n);
  for (let c = 0; c < n; c++) assert.ok(Math.abs(a[c] + b[c] - 1) < 1e-12, `place ${c}: ${a[c]} + ${b[c]}`);
  assert.ok(Math.abs(half(a, 60) - 100) < 0.5, `the split at ${half(a, 60)}, against 100`);
  assert.equal(pol.list[k + 1].parent, k);
  assert.equal(pol.secs.length, 1);
});

test("a state's identity is its rulers': kept when its capital moves, drawn toward its new capital's elite over T_DYN", () => {
  // A state founded at 60 among people at (0, 0) on the torus; the right half's people and their elites are at
  // (1, 0). Its capital moved to 140 (a dynasty in a conquered city), its point keeps the founders' and is drawn
  // toward its new capital's elite as 1 − e^{−t/T_DYN}, one step or two, and the places it holds read it.
  const pp = line({}), pol = pp.pol, ids = pp.ids, P = pp.P;
  for (let c = 0; c < 200; c++) { ids.lead[c] = 5 * c + 3; ids.X[2 * (5 * c + 3)] = ids.eX[2 * (5 * c + 3)] = c >= 100 ? 1 : 0; }
  const k = seat(pol, 60, 90), q = pol.list[k];
  assert.deepEqual(q.X, [0, 0]);
  q.cap = 140;
  pol.advance(P.T_DYN / 2); pol.advance(P.T_DYN / 2);
  const want = 1 - Math.exp(-1);
  assert.ok(Math.abs(q.X[0] - want) < 1e-12 && q.X[1] === 0, `${q.X} against ${want}`);
  const sim = d2 => 1 / (1 + d2 / (P.D_SIM * P.D_SIM));
  assert.ok(Math.abs(ids.simX(140, q.X) - sim((1 - want) ** 2)) < 1e-12 && Math.abs(ids.simX(60, q.X) - sim(want * want)) < 1e-12);
});

test("a herders' state holds its herders wholly, and its power over the settled is what it administers and its tribute", () => {
  // Herders on the left of the line camped at 30, farmers past them, a mixed march 100–119 (herders' share h
  // falling from 0.8 to 0), and farmers again held by a settled state seated at 160. A settled state could hold
  // at most DL_HERD of a herders' place; the camp holds nearly all, and none of the farmers. In the march it
  // administers its herders, h of the place (whose deliverers to it are all its people), by that share of its
  // power v: so, below its cap, its share settles at s = (h v)^γ/D, D the place's π₀^γ and every candidate's
  // power^γ, and the rest, (1 − h) v, is tribute: T_TRIB ρ^γ/(1 + ρ^γ), ρ^γ = ((1 − h) v)^γ/(D − (h v)^γ), so
  // ρ^γ = ((1 − h)/h)^γ s/(1 − s): one power read twice. (No raids: the line has no births to make up their dead.)
  const n = 200, N = 1e4, pp = line({ n, N, c0: 100, L: 1500, params: { W_RAID: 0, Z_RIDE: -50 } }), pol = pp.pol, ids = pp.ids, P = pp.P;
  const hOf = c => (c < 60 ? 1 : c < 100 ? 0 : c < 120 ? 0.8 * (119 - c) / 19 : 0);
  for (let c = 0; c < n; c++) { const h = hOf(c); ids.W[5 * c + 1] = h * N; ids.W[5 * c + 3] = (1 - h) * N; pp.wol[5 * c + 1] = h; pp.wol[5 * c + 3] = 1 - h; }
  const ks = seat(pol, 160, 40), k = pol.list.length;
  pol.found(30, 1, true);
  for (let b = 0; b < 60; b++) if (b !== 30) pol.claim(b, k, 1);
  for (let t = 0; t < 400; t++) { pol.advance(10); pp.t += 10; }
  const s = held(pol, k, n), g = P.POL_G, cap = pol.list[k].cap;
  assert.ok(pol.list[k].camp && s[cap] > 0.9 && pol.d[cap] === P.DL_HERD, `the camp's share ${s[cap]} against a settled state's ${pol.d[cap]} at most`);
  assert.ok(s.slice(60, 100).every(x => x === 0) && pol.tribT.slice(60, 100).every(x => x > 0), 'no farmers held, and tribute from them');
  let tested = 0;
  for (let c = 100; c < 120; c++) {
    const h = hOf(c);
    if (pol.tribK[c] !== k || !(s[c] > 1e-3 && s[c] < 0.99 * h)) continue;
    const rg = ((1 - h) / h) ** g * s[c] / (1 - s[c]), want = P.T_TRIB * rg / (1 + rg);
    assert.ok(Math.abs(pol.tribT[c] / want - 1) < 1e-3, `place ${c}: tribute ${pol.tribT[c]} against ${want} (share ${s[c]} of ${h})`);
    tested++;
  }
  assert.ok(tested >= 3, `${tested} places tested`);
  assert.ok(held(pol, ks, n)[160] > 0.9, 'the settled state keeps its own');
});

test("a herders' state's riders mass from its pastures by land: not across the sea, nor past its region", () => {
  // Herders along the line, camped at 100 and holding 70–130, a reach far past the line, and no other state. The
  // crossing between 39 and 40 is the sea's (a hop, no dearer than the land beside it), and 161–230 are empty, wider
  // than a region (the catchment's 60), past which thin herders live again. The camp spreads to the shore and to the
  // empty land's edge and no farther: its riders ride (its cost across the sea is none to be had), and its power at
  // a place reads its arms in that place's region. (Its riders had massed anywhere by the markets' routes, sailing:
  // it took both.)
  const n = 300, N = 1e4, pp = line({ n, N, c0: 100, L: 1e5, params: { W_RAID: 0, Z_RIDE: -50 } }), pol = pp.pol, ids = pp.ids, E = pp.E;
  for (let c = 0; c < n; c++) {
    const v = c > 160 && c <= 230 ? 0 : c > 230 ? 0.1 * N : N;
    pp.Ntot[c] = v; pp.K[c] = v; ids.T[c] = v; ids.W[5 * c + 1] = v; ids.W[5 * c + 3] = 0; pp.wol[5 * c + 1] = 1; pp.wol[5 * c + 3] = 0;
  }
  for (let c = 39; c <= 40; c++) for (let o = E.off[c]; o < E.off[c + 1]; o++) if (E.nb[o] === 79 - c) E.hop[o] = 1;
  const k = pol.list.length;
  pol.found(100, 1, true);
  for (let b = 70; b <= 130; b++) if (b !== 100) pol.claim(b, k, 1);
  for (let t = 0; t < 400; t++) { pol.advance(10); pp.t += 10; }
  const s = held(pol, k, n), q = pol.list[k];
  assert.ok(q.camp && s[41] > 0.5 && s[160] > 0.5, `the camp holds to the shore (${s[41].toFixed(3)}) and to the empty land (${s[160].toFixed(3)})`);
  assert.ok(s.slice(0, 40).every(x => x === 0) && q.xr.slice(0, 40).every(x => x === Infinity), `across the sea: ${Math.max(...s.slice(0, 40))} held`);
  assert.ok(s.slice(231).every(x => x === 0), `past its region: ${Math.max(...s.slice(231))} held`);
});

test("a state's first step reads the cohesion its founders bring, not its seat's before them", () => {
  // Farmers on decayed land (cohesion A_MIN everywhere), a state founded at 100 uniting its region, its founders'
  // COH0 brought to the places it takes, and one step five times T_WAR. Its power reads its people's cohesion as
  // each step counts it, so it keeps its seat; read from the seat's cohesion before its founders came (as the
  // step had, counting a state's cohesion only once allegiance moved), it lost its seat.
  const n = 200, pp = line({ n, L: 2000, params: { T_WAR: 20 } }), pol = pp.pol, P = pp.P;
  pol.advance(10);   // (the places' deliverers, arms and kernel, as a founding finds them)
  pol.S.fill(P.A_MIN);
  const k = pol.list.length;
  pol.found(100, 1);
  assert.ok(pol.list[k].coh > 5 * P.A_MIN, `its cohesion at founding ${pol.list[k].coh.toFixed(3)} against its seat's ${P.A_MIN} before`);
  pol.advance(100);
  const s = held(pol, k, n);
  assert.ok(s[100] > 0.9, `its seat after its first step ${s[100].toFixed(3)}`);
});

test("a herders' state conquers a tributary's city where stress breaks it, taking its holdings nearer the city", () => {
  // The same steppe beside a settled state seated at 160 whose city at 110 pays tribute, stress at its height and
  // the hazard certain: the camp takes the city and moves its seat there, a dynasty from the steppe. (Secession
  // held off: A_ORG past any cohesion.) Its take, as a successor's: each place of the settled state's in the city's
  // region by how much nearer the city is than the state's capital, half and half midway, nothing made or lost.
  const n = 200, N = 1e4, c0 = 100, L = 4000, mk = () => {
    const pp = line({ n, N, c0, L, params: { W_RAID: 0, R_SEC: 1e6, A_ORG: 1e9 } }), pol = pp.pol, ids = pp.ids;
    for (let c = 0; c < 100; c++) { ids.W[5 * c + 3] = 0; ids.W[5 * c + 1] = N; pp.wol[5 * c + 3] = 0; pp.wol[5 * c + 1] = 1; }
    pp.city = new Float64Array(n); pp.city[110] = 3e4;
    pp.classes = { psi: new Float64Array(n).fill(1), advance() {} };
    const ks = seat(pol, 160, 60), k = pol.list.length;
    pol.found(80, 1, true);
    for (let b = 50; b < 100; b++) if (b !== 80) pol.claim(b, k, 1);
    return { pp, pol, ks, k };
  };
  {
    const { pol, ks, k } = mk();
    pol.advance(10);
    const q = pol.list[k];
    assert.ok(pol.dyns.length === 1 && pol.dyns[0].ks === ks && !q.camp && q.cap === 110, `${pol.dyns.length} conquests, seat ${q.cap}, a camp ${q.camp}`);
  }
  const { pol, ks, k } = mk();
  pol.d.fill(1);
  pol.list[ks].L = pol.reachAt(0);
  const before = held(pol, ks, n);
  pol.conquer(110, k, ks, (q, b) => Math.abs(q.cap - b) * c0);
  const a = held(pol, ks, n), b = held(pol, k, n);
  for (let c = 100; c < n; c++) assert.ok(Math.abs(a[c] + b[c] - before[c]) < 1e-12, `place ${c}: ${a[c]} + ${b[c]} against ${before[c]}`);
  assert.ok(Math.abs(half(b, 110) - 135) < 0.5, `the split at ${half(b, 110)}, against 135`);
});

test('captives are carried where coerced labour earns, made and lost by none: those landed and those dead at sea are those carried', () => {
  // Two markets: the captives' (no demand: coercion abolished there) and one across the sea with open land
  // under a strong hold. All go there, D_PASS of them dying a year at sea on the way; with no demand anywhere they stay.
  const P = { ...PEOPLE }, nL = 4, moved = [];
  const pp = {
    P, nL, Ntot: Float64Array.of(1e5, 1e5, 1e4, 1e4), zc: new Float64Array(nL).fill(5), zl: new Float64Array(nL).fill(5),
    K: Float64Array.of(1e5, 1e5, 1e5, 1e5), K2: Float64Array.of(1e5, 1e5, 1e5, 1e5), goods: new Float64Array(nL),
    routes: { nm: 2, marketOf: Int32Array.of(0, 0, 1, 1), mZ: Float64Array.of(5, 5), mNu: Float64Array.of(1, 1), mS: new Float64Array(2), C: { V_SHIP: 2.5 }, reach: () => 1e4, between: (a, b) => (a === b ? 0 : 5000), years: (a, b) => (a === b ? 0 : 5000 / (2.5 * 86.4 * 365.25)), oceanic: (a, b) => a !== b },
    pol: { held: () => 1, coer: c => (c >= 2 ? 2 : 0) },
    ids: { carry: (a, b, q) => moved.push([a, b, q]) }, pathogens: { seasoning: () => 1, mix() {} }, mortF: () => 1,
    capt: { made: 0, carried: 0, landed: 0, sea: 0, over: 0, overLanded: 0 },
  };
  const before = pp.Ntot.reduce((a, b) => a + b, 0);
  People.prototype.capture.call(pp, 0, 100); People.prototype.capture.call(pp, 1, 50);
  People.prototype.captives.call(pp);
  const cp = pp.capt, after = pp.Ntot.reduce((a, b) => a + b, 0), pass = Math.exp(-P.D_PASS * 5000 / (2.5 * 86.4 * 365.25));
  assert.equal(cp.made, 150);
  assert.ok(Math.abs(cp.carried - 150) < 1e-9 && Math.abs(cp.landed - 150 * pass) < 1e-9 && Math.abs(cp.landed + cp.sea - cp.carried) < 1e-9);
  assert.ok(Math.abs(cp.over - 150) < 1e-9 && Math.abs(after - before - cp.landed) < 1e-6, `people ${after - before} against landed ${cp.landed}`);
  assert.ok(moved.every(([a, b]) => a < 2 && b >= 2));
  // No demand anywhere: they stay where they were taken.
  pp.pol.coer = () => 0;
  People.prototype.capture.call(pp, 0, 40);
  People.prototype.captives.call(pp);
  assert.ok(Math.abs(pp.Ntot[0] - 1e5 - 40) < 1e-9 && cp.carried === 150);
});

test('settlers cross the open ocean toward room, made and lost by none: a pair relaxes exactly toward equal crowding and never past it', () => {
  // Two markets across the sea: the first at its capacity (u = 1), the second emptied (u = 0.25), its room
  // 0.9 and 0.6 of a place's capacity. Over a step the gap falls by e^{−2 r dt}, r = R_SET e^{−cost/reach};
  // over a long one it closes and doesn't reverse; the landed land by room; D_PASS's dead are those sent less those landed.
  const mk = (P) => ({
    P, nL: 4, Ntot: Float64Array.of(1e5, 1e5, 1e4, 4e4), zc: new Float64Array(4).fill(5), zl: new Float64Array(4).fill(5),
    K2: new Float64Array(4).fill(1e5), goods: new Float64Array(4),
    routes: { nm: 2, oc: {}, active: [0, 1], tTrade: 0, marketOf: Int32Array.of(0, 0, 1, 1), mN: new Float64Array(2), mLead: Int32Array.of(0, 2), mZ: Float64Array.of(5, 5), mZL: Float64Array.of(5, 5),
      mNu: Float64Array.of(1, 1), mS: new Float64Array(2), reach: () => 1e4, between: (a, b) => (a === b ? 0 : 5000), years: (a, b) => (a === b ? 0 : 0.1), oceanic: (a, b) => a !== b },
    pol: null, ids: { sim: () => 1, send() {} }, pathogens: { seasoning: () => 1, mix() {} }, mortF: () => 1,
  });
  const u = pp => [(pp.Ntot[0] + pp.Ntot[1]) / 2e5, (pp.Ntot[2] + pp.Ntot[3]) / 2e5], sum = pp => pp.Ntot.reduce((a, b) => a + b, 0);
  const P = { ...PEOPLE, R_SET: 0.01, D_PASS: 0 }, r = P.R_SET * Math.exp(-0.5), dt = 20;
  let pp = mk(P);
  const g0 = u(pp)[0] - u(pp)[1], n0 = sum(pp), r3 = 1e5 - 1e4, r4 = 1e5 - 4e4;
  People.prototype.settlers.call(pp, dt);
  const g1 = u(pp)[0] - u(pp)[1], x2 = pp.Ntot[2] - 1e4, x3 = pp.Ntot[3] - 4e4;
  assert.ok(Math.abs(g1 - g0 * Math.exp(-2 * r * dt)) < 1e-12, `the gap ${g1} against ${g0 * Math.exp(-2 * r * dt)}`);
  assert.ok(Math.abs(sum(pp) - n0) < 1e-6 && Math.abs(x2 / x3 - r3 / r4) < 1e-9, `people ${sum(pp) - n0}; landed ${x2 / x3} against ${r3 / r4}`);
  pp = mk(P);
  People.prototype.settlers.call(pp, 1e5);
  assert.ok(u(pp)[0] - u(pp)[1] >= -1e-12 && u(pp)[0] - u(pp)[1] < 1e-9, `a long step's gap ${u(pp)[0] - u(pp)[1]}`);
  pp = mk({ ...P, D_PASS: 2 });
  People.prototype.settlers.call(pp, dt);
  const sl = pp.setl;
  assert.ok(Math.abs(sl.landed - sl.sent * Math.exp(-0.2)) < 1e-6 && Math.abs(n0 - sum(pp) - (sl.sent - sl.landed)) < 1e-6, `sent ${sl.sent}, landed ${sl.landed}, lost ${n0 - sum(pp)}`);
});

test('a ruler renews the elites of the places it rules at κ × its share / T_REN, and of no others', () => {
  const pp = line({}), pol = pp.pol, P = pp.P;
  const k = seat(pol, 60, 20), q = pol.list[k];
  pol.advance(1);
  for (const c of [50, 60, 75]) {
    const want = (q.kap ?? 1) * pol.s[KP * c] / pol.d[c] / P.T_REN;
    assert.ok(pol.owner(c) === k && Math.abs(pol.renew(c) - want) < 1e-15 && pol.rk === k, `place ${c}: ${pol.renew(c)} against ${want}`);
  }
  assert.equal(pol.renew(150), 0); assert.equal(pol.rk, -1);
});

test("supply: a state's link from its capital is its holdings' weakest share, cut by another state's land, joined by sea as it sails", () => {
  // State 0 holds 15–45 (its capital at 30) and a piece 155–185; state 1 holds everything between; place 40 is
  // split half and half. Beyond the split the link is g(½) = ½ (1 + H)/(½ + H); the piece, reached only across
  // state 1's land, none; with both ends on the coast and the state sailing, the sea links it whole.
  const n = 200, H = 0.05, g = h => h * (1 + H) / (h + H);
  for (const [coastal, nu] of [[false, 0], [true, 1]]) {
    const pp = line({ n, params: { H_SUP: H } }), pol = pp.pol;
    pp.H.coast = new Uint8Array(n); if (coastal) for (const c of [30, 170]) pp.H.coast[c] = 1;
    pp.nav = () => nu;
    seat(pol, 30, 15);
    const k1 = pol.list.length; pol.found(100, 1); for (let b = 46; b <= 154; b++) if (b !== 100) pol.claim(b, k1, 1);
    for (let b = 155; b <= 185; b++) pol.claim(b, 0, 1);
    pol.claim(40, 0, 0.5); pol.claim(40, k1, 0.5);
    pol.advance(1e-9);
    const sup = pol.list[0].sup;
    assert.ok(sup[30] === 1 && Math.abs(sup[35] - 1) < 1e-6 && Math.abs(sup[42] - g(0.5)) < 1e-6, `core ${sup[35]}, past the split ${sup[42]} against ${g(0.5)}`);
    if (!coastal) assert.ok(sup[170] === 0 && sup[160] === 0, `cut off: ${sup[170]}`);
    else assert.ok(Math.abs(sup[170] - 1) < 1e-6 && Math.abs(sup[175] - 1) < 1e-6, `by sea: ${sup[170]}, ${sup[175]}`);
  }
});

test('the machines fight: a state whose places hold machines pushes its border out, as if their work were its people', () => {
  // Two states of equal cohesion; machines worth m people at each place left of the midpoint, held as its people
  // are. The border moves right of the midpoint, at most (L/2) ln(1 + m/N) (where the machines stand on both sides of it).
  const n = 200, c0 = 100, L = 4000, N = 1e4, m = 1e4;
  const pp = line({ n, c0, L, N, params: { POL_G: 12 } }), pol = pp.pol;
  seat(pol, 60); seat(pol, 140);
  pp.aiM = new Float64Array(n); for (let c = 0; c < 100; c++) pp.aiM[c] = m;
  for (let k = 0; k < 800; k++) { pol.advance(10); pp.t += 10; }
  const b = half(held(pol, 0, n), 60, 1), most = 100 + (L / 2) * Math.log(1 + m / N) / c0;
  assert.ok(b > 100.5 && b < most + 0.3, `border ${b}, at most ${most}`);
});
