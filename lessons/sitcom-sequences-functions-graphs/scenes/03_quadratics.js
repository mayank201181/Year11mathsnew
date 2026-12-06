/* Scene 3: Quadratics, turning points & perpendicular lines.
   SHOWPIECE 1 four-landmark parabola y = x^2 - 4x - 5 -> completing the square with a != 1 (2x^2 - 12x + 11) ->
   SHOWPIECE 2 animated 90-degree anticlockwise rotation proving m_1 m_2 = -1 -> Flip It & Switch It + normal ->
   worked perpendicular bisector of A(-2, 7) and B(4, 3) in ax + by + c = 0 form. */
scene('quadratics', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad');

  /* SHOWPIECE 1: Four-Landmark Parabola y = x^2 - 4x - 5 = (x - 2)^2 - 9 */
  const paraPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, paraPanel);
  T(paraPanel, 0, -190, 'FOUR LANDMARKS:  y = x² − 4x − 5 = (x − 2)² − 9', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate mapping: x in [-2.5..6.5] -> scaleX = 56, ox = -120; y in [-10..4] -> scaleY = 22, oy = -42
  const px = x => -120 + x * 56;
  const py = y => -42 - y * 22;
  const axP = ep4Axes(paraPanel, { x0: -320, x1: 310, y0: -145, y1: 190, ox: px(0), oy: py(0), grid: 56 });

  // Build smooth parabola path for x from -1.6 to 5.6
  const pPts = [];
  for (let i = 0; i <= 36; i++) {
    const xv = -1.6 + (7.2 * i) / 36;
    const yv = xv * xv - 4 * xv - 5;
    pPts.push([px(xv), py(yv)]);
  }
  const paraPath = E('path', {
    d: openPath(pPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 5,
    'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, axP);

  // Landmarks
  const lmYint = G(axP);
  E('circle', { cx: px(0), cy: py(-5), r: 7.5, fill: '#14B8A6', stroke: '#FFFFFF', 'stroke-width': 2 }, lmYint);
  T(lmYint, px(0) - 14, py(-5) + 6, '(0, −5)', { size: 21, weight: 800, anchor: 'end', fill: '#5EEAD4' });

  const lmRoots = G(axP);
  E('circle', { cx: px(-1), cy: py(0), r: 7.5, fill: '#F43F5E', stroke: '#FFFFFF', 'stroke-width': 2 }, lmRoots);
  T(lmRoots, px(-1) - 14, py(0) - 14, '(−1, 0)', { size: 21, weight: 800, anchor: 'end', fill: '#FDA4AF' });
  E('circle', { cx: px(5), cy: py(0), r: 7.5, fill: '#F43F5E', stroke: '#FFFFFF', 'stroke-width': 2 }, lmRoots);
  T(lmRoots, px(5) + 14, py(0) - 14, '(5, 0)', { size: 21, weight: 800, anchor: 'start', fill: '#FDA4AF' });

  const lmSym = G(axP);
  E('line', { x1: px(2), y1: -140, x2: px(2), y2: 185, stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, lmSym);
  T(lmSym, px(2) + 10, -118, 'x = 2', { size: 21, weight: 800, fill: '#C4B5FD' });
  E('circle', { cx: px(2), cy: py(-9), r: 9, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2.5 }, lmSym);
  T(lmSym, px(2) + 16, py(-9) + 10, 'Min vertex (2, −9)', { size: 22, weight: 800, fill: '#FFE45C' });

  T(paraPanel, 0, 212, 'a > 0 → U-shape minimum  ·  roots average to x = 2', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* Completing the square with a != 1 */
  const ctsSteps = ym11Steps(d.fg, 'TURNING POINT (a ≠ 1):  y = 2x² − 12x + 11', [
    ['1. FACTOR 2', 'y = **2(x² − 6x) + 11**   (first two terms only!)'],
    ['2. COMPLETE', 'y = **2[(x − 3)² − 9] + 11**'],
    ['3. DISTRIBUTE', '2(x − 3)² **− 18** + 11 = **2(x − 3)² − 7**'],
    ['4. VERTEX', 'Flip inside, keep outside → **Min (3, −7)**'],
  ], { w: 760, stroke: YM11.violet });

  /* SHOWPIECE 2: Animated 90-degree Perpendicular Rotation */
  const rotPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, rotPanel);
  T(rotPanel, 0, -190, 'WHY PERPENDICULAR GRADIENTS MULTIPLY TO −1', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Origin at (-80, 125), 1 unit = 62 px
  const rx = x => -80 + x * 62;
  const ry = y => 125 - y * 62;
  const axR = ep4Axes(rotPanel, { x0: -280, x1: 250, y0: -145, y1: 185, ox: rx(0), oy: ry(0), grid: 62 });

  // Original segment (0,0) -> (3,1)
  E('line', { x1: rx(0), y1: ry(0), x2: rx(3), y2: ry(1), stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, axR);
  E('circle', { cx: rx(3), cy: ry(1), r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, axR);
  T(axR, rx(3) + 12, ry(1) + 8, '(3, 1)', { size: 22, weight: 800, fill: '#38BDF8' });
  T(axR, rx(1.7), ry(0.15), 'm₁ = 1/3', { size: 22, weight: 800, fill: '#38BDF8' });

  // Rotating ghost segment around origin (rx(0), ry(0))
  const rotArm = G(axR);
  E('line', { x1: 0, y1: 0, x2: 3 * 62, y2: -1 * 62, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, rotArm);
  E('circle', { cx: 3 * 62, cy: -1 * 62, r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, rotArm);

  // Right angle marker & landed label (-1, 3)
  const perpDone = G(axR);
  T(perpDone, rx(-1) - 14, ry(3) + 8, '(−1, 3)', { size: 22, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(perpDone, rx(-0.4), ry(2.1), 'm₂ = −3', { size: 22, weight: 800, anchor: 'start', fill: '#56D69B' });
  // Small 90-degree square aligned with vectors (3,1) and (-1,3) normalized by ~22 px
  const u1x = (3 / Math.hypot(3, 1)) * 22, u1y = -(1 / Math.hypot(3, 1)) * 22;
  const u2x = (-1 / Math.hypot(3, 1)) * 22, u2y = -(3 / Math.hypot(3, 1)) * 22;
  E('path', {
    d: `M${(rx(0) + u1x).toFixed(1)},${(ry(0) + u1y).toFixed(1)} L${(rx(0) + u1x + u2x).toFixed(1)},${(ry(0) + u1y + u2y).toFixed(1)} L${(rx(0) + u2x).toFixed(1)},${(ry(0) + u2y).toFixed(1)}`,
    fill: 'none', stroke: '#FFE45C', 'stroke-width': 3,
  }, perpDone);
  const prodBadge = ep4Pill(perpDone, '(1/3) × (−3) = −1   ⇒   m₁ m₂ = −1', { size: 22, stroke: '#FFE45C', color: '#FFE45C' });
  tr(prodBadge, 145, -75);

  /* Flip It & Switch It + Normal */
  const cPerp = ym11Card(d.fg, '**Flip It & Switch It:**  m₂ = **−1 / m₁**\nPerpendicular to **2/5** → **−5/2**   (✗ never −2/5 or +5/2!)\n**Normal:** line at **90°** to tangent · **y − y₁ = m(x − x₁)**', {
    w: 710, size: 27, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'PERPENDICULAR RULE', tabCol: '#15803D',
  });

  /* Worked perpendicular bisector */
  const biSteps = ym11Steps(d.fg, 'PERPENDICULAR BISECTOR OF A(−2, 7) & B(4, 3)', [
    ['1. MIDPOINT', 'M = ((−2 + 4)/2, (7 + 3)/2) = **(1, 5)**'],
    ['2. GRADIENT', 'm_AB = (3 − 7)/(4 − (−2)) = −4/6 = **−2/3**'],
    ['3. FLIP/SIGN', 'm_⊥ = **+3/2**   →   y − 5 = **(3/2)(x − 1)**'],
    ['4. INTEGERS', '2y − 10 = 3x − 3  →  **3x − 2y + 7 = 0**'],
  ], { w: 760, stroke: YM11.sky });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('ctsa1') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('ctsa2') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('perprot') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('perprule') - 0.05, { conf: 'ananya', cast: { ananya: { x: 250, y: 440, s: 1.05, mood: 'happy' } } })
    .shot(at('bisect1') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 495, s: 0.92, mood: 'neutral' } } })
    .shot(at('bisect2') - 0.05, { set: 'room', cast: { grad: { x: 195, y: 475, s: 0.92, mood: 'happy' } } });

  d.pop(paraPanel, at('landmarks') + 0.05, end('landmarks') + 0.2, 770, 385);
  d.pop(ctsSteps, at('ctsa1') + 0.06, end('ctsa2') + 0.2, 765, 380);
  d.pop(rotPanel, at('perprot') + 0.05, end('perprot') + 0.2, 770, 385);
  d.pop(cPerp, at('perprule') + 0.06, end('perprule') + 0.2, 780, 360);
  d.pop(biSteps, at('bisect1') + 0.06, end('bisect2') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    // Draw parabola & reveal 4 landmarks sequentially
    const pCurve = P(t, mid('landmarks', 0.08), 0.9, easeOut);
    attr(paraPath, 'stroke-dashoffset', (1 - pCurve).toFixed(4));
    op(lmYint, P(t, mid('landmarks', 0.32), 0.28, linear));
    op(lmRoots, P(t, mid('landmarks', 0.50), 0.28, linear));
    op(lmSym, P(t, mid('landmarks', 0.68), 0.3, linear));

    // Completing the square steps
    if (t < at('ctsa2')) {
      ctsSteps.step(P(t, mid('ctsa1', 0.24), 0.35, linear) + P(t, mid('ctsa1', 0.62), 0.35, linear));
    } else {
      ctsSteps.step(2 + P(t, mid('ctsa2', 0.14), 0.35, linear) + P(t, mid('ctsa2', 0.56), 0.35, linear));
    }

    // Animate 90-degree anticlockwise rotation (SVG rotate -90 deg is anticlockwise!)
    const pRot = P(t, mid('perprot', 0.22), 1.25, ease);
    op(rotArm, pRot > 0.01 ? 1 : 0);
    tr(rotArm, rx(0), ry(0), 1, -90 * pRot);
    op(perpDone, P(t, mid('perprot', 0.62), 0.35, linear));

    // Perpendicular bisector steps
    if (t < at('bisect2')) {
      biSteps.step(P(t, mid('bisect1', 0.32), 0.35, linear) + P(t, mid('bisect1', 0.68), 0.35, linear));
    } else {
      biSteps.step(2 + P(t, mid('bisect2', 0.14), 0.35, linear) + P(t, mid('bisect2', 0.56), 0.35, linear));
    }
  };
});
