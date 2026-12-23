/* Scene 1: Differentiating powers of x (dy/dx).
   SHOWPIECE animated secant chord on y = x^2 rotating into the tangent at P(3, 9) as h -> 0 ->
   power rule & constants -> E-S-I Before dy/dx -> 3-row rewrite table -> negative-index trap compare ->
   worked example 1 (splitting fraction, y= to dy/dx=) -> worked example 2 (fractional root power). */
scene('powerrule', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* SHOWPIECE: Secant chord rotating into tangent at P(3, 9) on y = x^2 */
  const secPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, secPanel);
  T(secPanel, 0, -192, 'FROM SECANT CHORD TO TANGENT  (y = x²)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate mapping: x in [0..4.6] -> sx=82, ox=-320; y in [0..20] -> sy=15.5, oy=180
  const gx = x => -320 + x * 82;
  const gy = y => 180 - y * 15.5;
  const ax = ep5Axes(secPanel, { x0: -340, x1: 80, y0: -155, y1: 200, ox: gx(0), oy: gy(0), grid: 82 });

  // Parabola y = x^2 for x in [0..4.4]
  const pPts = [];
  for (let i = 0; i <= 36; i++) {
    const xv = (4.4 * i) / 36;
    pPts.push([gx(xv), gy(xv * xv)]);
  }
  E('path', { d: openPath(pPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, ax);
  T(ax, gx(1.3), gy(18.2), 'y = x²', { size: 22, weight: 800, fill: '#38BDF8' });

  // True tangent at x = 3: y = 6x - 9 (from x=1.5 y=0 to x=4.5 y=18)
  const tangLine = E('line', {
    x1: gx(1.5), y1: gy(0), x2: gx(4.5), y2: gy(18),
    stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round',
  }, ax);

  // Dynamic secant line & triangle
  const secLine = E('line', { x1: gx(1.5), y1: gy(0), x2: gx(4.3), y2: gy(18), stroke: '#FB7185', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, ax);
  const triH = E('line', { x1: gx(3), y1: gy(9), x2: gx(4.2), y2: gy(9), stroke: '#94A3B8', 'stroke-width': 2.2, 'stroke-dasharray': '4 4' }, ax);
  const triV = E('line', { x1: gx(4.2), y1: gy(9), x2: gx(4.2), y2: gy(17.64), stroke: '#94A3B8', 'stroke-width': 2.2, 'stroke-dasharray': '4 4' }, ax);
  const dotP = E('circle', { cx: gx(3), cy: gy(9), r: 7, fill: '#FFE45C', stroke: '#0D1528', 'stroke-width': 2.5 }, ax);
  const dotQ = E('circle', { cx: gx(4.2), cy: gy(17.64), r: 7, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 2.2 }, ax);
  T(ax, gx(3) - 16, gy(9) - 10, 'P(3, 9)', { size: 21, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const lblQ = T(ax, gx(4.2) - 14, gy(17.64) - 12, 'Q(3 + h)', { size: 20, weight: 800, anchor: 'end', fill: '#FDA4AF' });

  // Right-side live readout box inside secPanel
  const rd = G(secPanel);
  E('rect', { x: 96, y: -146, width: 256, height: 342, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2.5 }, rd);
  T(rd, 224, -108, 'Chord gradient:', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(rd, 224, -72, '((3 + h)² − 9) / h', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rd, 224, -34, '= (6h + h²) / h', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(rd, 224, 4, '= 6 + h', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 120, y1: 26, x2: 328, y2: 26, stroke: '#475569', 'stroke-width': 2 }, rd);
  const liveH = T(rd, 224, 68, 'h = 1.20', { size: 24, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const liveM = T(rd, 224, 108, 'm = 7.20', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const limBadge = G(rd);
  E('rect', { x: 112, y: 128, width: 224, height: 50, rx: 12, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 2.5 }, limBadge);
  T(limBadge, 224, 161, 'h → 0 :  m = 6 = 2(3)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Power rule card */
  const cRule = ep5Eq(d.fg, 'y = axⁿ   →   dy/dx = naxⁿ⁻¹', {
    w: 710, size: 38, stroke: YM11.gold, color: '#FFE45C',
    tab: 'POWER RULE', tabCol: '#0284C7',
    sub: 'Multiply by the power, then subtract 1 from the power.\nLinear: **d/dx(kx) = k**   ·   Constants (**−17**, **π²**): **d/dx(c) = 0**',
  });

  /* E-S-I card */
  const cEsi = ym11Card(d.fg, '**E–S–I BEFORE dy/dx**  (Edexcel 4MA1 Golden Rule)\n• **E**xpand brackets first\n• **S**plit fractions over a single denominator\n• **I**ndex form **axⁿ** for reciprocals (extension: roots) — THEN differentiate!', {
    w: 710, size: 26, stroke: YM11.sky, boldFill: '#FFE45C', tab: 'GOLDEN RULE', tabCol: '#0369A1',
  });

  /* 3-row rewrite table */
  const tSteps = ym11Steps(d.fg, 'REWRITE IN INDEX FORM FIRST, THEN DIFFERENTIATE', [
    ['5 / x²', 'y = **5x⁻²**   →   dy/dx = **−10x⁻³ = −10/x³**'],
    ['6√x', 'y = **6x^(1/2)**   →   dy/dx = **3x^(−1/2) = 3/√x**'],
    ['(2x−3)(x+4)', 'y = **2x² + 5x − 12**   →   dy/dx = **4x + 5**'],
  ], { w: 760, stroke: YM11.violet });

  /* Negative index & fraction split compare */
  const cmpNeg = ym11Compare(d.fg,
    { title: '✗ COMMON TRAPS', body: '(x³ − 4)/x² → **3x² / 2x** (illegal!)\n\nd/dx(4x⁻²) → **−8x⁻¹** (added 1!)', col: YM11.bad },
    { title: '✓ REWRITE & SUBTRACT 1', body: 'Split: y = **x − 4x⁻²**\ndy/dx = **1 + 8x⁻³**\n\n−2 − 1 = **−3** → **−8x⁻³**!', col: YM11.good },
    { w: 740 }
  );

  /* Worked example 1: negative powers & splitting fraction */
  const w1 = ym11Steps(d.fg, 'WORKED:  y = (2x⁴ − 5x + 6) / x²', [
    ['1. SPLIT', 'y = 2x⁴/x² − 5x/x² + 6/x²   (still **y =**!)'],
    ['2. INDEX', 'y = **2x² − 5x⁻¹ + 6x⁻²**'],
    ['3. DIFF', 'Switch to **dy/dx = 4x + 5x⁻² − 12x⁻³**'],
    ['4. TIDY', 'dy/dx = **4x + 5/x² − 12/x³**'],
  ], { w: 760, stroke: '#56D69B' });

  /* Worked example 2: roots */
  const w2 = ym11Steps(d.fg, 'EXTENSION:  y = 8√x − 3x² + 9', [
    ['1. INDEX', 'y = **8x^(1/2) − 3x² + 9**'],
    ['2. POWER', 'dy/dx = (1/2)(8)x^(1/2 − 1) − 2(3)x + **0**'],
    ['3. SIMPLIFY', 'dy/dx = **4x^(−1/2) − 6x = 4/√x − 6x**'],
  ], { w: 760, stroke: YM11.gold });

  /* shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('limit') - 0.05, { set: 'stage', cast: { grad: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('rule') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('esi') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 430, s: 1.06, mood: 'smug' } } })
    .shot(at('table') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('negtrap') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 430, s: 1.05, mood: 'annoyed' } } })
    .shot(at('work1') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } });

  d.pop(secPanel, at('chord') + 0.05, end('limit') + 0.2, 770, 385);
  d.pop(cRule, at('rule') + 0.06, end('rule') + 0.2, 765, 360);
  d.pop(cEsi, at('esi') + 0.06, end('esi') + 0.2, 780, 360);
  d.pop(tSteps, at('table') + 0.06, end('table') + 0.2, 765, 375);
  d.pop(cmpNeg, at('negtrap') + 0.06, end('negtrap') + 0.2, 780, 370);
  d.pop(w1, at('work1') + 0.06, end('work1') + 0.2, 765, 380);
  d.pop(w2, at('work2') + 0.06, end('work2') + 0.25, 765, 375);

  return t => {
    d.upd(t);

    // Animate h shrinking from 1.25 down to 0.02 across chord -> limit
    const ph = P(t, at('limit') + 0.05, Math.max(1.2, (end('limit') - at('limit')) * 0.65), ease);
    const h = lerp(1.25, 0.01, ph);
    const xq = 3 + h, yq = xq * xq;
    const m = 6 + h;
    // Extend secant line cleanly across x in [1.6 .. 4.35]
    const xA = 1.6, yA = 9 + m * (xA - 3);
    const xB = Math.min(4.45, 3 + (19.5 - 9) / m), yB = 9 + m * (xB - 3);
    attr(secLine, 'x1', gx(xA)); attr(secLine, 'y1', gy(yA));
    attr(secLine, 'x2', gx(xB)); attr(secLine, 'y2', gy(yB));
    attr(dotQ, 'cx', gx(xq)); attr(dotQ, 'cy', gy(yq));
    attr(lblQ, 'x', gx(xq) - 12); attr(lblQ, 'y', gy(yq) - 12);
    op(lblQ, h > 0.2 ? 1 : clamp((h - 0.05) / 0.15));
    attr(triH, 'x2', gx(xq));
    attr(triV, 'x1', gx(xq)); attr(triV, 'x2', gx(xq)); attr(triV, 'y2', gy(yq));
    op(triH, h > 0.15 ? 1 : 0); op(triV, h > 0.15 ? 1 : 0);
    op(tangLine, ph > 0.5 ? clamp((ph - 0.5) * 2) : 0);
    setText(liveH, h < 0.04 ? 'h → 0' : `h = ${h.toFixed(2)}`);
    setText(liveM, h < 0.04 ? 'm = 6.00' : `m = ${m.toFixed(2)}`);
    op(limBadge, P(t, mid('limit', 0.45), 0.35, linear));

    tSteps.step(
      P(t, mid('table', 0.08), 0.3, linear) +
      P(t, mid('table', 0.38), 0.3, linear) +
      P(t, mid('table', 0.68), 0.3, linear)
    );
    w1.step(
      P(t, mid('work1', 0.08), 0.25, linear) +
      P(t, mid('work1', 0.32), 0.25, linear) +
      P(t, mid('work1', 0.58), 0.25, linear) +
      P(t, mid('work1', 0.80), 0.25, linear)
    );
    w2.step(
      P(t, mid('work2', 0.12), 0.3, linear) +
      P(t, mid('work2', 0.46), 0.3, linear) +
      P(t, mid('work2', 0.74), 0.3, linear)
    );
  };
});
