# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy", "scipy", "h5py"]
# ///
"""Today's coast below the grid's scale: which water and which land each cell shares with each neighbour.

    node tools/earth/cells.mjs 7
    uv run --no-project --with numpy --with scipy --with h5py python -I tools/earth/coast.py

A cell's mean says whether it is sea or land, which closes a strait narrower than a cell (Bab-el-Mandeb,
Hormuz, the Danish straits) and opens an isthmus (Panama); the sea's reach (bake.py) says only that the ocean
gets into a cell, not that it passes through. Here each cell's open ocean and its land are split into their
pieces, the 2′ blocks of each joined within the cell, and each of its sides is labelled with the piece that
meets the neighbour's across it: two sides with the same label are joined through the cell
(src/grid/coast.js reads them).

Blocks are 2 × 2 of ETOPO 2022's 60″ pixels, open ocean where any of the four is (below sea level and joined
to the deep Pacific, 4-connected, as bake.py floods it) and land where any stands at or above it, so a block
can be both and a strait or an isthmus one pixel wide survives. 60″ closes the Bosporus (~0.7–3 km wide and
~30–100 m deep, from memory), so its lowest crossing between the Sea of Marmara and the Black Sea is cut to
BOSPORUS m first.

Writes earth/coast-7.bin.gz: one byte per (cell, neighbour) in the grid's order (nbrOff, nbr), the sea
piece's label in the low four bits and the land piece's in the high four (0: none meets that neighbour;
1–15 the cell's pieces by size).
"""
import gzip
import heapq
import pathlib
import time

import h5py
import numpy as np
from scipy import ndimage
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

HERE = pathlib.Path(__file__).resolve().parent
CACHE = HERE / '.cache'
OUT = HERE.parent.parent / 'earth'
LEVEL = 7
RHO_I, RHO_W = 917.0, 1028.0
BOSPORUS = -30                                       # m: its cut (from memory, under its sills)
BOSPORUS_BOX = (40.95, 41.30, 28.90, 29.25)          # lat, lat, lon, lon: Marmara's north shore to the Black Sea's mouth


def xyz(lat, lon):
    la, lo = np.radians(lat), np.radians(lon)
    c = np.cos(la)
    return np.stack([c * np.cos(lo), c * np.sin(lo), np.sin(la)], axis=-1)


def var(f, *names):
    for k in names:
        if k in f:
            return f[k]
    raise KeyError(f'none of {names} in {list(f)}')


t0 = time.time()
cells = np.fromfile(CACHE / f'cells-{LEVEL}.f64', dtype='<f8').reshape(-1, 3)
n = len(cells)
nb = np.fromfile(CACHE / f'nbr-{LEVEL}.i32', dtype='<i4')
nbrOff, nbr = nb[: n + 1], nb[n + 1:]
assert len(nbr) == nbrOff[-1], 'nbr-7.i32 does not match cells-7.f64: run tools/earth/cells.mjs 7'
tree = cKDTree(cells)
print(f'level {LEVEL}: {n} cells, {len(nbr)} sides')

# ── The ground at 60″: the bed, or the grounded ice's surface ──
fb = h5py.File(CACHE / 'etopo' / 'bed.nc', 'r')
fs = h5py.File(CACHE / 'etopo' / 'surface.nc', 'r')
lat, lon = var(fb, 'lat', 'y')[:], var(fb, 'lon', 'x')[:]
zb, zs = var(fb, 'z'), var(fs, 'z')
H, W = zb.shape
assert lat[0] < lat[-1] and lon[0] < lon[-1], 'expected rows south to north and columns west to east'
H2, W2 = H // 2, W // 2
z = np.empty((H2 * 2, W2 * 2), np.int16)
for r0 in range(0, H2 * 2, 1200):
    b = zb[r0:r0 + 1200, : W2 * 2].astype(np.float64)
    s = zs[r0:r0 + 1200, : W2 * 2].astype(np.float64)
    thick = s - b
    grounded = (thick > 0.5) & ((b >= 0) | (thick >= -b * RHO_W / RHO_I))
    z[r0:r0 + 1200] = np.clip(np.round(np.where(grounded, s, b)), -32768, 32767)
print(f'the ground ({time.time() - t0:.0f} s)')

# ── The Bosporus: the lowest crossing of its box, from Marmara's water to the Black Sea's, cut ──
la0, la1, lo0, lo1 = BOSPORUS_BOX
r0, r1 = np.searchsorted(lat, la0), np.searchsorted(lat, la1)
c0, c1 = np.searchsorted(lon, lo0), np.searchsorted(lon, lo1)
box = z[r0:r1, c0:c1].astype(np.int32)
south = [(r, c) for r in range(box.shape[0] // 4) for c in range(box.shape[1]) if box[r, c] < 0]
north = {(r, c) for r in range(box.shape[0] * 3 // 4, box.shape[0]) for c in range(box.shape[1]) if box[r, c] < 0}
assert south and north, 'the Bosporus box holds no water at one end'
best = np.full(box.shape, np.iinfo(np.int32).max)
prev = {}
heap = []
for p in south:
    best[p] = box[p]
    heapq.heappush(heap, (int(box[p]), p))
end = None
while heap:
    h, p = heapq.heappop(heap)
    if h > best[p]:
        continue
    if p in north:
        end = p
        break
    r, c = p
    for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
        if 0 <= q[0] < box.shape[0] and 0 <= q[1] < box.shape[1]:
            hq = max(h, int(box[q]))
            if hq < best[q]:
                best[q] = hq
                prev[q] = p
                heapq.heappush(heap, (hq, q))
path, p = [], end
while p is not None:
    path.append(p)
    p = prev.get(p)
sill = max(int(box[q]) for q in path)
for (r, c) in path:
    z[r0 + r, c0 + c] = min(int(z[r0 + r, c0 + c]), BOSPORUS)
print(f'the Bosporus: {len(path)} pixels cut to {BOSPORUS} m (their sill at 60″ {sill} m)')

# ── The open ocean at today's level: the body holding the deep Pacific (as bake.py's flood) ──
lab, _ = ndimage.label(z < 0)
k = lab[H // 2, W * 30 // 360]
assert k > 0, 'the seed is dry'
ocean = lab == k
del lab
land = z >= 0
blk = lambda a: a.reshape(H2, 2, W2, 2).any(axis=(1, 3))
oc2, ld2 = blk(ocean), blk(land)
del ocean, land, z
print(f'blocks: {oc2.mean():.1%} open ocean, {ld2.mean():.1%} land, {(oc2 & ld2).mean():.2%} both ({time.time() - t0:.0f} s)')

# ── Each 2′ block's cell ──
lat2 = lat[: H2 * 2].reshape(-1, 2).mean(1)
lon2 = lon[: W2 * 2].reshape(-1, 2).mean(1)
cell = np.empty((H2, W2), np.int32)
for a in range(0, H2, 300):
    LA, LO = np.meshgrid(lat2[a:a + 300], lon2, indexing='ij')
    _, idx = tree.query(xyz(LA, LO).reshape(-1, 3), workers=-1)
    cell[a:a + 300] = idx.reshape(LA.shape)
print(f'cells assigned ({time.time() - t0:.0f} s)')

# Sides: key (a, b) → its slot in a's neighbour list.
own = np.repeat(np.arange(n, dtype=np.int64), np.diff(nbrOff))
sideKey = own * n + nbr
sideOrd = np.argsort(sideKey)
sideSorted = sideKey[sideOrd]


def pairs(mask):
    """Each 4-adjacent pair of blocks both in `mask` (longitude wrapping): flat indices a, b."""
    flat = np.arange(H2 * W2, dtype=np.int64).reshape(H2, W2)
    h = mask & np.roll(mask, -1, axis=1)
    a1, b1 = flat[h], np.roll(flat, -1, axis=1)[h]
    v = mask[:-1] & mask[1:]
    a2, b2 = flat[:-1][v], flat[1:][v]
    return np.concatenate([a1, a2]), np.concatenate([b1, b2])


def labels(mask, name):
    """Each cell's side labels for one kind: the piece (by size within the cell, 1–15) meeting each neighbour."""
    cf = cell.ravel()
    a, b = pairs(mask)
    same = cf[a] == cf[b]
    node = np.full(H2 * W2, -1, np.int64)
    idx = np.flatnonzero(mask.ravel())
    node[idx] = np.arange(len(idx))
    m = len(idx)
    g = coo_matrix((np.ones(int(same.sum()), np.int8), (node[a[same]], node[b[same]])), shape=(m, m))
    nc, comp = connected_components(g, directed=False)
    size = np.bincount(comp, minlength=nc)
    # Contacts across cells, both ways: (cell, piece) meets (other cell).
    xa, xb = a[~same], b[~same]
    ca = np.concatenate([cf[xa], cf[xb]]).astype(np.int64)
    cb = np.concatenate([cf[xb], cf[xa]]).astype(np.int64)
    pa = np.concatenate([comp[node[xa]], comp[node[xb]]]).astype(np.int64)
    # Only true neighbours (blocks at a Voronoi corner can touch a cell that isn't one).
    key = ca * n + cb
    pos = np.searchsorted(sideSorted, key)
    pos[pos >= len(sideSorted)] = 0
    ok = sideSorted[pos] == key
    ca, cb, pa, slot = ca[ok], cb[ok], pa[ok], sideOrd[pos[ok]]
    # The pieces that meet a neighbour, ranked within their cell by size.
    u, inv = np.unique(np.stack([ca, pa]), axis=1, return_inverse=True)
    inv = inv.ravel()
    order = np.lexsort((-size[u[1]], u[0]))
    rank = np.empty(u.shape[1], np.int64)
    first = np.r_[0, np.flatnonzero(np.diff(u[0][order])) + 1]
    run = np.arange(u.shape[1]) - np.repeat(first, np.diff(np.r_[first, u.shape[1]]))
    rank[order] = run + 1
    lab = np.minimum(rank[inv], 15)
    # Each side's label: the piece with the most contacts across it.
    sk = slot.astype(np.int64) * 16 + lab
    us, cnt = np.unique(sk, return_counts=True)
    s_slot, s_lab = us // 16, us % 16
    out = np.zeros(len(nbr), np.uint8)
    o = np.lexsort((-cnt, s_slot))
    keep = np.r_[True, s_slot[o][1:] != s_slot[o][:-1]]
    out[s_slot[o][keep]] = s_lab[o][keep]
    multi = np.bincount(u[0], minlength=n)
    print(f'{name}: {nc} pieces in cells; {(multi > 1).sum()} cells with two or more that meet neighbours; {(out > 0).mean():.1%} of sides joined ({time.time() - t0:.0f} s)')
    return out


sea = labels(oc2, 'open ocean')
lnd = labels(ld2, 'land')
OUT.mkdir(exist_ok=True)
with open(OUT / f'coast-{LEVEL}.bin.gz', 'wb') as raw, gzip.GzipFile(filename='', mode='wb', fileobj=raw, compresslevel=9, mtime=0) as fh:   # no name or time in the header
    fh.write((sea | (lnd << 4)).astype(np.uint8).tobytes())
print(f'wrote {OUT / f"coast-{LEVEL}.bin.gz"} ({len(nbr) / 1e6:.2f} MB raw)')
