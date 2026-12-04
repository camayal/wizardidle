# Faith balance, conclusions (dev, 2026-12-03)

Runs: 8 seeds each to level 150, tools/faith_balance.py (plots *_series.png / *_sources.png in this folder and in 2026-12-03-faith-cap and -faith-cost). Healthy = faith between 2 prayers and 95% of the maximum.

- **Before (cap 100/HP, heal cost 0.5):** faith sat at the maximum 55-70% of the levels with every god: spending was too small to matter. Belief was pinned at about 100 (Devout) with any active god; the idle god kept it near 0 and fell 86 times in 150 levels vs 6-18 for the healers.
- **Inflation:** prayers growing with his HP (now) vs half vs none changes the absolute numbers but not the shape, because the maximum and the costs scale too. No inflation with a growing cap piles faith up without limit (52,000 prayers' worth), so keep inflation 1. Maximum fixed (no growth) starves a healer. New switches faith.feExp and faith.capExp (1 = now).
- **Prayer amount:** 0 to 4 prayers' worth per own prayer hardly moves anything (capped share 63% to 78%); more prayer just fills the maximum sooner. Kept at 1.
- **Boss/chapter milestones and the revive gain:** no visible effect (revive 0 vs 6 identical). Left as they are.
- **Maximum 10/HP and heal cost doubled (healCostFactor 1.0):** heavy healer 65% healthy, 1% starved, 7 falls; light healer 50% healthy; x4 cost starves the heavy healer 9% of levels (a good ceiling), x8 26%. Applied: faith.maxPerHp 10, belief.healCostFactor 1.
- **Not solved:** belief reaches +100 and stays for any god that heals: the Devout level has no cost. Belief moments need a look (thinker): lower weights, drifts, or a rarely-reached Devout.
- Not simulated: the god's hits (the bot only heals, tithes and revives), nudges, hand/atheist play, winning back.
