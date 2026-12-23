/* Scene 4: Cubic, reciprocal & exponential graphs + graphical equation solving.
   SHOWPIECE 1 2x2 curve-family gallery with red dashed asymptotes -> cubic smooth curve & repeated-root bounce ->
   shifted reciprocal asymptotes -> exponential (0, 6) & (3, 48) + Carbon-14 ->
   SHOWPIECE 2 animated graphical solve overlaying y = 2x + 3 onto plotted y = x^3 - 4x + 1 -> worked y = 2x - 3. */
scene('curves', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* SHOWPIECE 1: 2x2 Animated Curve Family Gallery */
  const gal = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, gal);
  T(gal, 0, -194, 'FOUR CURVE FAMILIES & THEIR ASYMPTOTES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeBox = (cx, cy, title, col, xAxisY) => {
    const ay = xAxisY !== undefined ? xAxisY : 18;
    const b = G(gal); tr(b, cx, cy);
    E('rect', { x: -168, y: -86, width: 336, height: 172, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -56, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -140, y1: ay, x2: 140, y2: ay, stroke: '#64748B', 'stroke-width': 1.8 }, b);
    E('line', { x1: 0, y1: -38, x2: 0, y2: 72, stroke: '#64748B', 'stroke-width': 1.8 }, b);
    return b;
  };

  // 1. Cubic S-wave
  const bCub = makeBox(-180, -76, 'Cubic:  y = ax³ + …  (a > 0)', '#A78BFA', 18);
  const pCub = E('path', {
    d: 'M-112,68 C-62,-40 -26,-34 0,18 C26,70 62,64 112,-36',
    fill: 'none', stroke: '#A78BFA', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, bCub);

  // 2. Reciprocal k/x
  const bRec = makeBox(180, -76, 'Reciprocal:  y = k/x  (k > 0)', '#14B8A6', 18);
  E('line', { x1: -140, y1: 18, x2: 140, y2: 18, stroke: '#EF4444', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, bRec);
  E('line', { x1: 0, y1: -38, x2: 0, y2: 72, stroke: '#EF4444', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, bRec);
  const pRec1 = E('path', { d: 'M12,-34 Q20,8 130,11', fill: 'none', stroke: '#2DD4BF', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, bRec);
  const pRec2 = E('path', { d: 'M-130,25 Q-20,28 -12,70', fill: 'none', stroke: '#2DD4BF', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, bRec);

  // 3. Squared reciprocal k/x^2 (x-axis at y=46 is also horizontal asymptote y=0)
  const bSqR = makeBox(-180, 114, 'Squared Reciprocal:  y = k/x²', '#38BDF8', 46);
  E('line', { x1: -140, y1: 46, x2: 140, y2: 46, stroke: '#EF4444', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, bSqR);
  E('line', { x1: 0, y1: -38, x2: 0, y2: 72, stroke: '#EF4444', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, bSqR);
  const pSq1 = E('path', { d: 'M12,-34 Q22,34 132,40', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, bSqR);
  const pSq2 = E('path', { d: 'M-132,40 Q-22,34 -12,-34', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, bSqR);

  // 4. Exponential a * b^x (x-axis at y=50 is horizontal asymptote y=0; crosses (0, a) above axis)
  const bExp = makeBox(180, 114, 'Exponential:  y = a · bˣ  (b > 1)', '#F5B731', 50);
  E('line', { x1: -140, y1: 50, x2: 140, y2: 50, stroke: '#EF4444', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, bExp);
  const pExp = E('path', { d: 'M-128,45.3 C-106.7,43.9 -85.3,42.1 -64,38.9 C-42.7,35.8 -21.3,31.4 0,24 C14.7,18.9 29.3,12.4 44,3.3 C58.7,-5.9 73.3,-17.6 88,-34', fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, bExp);
  E('circle', { cx: 0, cy: 24, r: 5.5, fill: '#FFE45C', stroke: '#0D1528', 'stroke-width': 2 }, bExp);
  T(bExp, 12, 34, '(0, a)', { size: 19, weight: 800, fill: '#FFE45C' });

  T(gal, 0, 222, 'Red dashed lines = asymptotes (never touched). A cubic has none!', { size: 19, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  /* Cubic note card */
  const cCubic = ym11Card(d.fg, '**Cubic  y = ax³ + bx² + cx + d:**\n• **a > 0**: rises bottom-left → top-right (up to 3 roots, 2 turning pts)\n• Repeated factor **(x + 2)(x − 1)²**: **bounces** off x-axis at **x = 1**\n• Always draw a **smooth curve** — NEVER ruler segments!', {
    w: 710, size: 25, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'CUBIC RULES', tabCol: '#6D28D9',
  });

  /* Shifted reciprocal asymptotes card */
  const cRecip = ym11Card(d.fg, '**Shifted Reciprocal:   y = k / (x − p) + q**\n• Vertical asymptote: **x = p**   (denominator = 0)\n• Horizontal asymptote: **y = q**   (as x → ±∞)\n✗ NEVER join the two separate branches across **x = p**!', {
    w: 710, size: 26, stroke: YM11.rose, boldFill: '#56D69B', tab: 'ASYMPTOTE POLICE', tabCol: '#BE123C',
  });

  /* Exponential worked example card */
  const expSteps = ym11Steps(d.fg, 'EXTENSION:  y = a · bˣ  THROUGH (0, 6) & (3, 48)', [
    ['1. Y-INT', 'At (0, 6):  6 = a · b⁰ = a  →  **a = 6**'],
    ['2. SUB PT 2', 'At (3, 48):  48 = **6 · b³**'],
    ['3. SOLVE b', 'b³ = 48 ÷ 6 = **8**  →  **b = ∛8 = 2**'],
    ['4. REAL LIFE', 'Carbon-14 decay approaches asymptote **M = 0**'],
  ], { w: 760, stroke: YM11.gold });

  /* SHOWPIECE 2: Animated Graphical Equation Solve (y = x^3 - 4x + 1 with y = 2x + 3) */
  const gSolve = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, gSolve);
  T(gSolve, 0, -190, 'GRAPHICAL SOLVE:  MATCH YOUR PLOTTED CURVE!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate mapping: x in [-3..3.2] -> scaleX=60, ox=-155; y in [-8..10] -> scaleY=15, oy=52
  const gx = x => -155 + x * 60;
  const gy = y => 52 - y * 15;
  const axS = ep4Axes(gSolve, { x0: -345, x1: 50, y0: -145, y1: 195, ox: gx(0), oy: gy(0), grid: 60 });

  // Plotted cubic y = x^3 - 4x + 1 for x in [-2.35..2.70] so it passes cleanly through all 3 intersections
  const cPts = [];
  for (let i = 0; i <= 44; i++) {
    const xv = -2.35 + (5.05 * i) / 44;
    const yv = xv * xv * xv - 4 * xv + 1;
    cPts.push([gx(xv), gy(yv)]);
  }
  E('path', { d: openPath(cPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, axS);
  T(axS, -335, -118, 'y = x³ − 4x + 1', { size: 20, weight: 800, fill: '#38BDF8' });

  // Straight line y = 2x + 3 from x = -2.5 (y=-2) to x = 2.7 (y=8.4)
  const lineG = E('path', {
    d: `M${gx(-2.5).toFixed(1)},${gy(-2).toFixed(1)} L${gx(2.7).toFixed(1)},${gy(8.4).toFixed(1)}`,
    fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, axS);
  const lineLbl = T(axS, gx(1.1), gy(9.2), 'y = 2x + 3', { size: 21, weight: 800, fill: '#FFE45C' });

  // Real roots of x^3 - 6x - 2 = 0: approx -2.26, -0.34, +2.60
  const interG = G(axS);
  [-2.26, -0.34, 2.60].forEach(rxv => {
    const ryv = 2 * rxv + 3;
    E('line', { x1: gx(rxv), y1: gy(ryv), x2: gx(rxv), y2: gy(0), stroke: '#56D69B', 'stroke-width': 2.2, 'stroke-dasharray': '4 4' }, interG);
    E('circle', { cx: gx(rxv), cy: gy(ryv), r: 6.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, interG);
  });

  // Right-side algebraic match card inside gSolve
  const algBox = G(gSolve);
  E('rect', { x: 74, y: -142, width: 280, height: 325, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2.5 }, algBox);
  T(algBox, 214, -104, 'Target equation:', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(algBox, 214, -68, 'x³ − 6x − 2 = 0', { size: 24, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(algBox, 214, -22, '+ (2x + 3) both sides ↓', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(algBox, 214, 22, 'x³ − 4x + 1 = 2x + 3', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 96, y: 52, width: 236, height: 54, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 2.5 }, algBox);
  T(algBox, 214, 87, 'Draw y = 2x + 3!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(algBox, 214, 152, 'Read ONLY x-values!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Worked example 2 for graphical solve */
  const gwCard = ym11Card(d.fg, '**Plotted:**  y = **x³ − 3x² + 2**\n**Solve:**  x³ − 3x² − 2x + 5 = 0\nAdd **2x − 3** to both sides →  **x³ − 3x² + 2 = 2x − 3**\n✓ Draw **y = 2x − 3**  ·  Give **x-coordinates ONLY**!', {
    w: 710, size: 26, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'WORKED EXAMPLE', tabCol: '#15803D',
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('cubicnote') - 0.05, { set: 'room', cast: { grad: { x: 195, y: 475, s: 0.92, mood: 'neutral' } } })
    .shot(at('recipshift') - 0.05, { conf: 'bound', cast: { bound: { x: 250, y: 435, s: 1.06, mood: 'annoyed' } } })
    .shot(at('expwork') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('graphdisc') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('graphwork') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'smug' } } });

  d.pop(gal, at('asymp') + 0.05, end('asymp') + 0.2, 770, 385);
  d.pop(cCubic, at('cubicnote') + 0.06, end('cubicnote') + 0.2, 765, 360);
  d.pop(cRecip, at('recipshift') + 0.06, end('recipshift') + 0.2, 780, 360);
  d.pop(expSteps, at('expwork') + 0.06, end('expwork') + 0.2, 765, 380);
  d.pop(gSolve, at('graphdisc') + 0.05, end('graphdisc') + 0.2, 770, 385);
  d.pop(gwCard, at('graphwork') + 0.06, end('graphwork') + 0.25, 765, 360);

  return t => {
    d.upd(t);
    // Draw the 4 curves progressively in the gallery
    const p1 = P(t, mid('asymp', 0.14), 0.55, easeOut);
    attr(pCub, 'stroke-dashoffset', (1 - p1).toFixed(4));
    const p2 = P(t, mid('asymp', 0.34), 0.55, easeOut);
    attr(pRec1, 'stroke-dashoffset', (1 - p2).toFixed(4));
    attr(pRec2, 'stroke-dashoffset', (1 - p2).toFixed(4));
    const p3 = P(t, mid('asymp', 0.54), 0.55, easeOut);
    attr(pSq1, 'stroke-dashoffset', (1 - p3).toFixed(4));
    attr(pSq2, 'stroke-dashoffset', (1 - p3).toFixed(4));
    const p4 = P(t, mid('asymp', 0.72), 0.55, easeOut);
    attr(pExp, 'stroke-dashoffset', (1 - p4).toFixed(4));

    // Exponential steps
    expSteps.step(
      P(t, mid('expwork', 0.12), 0.3, linear) +
      P(t, mid('expwork', 0.38), 0.3, linear) +
      P(t, mid('expwork', 0.62), 0.3, linear) +
      P(t, mid('expwork', 0.80), 0.3, linear)
    );

    // Graphical solve straight line draw + intersection drop-lines
    const pLine = P(t, mid('graphdisc', 0.44), 0.75, easeOut);
    attr(lineG, 'stroke-dashoffset', (1 - pLine).toFixed(4));
    op(lineLbl, P(t, mid('graphdisc', 0.55), 0.25, linear));
    op(interG, P(t, mid('graphdisc', 0.68), 0.35, linear));
  };
});
