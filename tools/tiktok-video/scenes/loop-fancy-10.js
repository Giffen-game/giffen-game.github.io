// Prompt 121 (next in the Daily 16 Jul 2027). Real tiers: Efficiency wages 1 (10), Reduce shirking 5 (100).
// Reducing shirking is the shirking model of efficiency wages (Shapiro and Stiglitz, 1984): same theory, 90 points apart.
BEATS({ seed: 6, hook: ['THE FANCY ANSWER', 'SCORES 10'], topic: 'Labour market', q: 'Name a reason a firm might pay above the market wage.',
  rows: [{ at: .4, ans: 'Efficiency wages', tier: 1 }, { at: 1.5, ans: 'Reduce shirking', tier: 5, roll: true }],
  cta: { at: 3.7, text: 'SAME THEORY. 90 POINTS APART.' }, end: 6.5 });
