/* Scene 5: Quadratic inequalities & graphical regions.
   Busting -3 > x > 5 -> 4-step routine & critical values -> SHOWPIECE 1 animated dual parabola sketch
   ((x+3)(x-5) < 0 sandwich vs > 0 two tails) -> 2x² - 5x - 12 > 0 -> negative x² flip 15 + 2x - x² >= 0
   -> strict integers & rocket envelope -> SHOWPIECE 2 animated graphical feasible region R grid. */
scene('inequalities', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* 1. Crime bust card */
  const cBust = ym11Card(d.fg, '**(x + 3)(x − 5) > 0**\n✗  Never write **−3 > x > 5** or apply **±√** across **>**!\n**Test x = −4:**  (−4 + 3)(−4 − 5) = (−1)(−9) = **+9 > 0 ✔**\nSo **x = −4** IS a solution — ALWAYS sketch the parabola!', {
    w: 710, size: 25, stroke: YM11.rose, boldFill: '#56D69B', tab: 'TEST IT!', tabCol: '#BE123C',
  });

  /* 2. 4-step routine & critical values */
  const cRoutine = ym11Steps(d.fg, '4-STEP QUADRATIC INEQUALITY ROUTINE', [
    ['1. a > 0', 'Rearrange to **0** with **a > 0** (× negative **FLIPS** < / >!)'],
    ['2. ROOTS', 'Solve **ax² + bx + c = 0** for **critical values** **r₁ < r₂**'],
    ['3. SKETCH', 'Draw U-shaped parabola crossing x-axis at **r₁** and **r₂**'],
    ['4. READ', '**< 0** = 1 valley sandwich  ·  **> 0** = 2 outer tails (**or**)'],
  ], { w: 760, stroke: YM11.sky });

  /* 3. SHOWPIECE 1: Animated Dual Parabola Sketch (< 0 linked sandwich vs > 0 gapped tails) */
  const pPanel = G(d.fg);
  E('rect', { x: -385, y: -236, width: 770, height: 472, rx: 22, fill: 'rgba(13,21,40,0.97)', stroke: YM11.gold, 'stroke-width': 4 }, pPanel);
  T(pPanel, 0, -194, 'WITH a > 0:   LESS = LINKED   ·   GREATER = GAPPED', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Parabola curve y_svg(x) = 14 + 0.015 * (62^2 - x^2); roots at x = ±62 (y = 14), vertex at (0, 71.7)
  const py = x => 14 + 0.015 * (3844 - x * x);
  const fullPts = [];
  for (let x = -105; x <= 105; x += 5) fullPts.push([x, py(x)]);
  const fullD = openPath(fullPts);

  // Shaded valley polygon for < 0 (x from -62 to 62 below y = 14)
  let valD = 'M-62,14';
  for (let x = -62; x <= 62; x += 4) valD += ` L${x},${py(x).toFixed(1)}`;
  valD += ' L62,14 Z';

  // Shaded outer arms polygons for > 0 (x from -105..-62 and 62..105 above y = 14)
  let armLD = 'M-105,14';
  for (let x = -105; x <= -62; x += 4) armLD += ` L${x},${py(x).toFixed(1)}`;
  armLD += ' L-62,14 Z';
  let armRD = 'M62,14';
  for (let x = 62; x <= 105; x += 4) armRD += ` L${x},${py(x).toFixed(1)}`;
  armRD += ' L105,14 Z';

  const makeHalf = (cx, title, col, isLess) => {
    const g = G(pPanel); tr(g, cx, 10);
    E('rect', { x: -176, y: -162, width: 352, height: 342, rx: 16, fill: 'rgba(30,41,59,0.85)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -124, title, { size: 23, weight: 800, anchor: 'middle', fill: col });
    // Shaded fill (animated opacity)
    const shade = G(g);
    if (isLess) {
      E('path', { d: valD, fill: col, opacity: 0.28 }, shade);
    } else {
      E('path', { d: armLD, fill: col, opacity: 0.28 }, shade);
      E('path', { d: armRD, fill: col, opacity: 0.28 }, shade);
    }
    // x-axis
    E('line', { x1: -152, y1: 14, x2: 152, y2: 14, stroke: '#94A3B8', 'stroke-width': 3 }, g);
    // Highlighted solution interval on x-axis
    const barG = G(g);
    if (isLess) {
      E('line', { x1: -62, y1: 14, x2: 62, y2: 14, stroke: col, 'stroke-width': 8, 'stroke-linecap': 'round' }, barG);
    } else {
      E('line', { x1: -148, y1: 14, x2: -62, y2: 14, stroke: col, 'stroke-width': 8, 'stroke-linecap': 'round' }, barG);
      E('line', { x1: 62, y1: 14, x2: 148, y2: 14, stroke: col, 'stroke-width': 8, 'stroke-linecap': 'round' }, barG);
      E('polygon', { points: '-154,14 -140,6 -140,22', fill: col }, barG);
      E('polygon', { points: '154,14 140,6 140,22', fill: col }, barG);
    }
    // U-shaped parabola curve
    const curv = E('path', {
      d: fullD, fill: 'none', stroke: '#F8FAFC', 'stroke-width': 4, 'stroke-linecap': 'round',
      pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
    }, g);
    // Open circles at critical values -3 and 5
    [-62, 62].forEach((rx, i) => {
      E('circle', { cx: rx, cy: 14, r: 8, fill: '#0D1528', stroke: col, 'stroke-width': 3.5 }, g);
      T(g, rx, -2, i === 0 ? '−3' : '5', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    });
    // Zone signs (+, -, +)
    T(g, -118, -32, '+', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, 0, 50, '−', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(g, 118, -32, '+', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
    // Result text
    T(g, 0, 120, isLess ? '−3 < x < 5' : 'x < −3  or  x > 5', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 154, isLess ? 'One connected sandwich' : 'Two separate tails (use "or"!)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { g, curv, shade, barG };
  };
  const pLeft = makeHalf(-190, '(x + 3)(x − 5) < 0', '#38BDF8', true);
  const pRight = makeHalf(190, '(x + 3)(x − 5) > 0', '#F06A8A', false);

  /* 4. Worked example 2x² - 5x - 12 > 0 */
  const cTails = ym11Steps(d.fg, 'OUTER TAILS:  2x² − 5x − 12 > 0', [
    ['1. a > 0', 'Already **a = 2 > 0** — no sign flip needed!'],
    ['2. ROOTS', '**(2x + 3)(x − 4) = 0**  →  roots **−1.5** and **4**'],
    ['3. ABOVE', 'U-parabola **> 0** lies outside: **x < −1.5  or  x > 4** ✔'],
  ], { w: 750, stroke: YM11.rose });

  /* 5. Negative x² flip card: 15 + 2x - x² >= 0 */
  const cFlip = ym11Steps(d.fg, 'NEGATIVE x² TRAP:  15 + 2x − x² ≥ 0', [
    ['× (−1)', '**FLIP ≥ to ≤**:  **x² − 2x − 15 ≤ 0**  (a = +1)'],
    ['FACTOR', '**(x − 5)(x + 3) ≤ 0**  →  roots **−3** and **5**'],
    ['VALLEY', 'On or below x-axis (≤):  **−3 ≤ x ≤ 5**  ✔'],
  ], { w: 750, stroke: YM11.violet });
  const flipStamp = ym11Stamp(d.fg, 'FLIP ≥ TO ≤!', '#F5B731');

  /* 6. Strict integers & rocket altitude envelope */
  const cInt = ym11Card(d.fg, '**Integer solutions:**  x² − 3x − 4 < 0  ⇒  **(x − 4)(x + 1) < 0**\nStrict **−1 < x < 4** excludes −1 and 4  ⇒  integers **0, 1, 2, 3**!\n**Real world:** Rocket safety envelopes use **t₁ < t < t₂** for time above min altitude!', {
    w: 710, size: 25, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'STRICT INTEGERS', tabCol: '#15803D',
  });

  /* 7. SHOWPIECE 2: Animated Graphical Linear Inequality Feasible-Region Grid */
  const regPanel = G(d.fg);
  E('rect', { x: -385, y: -236, width: 770, height: 472, rx: 22, fill: 'rgba(13,21,40,0.97)', stroke: YM11.teal, 'stroke-width': 4 }, regPanel);
  T(regPanel, 0, -194, 'GRAPHICAL INEQUALITIES — FEASIBLE REGION R', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate plane on left: x in [-1, 6], y in [-1, 6], scale 46, origin (-290, 138)
  const rx0 = -290, ry0 = 138, rs = 46;
  const rx = x => rx0 + x * rs;
  const ry = y => ry0 - y * rs;
  E('rect', { x: -358, y: -160, width: 368, height: 364, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#334155', 'stroke-width': 2 }, regPanel);
  for (let i = 0; i <= 5; i++) {
    E('line', { x1: rx(i), y1: -146, x2: rx(i), y2: 186, stroke: 'rgba(148,163,184,0.14)', 'stroke-width': 1 }, regPanel);
    E('line', { x1: -346, y1: ry(i), x2: -2, y2: ry(i), stroke: 'rgba(148,163,184,0.14)', 'stroke-width': 1 }, regPanel);
    if (i > 0) {
      T(regPanel, rx(i), ry(0) + 22, String(i), { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
      T(regPanel, rx(0) - 14, ry(i) + 5, String(i), { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
    }
  }
  E('line', { x1: -346, y1: ry(0), x2: -2, y2: ry(0), stroke: '#94A3B8', 'stroke-width': 2.5 }, regPanel);
  E('line', { x1: rx(0), y1: -146, x2: rx(0), y2: 186, stroke: '#94A3B8', 'stroke-width': 2.5 }, regPanel);
  T(regPanel, -8, ry(0) - 8, 'x', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(regPanel, rx(0) + 10, -130, 'y', { size: 17, weight: 700, fill: '#94A3B8', font: FB });

  // Shaded feasible triangle R: vertices (1, 0), (5, 0), (1, 4)
  const triPoly = E('polygon', {
    points: `${rx(1)},${ry(0)} ${rx(5)},${ry(0)} ${rx(1)},${ry(4)}`,
    fill: 'rgba(20,184,166,0.34)', stroke: 'none',
  }, regPanel);
  // Boundary 1: SOLID x = 1 (x >= 1)
  const bSolid1 = E('line', {
    x1: rx(1), y1: ry(-0.7), x2: rx(1), y2: ry(5.7),
    stroke: '#2DD4BF', 'stroke-width': 4.5, 'stroke-linecap': 'round',
  }, regPanel);
  // Boundary 2: SOLID y = 0 (y >= 0)
  const bSolid2 = E('line', {
    x1: rx(-0.7), y1: ry(0), x2: rx(5.7), y2: ry(0),
    stroke: '#2DD4BF', 'stroke-width': 4.5, 'stroke-linecap': 'round',
  }, regPanel);
  // Boundary 3: DASHED x + y = 5 (x + y < 5)
  const bDash = E('line', {
    x1: rx(-0.3), y1: ry(5.3), x2: rx(5.3), y2: ry(-0.3),
    stroke: '#F5B731', 'stroke-width': 4.5, 'stroke-dasharray': '12 8', 'stroke-linecap': 'round',
  }, regPanel);
  T(regPanel, rx(1) + 8, ry(5.1), 'x = 1', { size: 16, weight: 800, fill: '#2DD4BF' });
  T(regPanel, rx(3.7), ry(2.4), 'x + y = 5', { size: 16, weight: 800, fill: '#F5B731' });

  // Test point (0, 0) dot + label
  const testPt = G(regPanel); tr(testPt, rx(0), ry(0));
  E('circle', { r: 16, fill: glow('#38BDF8') }, testPt);
  E('circle', { r: 6.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, testPt);
  T(testPt, -12, 26, '(0,0)', { size: 15, weight: 800, anchor: 'end', fill: '#38BDF8' });

  // Bold R label at centroid (2.33, 1.33)
  const rMark = G(regPanel); tr(rMark, rx(2.3), ry(1.3));
  E('circle', { r: 24, fill: 'rgba(13,21,40,0.88)', stroke: '#FFE45C', 'stroke-width': 3 }, rMark);
  T(rMark, 0, 11, 'R', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right legend panel
  const rLeg = G(regPanel); tr(rLeg, 195, 18);
  E('rect', { x: -165, y: -178, width: 330, height: 364, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2.5 }, rLeg);
  T(rLeg, 0, -142, 'BOUNDARY RULE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Solid demo row
  E('line', { x1: -140, y1: -98, x2: -62, y2: -98, stroke: '#2DD4BF', 'stroke-width': 5 }, rLeg);
  T(rLeg, -46, -92, '≤ , ≥  =  SOLID', { size: 21, weight: 800, fill: '#2DD4BF' });
  // Dashed demo row
  E('line', { x1: -140, y1: -56, x2: -62, y2: -56, stroke: '#F5B731', 'stroke-width': 5, 'stroke-dasharray': '10 6' }, rLeg);
  T(rLeg, -46, -50, '< , >  =  DASHED', { size: 21, weight: 800, fill: '#F5B731' });
  T(rLeg, 0, -16, 'Extra ink under sign = solid line!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: -140, y1: 6, x2: 140, y2: 6, stroke: '#475569', 'stroke-width': 2 }, rLeg);
  T(rLeg, 0, 40, 'x ≥ 1  (solid)  ·  y ≥ 0  (solid)', { size: 18, weight: 800, anchor: 'middle', fill: '#2DD4BF', font: FB });
  T(rLeg, 0, 72, 'x + y < 5  (dashed)', { size: 19, weight: 800, anchor: 'middle', fill: '#F5B731', font: FB });
  const testBox = G(rLeg); tr(testBox, 0, 134);
  E('rect', { x: -144, y: -32, width: 288, height: 68, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, testBox);
  T(testBox, 0, -4, 'Test (0, 0): 0 + 0 < 5 ✔', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(testBox, 0, 24, 'Shade triangle & label R!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* shots */
  d.shot(0, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.05, mood: 'annoyed' } } })
    .shot(at('critdef') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('parabviz') - 0.05, { set: 'stage', cast: { grad: { x: 178, y: 485, s: 0.88, mood: 'smug' } } })
    .shot(at('tailsex') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('negflip') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.05, mood: 'shock' } } })
    .shot(at('integers') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('regiondef') - 0.05, { set: 'stage', cast: { bound: { x: 178, y: 485, s: 0.88, mood: 'happy' } } })
    .shot(at('regiontest') - 0.05, { set: 'stage', cast: { dr_tan: { x: 178, y: 495, s: 0.88, mood: 'happy' } } });

  d.pop(cBust, at('bust') + 0.06, end('bust') + 0.2, 785, 365);
  d.pop(cRoutine, at('critdef') + 0.06, end('critdef') + 0.2, 775, 375);
  d.pop(pPanel, at('parabviz') + 0.05, end('parabviz') + 0.22, 775, 385);
  d.pop(cTails, at('tailsex') + 0.06, end('tailsex') + 0.2, 775, 370);
  d.pop(cFlip, at('negflip') + 0.06, end('negflip') + 0.2, 785, 355);
  d.pop(cInt, at('integers') + 0.06, end('integers') + 0.2, 775, 365);
  d.pop(regPanel, at('regiondef') + 0.05, end('regiontest') + 0.25, 775, 385);

  return t => {
    d.upd(t);

    cRoutine.step(
      P(t, mid('critdef', 0.12), 0.3, linear) +
      P(t, mid('critdef', 0.42), 0.3, linear) +
      P(t, mid('critdef', 0.58), 0.3, linear) +
      P(t, mid('critdef', 0.64), 0.3, linear)
    );

    // SHOWPIECE 1: Animate dual parabolas
    const pDrawL = P(t, mid('parabviz', 0.06), 0.65, easeOut);
    attr(pLeft.curv, 'stroke-dashoffset', 1 - pDrawL);
    op(pLeft.shade, P(t, mid('parabviz', 0.34), 0.35, linear));
    op(pLeft.barG, P(t, mid('parabviz', 0.34), 0.35, linear));

    const pDrawR = P(t, mid('parabviz', 0.14), 0.65, easeOut);
    attr(pRight.curv, 'stroke-dashoffset', 1 - pDrawR);
    op(pRight.shade, P(t, mid('parabviz', 0.56), 0.35, linear));
    op(pRight.barG, P(t, mid('parabviz', 0.56), 0.35, linear));

    cTails.step(
      P(t, mid('tailsex', 0.14), 0.3, linear) +
      P(t, mid('tailsex', 0.38), 0.3, linear) +
      P(t, mid('tailsex', 0.60), 0.3, linear)
    );

    cFlip.step(
      P(t, mid('negflip', 0.22), 0.3, linear) +
      P(t, mid('negflip', 0.44), 0.3, linear) +
      P(t, mid('negflip', 0.62), 0.3, linear)
    );
    const showFl = t >= mid('negflip', 0.28) && t < end('negflip') + 0.2;
    if (showFl) {
      tr(flipStamp, 785, 560, 0.78);
      flipStamp.set(P(t, mid('negflip', 0.28), 0.3, linear));
    } else op(flipStamp, 0);

    // SHOWPIECE 2: Animate feasible region grid
    op(bSolid1, P(t, mid('regiondef', 0.45), 0.35, linear));
    op(bSolid2, P(t, mid('regiondef', 0.55), 0.35, linear));
    op(bDash, P(t, mid('regiondef', 0.72), 0.35, linear));
    op(testPt, P(t, mid('regiontest', 0.32), 0.3, pop));
    op(testBox, P(t, mid('regiontest', 0.32), 0.3, linear));
    op(triPoly, P(t, mid('regiontest', 0.50), 0.4, linear));
    op(rMark, P(t, mid('regiontest', 0.58), 0.35, pop));
  };
});
