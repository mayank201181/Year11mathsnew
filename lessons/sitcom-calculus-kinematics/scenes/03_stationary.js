/* Scene 3: Stationary points & second derivative.
   FLAGSHIP SHOWPIECE 1: Animated sliding tangent beam riding along cubic y = x^3 - 6x^2 + 9x + 2,
   snapping flat horizontal at local max (1, 6) and local min (3, 2) with live slope sign readout ->
   method mark badge -> worked cubic steps -> gradient sign table -> Sad/Smiley d^2y/dx^2 comparison ->
   rollercoaster & y = x^3 inflection warning. */
scene('stationary', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* FLAGSHIP SHOWPIECE 1: Sliding Tangent Line on Cubic y = x^3 - 6x^2 + 9x + 2 */
  const cubPanel = G(d.fg);
  E('rect', { x: -375, y: -238, width: 750, height: 476, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, cubPanel);
  T(cubPanel, 0, -196, 'SLIDING TANGENT ON  y = x³ − 6x² + 9x + 2', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate mapping: x in [-0.25..4.15] -> ox=-268, sx=80; y in [-0.5..7.5] -> oy=152, sy=32
  const ox = -268, sx = 80, oy = 152, sy = 32;
  const gx = x => ox + x * sx;
  const gy = y => oy - y * sy;
  const f = x => x * x * x - 6 * x * x + 9 * x + 2;
  const df = x => 3 * x * x - 12 * x + 9;

  const axC = ep5Axes(cubPanel, { x0: -338, x1: 112, y0: -146, y1: 196, ox, oy, grid: 80 });

  // Plotted cubic curve
  const cPts = [];
  for (let i = 0; i <= 60; i++) {
    const xv = -0.22 + (4.34 * i) / 60;
    cPts.push([gx(xv), gy(f(xv))]);
  }
  E('path', { d: openPath(cPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, axC);

  // Horizontal dashed markers at Max (1, 6) and Min (3, 2)
  const maxMark = G(axC);
  E('line', { x1: gx(1) - 54, y1: gy(6), x2: gx(1) + 54, y2: gy(6), stroke: '#FB7185', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, maxMark);
  E('circle', { cx: gx(1), cy: gy(6), r: 6.5, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 2 }, maxMark);
  T(maxMark, gx(1), gy(6) - 18, 'Max (1, 6)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  const minMark = G(axC);
  E('line', { x1: gx(3) - 54, y1: gy(2), x2: gx(3) + 54, y2: gy(2), stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, minMark);
  E('circle', { cx: gx(3), cy: gy(2), r: 6.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, minMark);
  T(minMark, gx(3), gy(2) + 32, 'Min (3, 2)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Live animated sliding tangent line + rider dot
  const beam = E('line', { x1: 0, y1: 0, x2: 0, y2: 0, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, axC);
  const riderHalo = E('circle', { cx: 0, cy: 0, r: 18, fill: glow('#FFE45C') }, axC);
  const rider = E('circle', { cx: 0, cy: 0, r: 8, fill: '#FFE45C', stroke: '#0D1528', 'stroke-width': 2.5 }, axC);

  // Right-hand telemetry box inside cubPanel
  const tele = G(cubPanel);
  E('rect', { x: 132, y: -146, width: 222, height: 342, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2.5 }, tele);
  T(tele, 243, -108, 'LIVE TANGENT', { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const liveX = T(tele, 243, -64, 'x = 1.00', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const liveM = T(tele, 243, -24, 'dy/dx = 0.0', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const statusBox = E('rect', { x: 148, y: 0, width: 190, height: 52, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: '#FFE45C', 'stroke-width': 2.5 }, tele);
  const statusTxt = T(tele, 243, 34, 'FLAT  (dy/dx = 0)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const markBadge = G(tele);
  E('rect', { x: 142, y: 74, width: 202, height: 106, rx: 12, fill: 'rgba(20,83,45,0.5)', stroke: '#56D69B', 'stroke-width': 2.5 }, markBadge);
  T(markBadge, 243, 104, 'M1 EXAM HABIT', { size: 17, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(markBadge, 243, 134, 'At a stationary pt,', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(markBadge, 243, 164, 'dy/dx = 0', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Worked cubic steps */
  const cubSteps = ym11Steps(d.fg, 'STATIONARY POINTS OF  y = x³ − 6x² + 9x + 2', [
    ['1. DIFF', 'dy/dx = **3x² − 12x + 9**'],
    ['2. SET = 0', '3(x² − 4x + 3) = **3(x − 1)(x − 3) = 0**'],
    ['3. x = 1', 'Original y: 1 − 6 + 9 + 2 = **6**   →   **(1, 6)**'],
    ['4. x = 3', 'Original y: 27 − 54 + 27 + 2 = **2**   →   **(3, 2)**'],
  ], { w: 760, stroke: YM11.sky });

  /* Gradient sign test card */
  const signPanel = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, signPanel);
  T(signPanel, 0, -148, 'METHOD 1: GRADIENT SIGN TEST  (dy/dx)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Local Max (+ -> 0 -> -)
  E('rect', { x: -328, y: -112, width: 312, height: 278, rx: 16, fill: 'rgba(136,19,55,0.3)', stroke: '#FB7185', 'stroke-width': 3 }, signPanel);
  T(signPanel, -172, -74, 'LOCAL MAXIMUM (∩)', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  E('path', { d: 'M-272,62 Q-172,-66 -72,62', fill: 'none', stroke: '#FB7185', 'stroke-width': 5, 'stroke-linecap': 'round' }, signPanel);
  E('line', { x1: -214, y1: -2, x2: -130, y2: -2, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, signPanel);
  E('circle', { cx: -172, cy: -2, r: 7, fill: '#FFE45C' }, signPanel);
  T(signPanel, -172, 108, '+   →   0   →   −', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(signPanel, -172, 142, 'up   ·   flat   ·   down', { size: 20, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  // Right box: Local Min (- -> 0 -> +)
  E('rect', { x: 16, y: -112, width: 312, height: 278, rx: 16, fill: 'rgba(20,83,45,0.35)', stroke: '#56D69B', 'stroke-width': 3 }, signPanel);
  T(signPanel, 172, -74, 'LOCAL MINIMUM (∪)', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('path', { d: 'M72,-12 Q172,116 272,-12', fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, signPanel);
  E('line', { x1: 130, y1: 52, x2: 214, y2: 52, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, signPanel);
  E('circle', { cx: 172, cy: 52, r: 7, fill: '#FFE45C' }, signPanel);
  T(signPanel, 172, 108, '−   →   0   →   +', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(signPanel, 172, 142, 'down   ·   flat   ·   up', { size: 20, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* Method 2: Second derivative Sad / Smiley + worked check */
  const secPanel = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, secPanel);
  T(secPanel, 0, -170, 'EXTENSION: SECOND DERIVATIVE TEST  (d²y/dx²)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sad face Max box
  E('rect', { x: -338, y: -134, width: 322, height: 222, rx: 16, fill: 'rgba(136,19,55,0.35)', stroke: '#FB7185', 'stroke-width': 3 }, secPanel);
  E('circle', { cx: -212, cy: -82, r: 7, fill: '#FDA4AF' }, secPanel);
  E('circle', { cx: -142, cy: -82, r: 7, fill: '#FDA4AF' }, secPanel);
  E('path', { d: 'M-228,-16 Q-177,-72 -126,-16', fill: 'none', stroke: '#FB7185', 'stroke-width': 6, 'stroke-linecap': 'round' }, secPanel);
  T(secPanel, -177, 26, 'd²y/dx²  <  0', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(secPanel, -177, 62, 'SAD ∩  →  LOCAL MAX', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  // Smiley face Min box
  E('rect', { x: 16, y: -134, width: 322, height: 222, rx: 16, fill: 'rgba(20,83,45,0.38)', stroke: '#56D69B', 'stroke-width': 3 }, secPanel);
  E('circle', { cx: 142, cy: -82, r: 7, fill: '#86EFAC' }, secPanel);
  E('circle', { cx: 212, cy: -82, r: 7, fill: '#86EFAC' }, secPanel);
  E('path', { d: 'M126,-48 Q177,8 228,-48', fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, secPanel);
  T(secPanel, 177, 26, 'd²y/dx²  >  0', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(secPanel, 177, 62, 'SMILEY ∪  →  LOCAL MIN', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  // Worked check bar at bottom
  const secCheck = G(secPanel);
  E('rect', { x: -338, y: 108, width: 676, height: 84, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: '#FFE45C', 'stroke-width': 2.5 }, secCheck);
  T(secCheck, 0, 140, 'd²y/dx² = 6x − 12', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(secCheck, 0, 174, 'x = 1 → −6 < 0 (MAX)     ·     x = 3 → +6 > 0 (MIN)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* Rollercoaster + y = x^3 warning card */
  const cCoast = ym11Card(d.fg, '**Real-world engineering:** Rollercoaster designers place crests & troughs with **dy/dx = 0** and tune curvature via **d²y/dx²**!\n\n**Watch out on y = x³ at (0, 0):** **dy/dx = 0** and **d²y/dx² = 0**, yet gradient stays **+ → 0 → +** — neither max nor min!', {
    w: 710, size: 25, stroke: YM11.gold, boldFill: '#FFE45C', tab: 'CRESTS, TROUGHS & INFLECTIONS', tabCol: '#B45309',
  });

  /* shots */
  d.shot(0, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('mark') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('cub1') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('cub2') - 0.05, { set: 'room', cast: { grad: { x: 195, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('sign') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('secdef') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('secwork') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 430, s: 1.05, mood: 'annoyed' } } })
    .shot(at('coaster') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'happy' } } });

  d.pop(cubPanel, at('def') + 0.04, end('mark') + 0.2, 770, 385);
  d.pop(cubSteps, at('cub1') + 0.06, end('cub2') + 0.2, 765, 380);
  d.pop(signPanel, at('sign') + 0.06, end('sign') + 0.2, 765, 375);
  d.pop(secPanel, at('secdef') + 0.06, end('secwork') + 0.2, 770, 380);
  d.pop(cCoast, at('coaster') + 0.06, end('coaster') + 0.25, 765, 365);

  return t => {
    d.upd(t);

    // Slide tangent point x along [-0.1 -> 1.0 (pause!) -> 3.0 (pause!) -> 4.05] across def + mark
    const dur = Math.max(2.0, end('mark') - at('def'));
    const u = clamp((t - at('def')) / dur);
    let xv;
    if (u < 0.25) xv = lerp(-0.1, 1.0, ease(u / 0.25));
    else if (u < 0.44) xv = 1.0;                       // hold flat at Local Max (1, 6)!
    else if (u < 0.68) xv = lerp(1.0, 3.0, ease((u - 0.44) / 0.24));
    else if (u < 0.87) xv = 3.0;                       // hold flat at Local Min (3, 2)!
    else xv = lerp(3.0, 4.0, ease((u - 0.87) / 0.13));

    const yv = f(xv), mv = df(xv);
    const px = gx(xv), py = gy(yv);
    // Exact screen-space tangent direction: (sx, -sy * mv)
    const dxs = sx, dys = -sy * mv;
    const len = Math.hypot(dxs, dys) || 1;
    const ux = dxs / len, uy = dys / len, halfL = 74;
    const isFlat = Math.abs(mv) < 0.25;
    const col = isFlat ? '#FFE45C' : (mv > 0 ? '#56D69B' : '#FB7185');
    attr(beam, 'x1', px - ux * halfL); attr(beam, 'y1', py - uy * halfL);
    attr(beam, 'x2', px + ux * halfL); attr(beam, 'y2', py + uy * halfL);
    attr(beam, 'stroke', col);
    attr(rider, 'cx', px); attr(rider, 'cy', py); attr(rider, 'fill', col);
    attr(riderHalo, 'cx', px); attr(riderHalo, 'cy', py);

    setText(liveX, `x = ${xv.toFixed(2)}`);
    setText(liveM, `dy/dx = ${isFlat ? '0.0' : (mv > 0 ? '+' : '') + mv.toFixed(1)}`);
    attr(liveM, 'fill', col);
    attr(statusBox, 'stroke', col);
    attr(statusTxt, 'fill', col);
    if (isFlat && xv < 2) setText(statusTxt, 'FLAT MAX (0)');
    else if (isFlat) setText(statusTxt, 'FLAT MIN (0)');
    else if (mv > 0) setText(statusTxt, 'RISING (+)');
    else setText(statusTxt, 'FALLING (−)');

    op(maxMark, P(t, at('def') + dur * 0.23, 0.3, linear));
    op(minMark, P(t, at('def') + dur * 0.66, 0.3, linear));
    op(markBadge, P(t, at('mark') + 0.08, 0.35, pop));

    cubSteps.step(
      P(t, mid('cub1', 0.18), 0.3, linear) +
      P(t, mid('cub1', 0.56), 0.3, linear) +
      P(t, mid('cub2', 0.25), 0.3, linear) +
      P(t, mid('cub2', 0.62), 0.3, linear)
    );

    op(secCheck, P(t, at('secwork') + 0.15, 0.35, pop));
  };
});
