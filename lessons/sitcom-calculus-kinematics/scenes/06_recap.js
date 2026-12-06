/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Edexcel 4MA1 calculus traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const banner = ym11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 classic Edexcel 4MA1 calculus traps', {
    w: 710, size: 31, stroke: YM11.gold, boldFill: '#FFE45C',
  });

  const hk1 = ym11Card(d.fg, '**1. E–S–I Before dy/dx** — Expand, Split, Index form axⁿ first!', {
    w: 700, size: 25, icon: 'tick', stroke: YM11.sky, boldFill: '#38BDF8',
  });
  const hk2 = ym11Card(d.fg, '**2. Sad ∩ / Smiley ∪** — d²y/dx² < 0 (Max)  ·  d²y/dx² > 0 (Min)', {
    w: 700, size: 25, icon: 'tick', stroke: YM11.violet, boldFill: '#FFE45C',
  });
  const hk3 = ym11Card(d.fg, '**3. S → V → A: Differentiate Down** — v = ds/dt,  a = dv/dt', {
    w: 700, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Top/bottom separately  ·  4x⁻² → −8x⁻¹  ·  keeping y =\n✓  **Rewrite first**, switch to **dy/dx =**, constants → **0**, **d/dx(4x⁻²) = −8x⁻³**'],
    ['t2', 'TRAP 2', '✗  y − 3 = (2x − 6)(x − 4)   (algebra inside m!)\n✓  **Plug x₁ into dy/dx for constant m_T**; normal = **−1 / m_T**'],
    ['t3', 'TRAP 3', '✗  Skipping dy/dx = 0 statement  ·  plugging x into dy/dx for y\n✓  Write **At a stationary point, dy/dx = 0**; plug x into **y = f(x)**'],
    ['t4', 'TRAP 4', '✗  Saying d²y/dx² < 0 is a minimum  ·  omitting nature proof\n✓  **d²y/dx² < 0** means gradient falls (+ → 0 → −) = **local MAX**'],
    ['t5', 'TRAP 5', '✗  Skipping steps in “Show that V = …”  ·  stopping at x\n✓  **Show every algebra step**  ·  plug x into **V** if asked for max V'],
    ['t6', 'TRAP 6', '✗  s = 0 for rest  ·  SUVAT on variable a  ·  s(5) − s(0) for distance\n✓  **v = 0** for rest  ·  **calculus**  ·  split legs at turns  ·  **speed = |v| ≥ 0**'],
  ].map(([id, tab, text]) => [id, ym11Card(d.fg, text, {
    w: 700, size: 25, tab, tabCol: '#C62828', stroke: YM11.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 430, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 430, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_tan', cast: { dr_tan: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 430, s: 1.04, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'ananya', cast: { ananya: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 430, s: 1.04, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 765, 225);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 365);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 375));

  return t => { d.upd(t); };
});
