// Today's Earth (`?seed=earth`): the planet opened on data rather than from noise. tools/earth/bake.py
// puts the data on the level-7 grid (earth/earth.json, earth/earth-7.bin.gz): ETOPO 2022's bedrock and its
// grounded ice, Seton et al. 2020's seafloor ages, Müller et al. 2019's plates and their motions, ten
// hotspots. Everything after the opening is the sim's own: the plates relax to their torque balance
// within a few Myr (PARAMS.V_RELAX), and the climate, the ice and the rest find their own balance on
// Earth's map.
//
// The opening fits the sim's crust to Earth (synthesis). The datum puts a new ridge (H_OCEANIC of
// crust at age 0) at RIDGE below sea level; the sim's subsidence then gives Earth's own seafloor ages
// GDH1's depths (within ~0.1 km: 3.65 km at 10 Myr, 5.13 at 64, 5.51 at 150), and each cell's
// thickness is solved so the sim's isostasy (crust.js, elevation) stands it where ETOPO does: 24 km
// of continental crust at sea level, 30 at 0.8 km, 60 under Tibet. The trenches the plates' motions
// bend (plates.js, trenches) stand part of the trenches' depth; where the rest would need crust thinner
// than H_MIN it's held there and the cell stands shallower. Under the ice,
// the bed is held at its measured depth with the ice's load in place (the crust stands where the bed
// would rebound to). The ocean holds the water that puts the sea at the datum, with the ice's.
import { stream } from '../rng.js';
import { makeNoise } from '../noise.js';
import { buildGrid } from '../grid/icosphere.js';
import { makeTransfer, restrict } from '../grid/transfer.js';
import { coarsen } from '../grid/coast.js';
import { H_OCEANIC, RHO_MANTLE, RHO_OCEANIC, RHO_CONTINENTAL, FREEBOARD, elevation, subsidence, seaMask, SEA } from './crust.js';
import { PARAMS, seaChannel } from './plates.js';
import { framesFromWorld, hangSlabs } from './genesis.js';
import { earthMantle } from './mantle.js';

export const EARTH_SEED = 'earth';
export const isEarth = seed => seed === EARTH_SEED;

/** Tunable; tools and tests may change them. */
export const EARTH = {
  RIDGE: FREEBOARD,    // km below sea level a new ridge stands: the datum (crust.js)
  DEEP0: 2.5,          // km: floor the age grid doesn't date is oceanic from here down (continental crust
  DEEP1: 3.0,          //   would be thinner than H_MIN by 3 km: forearcs, the Canada Basin, the eastern
                       //   Mediterranean, the Japan Sea), its age by its depth
  AGE_DEEP: 100,       // Myr at most for floor aged by its depth (short of PARAMS.FOUNDER_AGE: forearcs don't founder)
  H_MIN: 2,            // km of crust at least
  H_MAX: 75,           // km at most
  V_JOIN: 0.5 / 637.1, // rad/Myr (0.5 cm/yr): plates moving within this of each other all along their boundary ride as one (platesOf), while each stays within it of its own motion there
  V_DIFFUSE: 2 / 637.1, // rad/Myr: and plates closing slower than this all along an oceanic boundary (a diffuse one)
};

const TYPES = { i2: Int16Array, u2: Uint16Array, u1: Uint8Array };

/** The baked data from its JSON and binary (an ArrayBuffer): typed fields, plates, hotspots. */
export function parseEarth(meta, buf) {
  const d = { level: meta.level, n: meta.n, plates: meta.plates, hotspots: meta.hotspots || [] };
  for (const f of meta.fields) {
    const T = TYPES[f.type];
    d[f.name] = new T(buf.slice(f.offset, f.offset + meta.n * T.BYTES_PER_ELEMENT));
  }
  return d;
}

/**
 * Fetch (in a page or worker) or read (in node) the baked data. The binaries are gzipped (the site
 * serves them as they are: its CDN doesn't compress application/octet-stream), 1.97 MB and 0.2 MB
 * raw against 0.64 and 0.02 MB, and inflated here.
 */
export async function loadEarth() {
  const json = new URL('../../earth/earth.json', import.meta.url), sj = new URL('../../earth/slabs.json', import.meta.url);
  const bin = new URL('../../earth/earth-7.bin.gz', import.meta.url), gj = new URL('../../earth/geology.json', import.meta.url), gb = new URL('../../earth/geology-7.bin.gz', import.meta.url);
  const cb = new URL('../../earth/coast-7.bin.gz', import.meta.url);
  let d, sm, sb, geo, coast;
  if (json.protocol === 'file:') {
    const { readFileSync } = await import('node:fs'), { gunzipSync } = await import('node:zlib');
    const read = u => { const b = gunzipSync(readFileSync(u)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
    const meta = JSON.parse(readFileSync(json, 'utf8'));
    d = parseEarth(meta, read(bin));
    geo = parseEarth(JSON.parse(readFileSync(gj, 'utf8')), read(gb));
    sm = JSON.parse(readFileSync(sj, 'utf8'));
    sb = read(new URL(`../../earth/${sm.file}`, import.meta.url));
    coast = read(cb);
  } else {
    // Inflated here unless a server already did (it sent them with Content-Encoding: gzip): gzip's magic first.
    const inflate = async r => {
      if (!r.ok) throw new Error(`earth: ${r.status} ${r.url}`);
      const b = await r.arrayBuffer(), u = new Uint8Array(b, 0, 2);
      return u[0] === 0x1f && u[1] === 0x8b ? new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : b;
    };
    const slabs = fetch(sj).then(r => r.json());
    const [meta, buf, s, sbuf, gm, gbuf, cbuf] = await Promise.all([fetch(json).then(r => r.json()), fetch(bin).then(inflate), slabs,
      slabs.then(m => fetch(new URL(`../../earth/${m.file}`, import.meta.url))).then(inflate), fetch(gj).then(r => r.json()), fetch(gb).then(inflate), fetch(cb).then(inflate)]);
    d = parseEarth(meta, buf);
    geo = parseEarth(gm, gbuf);
    sm = s; sb = sbuf; coast = cbuf;
  }
  if (d.level !== 7 || geo.level !== 7) throw new Error(`earth: the data is level ${d.level}, its geology ${geo.level}`);
  // Its geology the people read (tools/earth/geology.py): the continents' crust ages (Myr) and the coal-bearing share (/255).
  d.cage = geo.cage; d.coal = geo.coal;
  // The slabs Müller et al. 2019's trenches sent down over the last 200 Myr (tools/earth/slabs.py): the mantle's graveyard.
  d.slabs = { bins: sm.bins, bin: sm.bin, level: sm.level, area: new Float32Array(sb) };
  // Its coast below the grid's scale (tools/earth/coast.py): each side's sea and land pieces (src/grid/coast.js).
  d.coast = new Uint8Array(coast);
  return d;
}

/** The inverse of crust.js's subsidence (Myr at `drop` km below the ridge), held to [0, cap]. */
function ageOfDrop(drop, cap) {
  if (!(drop > 0)) return 0;
  const young = 0.365 * Math.sqrt(20);
  const t = drop < young ? (drop / 0.365) ** 2 : (drop < 3.051 ? -Math.log((3.051 - drop) / 2.473) / 0.0278 : Infinity);
  return Math.min(cap, t);
}

/**
 * The data on grid g (its level or a coarser one: area-weighted restriction, the age weighted by the
 * oceanic share; plates sampled at the nested cells; the lowest land and the sea's reach by their lowest
 * nested cell), in the sim's units: bed (km), ice (m), the oceanic share and its age (Myr), each cell's
 * plate, its lowest land (km; Infinity where none stands above sea level), and the level at which
 * today's ocean floods into it (`reach`, km; Infinity where it doesn't by +200 m).
 */
function fieldsOn(d, g) {
  if (g.level > d.level) throw new Error(`earth: the data is level ${d.level}; the grid is ${g.level}`);
  const nf = d.n, bed = new Float64Array(nf), ice = new Float64Array(nf), oc = new Float64Array(nf), oa = new Float64Array(nf), low = new Float64Array(nf), reach = new Float64Array(nf);
  for (let i = 0; i < nf; i++) {
    bed[i] = d.bed[i] / 1000; ice[i] = d.ice[i]; oc[i] = d.ocean[i] / 255; oa[i] = oc[i] * d.age[i] / 100;
    low[i] = d.low && d.low[i] !== 32767 ? d.low[i] / 1000 : Infinity;
    reach[i] = d.reach && d.reach[i] !== 32767 ? d.reach[i] / 1000 : Infinity;
  }
  const cage = Float64Array.from(d.cage), cdat = Float64Array.from(d.cage, a => (a > 0 ? 1 : 0)), coal = Float64Array.from(d.coal, c => c / 255);
  const n = g.n, out = { bed, ice, ocean: oc, age: new Float64Array(nf), plate: d.plate.slice(0, n), low, reach, cage, coal, coast: d.coast };
  if (g.level < d.level) {
    const T = makeTransfer(buildGrid(d.level), g), r = a => restrict(T, a, new Float64Array(n));
    out.coast = coarsen(T, d.coast);
    out.bed = r(bed); out.ice = r(ice); out.ocean = r(oc); out.low = lowest(T, low); out.reach = lowest(T, reach); out.coal = r(coal);
    const ra0 = r(cage), rc = r(cdat); out.cage = Float64Array.from(ra0, (v, i) => (rc[i] > 1e-6 ? v / rc[i] : 0));   // the dated share's mean
    const ra = r(oa);
    out.age = new Float64Array(n);
    for (let i = 0; i < n; i++) out.age[i] = out.ocean[i] > 1e-6 ? ra[i] / out.ocean[i] : 0;
  } else for (let i = 0; i < n; i++) out.age[i] = oc[i] > 1e-6 ? oa[i] / oc[i] : 0;
  return out;
}

/** The lowest of each coarse cell's nested fine cells (its own and the midpoints about it): the lowest land restricted. */
function lowest(T, f) {
  if (T.chain) return lowest(T.chain[1], lowest(T.chain[0], f));
  const { nc, par, fine } = T, c = f.slice(0, nc);
  for (let i = nc; i < fine.n; i++) {
    const a = par[2 * (i - nc)], b = par[2 * (i - nc) + 1];
    if (f[i] < c[a]) c[a] = f[i];
    if (f[i] < c[b]) c[b] = f[i];
  }
  return c;
}

/** Each cell's target elevation on the sim's datum (km): ETOPO's bed, with the sea at `datum`. */
const datum = () => elevation(H_OCEANIC, 0, 0) + EARTH.RIDGE;

/** Crust thickness (km) that stands at elevation E with felsic share phi and age (the sim's isostasy, inverted). */
function thickness(E, phi, age, extra = 0) {
  const rho = RHO_OCEANIC + (RHO_CONTINENTAL - RHO_OCEANIC) * phi;
  const h = (E - extra + (1 - phi) * subsidence(age)) / (1 - rho / RHO_MANTLE);
  return Math.min(EARTH.H_MAX, Math.max(EARTH.H_MIN, h));
}

/**
 * The plates (Müller et al. 2019's, today), each with its motion over the last Myr: a plate index a
 * cell. Microplates (below PARAMS.MICROPLATE) join a neighbour, as the sim's own rule has them do, but
 * the one they share the most boundary with that isn't across a subduction zone from them: an arc or a
 * forearc sliver (Mariana, Izu, Tonga, Kamchatka) rides its overriding plate, so the trench stays a
 * plate boundary. Joined to its largest neighbour, the Pacific, each took the Pacific's trench inside
 * the Pacific and left it pulling at the back-arc. A neighbour is across a subduction zone where a
 * quarter of the shared boundary closes faster than ~1.3 cm/yr with ocean on either side; with none
 * other, the largest.
 */
function platesOf(d, g, plate, ocean) {
  const n = g.n, K = d.plates.length, area = new Float64Array(K), label = Int32Array.from({ length: K }, (_, k) => k);
  for (let i = 0; i < n; i++) area[plate[i]] += g.area[i];
  const find = k => { while (label[k] !== k) k = label[k] = label[label[k]]; return k; };
  const v = (m, i, o) => { const w = d.plates[m].w, p = g.pos; o[0] = w[1] * p[3 * i + 2] - w[2] * p[3 * i + 1]; o[1] = w[2] * p[3 * i] - w[0] * p[3 * i + 2]; o[2] = w[0] * p[3 * i + 1] - w[1] * p[3 * i]; return o; };
  const va = new Float64Array(3), vb = new Float64Array(3);
  for (;;) {
    // The smallest plate joins a neighbour while it's a microplate. (More plates than MAX_LIVE_PLATES
    // may remain: it caps the plates the sim makes, not the ones it's given.)
    let small = -1, live = 0;
    for (let k = 0; k < K; k++) if (find(k) === k && area[k] > 0) { live++; if (small < 0 || area[k] < area[small]) small = k; }
    if (small < 0 || live <= PARAMS.MIN_PLATES || area[small] >= PARAMS.MICROPLATE) break;
    const len = new Map(), sub = new Map();
    for (let i = 0; i < n; i++) {
      if (find(plate[i]) !== small) continue;
      for (let t = g.nbrOff[i]; t < g.nbrOff[i + 1]; t++) {
        const j = g.nbr[t], b = find(plate[j]);
        if (b === small) continue;
        len.set(b, (len.get(b) || 0) + g.ell[t]);
        v(plate[i], i, va); v(plate[j], j, vb);
        const vn = (vb[0] - va[0]) * g.tan[3 * t] + (vb[1] - va[1]) * g.tan[3 * t + 1] + (vb[2] - va[2]) * g.tan[3 * t + 2];
        if (vn < -0.002 && (ocean[i] > 0.5 || ocean[j] > 0.5)) sub.set(b, (sub.get(b) || 0) + g.ell[t]);
      }
    }
    let best = -1;
    for (const [b, l] of len) if ((sub.get(b) || 0) < 0.25 * l && (best < 0 || l > len.get(best))) best = b;
    if (best < 0) for (const b of len.keys()) if (best < 0 || area[b] > area[best]) best = b;
    if (best < 0) break;
    label[small] = best; area[best] += area[small]; area[small] = 0;
  }
  // Diffuse boundaries ride as one plate, the smaller with the larger: two plates that move as one all
  // along their shared boundary (within EARTH.V_JOIN anywhere on it: Capricorn–Australia, NAM–SAM), or
  // that close slowly across ocean (every point under EARTH.V_DIFFUSE, dated ocean on both sides along
  // three quarters of it: India–
  // Capricorn, the central Indian Ocean's diffuse convergence, Royer and Gordon's; from memory). The
  // sim's plates are rigid and its boundaries all active: the first would be a seam doing nothing, the
  // second a trench the slab's own pull runs away on (Capricorn raced into India at 16 cm/yr, India's
  // slab beneath it grew until it pulled India south off Asia), where Earth's diffuse zone passes the
  // Java trench's pull on to India.
  // A join holds only while it's true: a plate that joined another for moving as one, and that the
  // other's later merges carry off its own motion (by more than V_JOIN anywhere on the boundary they
  // shared), stays apart, and the merges run again without that pair. Arabia joined India across the
  // Owen fracture zone (0.36 cm/yr in the data) and rode on with India into Australia, turning about
  // Australia's pole in Syria: the Red Sea closed as a trench, the Zagros slid as a transform.
  const settled = label.slice(), settledArea = area.slice(), apart = new Set();
  for (;;) {
    label.set(settled); area.set(settledArea);
    const joins = [];
    for (;;) {
      const pair = new Map();
      for (let i = 0; i < n; i++) {
        const a = find(plate[i]);
        for (let t = g.nbrOff[i]; t < g.nbrOff[i + 1]; t++) {
          const j = g.nbr[t], b = find(plate[j]);
          if (b <= a || apart.has(a * K + b)) continue;
          // As one: the two plates' motions as they now stand (a joined plate moves as its largest part).
          // Closing slowly: each side's own motion in the data, at the boundaries the data draws.
          v(a, i, va); v(b, j, vb);
          const one = Math.hypot(vb[0] - va[0], vb[1] - va[1], vb[2] - va[2]);
          v(plate[i], i, va); v(plate[j], j, vb);
          const key = a * K + b, dx = vb[0] - va[0], dy = vb[1] - va[1], dz = vb[2] - va[2], r = Math.hypot(dx, dy, dz);
          const e = pair.get(key) || { one: 0, max: 0, close: 0, land: 0, L: 0 };
          e.one = Math.max(e.one, one); e.max = Math.max(e.max, r); e.close -= (dx * g.tan[3 * t] + dy * g.tan[3 * t + 1] + dz * g.tan[3 * t + 2]) * g.ell[t];
          e.L += g.ell[t];
          if (ocean[i] < 0.5 || ocean[j] < 0.5) e.land += g.ell[t];
          pair.set(key, e);
        }
      }
      let pick = -1, pv = Infinity, join = false;
      for (const [key, e] of pair) {
        const one = e.one < EARTH.V_JOIN, diffuse = one || (e.max < EARTH.V_DIFFUSE && e.land < 0.25 * e.L && e.close > 0);
        if (diffuse && e.one < pv) { pv = e.one; pick = key; join = one; }
      }
      if (pick < 0) break;
      let a = Math.floor(pick / K), b = pick % K;
      if (area[a] < area[b]) [a, b] = [b, a];
      if (join) {
        // The joining side's cells along the boundary, where its own motion is checked once the merges are done.
        const at = [];
        for (let i = 0; i < n; i++) {
          if (find(plate[i]) !== b) continue;
          for (let t = g.nbrOff[i]; t < g.nbrOff[i + 1]; t++) if (find(plate[g.nbr[t]]) === a) { at.push(i); break; }
        }
        joins.push({ key: pick, b, at });
      }
      label[b] = a; area[a] += area[b]; area[b] = 0;
    }
    let held = true;
    for (const { key, b, at } of joins) {
      const w = d.plates[find(b)].w, wb = d.plates[b].w, dw = [w[0] - wb[0], w[1] - wb[1], w[2] - wb[2]];
      let off = 0;
      for (const i of at) {
        const x = g.pos[3 * i], y = g.pos[3 * i + 1], z = g.pos[3 * i + 2];
        off = Math.max(off, Math.hypot(dw[1] * z - dw[2] * y, dw[2] * x - dw[0] * z, dw[0] * y - dw[1] * x));
      }
      if (off > EARTH.V_JOIN) { apart.add(key); held = false; }
    }
    if (held) break;
  }
  const keep = [], index = new Int32Array(K).fill(-1);
  for (let k = 0; k < K; k++) if (find(k) === k && area[k] > 0) { index[k] = keep.length; keep.push(k); }
  const owner = new Int32Array(n);
  for (let i = 0; i < n; i++) owner[i] = index[find(plate[i])];
  return { owner, plates: keep.map(k => d.plates[k]) };
}

/**
 * Earth's opening on tec (an empty Tectonics): the crust, the plates and their motions, slabs on the
 * trenches those motions close, the sea at the datum. Returns the fields for `earthIce`.
 */
export function earthGenesis(tec, seed, d) {
  const g = tec.grid, n = g.n, pos = g.pos;
  tec.rng = stream(seed, 'tectonics');
  const noise = tec.noise = makeNoise(seed);
  const f = fieldsOn(d, g), s0 = datum();
  const { owner, plates } = platesOf(d, g, f.plate, f.ocean);
  for (const pl of plates) {
    const p = tec.allocPlate();
    p.w[0] = pl.w[0]; p.w[1] = pl.w[1]; p.w[2] = pl.w[2];
    p.name = pl.name;
  }
  const { h, phi, tf } = tec;
  const target = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    tec.owner[i] = owner[i];
    // The oceanic share: dated floor, and undated floor too deep for the continental crust here.
    const depth = -f.bed[i], dated = f.ocean[i];
    const u = Math.min(1, Math.max(0, (depth - EARTH.DEEP0) / (EARTH.DEEP1 - EARTH.DEEP0)));
    const deep = (1 - dated) * u * u * (3 - 2 * u);
    const s = dated + deep;
    const age = s > 0 ? (dated * f.age[i] + deep * ageOfDrop(depth - EARTH.RIDGE, EARTH.AGE_DEEP)) / s : 0;
    phi[i] = 1 - s;
    const x = pos[3 * i], y = pos[3 * i + 1], z = pos[3 * i + 2];
    // Continents' crust: its last tectono-thermal age (Artemieva's TC1: the cratons ~2–3 Gyr, the young belts tens of
    // Myr), the noise's 0.9–2.1 Gyr where it has none. It sets the heat flow under ice and the people's old-crust ores.
    tf[i] = phi[i] >= 0.5 ? -(f.cage[i] > 0 ? f.cage[i] : 900 + 600 * (1 + noise.fbm(x, y, z, 2, 3))) : -age;
    target[i] = s0 + f.bed[i];
  }
  // The trenches where Müller's motions close (plates.js, trenches), and the mantle's dynamic topography (its
  // graveyard from Müller's own past trenches: src/engine/mantle.js): the crust stands the rest of the measured bed.
  tec.trenches();
  if (d.slabs) earthMantle(tec, d.slabs).solve();
  for (let i = 0; i < n; i++) h[i] = thickness(target[i], phi[i], -tf[i], tec.trench[i] + tec.dyn[i]);
  framesFromWorld(tec);
  // Each cell's channel: its lowest land below its mean surface (src/engine/plates.js's `channel`), so
  // a gorge narrower than a cell drains the basin above it (the Congo's through the Crystal Mountains,
  // the Yangtze's below Sichuan, the Danube's at the Iron Gates) instead of closing it.
  for (let i = 0; i < n; i++) {
    const top = f.bed[i] + f.ice[i] / 1000, cut = top - f.low[i];
    if (cut > 0 && top > 0) tec.plates[tec.owner[i]].gz[tec.ref[i]] = cut;
  }
  // Each cell's sea channel: how far below its mean bed today's ocean floods into it (plates.js's
  // `seaChannel`), so a strait narrower than a cell (Gibraltar's sill at −341 m, Hormuz's at −52 m,
  // the Danish straits' at −11 m) joins its seas while the cell's mean stands above them.
  for (let i = 0; i < n; i++) {
    const cut = f.bed[i] - f.reach[i];
    if (cut > 0) tec.plates[tec.owner[i]].gs[tec.ref[i]] = Math.min(SEA.CHANNEL_MAX, cut);
  }
  // Each slab as long as its closing keeps it in the sim (closing × SLAB_TAU), to SLAB_MAX: Earth's fast
  // trenches' slabs reach the transition zone (~660 km, from memory), where the pull saturates, and a
  // slowly closing diffuse boundary (India against Capricorn, ~1.5 cm/yr) hangs a short one, not a trench's.
  hangSlabs(tec, PARAMS.SLAB_MAX, true);
  tec.seaLevel = s0;
  tec.updateElevation();
  fillSea(tec, s0);
  tec.landTarget = 1 - tec.oceanArea / (4 * Math.PI);
  tec.balance(1e-6);
  // The carbon cycle's reference activity: crust opened and closed a Myr by these motions.
  const o0 = tec.counters.opened, c0 = tec.counters.closed;
  tec.kinematics(1);
  tec.spinRate = { made: tec.counters.opened - o0, consumed: tec.counters.closed - c0 };
  tec.counters.opened = o0; tec.counters.closed = c0;
  tec.t0 = tec.t;
  tec.coalShare = Float32Array.from(f.coal);   // the coal-bearing share the people's coal reads (peoplelink.js), today's Earth's alone
  tec.coast = f.coast;   // its coast below the grid's scale (src/grid/coast.js), which the people's grids keep (peoplelink.js)
  f.target = target;
  return f;
}

/** The water that holds the sea at s0 over the ocean (with the ice's and the lakes' off it), and the sea solved. */
function fillSea(tec, s0) {
  const g = tec.grid, n = g.n, elev = tec.elev, sea = new Uint8Array(n), strait = new Uint8Array(n);
  seaMask(g, elev, s0, sea, strait, null, tec.phi, seaChannel(tec, new Float64Array(n)));
  let v = 0;
  for (let i = 0; i < n; i++) if (sea[i]) v += (s0 - elev[i]) * g.area[i];
  tec.water = v + tec.iceWater + tec.lakeWater;
  tec.seaLevel = s0;
  tec.updateElevation();
}

/**
 * Earth's ice on the planet P (after the ice and its flexure exist): ETOPO's grounded ice, the bed bent
 * to its equilibrium under it, and the crust refitted so the bed (with the load and the hotspots'
 * swells) stands where ETOPO measures it; then the water again, now with the ice's.
 */
export function earthIce(P, f) {
  const tec = P.tec, ice = P.ice, n = P.grid.n, H = ice.H, w = ice.w;
  for (let i = 0; i < n; i++) H[i] = f.ice[i];
  if (ice.flex) { const wf = ice.flexTarget(); for (let i = 0; i < n; i++) w[i] = -wf[i]; }
  else for (let i = 0; i < n; i++) w[i] = -917 / 3300 * H[i];
  ice.publish();
  tec.updateElevation();
  const { h, phi, tf, elev, owner, ref, plates } = tec;
  for (let i = 0; i < n; i++) {
    const other = elev[i] - elevation(h[i], phi[i], tec.t - tf[i]);   // the load, the swell, the flexure's correction
    h[i] = thickness(f.target[i], phi[i], tec.t - tf[i], other);
    plates[owner[i]].h[ref[i]] = h[i];
  }
  tec.updateElevation();
  // The ice's water read again over the refitted bed and the sea at the datum (the first read the bed
  // sunk by the load the refit takes back out: ~10 m of sea short, which the ice's next step drained),
  // and the sea filled with it.
  fillSea(tec, datum());
  ice.publish();
  fillSea(tec, datum());
  tec.landTarget = 1 - tec.oceanArea / (4 * Math.PI);
}
