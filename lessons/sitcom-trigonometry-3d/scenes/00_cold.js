/* Scene 0: Cold open (no card). Ananya's calculator is on trial for returning acute 55.5 deg
   when angle PRQ is obtuse -> Bound objects -> Surd fumes over sin 60 = 0.87 ->
   Gradient previews twin solutions on a 0-360 wave -> Dr Tan states the two golden habits ->
   Q.E.D. Panic Episode 7 title card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('title', ym11Title(d.bg, 'Episode 7: The Obtuse 55.5° Incident'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const loc = ep7Pill(d.fg, 'Room M9 · Edexcel 4MA1 Higher · Singapore', { size: 24, stroke: YM11.sky });
  const badCalc = ep7Eq(d.fg, 'sin⁻¹(0.8243…)  =  55.5°', {
    w: 560, size: 42, color: '#FCA5A5', stroke: '#EF4444',
    sub: 'Calculator only ever gives the acute angle!', tab: 'EXHIBIT A', tabCol: '#DC2626',
  });
  const boundCard = ym11Card(d.fg, '**Paper states: angle PRQ is OBTUSE (> 90°)**\n✗ Wrote **55.5°** (acute!)  ·  ✓ Need **180° − 55.5° = 124.5°**', {
    w: 640, size: 28, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'OBJECTION', tabCol: '#BE123C',
  });
  const stampAcute = ym11Stamp(d.fg, 'ACUTE TRAP!', '#FF6B6B');
  const surdCard = ym11Card(d.fg, '**sin 60° = √3 / 2**  (exact surd!)\n✗ Never crush exact values into **0.87**!', {
    w: 620, size: 30, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'EXACT ONLY', tabCol: '#6D28D9',
  });

  /* Mini sine wave preview card for Gradient */
  const waveCard = G(d.fg);
  E('rect', { x: -325, y: -175, width: 650, height: 350, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, waveCard);
  T(waveCard, 0, -130, 'y = sin x  on  0° ≤ x ≤ 360°', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -260, y1: 18, x2: 260, y2: 18, stroke: '#64748B', 'stroke-width': 2.5 }, waveCard);
  E('line', { x1: -240, y1: -85, x2: -240, y2: 120, stroke: '#64748B', 'stroke-width': 2.5 }, waveCard);
  let wp = '';
  for (let i = 0; i <= 72; i++) {
    const deg = i * 5;
    const wx = -240 + (deg / 360) * 480;
    const wy = 18 - Math.sin(deg * Math.PI / 180) * 86;
    wp += (i === 0 ? 'M' : 'L') + wx.toFixed(1) + ',' + wy.toFixed(1) + ' ';
  }
  E('path', { d: wp, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, waveCard);
  const cutY = 18 - 0.8243 * 86;
  const cutLine = E('line', { x1: -240, y1: cutY, x2: 240, y2: cutY, stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, waveCard);
  const dot1 = E('circle', { cx: -240 + (55.5 / 360) * 480, cy: cutY, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, waveCard);
  const dot2 = E('circle', { cx: -240 + (124.5 / 360) * 480, cy: cutY, r: 9, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2.5 }, waveCard);
  T(waveCard, -240 + (55.5 / 360) * 480 - 20, cutY - 18, '55.5°', { size: 20, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(waveCard, -240 + (124.5 / 360) * 480 + 18, cutY - 18, '124.5°', { size: 20, weight: 800, anchor: 'start', fill: '#F06A8A' });
  T(waveCard, 0, 142, 'TWO intersections at the exact same height!', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const roadmap = ym11Card(d.fg, '**TWO HABITS FOR HIGHER TRIG**\n1. **Extract a clean 2D triangle** (exact surds & 3D shadows)\n2. **Check symmetry** (obtuse Sine, Cosine, bearings & waves)', {
    w: 690, size: 27, stroke: '#56D69B', boldFill: '#56D69B', tab: 'MISSION BRIEF', tabCol: '#15803D',
  });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('ananya1') - 0.05, { set: 'room', cast: { ananya: { x: 215, y: 478, s: 0.96, mood: 'shock' } } })
    .shot(at('bound1') - 0.05, { conf: 'bound', cast: { bound: { x: 255, y: 430, s: 1.08, mood: 'annoyed' } } })
    .shot(at('surd1') - 0.05, { conf: 'surd', cast: { surd: { x: 255, y: 430, s: 1.08, mood: 'shock' } } })
    .shot(at('grad1') - 0.05, { conf: 'grad', cast: { grad: { x: 255, y: 430, s: 1.06, mood: 'deadpan' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { dr_tan: { x: 215, y: 480, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ananya: { x: 200, y: 625, s: 0.45, mood: 'happy' },
      dr_tan: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      surd: { x: 600, y: 625, s: 0.43, mood: 'smug' },
      grad: { x: 800, y: 625, s: 0.43, mood: 'deadpan' },
      bound: { x: 1000, y: 625, s: 0.43, mood: 'happy' },
    } });

  d.lower('ananya', at('ananya1') + 0.1, 2.7);
  d.lower('bound', at('bound1') + 0.1, 2.7);
  d.lower('surd', at('surd1') + 0.1, 2.7);
  d.lower('grad', at('grad1') + 0.1, 2.6);
  d.lower('dr_tan', at('tan1') + 0.1, 2.7);
  d.shake(at('bound1') + 0.06, 8);
  d.shake(at('surd1') + 0.06, 10);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(badCalc, at('ananya1') + 0.08, end('ananya1') + 0.2, 745, 325);
  d.pop(boundCard, at('bound1') + 0.08, end('bound1') + 0.2, 785, 315);
  d.pop(surdCard, at('surd1') + 0.08, end('surd1') + 0.2, 785, 355);
  d.pop(waveCard, at('grad1') + 0.06, end('grad1') + 0.2, 785, 365);
  d.pop(roadmap, at('tan1') + 0.08, end('tan1') + 0.2, 765, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const showSt = t >= mid('bound1', 0.45) && t < end('bound1') + 0.2;
    if (showSt) {
      tr(stampAcute, 785, 500);
      stampAcute.set(P(t, mid('bound1', 0.45), 0.35, linear));
    } else op(stampAcute, 0);
    op(cutLine, P(t, mid('grad1', 0.15), 0.3, linear));
    op(dot1, P(t, mid('grad1', 0.3), 0.25, pop));
    op(dot2, P(t, mid('grad1', 0.5), 0.25, pop));
  };
});
