# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy", "scipy", "geopandas", "pyogrio", "rasterio", "openpyxl"]
# ///
"""Today's Earth's geology the people read, on the sim's grid (src/engine/earth.js): its continents' crust
ages and where its coal lies.

    node tools/earth/cells.mjs 7
    uv run --no-project --with numpy --with scipy --with geopandas --with pyogrio --with rasterio --with openpyxl python -I tools/earth/geology.py

Reads tools/earth/.cache/tc1/, coal/ and resources/ (ignored; where to fetch each file is in tools/earth/README.md),
writes resources/coal-mines.csv and resources/ores.csv (the mines' and USGS's major deposits' points, the deposits
for tools/earth/resources-score.mjs alone), and writes earth/geology.json and earth/geology-7.bin.gz. Per cell,
little-endian:

  cage   uint16  Myr   the continental lithosphere's last tectono-thermal age, Artemieva 2006's TC1 at
                       the cell's centre (its bins' nominal ages, 25 to 3,250 Myr; 0 where TC1 has none):
                       the formation time today's Earth's continents open with
  coal   uint8   /255  the share of the cell over coal-bearing ground, each part weighted by its coal's
                       rank (anthracite and bituminous 1, subbituminous 0.65, lignite 0.4, unknown 0.8:
                       their heat a tonne, from memory), from the coalfields' outlines and, as 20 km
                       disks, Global Energy Monitor's mines (operating and closed); the largest
                       where they overlap

The coalfields: USGS's coal-bearing areas of the Americas, Africa, China, India and Bangladesh, Mongolia
and the former Soviet Union (public domain;
Antarctica's, under its ice, left out); Geoscience Australia's coal basins (CC BY 3.0 AU);
Great Britain's coalfields (the Mining Remediation Authority's Coalfield Consultation Areas, OGL v3);
Germany's hard coal and lignite (BGR's BSK1000: Datenquelle: Bodenschätze der Bundesrepublik
Deutschland 1:1.000.000 (BSK1000), © BGR, Hannover, 2012); Poland's and Slovakia's (EGDI's mineral
occurrence areas); the Global Coal Mine Tracker, April 2024 (Global Energy Monitor, CC BY 4.0).
"""
import csv
import gzip
import io
import json
import pathlib
import re
import zipfile

import geopandas as gpd
import numpy as np
import openpyxl
import pyogrio
from rasterio import features
from rasterio.transform import from_origin
from scipy.spatial import cKDTree

HERE = pathlib.Path(__file__).resolve().parent
CACHE = HERE / '.cache'
OUT = HERE.parent.parent / 'earth'
LEVEL = 7
RES = 0.1                      # degrees: the raster the outlines are drawn on before each cell takes its mean
W, H = int(360 / RES), int(180 / RES)
TRANSFORM = from_origin(-180, 90, RES, RES)

# ── The check points: the mine tracker's mines (operating and closed) and USGS's major deposits, as CSVs ──
RS = CACHE / 'resources'
rows = list(csv.DictReader(io.TextIOWrapper(zipfile.ZipFile(RS / 'ofr20051294-csv.zip').open('ofr20051294/deposit.csv'), encoding='latin-1')))
kind = lambda c: 'iron' if 'iron' in c.lower() else 'copper' if 'copper' in c.lower() else 'other'
with open(RS / 'ores.csv', 'w', newline='') as fh:
    w = csv.writer(fh); w.writerow(['lat', 'lon', 'kind', 'metallic', 'name'])
    for r in rows:
        try: w.writerow([float(r['latitude']), float(r['longitude']), kind(r['commodity'].split(',')[0]), r['metallic'], r['dep_name']])
        except ValueError: pass
wb = openpyxl.load_workbook(RS / 'gcmt-2024-04.xlsx', read_only=True)
with open(RS / 'coal-mines.csv', 'w', newline='') as fh:
    w = csv.writer(fh); w.writerow(['lat', 'lon', 'country', 'type', 'sheet'])
    for sheet in wb.sheetnames[1:]:   # after 'About': the non-closed mines, then the closed
        it = wb[sheet].iter_rows(values_only=True); hd = [str(h or '') for h in next(it)]
        la, lo, ct, ty = hd.index('Latitude'), hd.index('Longitude'), hd.index('Country'), hd.index('Coal Type')
        for r in it:
            try: w.writerow([float(r[la]), float(r[lo]), r[ct], r[ty] or '', sheet.split('(')[-1].rstrip(')')])
            except (TypeError, ValueError): pass
print(f'check points: {len(rows)} deposits, the mines from {len(wb.sheetnames) - 1} sheets')

cells = np.fromfile(CACHE / f'cells-{LEVEL}.f64', dtype='<f8').reshape(-1, 3)
n = len(cells)
clat = np.degrees(np.arcsin(cells[:, 2]))
clon = np.degrees(np.arctan2(cells[:, 1], cells[:, 0]))
print(f'level {LEVEL}: {n} cells')

# ── The continents' crust ages: TC1's bins (StatGeochem.jl's tc1.jl: 1 = none; 2–10 the bins) ──
NOMINAL = np.array([0, 0, 25, 150, 395, 695, 975, 1400, 2100, 2750, 3250], dtype=float)
tc1 = np.loadtxt(CACHE / 'tc1' / 'tc1_age.csv', delimiter=',', dtype=int)   # 181 × 361: row 91 − lat, column lon + 181 (1-based)
i = np.clip(np.rint(91 - clat).astype(int) - 1, 0, tc1.shape[0] - 1)
j = np.clip(np.rint(clon + 181).astype(int) - 1, 0, tc1.shape[1] - 1)
cage = NOMINAL[tc1[i, j]]
print(f'crust ages: {(cage > 0).mean():.1%} of cells dated; ' + ', '.join(f'{a:.0f} Myr {np.mean(cage == a):.1%}' for a in NOMINAL[2:]))


# ── Coal: each source's outlines drawn by rank, the largest weight where they overlap ──
def rank(s):
    """A source's rank text as a weight: the mean over the kinds it names (a range names two)."""
    s = str(s).lower().replace('sub-bit', 'subbit')
    kinds = []
    if 'anthracite' in s or 'black' in s or 'steinkohle' in s or 'minable' in s:
        kinds.append(1.0)
    if re.search(r'(?<!sub)bit', s):
        kinds.append(1.0)
    if 'subbit' in s:
        kinds.append(0.65)
    if 'lignite' in s or 'brown' in s or 'braunkohle' in s:
        kinds.append(0.4)
    return float(np.mean(kinds)) if kinds else 0.8


def read(path, layer=None, crs=None):
    df = gpd.read_file(path, layer=layer, engine='pyogrio')
    if df.crs is None:
        df = df.set_crs(crs or 'EPSG:4326')
    return df.to_crs('EPSG:4326')


C = CACHE / 'coal'
SOURCES = [   # (name, frame, the rank's column or a fixed weight, a filter)
    ('USGS Americas', lambda: read(C / 'x/Americas_coal/Americas_coal/spatial/shape/Americas_coalply.shp'), 'rank', None),
    ('USGS Africa', lambda: read(C / 'x/Africa_coal/Africa_coal/spatial/shape/Africa_coal.shp'), 'rank', None),
    ('USGS China', lambda: read(C / 'x/AllChinaCoalMiningAreas/AllChinaCoalMiningAreas.shp'), 'Rank', None),
    ('USGS India', lambda: read(C / 'x/IndiaBangladeshOFR/IndiaCoalfields/IndiaCoalfields.shp'), 0.8, None),
    ('USGS Bangladesh', lambda: read(C / 'x/IndiaBangladeshOFR/BangladeshCoalfields/BangladeshCoalfields.shp'), 0.8, None),
    ('USGS Mongolia', lambda: read(next((C / 'x/ofr20151144_mongolia-coal-areas-basins-provinces').glob('**/*.shp'))), 0.8, None),
    ('USGS former Soviet Union', lambda: read(C / 'basins.e00', layer='PAL', crs='EPSG:4024'), 0.8, 'universe'),
    ('Geoscience Australia', lambda: read(next((C / 'x/ga-coal-basins').glob('**/*.gdb'))), 'Coal_Type', None),
    ('Great Britain', lambda: read(C / 'Coalfield_Consultation_Areas.gpkg'), 'TYPE', None),
    ('BGR Germany', lambda: read(C / 'x/bsk1000/EnergieRohstoffe.shp'), 'Bodenschat', 'kohle'),
    ('EGDI Poland and Slovakia', lambda: read(C / 'egdi-coal.gml'), 'commodity', 'nocbm'),
]
coal = np.zeros((H, W), dtype=np.float32)
for name, load, col, flt in SOURCES:
    df = load()
    df = df[df.geometry.notna() & ~df.geometry.is_empty]
    if flt == 'universe':   # an Arc/Info coverage's first polygon is the world outside its basins
        df = df[df.geometry.area < 0.5 * df.geometry.area.max()] if len(df) > 1 else df
    if flt == 'kohle':
        df = df[df['Bodenschat'].str.contains('kohle', case=False, na=False)]
    if flt == 'nocbm':
        df = df[~df['commodity'].str.contains('Methane', case=False, na=False)]
    w = np.full(len(df), float(col)) if not isinstance(col, str) else np.array([rank(v) for v in df[col]])
    layer = features.rasterize(((g, v) for g, v in zip(df.geometry, w)), out_shape=(H, W), transform=TRANSFORM, fill=0, dtype='float32')
    coal = np.maximum(coal, layer)
    print(f'  {name:26s} {len(df):5d} outlines, {(layer > 0).sum() * RES ** 2:8.1f} sq° drawn, rank weights {np.round(np.unique(w), 2).tolist()[:6]}')

# The mines, each a 20 km disk at its coal's rank.
yy, xx = np.mgrid[0:H, 0:W]
lat_px = 90 - (np.arange(H) + 0.5) * RES
with open(CACHE / 'resources' / 'coal-mines.csv') as fh:
    head = fh.readline().strip().split(',')
    k_lat, k_lon, k_type = head.index('lat'), head.index('lon'), head.index('type')
    mines = [row.strip().split(',') for row in fh]
R_KM, drawn = 20.0, 0
for m in mines:
    try:
        la, lo = float(m[k_lat]), float(m[k_lon])
    except ValueError:
        continue
    wv = rank(m[k_type]) if m[k_type] not in ('-', '') else 0.8
    r_lat = R_KM / 111.2 / RES
    r_lon = R_KM / (111.2 * max(0.1, np.cos(np.radians(la)))) / RES
    cy, cx = (90 - la) / RES - 0.5, (lo + 180) / RES - 0.5
    y0, y1 = int(max(0, cy - r_lat)), int(min(H - 1, cy + r_lat)) + 1
    x0, x1 = int(cx - r_lon), int(cx + r_lon) + 1
    ys = np.arange(y0, y1)[:, None]
    xs = np.arange(x0, x1)[None, :]
    inside = ((ys - cy) / r_lat) ** 2 + ((xs - cx) / r_lon) ** 2 <= 1
    xw = xs % W
    sub = coal[ys, xw]
    coal[ys, xw] = np.where(inside, np.maximum(sub, wv), sub)
    drawn += 1
print(f'  {"GEM coal mines":26s} {drawn:5d} disks of {R_KM:.0f} km')

# Each cell's mean over the pixels nearest its centre (cos-latitude weighted).
plat, plon = np.radians(lat_px), np.radians(-180 + (np.arange(W) + 0.5) * RES)
P = np.stack(np.broadcast_arrays(np.cos(plat)[:, None] * np.cos(plon)[None, :], np.cos(plat)[:, None] * np.sin(plon)[None, :], np.sin(plat)[:, None] + 0 * plon[None, :]), axis=-1).reshape(-1, 3)
_, own = cKDTree(cells).query(P, workers=-1)
wpx = np.repeat(np.cos(plat), W)
share = np.bincount(own, wpx * coal.ravel(), n) / np.maximum(np.bincount(own, wpx, n), 1e-12)
print(f'coal: {(share > 0).mean():.1%} of cells touched, {(share > 0.5).mean():.2%} more than half; the share weighted by area over all cells {np.average(share, weights=np.bincount(own, wpx, n)):.4f}')

OUT.mkdir(exist_ok=True)
fields = [('cage', '<u2', np.clip(np.rint(cage), 0, 65535)), ('coal', 'u1', np.clip(np.rint(share * 255), 0, 255))]
meta = {'level': LEVEL, 'n': n, 'fields': []}
off = 0
with open(OUT / f'geology-{LEVEL}.bin.gz', 'wb') as raw, gzip.GzipFile(filename='', mode='wb', fileobj=raw, compresslevel=9, mtime=0) as fh:
    for name, dt, a in fields:
        b = np.asarray(a).astype(dt).tobytes()
        meta['fields'].append({'name': name, 'type': dt.lstrip('<'), 'offset': off})
        fh.write(b)
        off += len(b)
(OUT / 'geology.json').write_text(json.dumps(meta, separators=(',', ':')) + '\n')
print(f'wrote {OUT / f"geology-{LEVEL}.bin.gz"} ({off / 1e6:.2f} MB raw) and geology.json')
