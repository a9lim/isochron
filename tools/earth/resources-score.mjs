// Today's Earth's coal and ores as the people place them (src/engine/people.js: `fossilMap`, `oreMap`,
// rules on the planet's own geology) against where Earth's are: Global Energy Monitor's coal mines
// (operating and closed, April 2024), a few historic coalfields the mines miss, and USGS's major
// mineral deposits (iron, copper, the rest). Each check point goes to its nearest land cell of the
// people's grid; a map's score is the share of the points in its richest tenth of land by area
// (chance: 10%), by the field itself and by what's within reach (the resolvent industry reads).
// usage: node tools/earth/resources-score.mjs [people overrides-json]
// The check files' sources are in tools/earth/README.md (tools/earth/.cache/resources/, ignored).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { People } from '../../src/engine/people.js';
import { planetFields } from '../people/planet.mjs';

const dir = fileURLToPath(new URL('./.cache/resources/', import.meta.url));
const csv = f => { const [h, ...rows] = readFileSync(dir + f, 'utf8').trim().split('\n'); const k = h.split(','); return rows.map(r => Object.fromEntries(r.split(',').map((v, j) => [k[j], v]))); };
const pp = new People(await planetFields('earth', 6), JSON.parse(process.argv[2] || '{}'));
const g = pp.planet.grid, { nL, cells } = pp, area = pp.H.area;

// The land cells' unit vectors, and each check point's nearest (brute force over ~10⁴ cells is quick enough).
const X = new Float64Array(3 * nL);
for (let c = 0; c < nL; c++) for (let k = 0; k < 3; k++) X[3 * c + k] = g.pos[3 * cells[c] + k];
const nearest = (la, lo) => {
  const p = la * Math.PI / 180, q = lo * Math.PI / 180, x = Math.cos(p) * Math.cos(q), y = Math.cos(p) * Math.sin(q), z = Math.sin(p);
  let best = -2, bc = -1;
  for (let c = 0; c < nL; c++) { const d = X[3 * c] * x + X[3 * c + 1] * y + X[3 * c + 2] * z; if (d > best) { best = d; bc = c; } }
  return best > Math.cos(1.5 * pp.dx / 6371) ? bc : -1;   // within a cell and a half of land
};
// The richest tenth of land by area of a per-cell density.
const top = dens => {
  const order = Array.from({ length: nL }, (_, c) => c).sort((a, b) => dens[b] - dens[a]), A = area.reduce((s, a) => s + a, 0), on = new Uint8Array(nL);
  let s = 0; for (const c of order) { if (s >= 0.1 * A) break; on[c] = 1; s += area[c]; }
  return on;
};
const score = (on, pts) => { let hit = 0, m = 0; for (const c of pts) { if (c < 0) continue; m++; hit += on[c]; } return m ? hit / m : NaN; };

const mines = csv('coal-mines.csv').map(r => nearest(+r.lat, +r.lon));
// Historic coalfields the mines miss (closed before 2010): approximate centres, from memory, unchecked.
const HISTORIC = [['Yorkshire–Nottingham', 53.4, -1.3], ['South Wales', 51.7, -3.4], ['Durham–Northumberland', 54.9, -1.6], ['Scotland central', 55.9, -3.9], ['Lancashire', 53.6, -2.5],
  ['Nord-Pas-de-Calais', 50.4, 2.8], ['Liège–Campine', 50.8, 5.5], ['Ruhr', 51.5, 7.2], ['Saar–Lorraine', 49.2, 6.9], ['Ostrava', 49.8, 18.3]];
const hist = HISTORIC.map(([, la, lo]) => nearest(la, lo));
const ores = csv('ores.csv'), oreAt = k => ores.filter(r => r.kind === k).map(r => nearest(+r.lat, +r.lon));
const iron = oreAt('iron'), copper = oreAt('copper'), other = oreAt('other');

const coalD = Float64Array.from(pp.coal, (v, c) => v / area[c]), coalOn = top(coalD), coalR = top(pp.coalReach);
const oreOn = top(pp.ore), oreR = top(pp.oreReach);
const f = x => (100 * x).toFixed(0).padStart(3) + '%';
console.log(`coal (top tenth of land):  mines ${f(score(coalOn, mines))} (within reach ${f(score(coalR, mines))}) · historic coalfields ${f(score(coalOn, hist))} (${f(score(coalR, hist))}) · ${mines.filter(c => c >= 0).length} mines`);
console.log(`ores (top tenth of land):  iron ${f(score(oreOn, iron))} (${f(score(oreR, iron))}) · copper ${f(score(oreOn, copper))} (${f(score(oreR, copper))}) · other ${f(score(oreOn, other))} (${f(score(oreR, other))})`);
if (process.env.LIST) for (const [k, [nm, la, lo]] of HISTORIC.entries()) console.log(`  ${nm.padEnd(22)} ${hist[k] >= 0 ? `coal ${(coalD[hist[k]]).toExponential(1)} · top tenth ${coalOn[hist[k]] ? 'yes' : 'no'}` : 'no land cell'}`);
