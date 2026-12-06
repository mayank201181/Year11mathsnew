/* Scene 0: Cold open (no card). Room M9 panic when Ananya shifts y = f(x + 3) right to (5, 5)
   and writes f^-1(x) = 1/f(x) -> Gradient & Surd confessionals -> Bound polices domain & n ->
   Dr Tan frames episode roadmap -> Q.E.D. Panic Episode 4 title card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('title', ym11Title(d.bg, 'Episode 4: The Wrong-Way Shift'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const loc = ep4Pill(d.fg, 'Room M9 · Edexcel 4MA1 Higher · Singapore', { size: 25, stroke: YM11.sky });

  const crime = ym11Card(d.fg, '**y = f(x + 3):**   (2, 5)  →  **(5, 5)** ?!\n**f⁻¹(x)  =  1 / f(x)** ?!', {
    w: 580, size: 32, color: '#FCA5A5', stroke: '#EF4444', boldFill: '#FCA5A5',
    tab: 'CRIME SCENE', tabCol: '#DC2626',
  });
  const stampBad = ym11Stamp(d.fg, 'ILLEGAL!', '#EF4444');

  const gradCard = ym11Card(d.fg, '**Inside the bracket = OPPOSITE!**\ny = f(x + 3) slides (2, 5) **left 3** → **(−1, 5)**\n**f⁻¹(x)** = inverse mirror, NEVER **1 / f(x)**!', {
    w: 635, size: 28, stroke: YM11.sky, boldFill: '#56D69B', tab: 'CORRECTION', tabCol: '#0284C7',
  });

  const surdCard = ym11Card(d.fg, '**Gauss Pairing:**  1 + 2 + … + 100 = **5,050**\n**Sₙ = (n/2)(2a + (n − 1)d)**  — NEVER drop the **2**!', {
    w: 635, size: 28, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'SERIES ALERT', tabCol: '#6D28D9',
  });

  const boundCard = ym11Card(d.fg, '**Excluded domain:**  x ≠ 4  (no zero denominators!)\n**Term count:**  reject **n = −12.5**  (n must be positive integer!)', {
    w: 645, size: 27, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'DOMAIN POLICE', tabCol: '#BE123C',
  });

  const roadmap = ym11Card(d.fg, '**ALGEBRA FUSES WITH GEOMETRY**\nArithmetic Series · Functions · Quadratics · Curves · Transformations', {
    w: 660, size: 28, stroke: '#56D69B', boldFill: '#56D69B',
  });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('ananya1') - 0.05, { set: 'room', cast: { ananya: { x: 215, y: 480, s: 0.95, mood: 'shock' }, grad: { x: 1005, y: 465, s: 0.88, mood: 'annoyed' } } })
    .shot(at('grad1') - 0.05, { conf: 'grad', cast: { grad: { x: 255, y: 425, s: 1.08, mood: 'shock' } } })
    .shot(at('surd1') - 0.05, { conf: 'surd', cast: { surd: { x: 255, y: 425, s: 1.08, mood: 'annoyed' } } })
    .shot(at('bound1') - 0.05, { set: 'room', cast: { bound: { x: 220, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { dr_tan: { x: 215, y: 480, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ananya: { x: 200, y: 625, s: 0.45, mood: 'happy' },
      dr_tan: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      surd: { x: 600, y: 625, s: 0.43, mood: 'smug' },
      grad: { x: 800, y: 625, s: 0.43, mood: 'deadpan' },
      bound: { x: 1000, y: 625, s: 0.43, mood: 'happy' },
    } });

  d.lower('ananya', at('ananya1') + 0.1, 2.8);
  d.lower('grad', at('grad1') + 0.1, 2.8);
  d.lower('surd', at('surd1') + 0.1, 2.8);
  d.lower('bound', at('bound1') + 0.1, 2.8);
  d.lower('dr_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('grad1') + 0.06, 10);
  d.shake(at('bound1') + 0.06, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(crime, at('ananya1') + 0.08, end('ananya1') + 0.2, 600, 290);
  d.pop(gradCard, at('grad1') + 0.08, end('grad1') + 0.2, 785, 345);
  d.pop(surdCard, at('surd1') + 0.08, end('surd1') + 0.2, 785, 345);
  d.pop(boundCard, at('bound1') + 0.08, end('bound1') + 0.2, 765, 345);
  d.pop(roadmap, at('tan1') + 0.08, end('tan1') + 0.2, 765, 330);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const showSt = t >= mid('ananya1', 0.55) && t < end('ananya1') + 0.2;
    if (showSt) {
      tr(stampBad, 600, 445);
      stampBad.set(P(t, mid('ananya1', 0.55), 0.35, linear));
    } else op(stampBad, 0);
  };
});
