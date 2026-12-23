/* Scene 2: Gradients, tangents & normals.
   Gradient machine diagram -> SHOWPIECE plotted curve with tangent m_T and perpendicular 90-degree normal m_N ->
   animated 90-degree rotated gradient triangle proving m_T * m_N = -1 -> constant-m exam alert ->
   reverse gradient worked example -> normal equation worked example. */
scene('tangents', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* Gradient machine prop */
  const mach = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, mach);
  T(mach, 0, -130, 'THE GRADIENT MACHINE', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Input box -> Machine box -> Output box
  E('rect', { x: -320, y: -58, width: 148, height: 96, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: '#94A3B8', 'stroke-width': 3 }, mach);
  T(mach, -246, -18, 'INPUT', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(mach, -246, 20, 'x = a', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const arr1 = arrow(mach, -162, -10, -106, -10, { color: '#FFE45C', width: 5 });

  E('rect', { x: -96, y: -74, width: 204, height: 128, rx: 18, fill: 'rgba(6,182,212,0.2)', stroke: '#38BDF8', 'stroke-width': 4 }, mach);
  T(mach, 6, -24, 'dy/dx', { size: 42, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(mach, 6, 26, 'Gradient Formula', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const arr2 = arrow(mach, 118, -10, 174, -10, { color: '#56D69B', width: 5 });

  E('rect', { x: 184, y: -58, width: 144, height: 96, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, mach);
  T(mach, 256, -18, 'OUTPUT', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(mach, 256, 20, 'm_T', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });

  T(mach, 0, 116, 'Tangent shares m_T   ·   Normal cuts at 90° with m_N = −1 / m_T', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* SHOWPIECE: Curve + Tangent + Normal at P(2, 2) on y = x^3 - 5x + 4 */
  const tnPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, tnPanel);
  T(tnPanel, 0, -192, 'TANGENT & PERPENDICULAR NORMAL AT P(2, 2)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Clean visual geometry: place P at (-150, 32) with clear curve, slope ~0.85 visually so 90 deg is crisp & unmistakable!
  const axTN = ep5Axes(tnPanel, { x0: -340, x1: 55, y0: -145, y1: 195, ox: -295, oy: 155, grid: 65 });
  // Smooth rising curve passing through P(-150, 32) with visual tangent slope dy/dx = -0.85 (screen up-right)
  E('path', { d: 'M-285,118 Q-195,86 -150,32 T-70,-128', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, axTN);
  T(axTN, -252, -124, 'y = x³ − 5x + 4', { size: 20, weight: 800, fill: '#38BDF8' });
  T(axTN, -252, -102, '(near P, not to scale)', { size: 15, weight: 700, fill: '#94A3B8', font: FB });

  // Tangent line through P(-150, 32) with unit dir (0.64, -0.768) => perp unit dir (-0.768, -0.64)
  const px = -150, py = 32, tx = 0.64, ty = -0.768, nx = -0.768, ny = -0.64;
  const tLine = E('line', {
    x1: (px - tx * 165).toFixed(1), y1: (py - ty * 165).toFixed(1),
    x2: (px + tx * 185).toFixed(1), y2: (py + ty * 185).toFixed(1),
    stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, axTN);
  const tLbl = T(axTN, 52, 6, 'Tangent (m_T = 7)', { size: 19, weight: 800, anchor: 'end', fill: '#56D69B' });

  const nLine = E('line', {
    x1: (px + nx * 135).toFixed(1), y1: (py + ny * 135).toFixed(1),
    x2: (px - nx * 145).toFixed(1), y2: (py - ny * 145).toFixed(1),
    stroke: '#C084FC', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '9 6',
  }, axTN);
  const nLbl = T(axTN, -284, -76, 'Normal (m_N = −1/7)', { size: 19, weight: 800, fill: '#C084FC' });

  // Exact 90-degree square corner at P
  const s90 = 18;
  const sq90 = E('path', {
    d: `M${(px + tx * s90).toFixed(1)},${(py + ty * s90).toFixed(1)} L${(px + (tx + nx) * s90).toFixed(1)},${(py + (ty + ny) * s90).toFixed(1)} L${(px + nx * s90).toFixed(1)},${(py + ny * s90).toFixed(1)}`,
    fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.8,
  }, axTN);
  E('circle', { cx: px, cy: py, r: 7.5, fill: '#FFE45C', stroke: '#0D1528', 'stroke-width': 2.5 }, axTN);
  T(axTN, px - 26, py + 14, 'P(2, 2)', { size: 20, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Right-hand algebra box inside tnPanel
  const tnBox = G(tnPanel);
  E('rect', { x: 76, y: -146, width: 278, height: 342, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2.5 }, tnBox);
  T(tnBox, 215, -108, 'dy/dx = 3x² − 5', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tnBox, 215, -70, 'At x = 2:  m_T = 3(4) − 5 = 7', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tnTang = G(tnBox);
  E('rect', { x: 92, y: -44, width: 246, height: 84, rx: 12, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2.5 }, tnTang);
  T(tnTang, 215, -14, 'TANGENT', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(tnTang, 215, 22, 'y = 7x − 12', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const tnNorm = G(tnBox);
  E('rect', { x: 92, y: 58, width: 246, height: 112, rx: 12, fill: 'rgba(88,28,135,0.45)', stroke: '#C084FC', 'stroke-width': 2.5 }, tnNorm);
  T(tnNorm, 215, 88, 'NORMAL (m_N = −1/7)', { size: 18, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(tnNorm, 215, 122, 'y − 2 = (−1/7)(x − 2)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(tnNorm, 215, 154, 'x + 7y = 16', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Animated 90-degree rotated gradient triangle proving m_T * m_N = -1 */
  const rotPanel = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, rotPanel);
  T(rotPanel, 0, -154, 'WHY  m_T × m_N = −1 ?   ROTATE BY 90°!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Static original triangle on left
  const tOrig = G(rotPanel); tr(tOrig, -245, 42);
  E('polygon', { points: '0,0 74,0 74,-128', fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 4, 'stroke-linejoin': 'round' }, tOrig);
  T(tOrig, 37, 30, 'run = 1', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tOrig, 86, -56, 'rise = m_T', { size: 21, weight: 800, fill: '#56D69B' });

  arrow(rotPanel, -12, -24, 68, -24, { color: '#FFE45C', width: 5, bend: -28 });
  T(rotPanel, 28, -70, '90°', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Rotating copy on right (pivoting around origin of right triangle)
  const tRotWrap = G(rotPanel); tr(tRotWrap, 165, -34);
  const tRot = G(tRotWrap);
  E('polygon', { points: '0,0 74,0 74,-128', fill: 'rgba(192,132,252,0.28)', stroke: '#C084FC', 'stroke-width': 4, 'stroke-linejoin': 'round' }, tRot);
  const rotLabels = G(rotPanel);
  T(rotLabels, 185, 96, 'run = m_T   ·   rise = −1', { size: 22, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(rotLabels, 185, 136, 'm_N = −1 / m_T', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Exam alert compare */
  const cmpAlert = ym11Compare(d.fg,
    { title: '✗ ALGEBRA INSIDE m', body: 'y − 3 = **(2x − 6)**(x − 4)\n\nThat makes a quadratic — NOT a straight line!', col: YM11.bad },
    { title: '✓ CONSTANT NUMBER m', body: 'At x = 4: m_T = 2(4) − 6 = **2**\n\ny − 3 = **2**(x − 4)\nStraight line locked!', col: YM11.good },
    { w: 740 }
  );

  /* Reverse problem worked example */
  const revSteps = ym11Steps(d.fg, 'REVERSE:  y = x³ − 3x² − 5x + 12  WHERE GRADIENT = 4', [
    ['1. DIFF', 'dy/dx = **3x² − 6x − 5**'],
    ['2. SET = 4', '3x² − 6x − 5 = 4  →  **3x² − 6x − 9 = 0**'],
    ['3. SOLVE x', 'x² − 2x − 3 = (x − 3)(x + 1) = 0  →  **x = 3, −1**'],
    ['4. FIND y', 'Original y: **(3, −3)** and **(−1, 13)**'],
  ], { w: 760, stroke: YM11.sky });

  /* Normal worked example */
  const normSteps = ym11Steps(d.fg, 'NORMAL TO  y = x² − 6x + 11  AT  x = 4', [
    ['1. POINT', 'y₁ = 4² − 6(4) + 11 = **3**   →   **(4, 3)**'],
    ['2. TANGENT', 'dy/dx = 2x − 6   →   at x = 4, **m_T = 2**'],
    ['3. NORMAL', 'Perpendicular negative reciprocal: **m_N = −1/2**'],
    ['4. LINE', 'y − 3 = (−1/2)(x − 4)   →   **y = −(1/2)x + 5**'],
  ], { w: 760, stroke: YM11.violet });

  /* shots */
  d.shot(0, { set: 'stage', cast: { grad: { x: 190, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('disc1') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('disc2') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('whyperp') - 0.05, { set: 'stage', cast: { grad: { x: 190, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('alert') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 430, s: 1.06, mood: 'annoyed' } } })
    .shot(at('rev1') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('rev2') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('normex') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'smug' } } });

  d.pop(mach, at('machine') + 0.06, end('machine') + 0.2, 765, 365);
  d.pop(tnPanel, at('disc1') + 0.05, end('disc2') + 0.2, 770, 385);
  d.pop(rotPanel, at('whyperp') + 0.06, end('whyperp') + 0.2, 765, 375);
  d.pop(cmpAlert, at('alert') + 0.06, end('alert') + 0.2, 780, 370);
  d.pop(revSteps, at('rev1') + 0.06, end('rev2') + 0.2, 765, 380);
  d.pop(normSteps, at('normex') + 0.06, end('normex') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    arr1.set(P(t, mid('machine', 0.15), 0.35, easeOut));
    arr2.set(P(t, mid('machine', 0.42), 0.35, easeOut));

    // Tangent draws during disc1, Normal + 90-degree box appear during disc2
    const pT = P(t, mid('disc1', 0.45), 0.7, easeOut);
    attr(tLine, 'stroke-dashoffset', (1 - pT).toFixed(4));
    op(tLbl, P(t, mid('disc1', 0.65), 0.25, linear));
    op(tnTang, P(t, at('disc2') + 0.05, 0.3, linear));

    const pN = P(t, mid('disc2', 0.42), 0.45, linear);
    op(nLine, pN); op(nLbl, pN); op(sq90, pN); op(tnNorm, pN);

    // Rotate triangle smoothly from 0 deg to 90 deg clockwise during whyperp
    const pRot = P(t, mid('whyperp', 0.22), 1.1, ease);
    tr(tRot, 0, 0, 1, 90 * pRot);
    op(rotLabels, P(t, mid('whyperp', 0.62), 0.35, linear));

    revSteps.step(
      P(t, mid('rev1', 0.25), 0.3, linear) +
      P(t, mid('rev1', 0.65), 0.3, linear) +
      P(t, mid('rev2', 0.18), 0.3, linear) +
      P(t, mid('rev2', 0.60), 0.3, linear)
    );
    normSteps.step(
      P(t, mid('normex', 0.08), 0.25, linear) +
      P(t, mid('normex', 0.32), 0.25, linear) +
      P(t, mid('normex', 0.56), 0.25, linear) +
      P(t, mid('normex', 0.78), 0.25, linear)
    );
  };
});
