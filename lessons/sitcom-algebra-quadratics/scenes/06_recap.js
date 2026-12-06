/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Edexcel exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const banner = ym11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 classic Edexcel 4MA1 Higher traps', {
    w: 710, size: 30, stroke: YM11.gold, boldFill: '#FFE45C',
  });
  const hk1 = ym11Card(d.fg, '**Inside LIES, Outside TELLS THE TRUTH**  →  vertex **(−p, q)**', {
    w: 710, size: 25, icon: 'tick', stroke: YM11.sky, boldFill: '#7DD3FC',
  });
  const hk2 = ym11Card(d.fg, '**Married by +, Divorced by ×**  →  factorise before cancelling!', {
    w: 710, size: 25, icon: 'tick', stroke: YM11.violet, boldFill: '#DDD6FE',
  });
  const hk3 = ym11Card(d.fg, '**CFFD:** **Clear, Collect, Factorise, Divide**  (subject twice)', {
    w: 710, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  (3x − 4)² = 9x² − 16   ·   dropping subtraction brackets\n✓  **(3x − 4)² = 9x² − 24x + 16**  ·  bracket subtracted squares!'],
    ['t2', 'TRAP 2', '✗  Stopping at (6x − 4)(x + 2)   ·   trying to factor A² + B²\n✓  Common factor FIRST: **2(3x − 2)(x + 2)**  ·  **A² + B²** won’t factor!'],
    ['t3', 'TRAP 3', '✗  2x² + 12x + 7 = 2(x + 3)² − 2   ·   vertex (−4, −5)\n✓  Multiply **a** through: **2(x + 3)² − 11**  ·  vertex **(4, −5)**!'],
    ['t4', 'TRAP 4', '✗  Cancel across +/−   ·   5 − (x + 3) = 5 − x + 3\n✓  Factor for **LCD**, bracket top (**2 − x**), check **final cancel**!'],
    ['t5', 'TRAP 5', '✗  x = (2xy + y + 5) ÷ 3  (target letter on BOTH sides!)\n✓  Collect all **x**-terms together & **factorise out x**!'],
    ['t6', 'TRAP 6', '✗  Testing 1, 3, 5   ·   same letter 2n & 2n   ·   unfactored 8n + 8\n✓  **2n−1, 2n+1** · **2m, 2n** · factor **8(n + 1)** + conclusion!'],
  ].map(([id, tab, text]) => [id, ym11Card(d.fg, text, {
    w: 700, size: 25, tab, tabCol: '#C62828', stroke: YM11.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'ananya', cast: { ananya: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_tan', cast: { dr_tan: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 210);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 355);
  d.pop(hk3, mid('hooks', 0.65), end('hooks') + 0.25, 765, 500);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
