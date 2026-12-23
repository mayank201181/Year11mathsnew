/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Edexcel 4MA1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const banner = ym11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 classic Edexcel 4MA1 Higher traps', {
    w: 710, size: 31, stroke: YM11.gold, boldFill: '#FFE45C',
  });
  const hk1 = ym11Card(d.fg, '**DSA / SSS:** Different Signs **Add**, Same Signs **Subtract**', {
    w: 700, size: 24, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B',
  });
  const hk2 = ym11Card(d.fg, '**Less = Linked** (1 sandwich)  ·  **Greater = Gapped** (2 tails)', {
    w: 700, size: 24, icon: 'tick', stroke: YM11.sky, boldFill: '#FFE45C',
  });
  const hk3 = ym11Card(d.fg, '**Extra ink (≤, ≥)** = Solid  ·  **Strict (<, >)** = Dashed', {
    w: 700, size: 24, icon: 'tick', stroke: YM11.rose, boldFill: '#FFE45C',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  x² = 7x ⇒ x = 7   or   bare calculator roots\n✓  **x(x − 7) = 0 ⇒ 0 or 7**  ·  always show **M1 formula sub**!'],
    ['t2', 'TRAP 2', '✗  −5² = −25   ·   (2x − 3)² = 4x² + 9\n✓  **(−5)² = +25**  ·  **(2x − 3)² = 4x² − 12x + 9**'],
    ['t3', 'TRAP 3', '✗  Leave RHS = 1 unmultiplied   ·   −3(x − 4) = −3x − 12\n✓  **Multiply EVERY term by LCM**, **−3x + 12**, reject **÷ 0**!'],
    ['t4', 'TRAP 4', '✗  Plug back into circle   ·   unsorted pile of x and y\n✓  **Sub into LINEAR equation** & pair **(x₁, y₁)**, **(x₂, y₂)**!'],
    ['t5', 'TRAP 5', '✗  −3 > x > 5   ·   x < −3 and x > 5   ·   forget sign flip\n✓  **x < −3 or x > 5**  ·  **× (−1) FLIPS < and >**!'],
    ['t6', 'TRAP 6', '✗  x² > 9 ⇒ x > ±3   ·   solid line for y < 2x + 1\n✓  **Sketch parabola: x < −3 or x > 3**  ·  **dashed** for **<, >** (good style, not insisted on in 4MA1)!'],
  ].map(([id, tab, text]) => [id, ym11Card(d.fg, text, {
    w: 700, size: 26, tab, tabCol: '#C62828', stroke: YM11.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'ananya', cast: { ananya: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_tan', cast: { dr_tan: { x: 245, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 770, 210);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 770, 355);
  d.pop(hk3, mid('hooks', 0.66), end('hooks') + 0.25, 770, 500);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 785, 380));

  return t => { d.upd(t); };
});
