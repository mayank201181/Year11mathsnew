/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Edexcel 4MA1 exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const banner = ym11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 classic Edexcel 4MA1 traps', {
    w: 710, size: 31, stroke: YM11.gold, boldFill: '#FFE45C',
  });

  const hk1 = ym11Card(d.fg, '**1. P + P = Parallel + Point** — scalar multiple AND shared point!', {
    w: 700, size: 25, icon: 'tick', stroke: YM11.sky, boldFill: '#38BDF8',
  });
  const hk2 = ym11Card(d.fg, '**2. ∪ = Cup holds ALL · ∩ = Cap traps OVERLAP**', {
    w: 700, size: 25, icon: 'tick', stroke: YM11.violet, boldFill: '#FFE45C',
  });
  const hk3 = ym11Card(d.fg, '**3. Mean = Midpoints · Cumul = Ceilings** (upper bounds!)', {
    w: 700, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  AB = a − b  ·  2/3 for ratio 2 : 3  ·  forgetting shared point\n✓  **AB = b − a**  ·  **2/5** (total m + n)  ·  **Parallel + shared point**'],
    ['t2', 'TRAP 2', '✗  Putting n(A) = 18 straight into "A only"  ·  writing {0} for ∅\n✓  Subtract overlap: **18 − x**  ·  Empty set is **∅** (**n(∅) = 0**)'],
    ['t3', 'TRAP 3', '✗  Keeping denom 10  ·  1 order only  ·  using n(ξ) in P(A | B)\n✓  Shrink to **N − 1**  ·  add **RB + BR**  ·  denominator is **n(B)**!'],
    ['t4', 'TRAP 4', '✗  Dividing Σ(f × x) by the number of table rows\n✓  Always divide **Σ(f × x)** by total frequency **Σf**!'],
    ['t5', 'TRAP 5', '✗  CF at midpoints  ·  forgetting N − CF(k)  ·  "more accurate"\n✓  **Upper bounds**  ·  **N − CF(k)** for > k  ·  **more consistent**!'],
    ['t6', 'TRAP 6', '✗  Plotting raw frequency on unequal-width histograms\n✓  Plot **FD = Frequency ÷ Class Width** so **Area = Frequency**!'],
  ].map(([id, tab, text]) => [id, ym11Card(d.fg, text, {
    w: 700, size: 24, tab, tabCol: '#C62828', stroke: YM11.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 430, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 430, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'ananya', cast: { ananya: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 430, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_tan', cast: { dr_tan: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 430, s: 1.04, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 765, 225);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 365);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 375));

  return t => { d.upd(t); };
});
