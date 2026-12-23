/* Scene 6: Save yourself some marks (2 memory hooks + 6 rapid confessional Edexcel exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const banner = ym11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n2 memory hooks + 6 classic Edexcel 4MA1 Higher traps', {
    w: 710, size: 31, stroke: YM11.gold, boldFill: '#FFE45C',
  });
  const hk1 = ym11Card(d.fg, '**Opposite Bounds for Minus & Divide**\nMax (a − b) or (a ÷ b): **UB first, LB second**', {
    w: 700, size: 28, icon: 'tick', stroke: YM11.rose, boldFill: '#FFE45C',
  });
  const hk2 = ym11Card(d.fg, '**F–R–P: Flip, Root, Power**\nFlip (−) → Root (1/n) first → Power (m) last', {
    w: 700, size: 28, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  4.65 ≤ x ≤ 4.75   or   UB = 4.749\n✓  **4.65 ≤ x < 4.75**  (strict < on UB; list bounds for the B mark!)'],
    ['t2', 'TRAP 2', '✗  Calculator button on “Prove algebraically”\n✓  **Write 10x, 1000x, and subtract**  (or 0 marks!)'],
    ['t3', 'TRAP 3', '✗  24 × 10⁵   or   0.4 × 10⁻³\n✓  **2.4 × 10⁶**  ·  **4 × 10⁻⁴**   (always 1 ≤ A < 10!)'],
    ['t4', 'TRAP 4', '✗  (16x⁸)^(1/2) = 16x⁴   ·   (2³)^(2x−1) = 2^(6x−1)   ·   8^(−2/3) = −4\n✓  **4x⁴**  ·  **2^(6x − 3)**  ·  **1/4**'],
    ['t5', 'TRAP 5', '✗  √50 + √18 = √68   ·   (2√5)² = 10\n✓  **√50 + √18 = 8√2**  ·  **(2√5)² = 4 × 5 = 20**'],
    ['t6', 'TRAP 6', '✗  Bare answer on “Show that”   ·   (6 + 2√5)/2 = 3 + 2√5\n✓  **Show conjugate step**  ·  divide BOTH top terms: **3 + √5**'],
  ].map(([id, tab, text]) => [id, ym11Card(d.fg, text, {
    w: 690, size: 27, tab, tabCol: '#C62828', stroke: YM11.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_tan', cast: { dr_tan: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'ananya', cast: { ananya: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_tan', cast: { dr_tan: { x: 245, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 255);
  d.pop(hk2, mid('hooks', 0.45), end('hooks') + 0.25, 765, 455);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
