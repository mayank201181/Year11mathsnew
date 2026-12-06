/* Scene 5: Histograms with unequal class widths.
   Animated equal-height -> equal-area FD morph (15-20 vs 20-40, both f=20) -> formula & boundary gap card ->
   unlabelled vertical scale calibration (6 squares = FD 3 -> 2 sq/FD) -> FLAGSHIP SHOWPIECE 5:
   animated 4-bar Hospital Wait-Time Histogram (Area = Frequency, total 80) with live glowing slice laser
   at t = 20 shading 10 * 1.6 = 16 + 12 = 28 patients -> median-by-area & real-world income brackets. */
scene('histograms', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* Beat 1: Animated Morph — Fake Raw Height vs True Equal-Area Frequency Density */
  const morphP = ep8Panel(d.fg, 730, 440, 'WHY AREA = FREQUENCY  (BOTH HAVE f = 20)', { stroke: YM11.sky });
  const mBaseY = 104;
  E('line', { x1: -290, y1: mBaseY, x2: 290, y2: mBaseY, stroke: '#CBD5E1', 'stroke-width': 3 }, morphP);
  E('line', { x1: -260, y1: -120, x2: -260, y2: mBaseY, stroke: '#CBD5E1', 'stroke-width': 3 }, morphP);
  const yAxisLbl = T(morphP, -276, -130, 'Raw Freq (WRONG!)', { size: 19, weight: 800, anchor: 'start', fill: '#FCA5A5' });

  // Bar A: 15-20 (width 5 -> 90 px wide), Bar B: 20-40 (width 20 -> 360 px wide)
  const mBar1 = E('rect', { x: -230, y: mBaseY - 120, width: 90, height: 120, fill: 'rgba(56,189,248,0.45)', stroke: '#38BDF8', 'stroke-width': 3.5 }, morphP);
  const mBar2 = E('rect', { x: -140, y: mBaseY - 120, width: 360, height: 120, fill: 'rgba(245,183,49,0.42)', stroke: '#F5B731', 'stroke-width': 3.5 }, morphP);
  const mLbl1 = T(morphP, -185, mBaseY - 56, 'f=20', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const mLbl2 = T(morphP, 40, mBaseY - 56, 'f=20 (4× bloated!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(morphP, -185, mBaseY + 30, '15–20 (w=5)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(morphP, 40, mBaseY + 30, '20–40 (width = 20)', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  const mFoot = T(morphP, 0, 182, 'Equal heights distort area by 4×!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* Beat 2: Core Formula + Discrete Boundaries */
  const formP = ep8Eq(d.fg, 'FD = Frequency ÷ Class Width', {
    w: 710, size: 36, stroke: YM11.gold, tab: 'HISTOGRAM CORE LAW', tabCol: '#0284C7',
    sub: '**Frequency = Class Width × FD = Area of bar**\nDiscrete integer gaps (**1–5, 6–10**) → expand to **0.5–5.5, 5.5–10.5** first!',
    subSize: 22, minH: 250,
  });

  /* Beat 3: Unlabelled Vertical Axis Calibration */
  const calP = ep8Panel(d.fg, 720, 420, 'CALIBRATING AN UNLABELLED FD AXIS', { stroke: YM11.rose });
  // Grid of 6 vertical squares for known bar (width 10, f = 30 -> FD = 3)
  const gX0 = -280, gY0 = 114, sq = 36;
  for (let row = 0; row <= 6; row++) {
    E('line', { x1: gX0, y1: gY0 - row * sq, x2: gX0 + 230, y2: gY0 - row * sq, stroke: 'rgba(148,163,184,0.3)', 'stroke-width': 1.5 }, calP);
  }
  for (let col = 0; col <= 4; col++) {
    E('line', { x1: gX0 + col * 56, y1: gY0 - 6 * sq, x2: gX0 + col * 56, y2: gY0, stroke: 'rgba(148,163,184,0.3)', 'stroke-width': 1.5 }, calP);
  }
  E('rect', { x: gX0 + 56, y: gY0 - 6 * sq, width: 112, height: 6 * sq, fill: 'rgba(86,214,155,0.38)', stroke: '#56D69B', 'stroke-width': 3.5 }, calP);
  T(calP, gX0 + 112, gY0 - 3 * sq, 'f = 30\nw = 10', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 26 });
  T(calP, gX0 + 112, gY0 + 28, '6 grid squares tall', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Calibration labels popping in on the vertical axis
  const calTicks = [
    [0, '0'], [2, '1'], [4, '2'], [6, '3'],
  ].map(([r, lbl]) => T(calP, gX0 - 14, gY0 - r * sq + 6, lbl, { size: 20, weight: 800, anchor: 'end', fill: '#FFE45C' }));

  // Right-side calibration steps
  E('rect', { x: -16, y: -124, width: 348, height: 264, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: '#FFE45C', 'stroke-width': 2.5 }, calP);
  T(calP, 158, -80, 'MATCH 1 KNOWN BAR:', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(calP, 158, -32, 'FD = 30 ÷ 10 = 3', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(calP, 158, 16, 'Bar height = 6 squares', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(calP, 158, 64, '6 squares = FD 3', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(calP, 158, 112, '⇒  2 squares = 1 unit of FD ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* FLAGSHIP SHOWPIECE 5: Hospital Wait-Time Histogram (Total = 80) + Live Slice at t = 20! */
  const histP = ep8Panel(d.fg, 760, 476, 'HOSPITAL WAIT TIMES:  AREA = FREQUENCY  (N = 80)', { stroke: YM11.gold });
  // Exact pixel-proportional geometry: 12 px per min, 66 px per 1.0 FD
  // ox = -305 (t=0) to +295 (t=50); oy = 112 (FD=0) to -152 (FD=4)
  const hx = tv => -305 + tv * 12;
  const hy = fd => 112 - fd * 66;
  const axH = ep8Axes(histP, { x0: -305, x1: 320, y0: -156, y1: 112, ox: -305, oy: 112, gridX: 60, gridY: 66, xLbl: 'Waiting time t (mins)', yLbl: 'FD' });
  [0, 1, 2, 3, 4].forEach(v => T(axH, -318, hy(v) + 6, String(v), { size: 17, weight: 800, anchor: 'end', fill: '#CBD5E1' }));
  [0, 5, 15, 20, 30, 50].forEach(v => T(axH, hx(v), 134, String(v), { size: 17, weight: v === 20 ? 800 : 700, anchor: 'middle', fill: v === 20 ? '#FFE45C' : '#CBD5E1' }));

  const barsSpec = [
    { t0: 0, t1: 5, fd: 2.4, f: 12, fill: 'rgba(56,189,248,0.45)', stroke: '#38BDF8', lbl: 'f=12', sub: '5×2.4' },
    { t0: 5, t1: 15, fd: 3.2, f: 32, fill: 'rgba(245,183,49,0.45)', stroke: '#F5B731', lbl: 'f = 32', sub: '10×3.2' },
    { t0: 15, t1: 30, fd: 1.6, f: 24, fill: 'rgba(86,214,155,0.36)', stroke: '#56D69B', lbl: 'f = 24', sub: '15×1.6' },
    { t0: 30, t1: 50, fd: 0.6, f: 12, fill: 'rgba(167,139,250,0.42)', stroke: '#A78BFA', lbl: 'f = 12  (20×0.6)', sub: '' },
  ];
  const barEls = barsSpec.map(b => {
    const x = hx(b.t0), w = (b.t1 - b.t0) * 12, hMax = b.fd * 66;
    const rect = E('rect', { x, y: 112, width: w, height: 0, fill: b.fill, stroke: b.stroke, 'stroke-width': 3 }, axH);
    const lG = G(axH);
    const cx = x + w / 2;
    if (b.sub) {
      T(lG, cx, 112 - hMax / 2 - 4, b.lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      T(lG, cx, 112 - hMax / 2 + 18, b.sub, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    } else {
      T(lG, cx, 112 - hMax - 12, b.lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
    }
    return { rect, lG, hMax };
  });

  // Live glowing slice at t = 20 (hx(20) = -65) shading 20..30 (16) and 30..50 (12)
  const sliceG = G(axH);
  E('rect', { x: hx(20), y: hy(1.6), width: 10 * 12, height: 1.6 * 66, fill: 'rgba(244,63,94,0.52)', stroke: '#FFE45C', 'stroke-width': 3 }, sliceG);
  E('rect', { x: hx(30), y: hy(0.6), width: 20 * 12, height: 0.6 * 66, fill: 'rgba(244,63,94,0.52)', stroke: '#FFE45C', 'stroke-width': 3 }, sliceG);
  const laser = E('line', { x1: hx(20), y1: -148, x2: hx(20), y2: 116, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, sliceG);
  T(sliceG, hx(25), hy(1.6) - 14, '10×1.6 = 16', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sliceG, hx(40), hy(0.6) - 36, '+ 12', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hFoot1 = T(histP, 0, 198, 'Total patients = 12 + 32 + 24 + 12 = 80  ✓', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const hFoot2 = T(histP, 0, 198, 'Over 20 mins:   (30 − 20) × 1.6 + 12  =  16 + 12  =  28 patients  ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Beat 5: Median from histogram + Real-world income brackets */
  const cMedInc = ym11Card(d.fg, '**Median from a histogram alone:**\nFind total area **N**, then locate the vertical slice where **cumulative area from the left reaches N/2**!\n\n**Real-world statistics:**\nAgencies use wide upper income brackets (**$100k–$250k**); **Frequency Density** stops wide bars looking artificially huge!', {
    w: 710, size: 25, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'MEDIAN & REAL DATA', tabCol: '#047857',
  });

  /* shots */
  d.shot(0, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'annoyed' } } })
    .shot(at('fddef') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('area') - 0.05, { set: 'room', cast: { surd: { x: 190, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('calib') - 0.05, { conf: 'bound', cast: { bound: { x: 240, y: 430, s: 1.04, mood: 'happy' } } })
    .shot(at('work1') - 0.05, { set: 'stage', cast: { ananya: { x: 180, y: 490, s: 0.90, mood: 'happy' } } })
    .shot(at('slice') - 0.05, { set: 'stage', cast: { dr_tan: { x: 180, y: 490, s: 0.90, mood: 'happy' } } })
    .shot(at('medinc') - 0.05, { set: 'room', cast: { grad: { x: 190, y: 475, s: 0.92, mood: 'happy' } } });

  d.pop(morphP, at('disc') + 0.05, end('fddef') + 0.2, 765, 380);
  d.pop(formP, at('area') + 0.05, end('area') + 0.2, 765, 365);
  d.pop(calP, at('calib') + 0.05, end('calib') + 0.2, 780, 380);
  d.pop(histP, at('work1') + 0.04, end('slice') + 0.2, 770, 385);
  d.pop(cMedInc, at('medinc') + 0.05, end('medinc') + 0.25, 765, 370);

  return t => {
    d.upd(t);
    // Morph raw equal heights (120, 120) -> true equal-area FD heights (200, 50)
    // Check areas: 90 * 200 = 18,000; 360 * 50 = 18,000! Exact equal area!
    const pM = P(t, at('fddef') + 0.15, 1.1, ease);
    const h1 = lerp(120, 200, pM), h2 = lerp(120, 50, pM);
    attr(mBar1, 'y', mBaseY - h1); attr(mBar1, 'height', h1);
    attr(mBar2, 'y', mBaseY - h2); attr(mBar2, 'height', h2);
    attr(mLbl1, 'y', mBaseY - h1 / 2 + 7);
    attr(mLbl2, 'y', mBaseY - h2 / 2 + 7);
    if (pM > 0.5) {
      setText(yAxisLbl, 'Frequency Density ✓'); attr(yAxisLbl, 'fill', '#56D69B');
      setText(mLbl1, 'FD = 4');
      setText(mLbl2, 'FD = 1  (Same Area = 20!)');
      setText(mFoot, '20 ÷ 5 = 4 per yr   vs   20 ÷ 20 = 1 per yr   →   Equal area = 20 ✓');
      attr(mFoot, 'fill', '#56D69B');
    } else {
      setText(yAxisLbl, 'Raw Freq (WRONG!)'); attr(yAxisLbl, 'fill', '#FCA5A5');
      setText(mLbl1, 'f=20');
      setText(mLbl2, 'f=20 (4× bloated!)');
      setText(mFoot, 'Equal heights distort area by 4×!');
      attr(mFoot, 'fill', '#FCA5A5');
    }

    calTicks.forEach((tk, i) => op(tk, P(t, mid('calib', 0.45) + i * 0.12, 0.25, pop)));

    // Showpiece 5: Grow all 4 hospital histogram bars across work1, then slice at t = 20 across slice
    const wDur = Math.max(1.5, end('work1') - at('work1'));
    const inSlice = t >= at('slice') - 0.02;
    barEls.forEach((b, i) => {
      const pB = P(t, at('work1') + i * wDur * 0.18, 0.55, easeOut);
      const hh = b.hMax * pB;
      attr(b.rect, 'y', 112 - hh);
      attr(b.rect, 'height', hh);
      const hideForSlice = inSlice && i >= 2 ? 0 : 1;
      op(b.lG, hideForSlice * P(t, at('work1') + i * wDur * 0.18 + 0.3, 0.3, linear));
    });
    op(sliceG, P(t, at('slice') + 0.18, 0.45, easeOut));
    attr(laser, 'opacity', (0.7 + 0.3 * wave(t, 0.8)).toFixed(2));
    op(hFoot1, !inSlice ? P(t, mid('work1', 0.72), 0.3, linear) : 0);
    op(hFoot2, inSlice ? P(t, mid('slice', 0.35), 0.35, pop) : 0);
  };
});
