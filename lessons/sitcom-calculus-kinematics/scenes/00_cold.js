/* Scene 0: Cold open (no card). Room M9 crisis when Ananya differentiates (x^3 - 4)/x^2 top & bottom separately
   and throws SUVAT at s = t^3 - 6t^2 + 9t -> Gradient flatlines into instantaneous rest -> Surd & Bound react ->
   Dr Tan frames differentiation & kinematics -> Q.E.D. Panic Episode 5 title card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('title', ym11Title(d.bg, 'Episode 5: The Zero-Gradient Crisis'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* props */
  const loc = ep5Pill(d.fg, 'Room M9 · Edexcel 4MA1 Higher · Singapore', { size: 25, stroke: YM11.sky });

  const crime = ym11Card(d.fg, '**1.**  (x³ − 4) / x²  →  **3x² / 2x**   ✗\n**2.**  s = t³ − 6t² + 9t  →  **v = u + at**   ✗', {
    w: 580, size: 28, stroke: '#EF4444', boldFill: '#FCA5A5', tab: 'MOCK CRIME SCENE', tabCol: '#DC2626',
  });

  /* Gradient EKG slope monitor flatlining to dy/dx = 0 */
  const ekg = G(d.fg);
  E('rect', { x: -315, y: -135, width: 630, height: 270, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, ekg);
  T(ekg, 0, -90, 'GRADIENT HEART MONITOR', { size: 23, weight: 800, anchor: 'middle', fill: YM11.sky, ls: 1 });
  E('line', { x1: -275, y1: 12, x2: 275, y2: 12, stroke: 'rgba(148,163,184,0.25)', 'stroke-width': 2 }, ekg);
  const ekgLine = E('path', {
    d: 'M-270,12 L-190,12 L-165,-48 L-140,62 L-115,-22 L-90,12 L270,12',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, ekg);
  const ekgDot = E('circle', { cx: 270, cy: 12, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, ekg);
  T(ekg, 0, 96, 'dy/dx = 0   ·   FLATLINE!', { size: 28, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  const stampRest = ym11Stamp(d.fg, 'INSTANTANEOUS REST!', '#EF4444');

  const surdCard = ym11Card(d.fg, '**Straight lines:** one fixed gradient everywhere.\n**Curves:** bend continuously — steepness changes at **every point**!', {
    w: 620, size: 28, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'CURVES BEND', tabCol: '#6D28D9',
  });

  const boundCard = ym11Card(d.fg, '**Perimeter locked!**\nDifferentiate **s(t)** properly first — or you will miss where the particle **stopped** and **reversed**!', {
    w: 630, size: 28, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'MOTION ALERT', tabCol: '#BE123C',
  });

  const roadmap = ym11Card(d.fg, '**DIFFERENTIATION & KINEMATICS**\ndy/dx Power Rule · Tangents & Normals · Stationary Points · Optimisation · s → v → a', {
    w: 680, size: 27, stroke: '#56D69B', boldFill: '#56D69B',
  });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('ananya1') - 0.05, { set: 'room', cast: { ananya: { x: 205, y: 480, s: 0.94, mood: 'happy' }, grad: { x: 1015, y: 465, s: 0.86, mood: 'shock' } } })
    .shot(at('grad1') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 425, s: 1.08, mood: 'shock' } } })
    .shot(at('surd1') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 425, s: 1.08, mood: 'annoyed' } } })
    .shot(at('bound1') - 0.05, { set: 'room', cast: { bound: { x: 215, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { dr_tan: { x: 210, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ananya: { x: 200, y: 625, s: 0.45, mood: 'happy' },
      dr_tan: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      surd: { x: 600, y: 625, s: 0.43, mood: 'smug' },
      grad: { x: 800, y: 625, s: 0.45, mood: 'happy' },
      bound: { x: 1000, y: 625, s: 0.43, mood: 'happy' },
    } });

  d.lower('ananya', at('ananya1') + 0.1, 2.8);
  d.lower('grad', at('grad1') + 0.1, 2.8);
  d.lower('surd', at('surd1') + 0.1, 2.6);
  d.lower('bound', at('bound1') + 0.1, 2.6);
  d.lower('dr_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('grad1') + 0.06, 11);
  d.shake(at('bound1') + 0.06, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(crime, at('ananya1') + 0.08, end('ananya1') + 0.2, 600, 310);
  d.pop(ekg, at('grad1') + 0.06, end('grad1') + 0.2, 785, 315);
  d.pop(surdCard, at('surd1') + 0.08, end('surd1') + 0.2, 785, 350);
  d.pop(boundCard, at('bound1') + 0.08, end('bound1') + 0.2, 770, 355);
  d.pop(roadmap, at('tan1') + 0.08, end('tan1') + 0.2, 765, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const pEkg = P(t, at('grad1') + 0.15, 1.4, easeOut);
    attr(ekgLine, 'stroke-dashoffset', (1 - pEkg).toFixed(4));
    op(ekgDot, pEkg > 0.9 ? 1 : 0);
    const showSt = t >= mid('grad1', 0.48) && t < end('grad1') + 0.2;
    if (showSt) {
      tr(stampRest, 785, 515, 0.85);
      stampRest.set(P(t, mid('grad1', 0.48), 0.35, linear));
    } else op(stampRest, 0);
  };
});
