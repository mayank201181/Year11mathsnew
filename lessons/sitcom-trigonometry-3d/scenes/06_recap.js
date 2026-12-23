/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Edexcel 4MA1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const banner = ym11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 classic Edexcel 4MA1 trig traps', {
    w: 710, size: 31, stroke: YM11.gold, boldFill: '#FFE45C',
  });
  const hk1 = ym11Card(d.fg, '**Root Ladder:**  sin = **√0/2, √1/2, √2/2, √3/2, √4/2**  (cos backwards)', {
    w: 710, size: 25, icon: 'tick', stroke: YM11.violet, boldFill: '#FFE45C',
  });
  const hk2 = ym11Card(d.fg, '**N–C–3 Bearings:**  North · Clockwise · 3 Digits (needle on **FROM**)', {
    w: 710, size: 25, icon: 'tick', stroke: YM11.sky, boldFill: '#38BDF8',
  });
  const hk3 = ym11Card(d.fg, '**CAST:**  All · Sine (**180°−θ**) · Tan (**180°+θ**) · Cos (**360°−θ**)', {
    w: 710, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calculator in RAD/GRAD mode · rounding mid-working\n✓  **Check sin 30° = 0.5** first · keep exact surds in memory!'],
    ['t2', 'TRAP 2', '✗  Depression from vertical wall · pyramid FACE using OC\n✓  **Measure from horizontal** · extension: a FACE uses **midpoint M (OM)**!'],
    ['t3', 'TRAP 3', '✗  Leaving acute **55.5°** when stem states “angle R is obtuse”\n✓  Subtract from **180°**:  **180° − 55.5° = 124.5°**!'],
    ['t4', 'TRAP 4', '✗  Doing 49 + 64 − 112 first · sign slip · leaving a² = 169\n✓  **BIDMAS on −2bc cos A** · negative cos adds · **√169 = 13**!'],
    ['t5', 'TRAP 5', '✗  Non-included angle in ½ab sin C · writing 65° for a bearing\n✓  **SAS included angle only** · pad 3 digits: **065°** (North at FROM)!'],
    ['t6', 'TRAP 6', '✗  One root for sin x = 0.643 (40°) · using 180° − x on tan x\n✓  **BOTH roots (40° & 140°)** · tan period 180° → **x + 180°**!'],
  ].map(([id, tab, text]) => [id, ym11Card(d.fg, text, {
    w: 700, size: 26, tab, tabCol: '#C62828', stroke: YM11.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_tan', cast: { dr_tan: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'ananya', cast: { ananya: { x: 245, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 765, 210);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 365);
  d.pop(hk3, mid('hooks', 0.66), end('hooks') + 0.25, 765, 520);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
