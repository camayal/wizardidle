"""Gold balance: simulated runs, matplotlib plots of gold over the levels, income by source and spending by use.

    python tools/gold_balance.py --name gold-base --seeds 6 --until 100 [--only base,...]

Gold is shown in "kills' worth": gold / (an average kill's gold = hpBase * rGold * 1.5), so levels compare.
Settings are simulation queries (see tools/faith_balance.py, src/dev/bots.js, src/dev/sim.js).
"""
import argparse, datetime, os, statistics, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import playtest as pt
import faith_balance as fb
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

def S(**kw): return fb.S(**kw)
ACTIVE = 'god=active'
GODS = {'idle': 'god=idle', 'active': 'god=active', 'full': 'god=active&hit=0.6&nudge=1&sign=1'}
def both(variants): return {f'{g}: {l}': q + '&' + S(**kw) for l, kw in variants.items() for g, q in GODS.items()}
EXPERIMENTS = {
    'base': {'idle god (no tithe)': 'god=idle', 'active god (tithes)': ACTIVE, 'full god': 'god=active&hit=0.6&nudge=1&sign=1'},
    'profile': both({'now': {}, 'A: loot x3, chest x4, boss x30, enemies x2': dict(balance__lootMax=3, balance__chestMult=4, balance__bossGold=30, balance__enemyGoldMult=2),
                     'B: loot x2, chest x6, boss x50, enemies x3': dict(balance__lootMax=2, balance__chestMult=6, balance__bossGold=50, balance__enemyGoldMult=3),
                     'C: loot x3, chest x4, boss x30, enemies x1.5': dict(balance__lootMax=3, balance__chestMult=4, balance__bossGold=30, balance__enemyGoldMult=1.5)}),
    'loot': both({f'loot max x{v}': dict(balance__lootMax=v) for v in (10, 5, 3, 2)}),
    'enemy': both({f'loot x3, enemies x{v}': dict(balance__lootMax=3, balance__enemyGoldMult=v) for v in (1, 2, 3)}),
    'boss': both({f'loot x3, boss x{v}': dict(balance__lootMax=3, balance__bossGold=v) for v in (5, 20, 50)}),
    'chest': both({f'loot x3, chest x{v}': dict(balance__lootMax=3, balance__chestMult=v) for v in (1, 3, 6)}),
    'inn': both({f'loot x3, inn {a}-{b}': dict(balance__lootMax=3, balance__innMin=a, balance__innMax=b) for a, b in ((2, 3), (4, 6), (8, 12))}),
}
INCOME = ['gold.fromEnemies', 'gold.fromBosses', 'gold.fromLoot', 'gold.fromQuests', 'gold.dice.won']
SPEND = ['gold.offered', 'gold.spentAtInns', 'gold.dice.bet', 'gold.givenToCaravan', 'gold.givenToShaman', 'gold.lostInBattle']

def kill(h): return max(1, h['pray'] / 2)

def plot(g, runs, folder):
    labels = list(EXPERIMENTS[g]); cm = plt.get_cmap('tab10')
    fig, ax = plt.subplots(2, 3, figsize=(18, 9)); ax = ax.ravel()
    panels = [("Gold in kills' worth (gold / one average kill)", lambda h: h['gold'] / kill(h), 'log'),
              ('Gold (absolute)', lambda h: h['gold'], 'log'),
              ('Gold per hour of play (cumulative average)', None, 'log'),
              ("Gold in prayers' worth (gold / one prayer)", lambda h: h['gold'] / h['pray'], 'log'),
              ('Faith share of the maximum', lambda h: h['faith'] / max(1, h['cap']), 'linear'),
              ('Play time (hours)', lambda h: h['playTimeMs'] / 3.6e6, 'linear')]
    for i, (title, fn, scale) in enumerate(panels):
        for j, label in enumerate(labels):
            rs = runs.get((g, label), [])
            if not rs: continue
            f = fn or (lambda h: h['gold'] / max(0.05, h['playTimeMs'] / 3.6e6))
            lv, med, lo, hi = fb.series(rs, None, f)
            ax[i].plot(lv, med, color=cm(j), label=label, lw=1.6); ax[i].fill_between(lv, lo, hi, color=cm(j), alpha=0.10)
        ax[i].set_title(title); ax[i].set_xlabel('level'); ax[i].grid(alpha=0.3)
        if scale == 'log': ax[i].set_yscale('symlog', linthresh=1)
    ax[0].legend(fontsize=8); fig.suptitle(f'Gold balance: {g} (median of seeds, band = min-max)')
    fig.tight_layout(); fig.savefig(os.path.join(folder, f'{g}_series.png'), dpi=110); plt.close(fig)
    fig, ax = plt.subplots(1, 2, figsize=(16, 5))
    for a, keys, title in ((ax[0], INCOME, 'Gold earned by source (share of all, median)'), (ax[1], SPEND, "Gold spent by use (in kills' worth at the end level, median)")):
        left = [0] * len(labels)
        for k, key in enumerate(keys):
            if title.startswith('Gold earned'):
                vals = [statistics.median([r['stats'].get(key, 0) / max(1, sum(r['stats'].get(x, 0) for x in INCOME)) for r in runs.get((g, l), [])] or [0]) for l in labels]
            else:
                vals = [statistics.median([r['stats'].get(key, 0) / kill(r['history'][-1]) for r in runs.get((g, l), [])] or [0]) for l in labels]
            a.barh(labels, vals, left=left, color=cm(k), label=key.replace('gold.', '')); left = [x + y for x, y in zip(left, vals)]
        a.set_title(title); a.legend(fontsize=8)
    fig.tight_layout(); fig.savefig(os.path.join(folder, f'{g}_sources.png'), dpi=110); plt.close(fig)

def table(g, runs, marks=(10, 25, 50, 75, 100)):
    cols = ' | '.join(f'gold@{m} (kills)' for m in marks)
    lines = [f'## {g}', '', f'| setting | runs | {cols} | earned total (kills) | spent share | faith capped / starved | enemies / bosses / loot / quests (% of income) |', '|' + '---|' * (len(marks) + 6)]
    for label in EXPERIMENTS[g]:
        rs = runs.get((g, label), [])
        if not rs: continue
        def at(m):
            v = [h['gold'] / kill(h) for r in rs for h in r['history'] if h['lvl'] == m]
            return f'{statistics.median(v):,.0f}' if v else '-'
        inc = {k: statistics.median(r['stats'].get(k, 0) for r in rs) for k in INCOME}; tot = max(1, sum(inc.values()))
        spent = statistics.median(sum(r['stats'].get(k, 0) for k in SPEND) / max(1, sum(r['stats'].get(x, 0) for x in INCOME)) for r in rs)
        earned = statistics.median(sum(r['stats'].get(x, 0) for x in INCOME) / kill(r['history'][-1]) for r in rs)
        hs = [h for r in rs for h in r['history']]
        cap = sum(h['faith'] >= 0.95 * h['cap'] for h in hs) / len(hs); starv = sum(h['faith'] / h['pray'] < 2 for h in hs) / len(hs)
        mix = ' / '.join(f'{inc[k] / tot:.0%}' for k in INCOME[:4])
        lines.append(f'| {label} | {len(rs)} | ' + ' | '.join(at(m) for m in marks) + f' | {earned:,.0f} | {spent:.0%} | {cap:.0%} / {starv:.0%} | {mix} |')
    return '\n'.join(lines) + '\n'

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--name', default='gold-base'); ap.add_argument('--seeds', type=int, default=6)
    ap.add_argument('--until', type=int, default=100); ap.add_argument('--workers', type=int, default=6)
    ap.add_argument('--only', default=','.join(EXPERIMENTS))
    a = ap.parse_args(); groups = a.only.split(',')
    fb.EXPERIMENTS.update(EXPERIMENTS)
    runs = fb.run_all(groups, a.seeds, a.until, a.workers)
    folder = os.path.join(pt.REPO, 'docs', 'playtests', f'{datetime.date.today()}-{a.name}'); os.makedirs(folder, exist_ok=True)
    import json
    json.dump({f'{k[0]}|{k[1]}': [{'stats': r['stats'], 'history': r['history'], 'level': r['level']} for r in v] for k, v in runs.items()}, open(os.path.join(folder, 'runs.json'), 'w'))
    out = [f'# Gold balance: {a.name} ({datetime.date.today()})', '', f"{a.seeds} seeds per setting, to level {a.until}. Gold in kills' worth (one average kill = hpBase x rGold x 1.5). Plots: *_series.png, *_sources.png.", '']
    for g in groups: plot(g, runs, folder); out.append(table(g, runs))
    open(os.path.join(folder, 'summary.md'), 'w', encoding='utf-8').write('\n'.join(out)); print('\n'.join(out))

if __name__ == '__main__': main()
