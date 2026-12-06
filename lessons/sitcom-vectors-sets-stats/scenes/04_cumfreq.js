/* Scene 4: Grouped mean, cumulative frequency & IQR.
   Discovery split (Midpoint 15 vs Ceiling 20) -> animated 40-parcel grouped mean table (Mean = 25 g) ->
   FLAGSHIP SHOWPIECE 4: animated Cumulative Frequency S-curve (N = 80) plotted strictly at upper boundaries,
   firing horizontal/vertical dashed beams for Q1 = 16, Med = 25, Q3 = 35, and IQR = 19 ->
   More than k = N - CF(k) & 2-mark Edexcel comparison rule (more consistent, NEVER more accurate!). */
scene('cumfreq', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* Beat 1: Discovery — Midpoint 15 vs Ceiling 20 on 10 < t <= 20 */
  const discP = ep8Panel(d.fg, 720, 410, '18 RUNNERS IN  10 < t ≤ 20  MINUTES', { stroke: YM11.sky });
  // Interval number line
  E('line', { x1: -260, y1: -50, x2: 260, y2: -50, stroke: '#94A3B8', 'stroke-width': 4 }, discP);
  E('rect', { x: -160, y: -64, width: 320, height: 28, rx: 8, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, discP);
  [[-160, '10', '#CBD5E1'], [0, '15 (Mid)', '#FFE45C'], [160, '20 (Upper)', '#56D69B']].forEach(([x, lbl, col]) => {
    E('circle', { cx: x, cy: -50, r: 8, fill: col, stroke: '#0D1528', 'stroke-width': 2.5 }, discP);
    T(discP, x, -82, lbl, { size: 21, weight: 800, anchor: 'middle', fill: col });
  });
  // Two comparison cards below
  E('rect', { x: -324, y: -4, width: 308, height: 112, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, discP);
  T(discP, -170, 34, 'ESTIMATED MEAN', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(discP, -170, 72, 'Use Midpoint  x = 15', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 16, y: -4, width: 308, height: 112, rx: 14, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, discP);
  T(discP, 170, 34, 'CUMULATIVE FREQ (CF)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(discP, 170, 72, 'Plot Upper Bound  t = 20!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const hookBar = G(discP);
  E('rect', { x: -324, y: 124, width: 648, height: 58, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: YM11.gold, 'stroke-width': 2.5 }, hookBar);
  T(hookBar, 0, 161, 'HOOK:   Mean = Midpoints   ·   Cumul = Ceilings', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Beat 2: Worked Grouped Mean Table (40 parcels -> Mean = 25 g) */
  const meanP = ep8Panel(d.fg, 740, 452, 'ESTIMATED MEAN:  Σ(f × x) ÷ Σf   (40 PARCELS)', { stroke: YM11.gold });
  // Table header
  const cols = [-250, -90, 68, 226];
  E('rect', { x: -336, y: -158, width: 672, height: 42, rx: 8, fill: 'rgba(56,189,248,0.22)' }, meanP);
  ['Mass m (g)', 'Freq f', 'Midpoint x', 'f × x'].forEach((h, i) => {
    T(meanP, cols[i], -130, h, { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  });
  const mRows = [
    ['0 < m ≤ 10', '6', '5', '30'],
    ['10 < m ≤ 20', '14', '15', '210'],
    ['20 < m ≤ 40', '12', '30  (wide!)', '360'],
    ['40 < m ≤ 60', '8', '50  (wide!)', '400'],
  ].map((vals, r) => {
    const g = G(meanP);
    const ry = -106 + r * 52;
    E('rect', { x: -336, y: ry, width: 672, height: 44, rx: 8, fill: r % 2 ? 'rgba(30,41,59,0.72)' : 'rgba(15,23,42,0.72)', stroke: 'rgba(148,163,184,0.2)', 'stroke-width': 1.5 }, g);
    vals.forEach((v, i) => T(g, cols[i], ry + 29, v, {
      size: 20, weight: i >= 2 ? 800 : 700, anchor: 'middle',
      fill: i === 3 ? '#FFE45C' : (i === 2 && r >= 2 ? '#FDA4AF' : '#FFFFFF'), font: FB,
    }));
    return g;
  });
  // Totals row + final division
  const mTot = G(meanP);
  E('rect', { x: -336, y: 106, width: 672, height: 46, rx: 8, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2.5 }, mTot);
  T(mTot, cols[0], 137, 'TOTAL', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(mTot, cols[1], 137, 'Σf = 40', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mTot, cols[2], 137, '—', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(mTot, cols[3], 137, 'Σ(fx) = 1000', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mTot, 0, 196, 'Mean = 1000 ÷ 40 = 25 g  ✓    (NEVER ÷ 4 rows! ✗)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* FLAGSHIP SHOWPIECE 4: Animated Cumulative Frequency S-Curve (N = 80) */
  const cfP = ep8Panel(d.fg, 760, 476, 'CUMULATIVE FREQUENCY S-CURVE  (N = 80)', { stroke: YM11.sky });
  // Plot mapping: t in [0..50] -> ox = -290, sx = 9.2 (width 460 -> x1 = 170)
  // CF in [0..80] -> oy = 148, sy = 3.4 (height 272 -> y0 = -124)
  const ox = -290, oy = 148, sx = 9.2, sy = 3.4;
  const gx = tv => ox + tv * sx;
  const gy = cf => oy - cf * sy;

  const axCF = ep8Axes(cfP, { x0: ox, x1: 185, y0: -144, y1: oy, ox, oy, gridX: 92, gridY: 68, yLbl: 'CF' });
  T(axCF, -52, oy + 68, 'Time t (plotted at upper bounds)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  [0, 20, 40, 60, 80].forEach(v => T(axCF, ox - 12, gy(v) + 6, String(v), { size: 17, weight: 800, anchor: 'end', fill: v === 40 ? '#FB7185' : '#CBD5E1' }));
  [0, 10, 20, 30, 40, 50].forEach(v => T(axCF, gx(v), oy + 22, String(v), { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1' }));

  // Smooth S-curve passing EXACTLY through (16, 20), (25, 40), (35, 60)
  const cfData = [[0, 0], [8, 6], [16, 20], [25, 40], [35, 60], [44, 74], [50, 80]];
  const cfPts = cfData.map(([tv, cv]) => [gx(tv), gy(cv)]);
  const sCurve = E('path', {
    d: openPath(cfPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, axCF);
  const cfDots = cfPts.map(([px, py]) => E('circle', { cx: px, cy: py, r: 5.5, fill: '#FFE45C', stroke: '#0D1528', 'stroke-width': 2 }, axCF));

  // Animated Q1 (16, 20), Med (25, 40), Q3 (35, 60) horizontal + vertical dashed tracers
  const mkTracer = (tv, cv, col, lbl) => {
    const g = G(axCF);
    const px = gx(tv), py = gy(cv);
    const hLine = E('line', { x1: ox, y1: py, x2: px, y2: py, stroke: col, 'stroke-width': 3, pathLength: 1, 'stroke-dasharray': '1 1' }, g);
    const vLine = E('line', { x1: px, y1: py, x2: px, y2: oy, stroke: col, 'stroke-width': 3, pathLength: 1, 'stroke-dasharray': '1 1' }, g);
    const dot = E('circle', { cx: px, cy: py, r: 7, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    const tag = T(g, px, oy + 42, lbl, { size: 17, weight: 800, anchor: 'middle', fill: col });
    return { g, hLine, vLine, dot, tag };
  };
  const trQ1 = mkTracer(16, 20, '#14B8A6', 'Q₁=16');
  const trMed = mkTracer(25, 40, '#FB7185', 'Med=25');
  const trQ3 = mkTracer(35, 60, '#A78BFA', 'Q₃=35');

  // Right-side summary readout panel inside cfP
  const qPanel = G(cfP);
  E('rect', { x: 196, y: -144, width: 162, height: 300, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: YM11.gold, 'stroke-width': 2.5 }, qPanel);
  T(qPanel, 277, -110, 'QUARTILES', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rQ1 = T(qPanel, 277, -64, 'Q₁ (N/4 = 20)\n= 16', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4', lh: 22 });
  const rMed = T(qPanel, 277, -2, 'Med (N/2 = 40)\n= 25', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF', lh: 22 });
  const rQ3 = T(qPanel, 277, 60, 'Q₃ (3N/4 = 60)\n= 35', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD', lh: 22 });
  const rIQR = G(qPanel);
  E('rect', { x: 206, y: 98, width: 142, height: 48, rx: 10, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 2 }, rIQR);
  T(rIQR, 277, 129, 'IQR = 19', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Beat 4: More than k + 2-Mark Comparison Rule */
  const compP = ym11Compare(d.fg, {
    title: 'MORE THAN k',
    col: YM11.sky,
    body: 'Read **CF(k)** on the curve, then **subtract from N**:\n\n**More than k = N − CF(k)**\n\n(Never stop at raw CF(k)!)',
  }, {
    title: '2-MARK COMPARISON',
    col: YM11.good,
    body: '**1. Median** in context (higher/lower average).\n**2. IQR** in context: smaller IQR = **more consistent**!\n\n✗ NEVER "more accurate"',
  }, { w: 740 });

  /* shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 190, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('ceil') - 0.05, { set: 'room', cast: { ananya: { x: 190, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('mean1') - 0.05, { set: 'room', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('mean2') - 0.05, { set: 'room', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('mean3') - 0.05, { set: 'room', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('cfplot') - 0.05, { set: 'stage', cast: { dr_tan: { x: 180, y: 490, s: 0.90, mood: 'happy' } } })
    .shot(at('quart') - 0.05, { set: 'stage', cast: { bound: { x: 180, y: 475, s: 0.90, mood: 'happy' } } })
    .shot(at('more') - 0.05, { set: 'room', cast: { dr_tan: { x: 190, y: 490, s: 0.92, mood: 'happy' } } });

  d.pop(discP, at('disc') + 0.05, end('ceil') + 0.2, 765, 375);
  d.pop(meanP, at('mean1') + 0.05, end('mean3') + 0.2, 770, 380);
  d.pop(cfP, at('cfplot') + 0.04, end('quart') + 0.2, 770, 385);
  d.pop(compP, at('more') + 0.05, end('more') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    op(hookBar, P(t, mid('ceil', 0.45), 0.35, pop));

    // Grouped mean rows reveal across mean2 -> mean3
    mRows.forEach((r, i) => op(r, P(t, at('mean2') + i * (end('mean2') - at('mean2')) * 0.24, 0.3, linear)));
    op(mTot, P(t, at('mean3') + 0.12, 0.35, pop));

    // Showpiece 4: S-curve plots across cfplot, then Q1/Med/Q3/IQR trace across quart
    const pCurve = P(t, mid('cfplot', 0.25), Math.max(1.2, end('cfplot') - mid('cfplot', 0.25)), easeOut);
    attr(sCurve, 'stroke-dashoffset', (1 - pCurve).toFixed(4));
    cfDots.forEach((dot, i) => op(dot, P(t, at('cfplot') + 0.1 + i * 0.22, 0.25, pop)));

    const animTracer = (trObj, t0) => {
      const pH = P(t, t0, 0.45, easeOut);
      const pV = P(t, t0 + 0.4, 0.45, easeOut);
      op(trObj.g, t >= t0 ? 1 : 0);
      attr(trObj.hLine, 'stroke-dashoffset', (1 - pH).toFixed(4));
      attr(trObj.vLine, 'stroke-dashoffset', (1 - pV).toFixed(4));
      op(trObj.dot, P(t, t0 + 0.35, 0.25, pop));
      op(trObj.tag, P(t, t0 + 0.65, 0.25, linear));
    };
    animTracer(trQ1, at('quart') + 0.08);
    animTracer(trMed, mid('quart', 0.25));
    animTracer(trQ3, mid('quart', 0.46));
    op(rQ1, P(t, at('quart') + 0.20, 0.3, linear));
    op(rMed, P(t, mid('quart', 0.28), 0.3, linear));
    op(rQ3, P(t, mid('quart', 0.48), 0.3, linear));
    op(rIQR, P(t, mid('quart', 0.65), 0.35, pop));
  };
});
