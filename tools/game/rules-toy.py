"""A toy of the game's proposed rules mechanic (docs/ROADMAP.md, *the game*), outside the model:
no geography, every value speculation, the point the shape.

  prophecies    one people whose numbers swing with plagues (every ~18 yr), then 250 years on a
                hyperbola to t* (= 0). A prophecy is born as its horizon tau = 1/|r| falls under a
                generation, names t + tau, spreads among the open until then, and on failure leaves its
                believers disillusioned and immune until they die (a core of CORE keeps believing).
                One runs at a time. Sweeps the lapse while spreading (0.3/yr: a critical mass, growth
                needs half the people open) against how long disillusion lasts; on the hyperbola every
                prophecy names t*.
  coordination  64 groups on a ring holding a clause that costs its holders c a year (in logit, with
                cultural drift); neighbours copy; each group starts fights at kappa a year, the side
                with more holders likelier to win (logistic, K_WIN), the winner's share replacing the
                loser's. Sweeps c against kappa.
  horizon       the horizon 1/r of the world's people and minds against the time left to the dial,
                from a people-run history (tools/people-run.mjs writes one; OUT= or its cache).

usage: python3 tools/game/rules-toy.py [prophecies|coordination|horizon HISTORY.json]   (none: the first two)
"""
import json
import math
import sys

import numpy as np


def prophecies(seed, years=2600, dt=0.25, T_GEN=25.0, W=4.0, H0=0.6, BETA=0.6, LAPSE=0.1,
               MU=1 / 30, CORE=0.1, PLAGUE_RATE=1 / 18, LAPSE_ON=0.02):
    rng = np.random.default_rng(seed)
    t0, n = -years, int(years / dt)
    N, K, r0 = 1.0, 1.0, 0.01
    S, B, D = 0.98, 0.0, 0.02      # the open, believing and disillusioned shares of adults
    rp = 0.0                       # the growth rate as people perceive it, over ~3 years
    shock = 0.0                    # plague deaths still to fall, over ~2 years
    active = None                  # the live prophecy's date
    hyper_from = -250.0
    out, plagues, failed, born = [], [], [], []
    for k in range(n):
        t = t0 + k * dt
        if t < -0.5:
            if t >= hyper_from:
                dlnN = dt / (-t)   # on the hyperbola, r = 1/(t* - t)
            else:
                if rng.random() < PLAGUE_RATE * dt:
                    shock += rng.uniform(0.05, 0.3)
                    plagues.append(t)
                kill = min(shock, 0.12 * dt * 4) if shock > 0 else 0.0
                shock -= kill
                dlnN = r0 * (1 - N / K) * dt + np.log(1 - kill)
            N *= np.exp(dlnN)
            rp += (dlnN / dt - rp) * (1 - np.exp(-dt / 3.0))
        tau = 1.0 / max(abs(rp), 1e-5)
        if active is None and rng.random() < H0 * dt / (1 + np.exp(min(50.0, -(T_GEN - tau) / W))):
            seed_b = min(0.01, S)
            S -= seed_b
            B += seed_b
            active = t + max(tau, 3.0)
            born.append((t, active))
        rec = BETA * B * S * dt if active is not None else 0.0   # only a live prophecy recruits
        lapse = (LAPSE if active is None else LAPSE_ON) * B * dt
        S += -rec + lapse + MU * (B + D) * dt                    # adults die at MU, replaced by the open
        B += rec - lapse - MU * B * dt
        D += -MU * D * dt
        if active is not None and t >= active:
            if active < -0.5:     # the date passed and the world went on: it failed
                failed.append((t, B))
                D += (1 - CORE) * B
                B *= CORE
                active = None
            else:
                break
        if k % 4 == 0:
            out.append((round(t, 2), round(B, 4), round(S, 4)))
    return dict(series=out, plagues=plagues, failed=failed, born=born)


def coordination(seed, kappa, years=3000, G=64, c=0.005, K_WIN=6.0, m=0.002, a0=0.3, sig=0.05):
    rng = np.random.default_rng(seed)
    a = np.clip(a0 + 0.1 * rng.standard_normal(G), 0.01, 0.99)
    out = []
    for y in range(years):
        x = np.log(a / (1 - a)) - c + sig * rng.standard_normal(G)    # holders pay; drift
        a = 1 / (1 + np.exp(-x))
        a += m * (np.roll(a, 1) + np.roll(a, -1) - 2 * a)                # neighbours copy
        for i in np.nonzero(rng.random(G) < kappa)[0]:
            j = (i + (1 if rng.random() < 0.5 else -1)) % G
            p_i = 1 / (1 + np.exp(-K_WIN * (a[i] - a[j])))               # holders make a group stronger
            win, lose = (i, j) if rng.random() < p_i else (j, i)
            a[lose] = a[win]
        a = np.clip(a, 1e-6, 1 - 1e-6)
        if y % 10 == 0:
            out.append((y, round(float(a.mean()), 4)))
    return out


def run_prophecies(res):
    res['prophecies'] = {}
    for lapse_on in [0.02, 0.3]:
        for L in [15, 30, 60]:
            gaps, waves, plagues = [], 0, 0
            for sd in range(20):
                r = prophecies(sd, MU=1 / L, LAPSE_ON=lapse_on)
                big = [t for t, b in r['failed'] if b > 0.2]
                gaps += list(np.diff(big))
                waves += len(big)
                plagues += len(r['plagues'])
            q = [float(np.percentile(gaps, p)) for p in (25, 50, 75)]
            res['prophecies'][f'{lapse_on}/{L}'] = dict(waves=waves, plagues=plagues, gap=q)
            print(f'lapse while spreading {lapse_on}/yr, disillusion {L} yr: {waves} waves (>20% believing) '
                  f'from {plagues} plagues, gap median {q[1]:.0f} yr (IQR {q[0]:.0f}-{q[2]:.0f})')
    last = [prophecies(sd, LAPSE_ON=0.3)['born'][-1] for sd in range(20)]
    print('the last prophecy (born, date) against t* = 0:', sorted({(round(b, 1), round(d, 1)) for b, d in last}))
    res['example'] = prophecies(3, LAPSE_ON=0.3)


def run_coordination(res):
    res['coordination'] = {}
    for c in [0.001, 0.002, 0.005]:
        row = {}
        for kappa in [0.0, 0.004, 0.008, 0.016, 0.032, 0.064]:
            f = [coordination(sd, kappa, c=c)[-1][1] for sd in range(10)]
            row[kappa] = [float(np.percentile(f, p)) for p in (25, 50, 75)]
        res['coordination'][c] = row
        print(f'cost {c * 100:.1f}%/yr: median share held by fights a group starts a century',
              {round(k * 100, 1): round(v[1], 3) for k, v in row.items()})


def horizon(path):
    """1/r of the world's people and minds, binned by 0.1 decade of time left to the dial."""
    j = json.load(open(path))
    h = j['history']
    td = next(e['t'] for e in j['events'] if e['kind'] == 'dial')
    out = {}
    for key in ('people', 'minds'):
        bins = {}
        for k in range(1, len(h) - 1):
            a, b = h[k - 1], h[k + 1]
            if h[k]['t'] >= td:
                break
            if a[key] <= 0 or b[key] <= 0 or b['t'] <= a['t']:
                continue
            r = (math.log(b[key]) - math.log(a[key])) / (b['t'] - a['t'])
            bins.setdefault(round(math.log10(td - h[k]['t']) / 0.1), []).append(r)
        out[key] = [(round(k * 0.1, 1), round(math.log10(1 / sorted(rs)[len(rs) // 2]), 2))
                    for k, rs in sorted(bins.items()) if sorted(rs)[len(rs) // 2] > 1e-12]
        print(key, '(log10 time left, log10 horizon in yr):', out[key])
    return out


if __name__ == '__main__':
    what = sys.argv[1] if len(sys.argv) > 1 else 'both'
    res = {}
    if what == 'horizon':
        res['horizon'] = horizon(sys.argv[2])
    else:
        if what in ('both', 'prophecies'):
            run_prophecies(res)
        if what in ('both', 'coordination'):
            run_coordination(res)
    out = __import__('os').environ.get('OUT')
    if out:
        json.dump(res, open(out, 'w'))
