/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Edexcel 4MA1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const banner = ym11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 classic Edexcel 4MA1 geometry traps', {
    w: 710, size: 30, stroke: YM11.gold, boldFill: '#FFE45C',
  });
  const hk1 = ym11Card(d.fg, '**1. Crust + Two Cuts:**  Sector perimeter = **Arc + 2r**', {
    w: 710, size: 25, icon: 'tick', stroke: YM11.sky, boldFill: '#FFE45C',
  });
  const hk2 = ym11Card(d.fg, '**2. Cross the k-Bridge:**  **1D → k**,  **2D → k²**,  **3D → k³**', {
    w: 710, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B',
  });
  const hk3 = ym11Card(d.fg, '**3. Out × Whole = Out × Whole:**  Start at external **P**!', {
    w: 710, size: 25, icon: 'tick', stroke: YM11.rose, boldFill: '#FFE45C',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Sector perimeter = arc only  ·  using π ≈ 3.14 early\n✓  **Add + 2r** (both straight radii)  ·  keep **π** exact until the end!'],
    ['t2', 'TRAP 2', '✗  Solid hemisphere SA = 2πr²  ·  using vertical h in πrl\n✓  **Solid hemisphere = 3πr²** (+ base!)  ·  slant **l = √(r² + h²)**'],
    ['t3', 'TRAP 3', '✗  Plugging (H − h) directly into one cone formula\n✓  **Complete ghost cone:** solve **r/R = h/H**, subtract **V_large − V_small**'],
    ['t4', 'TRAP 4', '✗  Multiplying volume directly by k or k²\n✓  **Cross linear k first** (√ from area, ∛ from volume), then **× k³**'],
    ['t5', 'TRAP 5', '✗  “Bowtie rule” / “Z-angle”  ·  arrowhead OABC as cyclic\n✓  **Exact wording**, state **radii are equal**, check all **4** on circle!'],
    ['t6', 'TRAP 6', '✗  Using PA × AB on secants  ·  stopping at PB = 9\n✓  **PA × PB** (Out × Whole!)  ·  subtract for chord **AB = 9 − 4 = 5 cm**'],
  ].map(([id, tab, text]) => [id, ym11Card(d.fg, text, {
    w: 700, size: 26, tab, tabCol: '#C62828', stroke: YM11.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_tan', cast: { dr_tan: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'ananya', cast: { ananya: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 225);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 365);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
