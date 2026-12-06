/* Scene 0: Cold open (no card). Room M9 panic when Ananya crosses out x² across + and − in
   (x² + 5x + 6) ÷ (x² − 4) -> Surd tests x = 4 -> Bound lays down the factor law ->
   Gradient mourns the flipped vertex -> Dr Tan frames Higher IGCSE algebra -> Q.E.D. Panic title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('title', ym11Title(d.bg, 'Episode 2: The Illegal Cancellation'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* props */
  const loc = ep2Pill(d.fg, 'Room M9 · Edexcel 4MA1 Higher · Singapore', { size: 25, stroke: YM11.sky });

  // Crime-scene fraction card with animated red slashes across x²
  const crime = G(d.fg);
  E('rect', { x: -245, y: -120, width: 490, height: 240, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, crime);
  const crimeTab = chip(crime, 'CRIME SCENE', { size: 22, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(crimeTab, -245 + 26 + crimeTab.w / 2, -120, 1, -2);
  ep2Frac(crime, 0, -4, 'x² + 5x + 6', 'x² − 4', { size: 38, fill: '#FFFFFF' });
  const slTop = E('line', { x1: -102, y1: -44, x2: -102, y2: -44, stroke: '#FF6B6B', 'stroke-width': 6, 'stroke-linecap': 'round' }, crime);
  const slBot = E('line', { x1: -66, y1: 12, x2: -66, y2: 12, stroke: '#FF6B6B', 'stroke-width': 6, 'stroke-linecap': 'round' }, crime);
  T(crime, 0, 88, 'Crossing out x² across + and −!', { size: 22, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const surdCard = ym11Card(d.fg, '**Test x = 4:**\nTrue value: **(16 + 20 + 6) ÷ (16 − 4) = 42 ÷ 12 = 7/2**\nIllegal cancel: **26 ÷ (−4) = −13/2**!', {
    w: 640, size: 28, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'FACT CHECK', tabCol: '#6D28D9',
  });
  const stampIll = ym11Stamp(d.fg, 'ILLEGAL!', '#EF4444');

  const boundCard = ym11Card(d.fg, '**Algebra Rule:**\n**+** and **−** lock terms into one package.\nONLY cancel multiplied **FACTORS**!', {
    w: 630, size: 29, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'VIOLATION', tabCol: '#BE123C',
  });

  const gradCard = ym11Card(d.fg, '**y = (x − 4)² − 5**\n✗ Ananya wrote: **(−4, −5)**\n✓ True vertex: **(4, −5)**  (flip inside sign!)', {
    w: 630, size: 28, stroke: YM11.sky, boldFill: '#56D69B', tab: 'VERTEX ALERT', tabCol: '#0284C7',
  });

  const roadmap = ym11Card(d.fg, '**REWRITE INTO THE SHAPE YOU NEED**\nTriple Brackets · Factorising · Completing the Square · Fractions · Proof', {
    w: 690, size: 27, stroke: '#56D69B', boldFill: '#56D69B',
  });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('ananya1') - 0.05, { set: 'room', cast: { ananya: { x: 220, y: 475, s: 0.96, mood: 'shock' }, surd: { x: 995, y: 465, s: 0.9, mood: 'annoyed' } } })
    .shot(at('surd1') - 0.05, { conf: 'surd', cast: { surd: { x: 260, y: 425, s: 1.08, mood: 'shock' } } })
    .shot(at('bound1') - 0.05, { set: 'room', cast: { bound: { x: 225, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('grad1') - 0.05, { conf: 'grad', cast: { grad: { x: 260, y: 425, s: 1.08, mood: 'deadpan' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { dr_tan: { x: 215, y: 480, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ananya: { x: 200, y: 625, s: 0.45, mood: 'happy' },
      dr_tan: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      surd: { x: 600, y: 625, s: 0.43, mood: 'smug' },
      grad: { x: 800, y: 625, s: 0.43, mood: 'deadpan' },
      bound: { x: 1000, y: 625, s: 0.43, mood: 'happy' },
    } });

  d.lower('ananya', at('ananya1') + 0.1, 2.8);
  d.lower('surd', at('surd1') + 0.1, 2.8);
  d.lower('bound', at('bound1') + 0.1, 2.8);
  d.lower('grad', at('grad1') + 0.1, 2.8);
  d.lower('dr_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('surd1') + 0.06, 10);
  d.shake(at('bound1') + 0.06, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(crime, at('ananya1') + 0.08, end('ananya1') + 0.2, 605, 305);
  d.pop(surdCard, at('surd1') + 0.08, end('surd1') + 0.2, 785, 315);
  d.pop(boundCard, at('bound1') + 0.08, end('bound1') + 0.2, 765, 345);
  d.pop(gradCard, at('grad1') + 0.08, end('grad1') + 0.2, 785, 355);
  d.pop(roadmap, at('tan1') + 0.08, end('tan1') + 0.2, 765, 335);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // Animate the illegal red slashes during ananya1
    const pSl = P(t, mid('ananya1', 0.42), 0.35, easeOut);
    attr(slTop, 'x2', lerp(-102, -56, pSl));
    attr(slTop, 'y2', lerp(-44, -10, pSl));
    op(slTop, pSl > 0.02 ? 1 : 0);
    const pSl2 = P(t, mid('ananya1', 0.52), 0.35, easeOut);
    attr(slBot, 'x2', lerp(-66, -20, pSl2));
    attr(slBot, 'y2', lerp(12, 46, pSl2));
    op(slBot, pSl2 > 0.02 ? 1 : 0);

    // Stamp ILLEGAL! during surd1
    const showSt = t >= mid('surd1', 0.55) && t < end('surd1') + 0.2;
    if (showSt) {
      tr(stampIll, 785, 505);
      stampIll.set(P(t, mid('surd1', 0.55), 0.35, linear));
    } else op(stampIll, 0);
  };
});
