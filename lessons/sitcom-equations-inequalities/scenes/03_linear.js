/* Scene 3: Linear simultaneous equations.
   Geometric intersection -> SSS subtraction discovery -> DSA / SSS rule ->
   SHOWPIECE split-stage live coordinate intersection (2, -3) + aligned elimination solver
   for 3x - 4y = 18 & 5x + 6y = -8 -> 5-second unused-equation check -> worded context checklist. */
scene('linear', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('grad'); d.who('bound');

  /* 1. Geometric intersection card */
  const cGeom = ym11Card(d.fg, '**Two linear equations** = two straight lines.\nSolving simultaneously finds the single **intersection point (x, y)** where both lines cross!', {
    w: 690, size: 28, stroke: YM11.sky, boldFill: '#FFE45C', tab: 'INTERSECTION', tabCol: '#0284C7',
  });

  /* 2. SSS subtraction trap comparison */
  const cSss = ym11Compare(d.fg,
    { title: '✗ ADDING −4y & −4y', body: '3x − 4y = 18\n5x − 4y = 26\nAdd → **8x − 8y = 44**\ny did NOT vanish!' },
    { title: '✓ SAME SIGNS SUBTRACT', body: '(5x − 4y) − (3x − 4y)\n= 26 − 18\n**2x = 8  ⇒  x = 4** ✔' },
    { w: 740 }
  );

  /* 3. DSA / SSS rule panel */
  const dsaBox = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, dsaBox);
  T(dsaBox, 0, -128, 'ELIMINATION RULE:  DSA / SSS', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dsaBox, 0, -90, 'Align Ax + By = C, match one variable, check ONLY its signs:', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const rDsa = G(dsaBox); tr(rDsa, 0, -18);
  E('rect', { x: -318, y: -38, width: 636, height: 76, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, rDsa);
  T(rDsa, -290, 10, 'DSA', { size: 30, weight: 800, fill: '#56D69B' });
  T(rDsa, -195, -4, 'Different Signs → ADD (+)', { size: 24, weight: 800, fill: '#FFFFFF' });
  T(rDsa, -195, 24, 'e.g. −12y and +12y cancel safely (safer!)', { size: 19, weight: 700, fill: '#A7F3D0', font: FB });
  const rSss = G(dsaBox); tr(rSss, 0, 86);
  E('rect', { x: -318, y: -38, width: 636, height: 76, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: YM11.gold, 'stroke-width': 3 }, rSss);
  T(rSss, -290, 10, 'SSS', { size: 30, weight: 800, fill: '#FFE45C' });
  T(rSss, -195, -4, 'Same Signs → SUBTRACT (−)', { size: 24, weight: 800, fill: '#FFFFFF' });
  T(rSss, -195, 24, 'e.g. −4y and −4y (watch double negatives!)', { size: 19, weight: 700, fill: '#FDE68A', font: FB });

  /* 4. SHOWPIECE: Split-stage Intersection Graph + Elimination Solver for 3x - 4y = 18 & 5x + 6y = -8 */
  const elimPanel = G(d.fg);
  E('rect', { x: -385, y: -238, width: 770, height: 476, rx: 22, fill: 'rgba(13,21,40,0.97)', stroke: YM11.sky, 'stroke-width': 4 }, elimPanel);
  T(elimPanel, 0, -194, '3x − 4y = 18   AND   5x + 6y = −8', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: mini coordinate axes centred at (-200, 10)
  // Math coords: x in [-2, 7] -> sx = -320 + (x + 2) * 32; y in [-6, 3] -> sy = 155 - (y + 6) * 30
  const gx = x => -336 + (x + 2) * 34;
  const gy = y => 150 - (y + 6) * 30;
  E('rect', { x: -358, y: -158, width: 332, height: 342, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#334155', 'stroke-width': 2 }, elimPanel);
  // Subtle grid
  for (let i = -1; i <= 6; i++) E('line', { x1: gx(i), y1: -146, x2: gx(i), y2: 174, stroke: 'rgba(148,163,184,0.12)', 'stroke-width': 1 }, elimPanel);
  for (let j = -5; j <= 2; j++) E('line', { x1: -348, y1: gy(j), x2: -36, y2: gy(j), stroke: 'rgba(148,163,184,0.12)', 'stroke-width': 1 }, elimPanel);
  // Axes
  E('line', { x1: -348, y1: gy(0), x2: -36, y2: gy(0), stroke: '#94A3B8', 'stroke-width': 2.5 }, elimPanel);
  E('line', { x1: gx(0), y1: -146, x2: gx(0), y2: 174, stroke: '#94A3B8', 'stroke-width': 2.5 }, elimPanel);
  T(elimPanel, -42, gy(0) - 8, 'x', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(elimPanel, gx(0) + 10, -130, 'y', { size: 17, weight: 700, fill: '#94A3B8', font: FB });
  // Line 1: 3x - 4y = 18 => y = (3x - 18)/4. At x=-1: y=-5.25; at x=7: y=0.75
  const line1 = E('line', {
    x1: gx(-1), y1: gy(-5.25), x2: gx(6.6), y2: gy(0.45),
    stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, elimPanel);
  T(elimPanel, -42, -98, '3x − 4y = 18', { size: 16, weight: 800, anchor: 'end', fill: '#38BDF8' });
  // Line 2: 5x + 6y = -8 => y = (-8 - 5x)/6. At x=-1.6: y=0; at x=5.6: y=-6
  const line2 = E('line', {
    x1: gx(-1.6), y1: gy(0), x2: gx(5.2), y2: gy(-5.67),
    stroke: '#F06A8A', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, elimPanel);
  T(elimPanel, -346, -124, '5x + 6y = −8', { size: 16, weight: 800, fill: '#F06A8A' });
  // Intersection dot at (2, -3)
  const hitPt = G(elimPanel); tr(hitPt, gx(2), gy(-3));
  E('circle', { r: 22, fill: glow('#FFE45C') }, hitPt);
  E('circle', { r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, hitPt);
  const hitLbl = ep3Pill(hitPt, '(2, −3)', { size: 19, fill: 'rgba(13,21,40,0.94)', stroke: '#FFE45C', color: '#FFE45C' });
  tr(hitLbl, 56, -28);

  // Right half: aligned elimination working (x from -8 to +360)
  const wG = G(elimPanel); tr(wG, 178, -142);
  const w1 = G(wG); tr(w1, 0, 26);
  E('rect', { x: -182, y: -32, width: 364, height: 108, rx: 14, fill: 'rgba(30,41,59,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, w1);
  T(w1, 0, -4, '×3:   9x − 12y  =  54', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(w1, 0, 32, '×2:  10x + 12y  = −16', { size: 22, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(w1, 0, 62, 'Matched y at LCM 12 (opposite signs!)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Highlight cancel box neatly framing −12y / +12y
  const yBox = E('rect', { x: -12, y: -24, width: 72, height: 66, rx: 8, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 2.5 }, w1);

  const w2 = G(wG); tr(w2, 0, 152);
  E('rect', { x: -182, y: -32, width: 364, height: 86, rx: 14, fill: 'rgba(6,78,59,0.72)', stroke: '#56D69B', 'stroke-width': 3 }, w2);
  T(w2, 0, -2, 'ADD (DSA):  19x = 38', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(w2, 0, 34, '⇒  x = 2', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const w3 = G(wG); tr(w3, 0, 260);
  E('rect', { x: -182, y: -34, width: 364, height: 92, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM11.gold, 'stroke-width': 3 }, w3);
  T(w3, 0, -6, 'Sub x = 2:  10 + 6y = −8', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(w3, 0, 34, '6y = −18  ⇒  y = −3   ✔', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 5. Unused-equation check + substitution tip */
  const cCheck = ym11Card(d.fg, '**5-second exam insurance:**\nCheck **(2, −3)** in the **OTHER** original equation:\n**3(2) − 4(−3) = 6 + 12 = 18 ✔**\nTip: if one equation already has **y = …** or **x = …**, use **substitution**!', {
    w: 710, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B', tab: 'VERIFY IN OTHER EQ.', tabCol: '#15803D',
  });

  /* 6. Worded context checklist */
  const cWord = ym11Steps(d.fg, 'WORDED & GEOMETRIC CONTEXTS', [
    ['1. DEFINE', 'Name both letters with units (e.g. **a** = adult, **c** = child)'],
    ['2. FORM', 'Translate 2 independent clues; clear any fractions'],
    ['3. CHECK', 'Substitute **(x, y)** back into the unused original equation!'],
  ], { w: 740, stroke: YM11.rose });

  /* shots */
  d.shot(0, { set: 'room', cast: { grad: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('ssstrap') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'annoyed' } } })
    .shot(at('dsasss') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.05, mood: 'happy' } } })
    .shot(at('elim1') - 0.05, { set: 'stage', cast: { ananya: { x: 178, y: 495, s: 0.88, mood: 'happy' } } })
    .shot(at('elim2') - 0.05, { set: 'stage', cast: { dr_tan: { x: 178, y: 495, s: 0.88, mood: 'happy' } } })
    .shot(at('checkun') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('worded') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.05, mood: 'happy' } } });

  d.pop(cGeom, at('geomdef') + 0.06, end('geomdef') + 0.2, 775, 360);
  d.pop(cSss, at('ssstrap') + 0.06, end('ssstrap') + 0.2, 775, 370);
  d.pop(dsaBox, at('dsasss') + 0.06, end('dsasss') + 0.2, 785, 375);
  d.pop(elimPanel, at('elim1') + 0.05, end('elim2') + 0.22, 775, 385);
  d.pop(cCheck, at('checkun') + 0.06, end('checkun') + 0.2, 775, 365);
  d.pop(cWord, at('worded') + 0.06, end('worded') + 0.25, 785, 370);

  return t => {
    d.upd(t);

    op(rDsa, P(t, mid('dsasss', 0.35), 0.3, linear));
    op(rSss, P(t, mid('dsasss', 0.56), 0.3, linear));

    // Animate intersection lines + elimination steps
    attr(line1, 'stroke-dashoffset', 1 - P(t, at('elim1') + 0.12, 0.7, easeOut));
    attr(line2, 'stroke-dashoffset', 1 - P(t, mid('elim1', 0.25), 0.7, easeOut));
    op(w1, P(t, mid('elim1', 0.42), 0.35, linear));
    op(yBox, P(t, mid('elim2', 0.05), 0.25, linear));
    op(w2, P(t, mid('elim2', 0.14), 0.35, linear));
    op(w3, P(t, mid('elim2', 0.44), 0.35, linear));
    op(hitPt, P(t, mid('elim2', 0.58), 0.35, pop));

    cWord.step(
      P(t, mid('worded', 0.16), 0.3, linear) +
      P(t, mid('worded', 0.48), 0.3, linear) +
      P(t, mid('worded', 0.76), 0.3, linear)
    );
  };
});
