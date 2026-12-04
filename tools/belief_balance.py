"""Belief balance: the four belief fixes (src/fixes.js) simulated alone and together, and belief gained or lost per source.

    python tools/belief_balance.py --name belief-fixes --seeds 6 --until 150 [--only beliefbase,beliefix] [--reuse]

Groups come from tools/faith_balance.py (beliefbase = the baseline gods with all fixes off, beliefix = every god x every fix).
Writes docs/playtests/<date>-<name>/summary.md, belief_*.png and raw.json (--reuse reads raw.json instead of running again).
"""
import argparse, datetime, json, os, statistics, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import faith_balance as fb
import playtest as pt
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

LEVELS = ['devout', 'believer', 'doubter', 'atheist']
COLORS = ['#d4a017', '#4a90d9', '#8a8a8a', '#333333']

def time_share(r):
    """share of play time at each belief level (belief.time.* plus the open stretch at the end)"""
    st = r['stats']; t = {l: st.get(f'belief.time.{l}', 0) for l in LEVELS}
    end = r.get('playTimeHours', 0) * 3.6e6
    p = r.get('player', {}); lvl = p.get('beliefLevel') or 'believer'
    t[lvl] += max(0, end - (p.get('beliefSince') or 0))
    tot = sum(t.values()) or 1
    return {l: t[l] / tot for l in LEVELS}

def sources(rs):
    """median belief gained per moment kind over seeds (signed)"""
    kinds = sorted({k[len('belief.gain.'):] for r in rs for k in r['stats'] if k.startswith('belief.gain.')})
    return {k: statistics.median(r['stats'].get(f'belief.gain.{k}', 0) for r in rs) for k in kinds}

def line(label, rs):
    hs = [h for r in rs for h in r['history']]
    ts = [time_share(r) for r in rs]
    share = {l: statistics.mean(t[l] for t in ts) for l in LEVELS}
    starved = sum(h['faith'] / h['pray'] < 2 for h in hs) / len(hs)
    capped = sum(h['faith'] >= 0.95 * h['cap'] for h in hs) / len(hs)
    ends = [r['history'][-1]['belief'] for r in rs]
    return (f'| {label} | {len(rs)} | {share["devout"]:.0%} | {share["believer"]:.0%} | {share["doubter"]:.0%} | {share["atheist"]:.0%} | '
            f'{statistics.median(h["belief"] for h in hs):.0f} | {statistics.median(ends):.0f} ({min(ends)}..{max(ends)}) | {fb.med(rs, "death.falls"):.0f} | '
            f'{capped:.0%} | {1 - starved - capped:.0%} | {starved:.0%} |')

HEAD = ['| setting | runs | Devout | Believer | Doubter | Atheist | median belief | end belief (min..max) | falls | capped | healthy | starved |', '|' + '---|' * 12]

def plot_shares(groups, runs, folder, name):
    labels = [l for g in groups for l in fb.EXPERIMENTS[g] if runs.get((g, l))]
    fig, ax = plt.subplots(figsize=(11, 0.32 * len(labels) + 1.5))
    left = [0] * len(labels)
    for k, lvl in enumerate(LEVELS):
        vals = []
        for g in groups:
            for l in fb.EXPERIMENTS[g]:
                if runs.get((g, l)): vals.append(statistics.mean(time_share(r)[lvl] for r in runs[(g, l)]))
        ax.barh(labels, vals, left=left, color=COLORS[k], label=lvl); left = [a + b for a, b in zip(left, vals)]
    ax.invert_yaxis(); ax.set_title('Share of play time at each belief level (mean over seeds)'); ax.legend(ncol=4, fontsize=8, loc='lower right')
    fig.tight_layout(); fig.savefig(os.path.join(folder, f'{name}_levels.png'), dpi=110); plt.close(fig)

def plot_sources(g, runs, folder, name):
    labels = [l for l in fb.EXPERIMENTS[g] if runs.get((g, l))]
    srcs = {l: sources(runs[(g, l)]) for l in labels}
    kinds = sorted({k for s in srcs.values() for k in s}, key=lambda k: -sum(abs(s.get(k, 0)) for s in srcs.values()))[:14]
    fig, ax = plt.subplots(figsize=(12, 0.45 * len(labels) + 2))
    cm = plt.get_cmap('tab20'); pos = [0] * len(labels); neg = [0] * len(labels)
    for i, k in enumerate(kinds):
        v = [srcs[l].get(k, 0) for l in labels]
        ax.barh(labels, [max(x, 0) for x in v], left=pos, color=cm(i), label=k); ax.barh(labels, [min(x, 0) for x in v], left=neg, color=cm(i))
        pos = [a + max(x, 0) for a, x in zip(pos, v)]; neg = [a + min(x, 0) for a, x in zip(neg, v)]
    ax.invert_yaxis(); ax.axvline(0, color='k', lw=0.8); ax.set_title(f'Belief gained (right) and lost (left) by source, median over seeds: {g}'); ax.legend(fontsize=7, ncol=2)
    fig.tight_layout(); fig.savefig(os.path.join(folder, f'{name}_sources.png'), dpi=110); plt.close(fig)

def plot_belief(g, runs, folder, name, gods):
    fig, ax = plt.subplots(1, len(gods), figsize=(4.2 * len(gods), 3.8), sharey=True)
    cm = plt.get_cmap('tab10')
    for i, god in enumerate(gods):
        for j, fx in enumerate(fb.FIXES):
            rs = runs.get((g, f'{god} | {fx}'), [])
            if not rs: continue
            lv, med, lo, hi = fb.series(rs, 'belief')
            ax[i].plot(lv, med, color=cm(j), label=fx, lw=1.4)
        ax[i].set_title(god); ax[i].set_xlabel('level'); ax[i].grid(alpha=0.3)
        for y in (60, 0, -60): ax[i].axhline(y, color='k', lw=0.5, ls=':')
    ax[0].set_ylabel('belief (median)'); ax[0].legend(fontsize=7)
    fig.tight_layout(); fig.savefig(os.path.join(folder, f'{name}_belief.png'), dpi=110); plt.close(fig)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--name', default='belief-fixes'); ap.add_argument('--seeds', type=int, default=6)
    ap.add_argument('--until', type=int, default=150); ap.add_argument('--workers', type=int, default=8)
    ap.add_argument('--only', default='beliefbase,beliefix'); ap.add_argument('--reuse', action='store_true')
    a = ap.parse_args(); groups = a.only.split(',')
    folder = os.path.join(pt.REPO, 'docs', 'playtests', f'{datetime.date.today()}-{a.name}')
    os.makedirs(folder, exist_ok=True)
    raw = os.path.join(folder, 'raw.json')
    runs = {}
    if os.path.exists(raw):       # earlier runs of other groups stay (older files used ' | ' inside labels)
        runs = {tuple(x.replace(' | ', ' / ') for x in k.split('||')): v for k, v in json.load(open(raw, encoding='utf-8')).items()}
    if not a.reuse:
        runs.update(fb.run_all(groups, a.seeds, a.until, a.workers))
        json.dump({'||'.join(k): v for k, v in runs.items()}, open(raw, 'w', encoding='utf-8'))
    out = [f'# Belief fixes: {a.name} ({datetime.date.today()})', '',
           f'{a.seeds} seeds per setting, to level {a.until}. Level columns = share of play time (not of levels). capped = faith at 95% of the maximum or more, starved = under two prayers\' worth. All fix numbers are placeholders (config.belief, src/fixes.js).', '']
    reading = os.path.join(folder, 'reading.md')       # the written reading, kept by hand, goes first
    if os.path.exists(reading): out += [open(reading, encoding='utf-8').read(), '']
    for g in groups:
        out += [f'## {g}', ''] + HEAD
        for label in fb.EXPERIMENTS[g]:
            rs = runs.get((g, label), [])
            out.append(line(label, rs) if rs else f'| {label} | 0 |' + ' |' * 10)
        out.append('')
        plot_shares([g], runs, folder, g); plot_sources(g, runs, folder, g)
        out += ['Belief by source (median belief gained over the run, signed):', '']
        kinds = sorted({k for l in fb.EXPERIMENTS[g] if runs.get((g, l)) for k in sources(runs[(g, l)])})
        out += ['| setting | ' + ' | '.join(kinds) + ' |', '|' + '---|' * (len(kinds) + 1)]
        for label in fb.EXPERIMENTS[g]:
            if runs.get((g, label)):
                s = sources(runs[(g, label)]); out.append(f'| {label} | ' + ' | '.join(f'{s.get(k, 0):.0f}' if s.get(k) else '' for k in kinds) + ' |')
        out.append('')
    if 'beliefix' in groups:
        plot_belief('beliefix', runs, folder, 'beliefix', list(fb.BELIEF_GODS))
    open(os.path.join(folder, 'summary.md'), 'w', encoding='utf-8').write('\n'.join(out))
    print('\n'.join(out))

if __name__ == '__main__':
    main()
