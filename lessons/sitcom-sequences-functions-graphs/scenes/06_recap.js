/* Scene 6: Save yourself some marks (3 memory hooks + 6 confessional Edexcel 4MA1 exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const banner = ym11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 classic Edexcel 4MA1 Higher traps', {
    w: 710, size: 30, stroke: YM11.gold, boldFill: '#FFE45C',
  });

  const hk1 = ym11Card(d.fg, '**1. IHO & OVO** — Inside Horizontal Opposite · Outside Vertical Obeys', {
    w: 720, size: 23, icon: 'tick', stroke: YM11.gold, boldFill: '#FFE45C',
  });
  const hk2 = ym11Card(d.fg, '**2. Hug x First!** — in fg(x) = f(g(x)), apply g first, then f', {
    w: 720, size: 23, icon: 'tick', stroke: YM11.sky, boldFill: '#38BDF8',
  });
  const hk3 = ym11Card(d.fg, '**3. Flip It & Switch It** — perpendicular gradient: **m₂ = −1/m₁**', {
    w: 720, size: 23, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  uₙ = a + nd   ·   Sₙ = (n/2)(a + (n − 1)d)   ·   keeping n = −12.5\n✓  **a + (n − 1)d**  ·  **2a** in Sₙ  ·  reject negative/fractional **n**!'],
    ['t2', 'TRAP 2', '✗  fg(x) left-to-right   ·   f⁻¹(x) = 1/f(x)   ·   range x ≥ 4\n✓  **f(g(x))** inside-out  ·  swap x, y for **f⁻¹**  ·  range **f(x) ≥ 4**!'],
    ['t3', 'TRAP 3', '✗  2[(x − 3)² − 9] + 11 = 2(x − 3)² − 9 + 11   ·   2/5 → −2/5\n✓  Distribute **a**: **2(x − 3)² − 7**  ·  flip AND switch: **−5/2**!'],
    ['t4', 'TRAP 4', '✗  Ruler lines on cubics  ·  bridging k/x across x = 0  ·  (x, y) pairs\n✓  **Smooth curves**  ·  respect asymptotes  ·  **x-coordinates only**!'],
    ['t5', 'TRAP 5', '✗  f(x + 3) shifts right (+3)   ·   f(2x) multiplies x by 2\n✓  **f(x + 3)** shifts **left (−3)**  ·  **f(2x)** **divides x by 2** (s.f. 1/2)!'],
    ['t6', 'TRAP 6', '✗  −f(x) reflects in y-axis   ·   writing “shifted left by 3”\n✓  **−f(x)** reflects in **x-axis**  ·  **“translation by column vector (−3, 0)”** (stack the numbers)!'],
  ].map(([id, tab, text]) => [id, ym11Card(d.fg, text, {
    w: 710, size: 25, tab, tabCol: '#C62828', stroke: YM11.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_tan', cast: { dr_tan: { x: 245, y: 445, s: 1.04, mood: 'neutral' } } })
    .shot(at('t5') - 0.05, { conf: 'ananya', cast: { ananya: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 225);
  d.pop(hk2, mid('hooks', 0.36), end('hooks') + 0.25, 765, 365);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 775, 380));

  return t => { d.upd(t); };
});
