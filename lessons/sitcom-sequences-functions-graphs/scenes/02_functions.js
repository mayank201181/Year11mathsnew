/* Scene 2: Domain, range, composite fg(x) & inverse f^-1(x).
   Domain exclusions & quadratic range -> SHOWPIECE 1 animated two-stage function pipeline comparing fg(2) vs gf(2) ->
   misconception compare (2(x+5) vs 2x+5) -> worked fg(x) = 21 -> SHOWPIECE 2 animated y = x mirror reflection
   for f^-1(x) + NOT 1/f(x) stamp -> shortcut x = f(k) -> rational inverse where x appears twice. */
scene('functions', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const cDom = ym11Card(d.fg, '**Domain** = valid inputs (**x**)  ·  **Range** = outputs (**y = f(x)**)\n1. **Zero denominator:**  5 / (2x − 7)  →  exclude **x = 3.5**\n2. **Negative root:**  √(x − 4)  →  require **x ≥ 4** (exclude x < 4)', {
    w: 710, size: 26, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'DOMAIN EXCLUSIONS', tabCol: '#BE123C',
  });

  const cRange = ym11Compare(d.fg,
    { title: '✗ WRONG RANGE', body: 'f(x) = (x − 3)² + 5\nWriting **x ≥ 5**\n(x is input, not output!)', col: YM11.bad },
    { title: '✓ RIGHT RANGE', body: '(x − 3)² ≥ 0 always\nRange: **f(x) ≥ 5** (or **y ≥ 5**)\nComplete the square first!', col: YM11.good },
    { w: 730 }
  );

  /* SHOWPIECE 1: Animated Two-Stage Function Pipeline (fg(2) vs gf(2)) */
  const pipe = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, pipe);
  T(pipe, 0, -190, 'COMPOSITE PIPELINE:  fg(x) = f(g(x)) — HUG x FIRST!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top track: fg(2) = f(g(2)) = 25
  T(pipe, -335, -118, 'fg(2):', { size: 24, weight: 800, fill: '#56D69B' });
  E('line', { x1: -245, y1: -90, x2: 265, y2: -90, stroke: '#334155', 'stroke-width': 6, 'stroke-linecap': 'round' }, pipe);
  // Box g first
  E('rect', { x: -165, y: -124, width: 138, height: 68, rx: 14, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 3 }, pipe);
  T(pipe, -96, -95, 'g FIRST', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pipe, -96, -68, 'x + 3', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Box then f
  E('rect', { x: 45, y: -124, width: 138, height: 68, rx: 14, fill: '#4C1D95', stroke: '#A78BFA', 'stroke-width': 3 }, pipe);
  T(pipe, 114, -95, 'THEN f', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(pipe, 114, -68, 'x²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Labels along top track
  T(pipe, -245, -124, 'x = 2', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const midLbl = T(pipe, 9, -124, 'g(2) = 5', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const outTop = T(pipe, 285, -82, '25', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Moving data orb on top track
  const orb = G(pipe);
  E('circle', { r: 22, fill: ball('#56D69B', '#15803D'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, orb);
  const orbTxt = T(orb, 0, 8, '2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Lower track: gf(2) = g(f(2)) = 7
  const lowG = G(pipe);
  E('line', { x1: -340, y1: -6, x2: 340, y2: -6, stroke: '#334155', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, lowG);
  T(lowG, -335, 36, 'gf(2):', { size: 24, weight: 800, fill: '#FCA5A5' });
  E('line', { x1: -245, y1: 68, x2: 265, y2: 68, stroke: '#334155', 'stroke-width': 6, 'stroke-linecap': 'round' }, lowG);
  E('rect', { x: -165, y: 34, width: 138, height: 68, rx: 14, fill: '#4C1D95', stroke: '#A78BFA', 'stroke-width': 3 }, lowG);
  T(lowG, -96, 63, 'f FIRST', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(lowG, -96, 90, 'x²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 45, y: 34, width: 138, height: 68, rx: 14, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 3 }, lowG);
  T(lowG, 114, 63, 'THEN g', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(lowG, 114, 90, 'x + 3', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lowG, -245, 36, '2', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(lowG, 9, 36, 'f(2) = 4', { size: 21, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(lowG, 285, 76, '7', { size: 32, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const hugPill = ep4Pill(pipe, 'Order matters!  fg(2) = 25  ≠  gf(2) = 7', { size: 22, stroke: YM11.gold, color: '#FFE45C' });
  tr(hugPill, 0, 174);

  /* Misconception compare */
  const cCompWarn = ym11Compare(d.fg,
    { title: '✗ LEFT TO RIGHT', body: 'f(x) = 2x,  g(x) = x + 5\nWriting **fg(x) = 2x + 5**\n(wrong order!)', col: YM11.bad },
    { title: '✓ INSIDE OUT', body: 'Apply g first, then f:\n**fg(x) = 2(x + 5) = 2x + 10**\nLike SGD→GBP then +£3 fee!', col: YM11.good },
    { w: 740 }
  );

  /* Worked composite solve */
  const compSteps = ym11Steps(d.fg, 'WORKED:  f(x) = x² − 4,  g(x) = 2x + 1,  solve fg(x) = 21', [
    ['1. PLUG IN', 'fg(x) = f(2x + 1) = **(2x + 1)² − 4**'],
    ['2. EXPAND', '(4x² + 4x + 1) − 4 = **4x² + 4x − 3**'],
    ['3. SOLVE', '(2x + 1)² − 4 = 21  →  **(2x + 1)² = 25**'],
    ['4. ± ROOTS', '2x + 1 = **±5**  →  **x = 2** or **x = −3**'],
  ], { w: 760, stroke: YM11.violet });

  /* SHOWPIECE 2: Animated y = x Diagonal Mirror Reflection for f^-1(x) */
  const mirPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.rose, 'stroke-width': 4 }, mirPanel);
  T(mirPanel, 0, -190, 'INVERSE FUNCTION  y = f⁻¹(x):  REFLECT IN  y = x', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const axG = ep4Axes(mirPanel, { x0: -315, x1: 65, y0: -148, y1: 185, ox: -255, oy: 135, grid: 45 });
  // y = x mirror line from (-295, 175) to (35, -155)
  E('line', { x1: -290, y1: 170, x2: 35, y2: -155, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '9 6' }, axG);
  T(axG, 40, -138, 'y = x', { size: 21, weight: 800, fill: '#FFE45C' });

  // Blue curve y = f(x) passing near (-255, 85) -> (-185, 50) -> (-115, -135)
  const fCurve = E('path', { d: 'M-255,95 Q-190,75 -115,-125', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, axG);
  T(axG, -108, -110, 'y = f(x)', { size: 22, weight: 800, fill: '#38BDF8' });

  // Rose reflected curve y = f^-1(x) (symmetric across y = x around origin (-255, 135))
  // Reflection of (ox + dx, oy - dy) across y=x is (ox + dy, oy - dx)
  // Start (-255, 95) -> dx=0, dy=40 -> (-215, 135)
  // Control (-190, 75) -> dx=65, dy=60 -> (-195, 70)
  // End (-115, -125) -> dx=140, dy=260 -> (5, -5)
  const invCurve = E('path', { d: 'M-215,135 Q-195,70 5,-5', fill: 'none', stroke: '#F06A8A', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, axG);
  const invLbl = T(axG, 48, 34, 'y = f⁻¹(x)', { size: 22, weight: 800, anchor: 'end', fill: '#F06A8A' });

  // Sample point reflection (a, b) -> (b, a): dx=52, dy=118 => (-203, 17) to (-137, 83)
  const refLine = E('line', { x1: -187.5, y1: 30, x2: -150, y2: 67.5, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, axG);
  const ptA = E('circle', { cx: -187.5, cy: 30, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, axG);
  const ptB = E('circle', { cx: -150, cy: 67.5, r: 7, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2 }, axG);
  const lblA = T(axG, -199, 26, '(a, b)', { size: 19, weight: 800, anchor: 'end', fill: '#38BDF8' });
  const lblB = T(axG, -139, 82, '(b, a)', { size: 19, weight: 800, anchor: 'start', fill: '#F06A8A' });

  // Right-side summary notes inside mirPanel
  const mirNotes = G(mirPanel);
  E('rect', { x: 88, y: -132, width: 264, height: 228, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2.5 }, mirNotes);
  T(mirNotes, 220, -90, 'ff⁻¹(x) = x', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mirNotes, 220, -44, 'Swap x and y!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mirNotes, 220, 4, 'Domain(f⁻¹) = Range(f)', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mirNotes, 220, 40, 'Range(f⁻¹) = Domain(f)', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const stNotRec = ym11Stamp(mirPanel, 'NOT 1/f(x)!', '#EF4444');
  tr(stNotRec, 220, 148, 0.72);

  /* Shortcut card */
  const cShort = ep4Eq(d.fg, 'f⁻¹(x) = k   ⇔   x = f(k)', {
    w: 660, size: 42, color: '#56D69B', stroke: '#56D69B',
    sub: 'Apply f to both sides — zero rearranging needed!', tab: 'EXAM SHORTCUT', tabCol: '#15803D',
  });

  /* Rational inverse 4-step card */
  const invSteps = ym11Steps(d.fg, 'INVERSE WITH TWO x’s:  f(x) = (2x + 3) / (x − 4)', [
    ['1. SWAP x, y', 'x = **(2y + 3) / (y − 4)**'],
    ['2. EXPAND', 'x(y − 4) = 2y + 3  →  **xy − 4x = 2y + 3**'],
    ['3. COLLECT y', '**xy − 2y = 4x + 3**  →  **y(x − 2) = 4x + 3**'],
    ['4. DIVIDE', '**f⁻¹(x) = (4x + 3) / (x − 2)**  (exclude **x = 2**!)'],
  ], { w: 760, stroke: YM11.gold });

  /* Shots */
  d.shot(0, { conf: 'bound', cast: { bound: { x: 250, y: 435, s: 1.06, mood: 'annoyed' } } })
    .shot(at('qrange') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('compdisc') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('compwarn') - 0.05, { set: 'room', cast: { grad: { x: 195, y: 475, s: 0.92, mood: 'annoyed' } } })
    .shot(at('compwork') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('invmirror') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('invshort') - 0.05, { conf: 'ananya', cast: { ananya: { x: 250, y: 440, s: 1.05, mood: 'happy' } } })
    .shot(at('invwork1') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 495, s: 0.92, mood: 'neutral' } } })
    .shot(at('invwork2') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'happy' } } });

  d.pop(cDom, at('domdef') + 0.06, end('domdef') + 0.2, 780, 365);
  d.pop(cRange, at('qrange') + 0.06, end('qrange') + 0.2, 765, 365);
  d.pop(pipe, at('compdisc') + 0.05, end('compdisc') + 0.2, 770, 385);
  d.pop(cCompWarn, at('compwarn') + 0.06, end('compwarn') + 0.2, 765, 365);
  d.pop(compSteps, at('compwork') + 0.06, end('compwork') + 0.2, 765, 380);
  d.pop(mirPanel, at('invmirror') + 0.05, end('invmirror') + 0.2, 770, 385);
  d.pop(cShort, at('invshort') + 0.06, end('invshort') + 0.2, 780, 355);
  d.pop(invSteps, at('invwork1') + 0.06, end('invwork2') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    // Animate orb travelling through g(x) = x + 3 -> 5 -> f(x) = x^2 -> 25
    const pOrb = P(t, mid('compdisc', 0.16), 2.4, ease);
    const ox = lerp(-245, 225, pOrb);
    tr(orb, ox, -90);
    setText(orbTxt, ox < -96 ? '2' : (ox < 114 ? '5' : '25'));
    op(midLbl, P(t, mid('compdisc', 0.34), 0.25, linear));
    op(outTop, P(t, mid('compdisc', 0.50), 0.25, linear));
    op(lowG, P(t, mid('compdisc', 0.64), 0.35, linear));
    op(hugPill, P(t, mid('compdisc', 0.78), 0.3, pop));

    // Progressive composite worked steps
    compSteps.step(
      P(t, mid('compwork', 0.12), 0.3, linear) +
      P(t, mid('compwork', 0.34), 0.3, linear) +
      P(t, mid('compwork', 0.56), 0.3, linear) +
      P(t, mid('compwork', 0.76), 0.3, linear)
    );

    // Animate y = x mirror reflection
    const pF = P(t, mid('invmirror', 0.08), 0.75, easeOut);
    attr(fCurve, 'stroke-dashoffset', (1 - pF).toFixed(4));
    const pInv = P(t, mid('invmirror', 0.38), 0.85, easeOut);
    attr(invCurve, 'stroke-dashoffset', (1 - pInv).toFixed(4));
    op(invLbl, P(t, mid('invmirror', 0.52), 0.25, linear));
    const pPt = P(t, mid('invmirror', 0.45), 0.35, linear);
    op(refLine, pPt); op(ptA, pPt); op(ptB, pPt); op(lblA, pPt); op(lblB, pPt);
    const showSt = t >= mid('invmirror', 0.25) && t < end('invmirror') + 0.2;
    if (showSt) stNotRec.set(P(t, mid('invmirror', 0.25), 0.35, linear));
    else op(stNotRec, 0);

    // Progressive rational inverse steps
    if (t < at('invwork2')) {
      invSteps.step(P(t, mid('invwork1', 0.25), 0.35, linear) + P(t, mid('invwork1', 0.62), 0.35, linear));
    } else {
      invSteps.step(2 + P(t, mid('invwork2', 0.15), 0.35, linear) + P(t, mid('invwork2', 0.55), 0.35, linear));
    }
  };
});
