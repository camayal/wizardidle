"""Faith and belief balance: many simulated runs of several gods and several faith economies, with matplotlib plots of the series.

    python tools/faith_balance.py --name faith-balance --seeds 8 --until 150 [--only gods,inflation,...]

Experiments (each a group of settings, label -> simulation query, see src/dev/sim.js and src/dev/bots.js):
  gods       who plays the god: idle, light/active/heavy healer, with and without revive and tithe
  inflation  faith.feExp / faith.capExp: prayers and the faith maximum growing with his HP (1), half (0.5) or never (0)
  prayer     milestone.prayerFe: faith of one own prayer (in prayers' worth)
  milestone  boss / chapter faith
  revive     faith.reviveFe
Plots go to docs/playtests/<date>-<name>/*.png, a summary table to summary.md.
"""
import argparse, concurrent.futures, datetime, os, statistics, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import playtest as pt
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

ACTIVE = 'god=active'
def S(**kw): return 'set=' + ','.join(f'{k.replace("__", ".")}:{v}' for k, v in kw.items())

# The belief-fix sims (docs/playtests/2026-12-03-belief-fixes): who plays the god, and which fix switches are on (config.belief.fix*, src/fixes.js)
BELIEF_GODS = {
    'active 30%': 'god=active',
    'heavy 60%': 'god=active&heal=0.6',
    'idle': 'god=idle',
    'hand 30% (atheist -80)': 'god=active&belief=-80&tithe=0',
    'full god': 'god=active&hit=0.6&nudge=1&sign=1',
}
WINBACK = 'god=active&belief=-80&tithe=0&sign=1&dream=1'      # the winback god: invisible hand + signs + dream touches + pilgrims, starting Atheist
FIXES = {
    'none': {},
    'A held': {'belief__fixHeld': 1},
    'B pride': {'belief__fixPride': 1},
    'C unseen': {'belief__fixUnseen': 1},
    'D saturation': {'belief__fixSaturation': 1},
    'all four': {'belief__fixHeld': 1, 'belief__fixPride': 1, 'belief__fixUnseen': 1, 'belief__fixSaturation': 1},
}

# Two stronger sets of placeholders for fixes A, B and D (the first set, in config.belief, barely moved belief), and a diagnostic for the hand god
STRONG = {
    'medium': {'belief__weights__heldMissed': -12, 'belief__weights__heldLate': -6, 'belief__weights__prideCloseCall': -2, 'belief__weights__prideBoss': -4, 'belief__saturationStep': 0.1},
    'strong': {'belief__weights__heldMissed': -25, 'belief__weights__heldLate': -12, 'belief__weights__prideCloseCall': -5, 'belief__weights__prideBoss': -10, 'belief__saturationStep': 0.25},
}
def strong_fix(level, fx):
    on = {'belief__fixHeld': 1} if fx == 'A held' else {'belief__fixPride': 1} if fx == 'B pride' else {'belief__fixSaturation': 1} if fx == 'D saturation' else {k: 1 for k in ('belief__fixHeld', 'belief__fixPride', 'belief__fixUnseen', 'belief__fixSaturation')}
    return {**STRONG[level], **on}

EXPERIMENTS = {
    'gods': {
        'idle': 'god=idle',
        'light heal 15%': 'god=active&heal=0.15',
        'active heal 30%': 'god=active',
        'heavy heal 60%': 'god=active&heal=0.6',
        'active no tithe': 'god=active&tithe=0',
        'active no revive': 'god=active&revive=0',
        'heal only 30%': 'god=active&revive=0&tithe=0',
    },
    'inflation': {
        'inflation 1 / cap 1 (now)': ACTIVE,
        'prayer 0.5 / cap 1': ACTIVE + '&' + S(faith__feExp=0.5),
        'no inflation, cap 1': ACTIVE + '&' + S(faith__feExp=0),
        'no inflation, cap 0.5': ACTIVE + '&' + S(faith__feExp=0, faith__capExp=0.5),
        'inflation 1 / cap 0.5': ACTIVE + '&' + S(faith__capExp=0.5),
        'inflation 1 / cap 0': ACTIVE + '&' + S(faith__capExp=0),
    },
    'prayer': {f'prayer {v}': ACTIVE + '&' + S(milestone__prayerFe=v) for v in (0, 0.5, 1, 2, 4)},
    'milestone': {
        'boss 1 / chapter 2': ACTIVE + '&' + S(milestone__boss=1, milestone__chapter=2),
        'boss 3 / chapter 5 (now)': ACTIVE,
        'boss 6 / chapter 10': ACTIVE + '&' + S(milestone__boss=6, milestone__chapter=10),
    },
    'cap': {f'cap {v}/HP, active': ACTIVE + '&' + S(faith__maxPerHp=v) for v in (100, 40, 20, 10, 5)},
    'capheavy': {f'cap {v}/HP, heavy': 'god=active&heal=0.6&' + S(faith__maxPerHp=v) for v in (100, 40, 20, 10, 5)},
    'cost': {f'heal cost x{v}, cap 10, heavy': 'god=active&heal=0.6&' + S(faith__maxPerHp=10, belief__healCostFactor=v * 0.5) for v in (1, 2, 4, 8)},
    'costidle': {f'heal cost x{v}, cap 10, light': 'god=active&heal=0.3&' + S(faith__maxPerHp=10, belief__healCostFactor=v * 0.5) for v in (1, 2, 4, 8)},
    'hits': {
        'no hits (heal+tithe)': ACTIVE,
        'hits above 90% faith': ACTIVE + '&hit=0.9',
        'hits above 60% faith': ACTIVE + '&hit=0.6',
        'hits above 30% faith': ACTIVE + '&hit=0.3',
        'hits always (>5%), every 10': ACTIVE + '&hit=0.05',
        'hits always (>5%), every 3': ACTIVE + '&hit=0.05&hitEvery=3',
    },
    'nudges': {
        'no nudges': ACTIVE,
        'nudges (every 15 steps)': ACTIVE + '&nudge=1',
        'nudges + hits 60%': ACTIVE + '&nudge=1&hit=0.6',
        'heavy heal + nudges': 'god=active&heal=0.6&nudge=1',
    },
    'hand': {
        'believer, idle': 'god=idle',
        'atheist, idle': 'god=idle&belief=-80',
        'atheist, hand heal 30%': 'god=active&belief=-80&tithe=0',
        'atheist, hand heal 60%': 'god=active&heal=0.6&belief=-80&tithe=0',
        'atheist, hand + hits 60%': 'god=active&belief=-80&hit=0.6',
    },
    'winback': {
        'atheist, idle': 'god=idle&belief=-80',
        'atheist, revive only': 'god=active&heal=0&tithe=0&belief=-80',
        'atheist, hand (no signs)': 'god=active&belief=-80',
        'atheist, hand + signs': 'god=active&belief=-80&sign=1',
        'atheist, signs only': 'god=idle&belief=-80&sign=1',
        'doubter, signs + heal': 'god=active&belief=-20&sign=1',
    },
    'fullgod': {
        'heal+tithe+revive': ACTIVE,
        'full: + hits 60% + nudges + signs': ACTIVE + '&hit=0.6&nudge=1&sign=1',
        'full, heavy heal': 'god=active&heal=0.6&hit=0.6&nudge=1&sign=1',
        'full, hits always': ACTIVE + '&hit=0.05&nudge=1&sign=1',
    },
    'devoutcost': {f'devout touches x{v}, full god': 'god=active&hit=0.6&nudge=1&sign=1&' + S(belief__devoutTouchCost=v) for v in (1, 1.5, 2, 3)},
    'devoutheavy': {f'devout touches x{v}, heavy heal only': 'god=active&heal=0.6&' + S(belief__devoutTouchCost=v) for v in (1, 1.5, 2, 3)},
    'healcost': {f'heal cost x{v}, {n}': f'god=active&heal={h}&' + S(belief__healCostFactor=v) for n, h in (('light 30%', 0.3), ('heavy 60%', 0.6)) for v in (1, 1.5, 2, 3)},
    'healdevout': {f'heal x{a}, devout x{b}, {n}': q + '&' + S(belief__healCostFactor=a, belief__devoutTouchCost=b) for n, q in (('heavy', 'god=active&heal=0.6'), ('full', 'god=active&hit=0.6&nudge=1&sign=1')) for a, b in ((1.5, 1.5), (2, 2))},
    'beliefbase': dict(BELIEF_GODS),
    'beliefix': {f'{n} / {fx}': q + ('&' + S(**FIXES[fx]) if FIXES[fx] else '') for n, q in BELIEF_GODS.items() for fx in FIXES},
    'beliefstrong': {f'{n} / {fx} ({lv})': q + '&' + S(**strong_fix(lv, fx)) for lv in STRONG for n, q in BELIEF_GODS.items() for fx in ('A held', 'B pride', 'D saturation', 'all four')},
    'beliefhand': {
        'hand / C unseen': BELIEF_GODS['hand 30% (atheist -80)'] + '&' + S(belief__fixUnseen=1),
        'hand / C + no easy way back': BELIEF_GODS['hand 30% (atheist -80)'] + '&' + S(belief__fixUnseen=1, belief__weights__passedShrine=0, belief__weights__reviveAtheist=0, belief__weights__dreamAtheist=0),
        'hand / all four (medium) + no easy way back': BELIEF_GODS['hand 30% (atheist -80)'] + '&' + S(**strong_fix('medium', 'all four'), belief__weights__passedShrine=0, belief__weights__reviveAtheist=0, belief__weights__dreamAtheist=0),
        'hand / all four (strong) + no easy way back': BELIEF_GODS['hand 30% (atheist -80)'] + '&' + S(**strong_fix('strong', 'all four'), belief__weights__passedShrine=0, belief__weights__reviveAtheist=0, belief__weights__dreamAtheist=0),
    },
    # 2026-12-03 belief setup: the game's own defaults (fixes A, B no floor, C on; D off; Atheist's ways back need the god's act), no overrides
    'beliefsetup': {**BELIEF_GODS, 'winback (atheist -80)': WINBACK},
    # the pace of the fall into Atheist: an idle wizard with the silence weight (belief per minute of silence) and the pride weights varied
    'beliefpace': {f'idle / silence {s} / pride {p}': 'god=idle&' + S(belief__weights__silence=s, belief__weights__prideCloseCall=p[0], belief__weights__prideBoss=p[1]) for s in (-0.25, -0.5, -0.7, -0.85, -1, -2) for p in ((-2, -4), (-5, -10))},
    'beliefwindow': {f'winback / window {w // 60000} min': WINBACK + '&' + S(belief__actWindowMs=w) for w in (60000, 300000, 900000, 3600000)},
    'revive': {f'revive {v}': ACTIVE + '&' + S(faith__reviveFe=v) for v in (0, 1, 3, 6)},
}
LEVEL_STEP = 5

def series(rs, key, fn=None):
    """median, min, max of key over seeds at levels 1..until"""
    out = {}
    for r in rs:
        for h in r.get('history', []):
            v = fn(h) if fn else h[key]
            out.setdefault(h['lvl'], []).append(v)
    lv = sorted(l for l, v in out.items() if len(v) >= max(2, len(rs) // 2))
    return lv, [statistics.median(out[l]) for l in lv], [min(out[l]) for l in lv], [max(out[l]) for l in lv]

def run_all(groups, seeds, until, workers):
    server = pt.serve(); port = server.server_address[1]
    browser = next(b for b in pt.BROWSERS if os.path.exists(b))
    res = {}
    with concurrent.futures.ThreadPoolExecutor(workers) as ex:
        fs = {}
        for g in groups:
            for label, q in EXPERIMENTS[g].items():
                for sd in range(1, seeds + 1):
                    fs[ex.submit(pt.run_one, browser, port, f'seed={sd}&until={until}&{q}', 900)] = (g, label, sd)
        for f in concurrent.futures.as_completed(fs):
            g, label, sd = fs[f]; r = f.result(); res.setdefault((g, label), []).append(r)
            print(g, label, sd, r.get('error') or r['level'], flush=True)
    server.shutdown()
    return {k: [r for r in v if not r.get('error')] for k, v in res.items()}

def plot_group(g, runs, folder):
    labels = list(EXPERIMENTS[g])
    fig, ax = plt.subplots(2, 3, figsize=(18, 9)); ax = ax.ravel()
    cm = plt.get_cmap('tab10')
    panels = [('Faith in prayers\' worth (faith / one prayer)', lambda h: h['faith'] / h['pray'], 'log'),
              ('Faith as a share of the maximum', lambda h: h['faith'] / max(1, h['cap']), 'linear'),
              ('Belief (-100..100)', lambda h: h['belief'], 'linear'),
              ('Falls so far', lambda h: h['falls'], 'linear'),
              ('Faith (absolute)', lambda h: h['faith'], 'log'),
              ('Play time (hours)', lambda h: h['playTimeMs'] / 3.6e6, 'linear')]
    for i, (title, fn, scale) in enumerate(panels):
        for j, label in enumerate(labels):
            rs = runs.get((g, label), [])
            if not rs: continue
            lv, med, lo, hi = series(rs, None, fn)
            ax[i].plot(lv, med, color=cm(j), label=label, lw=1.6)
            ax[i].fill_between(lv, lo, hi, color=cm(j), alpha=0.10)
        ax[i].set_title(title); ax[i].set_xlabel('level')
        if scale == 'log': ax[i].set_yscale('symlog', linthresh=1)
        if i == 1:
            ax[i].axhspan(0.1, 0.9, color='green', alpha=0.05); ax[i].set_ylim(0, 1.02)
        ax[i].grid(alpha=0.3)
    ax[0].legend(fontsize=8)
    fig.suptitle(f'Faith balance: {g} (median of seeds, band = min-max)')
    fig.tight_layout(); fig.savefig(os.path.join(folder, f'{g}_series.png'), dpi=110); plt.close(fig)
    # belief level time share and faith sources
    fig, ax = plt.subplots(1, 3, figsize=(18, 5))
    order = ['devout', 'believer', 'doubter', 'atheist']; colors = ['#d4a017', '#4a90d9', '#8a8a8a', '#333333']
    bottoms = [0] * len(labels)
    for k, lvl in enumerate(order):
        vals = []
        for label in labels:
            rs = runs.get((g, label), []); tot = n = 0
            for r in rs:
                for h in r['history']: tot += (h['bl'] == lvl); n += 1
            vals.append(tot / n if n else 0)
        ax[0].barh(labels, vals, left=bottoms, color=colors[k], label=lvl); bottoms = [b + v for b, v in zip(bottoms, vals)]
    ax[0].set_title('Share of levels at each belief level'); ax[0].legend(fontsize=8)
    srcs = sorted({k.split('.', 2)[2] for rs in runs.values() for r in rs for k in r['stats'] if k.startswith('faith.gain.')})
    left = [0] * len(labels)
    for k, s in enumerate(srcs):
        vals = [statistics.median([r['stats'].get(f'faith.gain.{s}', 0) / max(1, r['history'][-1]['pray']) for r in runs.get((g, l), [])] or [0]) for l in labels]
        ax[1].barh(labels, vals, left=left, color=cm(k % 10), label=s); left = [a + b for a, b in zip(left, vals)]
    ax[1].set_title('Faith gained by source (end-level prayers\' worth, median)'); ax[1].legend(fontsize=7)
    left = [0] * len(labels)
    spent = sorted({k.split('.', 2)[2] for rs in runs.values() for r in rs for k in r['stats'] if k.startswith('faith.spent.')})
    for k, s in enumerate(spent):
        vals = [statistics.median([r['stats'].get(f'faith.spent.{s}', 0) / max(1, r['history'][-1]['pray']) for r in runs.get((g, l), [])] or [0]) for l in labels]
        ax[2].barh(labels, vals, left=left, color=cm(k % 10), label=s); left = [a + b for a, b in zip(left, vals)]
    ax[2].set_title('Faith spent by use (prayers\' worth, median)'); ax[2].legend(fontsize=7)
    fig.tight_layout(); fig.savefig(os.path.join(folder, f'{g}_sources.png'), dpi=110); plt.close(fig)

def med(rs, k): return statistics.median(r['stats'].get(k, 0) for r in rs)

def table(g, runs):
    lines = [f'## {g}', '', '| setting | runs | starved levels | capped levels | healthy levels | median belief | end belief | falls | heals | hits | nudges+signs+hand | end faith (prayers) |', '|' + '---|' * 12]
    for label in EXPERIMENTS[g]:
        rs = runs.get((g, label), [])
        if not rs: lines.append(f'| {label} | 0 |' + ' |' * 10); continue
        hs = [h for r in rs for h in r['history']]
        starved = sum(h['faith'] / h['pray'] < 2 for h in hs) / len(hs)
        capped = sum(h['faith'] >= 0.95 * h['cap'] for h in hs) / len(hs)
        other = sum(med(rs, k) for k in ('nudge.sent', 'sign.sent', 'hand.handGraze', 'hand.handWeaken'))
        lines.append(f'| {label} | {len(rs)} | {starved:.0%} | {capped:.0%} | {1 - starved - capped:.0%} | {statistics.median(h["belief"] for h in hs):.0f} | '
                     f'{statistics.median(r["history"][-1]["belief"] for r in rs):.0f} | {med(rs, "death.falls"):.0f} | {med(rs, "god.heals"):.0f} | {med(rs, "god.hits"):.0f} | {other:.0f} | '
                     f'{statistics.median(r["history"][-1]["faith"] / r["history"][-1]["pray"] for r in rs):.0f} |')
    return '\n'.join(lines) + '\n'

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--name', default='faith-balance'); ap.add_argument('--seeds', type=int, default=8)
    ap.add_argument('--until', type=int, default=150); ap.add_argument('--workers', type=int, default=4)
    ap.add_argument('--only', default=','.join(EXPERIMENTS))
    a = ap.parse_args()
    groups = a.only.split(',')
    runs = run_all(groups, a.seeds, a.until, a.workers)
    folder = os.path.join(pt.REPO, 'docs', 'playtests', f'{datetime.date.today()}-{a.name}')
    os.makedirs(folder, exist_ok=True)
    out = [f'# Faith balance: {a.name} ({datetime.date.today()})', '', f'{a.seeds} seeds per setting, to level {a.until}. Starved = faith under 2 prayers; capped = at 95% of the maximum or more; healthy = in between. Plots: *_series.png, *_sources.png.', '']
    for g in groups:
        plot_group(g, runs, folder); out.append(table(g, runs))
    open(os.path.join(folder, 'summary.md'), 'w', encoding='utf-8').write('\n'.join(out))
    print('\n'.join(out))

if __name__ == '__main__':
    main()
