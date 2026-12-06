/* Scene 1: Bounds & error intervals.
   Sprinter speed UB(d)/LB(t) -> error interval LB <= x < UB -> SHOWPIECE animated number line comparing
   Rounded 4.7 (4.65 <= x < 4.75) vs Truncated 4.7 (4.7 <= x < 4.8) -> combining bounds table ->
   jet turbine tolerances -> worked example w = p / q & suitable degree of accuracy. */
scene('bounds', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('bound'); d.who('grad');

  const cSprint = ym11Card(d.fg, '**Sprinter:** d = **100 m** (nearest m) · t = **10.0 s** (1 d.p.)\nGoal: **Greatest** possible average speed  **s = d ÷ t**', {
    w: 700, size: 29, stroke: YM11.sky, boldFill: '#FFE45C', tab: 'DISCOVERY', tabCol: '#0284C7',
  });
  const cSpeedEq = ep1Eq(d.fg, 'UB(s) = UB(d) ÷ LB(t) = 100.5 ÷ 9.95', {
    w: 710, size: 34, color: '#56D69B', stroke: '#56D69B',
    sub: 'Longest distance (100.5 m) ÷ shortest time (9.95 s)', tab: 'MAX SPEED', tabCol: '#15803D',
  });
  const cInterval = ym11Card(d.fg, '**Error interval** (rounding unit **u**):\n**x − u/2  ≤  x_true  <  x + u/2**   (**LB ≤ x < UB**)\n✗ Never write **≤ UB** · ✗ Never use **4.749**', {
    w: 690, size: 28, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'BOUND RULES', tabCol: '#BE123C',
  });

  /* SHOWPIECE: Animated Number Line comparing Rounding vs Truncation of 4.7 */
  const nlPanel = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, nlPanel);
  T(nlPanel, 0, -184, 'ROUNDING vs TRUNCATION  (4.7 to 1 d.p.)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // main axis
  E('line', { x1: -310, y1: 88, x2: 310, y2: 88, stroke: '#94A3B8', 'stroke-width': 4, 'stroke-linecap': 'round' }, nlPanel);
  const ticks = [
    [-260, '4.60'], [-130, '4.65'], [0, '4.70'], [130, '4.75'], [260, '4.80'],
  ];
  ticks.forEach(([tx, lbl]) => {
    const isMid = tx === 0;
    E('line', { x1: tx, y1: isMid ? 72 : 78, x2: tx, y2: isMid ? 104 : 98, stroke: isMid ? '#FFE45C' : '#CBD5E1', 'stroke-width': isMid ? 4 : 3 }, nlPanel);
    T(nlPanel, tx, 134, lbl, { size: isMid ? 26 : 23, weight: 800, anchor: 'middle', fill: isMid ? '#FFE45C' : '#CBD5E1' });
  });
  // Rounded interval (y = -70): 4.65 (x=-130) to 4.75 (x=130)
  const rG = G(nlPanel);
  T(rG, 0, -108, 'Rounded to 4.7:   4.65 ≤ x < 4.75  (± 0.05)', { size: 25, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const rBar = E('line', { x1: 0, y1: -70, x2: 0, y2: -70, stroke: '#38BDF8', 'stroke-width': 10, 'stroke-linecap': 'round' }, rG);
  const rDotL = E('circle', { cx: -130, cy: -70, r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, rG);
  const rDotR = E('circle', { cx: 130, cy: -70, r: 10, fill: '#0D1528', stroke: '#38BDF8', 'stroke-width': 4 }, rG);
  // Truncated interval (y = 14): 4.70 (x=0) to 4.80 (x=260)
  const tG = G(nlPanel);
  T(tG, 110, -18, 'Truncated to 4.7:   4.7 ≤ x < 4.8  (+0.10)', { size: 25, weight: 800, anchor: 'middle', fill: '#F5B731' });
  const tBar = E('line', { x1: 0, y1: 14, x2: 0, y2: 14, stroke: '#F5B731', 'stroke-width': 10, 'stroke-linecap': 'round' }, tG);
  const tDotL = E('circle', { cx: 0, cy: 14, r: 10, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tG);
  const tDotR = E('circle', { cx: 260, cy: 14, r: 10, fill: '#0D1528', stroke: '#F5B731', 'stroke-width': 4 }, tG);
  // Legend footer
  T(nlPanel, 0, 192, 'Filled dot = included (≤)   ·   Open circle = excluded (<)', { size: 21, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* Combining Bounds Table */
  const tbl = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, tbl);
  T(tbl, 0, -172, 'COMBINING BOUNDS  (positive a, b > 0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tbl, -280, -124, 'Calc', { size: 22, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(tbl, -60, -124, 'Lower Bound (LB)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tbl, 210, -124, 'Upper Bound (UB)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -345, y1: -106, x2: 345, y2: -106, stroke: '#334155', 'stroke-width': 2 }, tbl);
  const combRows = [
    ['a + b', 'LB(a) + LB(b)', 'UB(a) + UB(b)', false],
    ['a × b', 'LB(a) × LB(b)', 'UB(a) × UB(b)', false],
    ['a − b', 'LB(a) − UB(b)', 'UB(a) − LB(b)', true],
    ['a ÷ b', 'LB(a) ÷ UB(b)', 'UB(a) ÷ LB(b)', true],
  ].map(([opStr, lbStr, ubStr, opp], i) => {
    const rg = G(tbl), ry = -62 + i * 68;
    if (opp) E('rect', { x: -348, y: ry - 28, width: 696, height: 54, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: 'rgba(245,183,49,0.55)', 'stroke-width': 2 }, rg);
    T(rg, -280, ry + 8, opStr, { size: 27, weight: 800, anchor: 'middle', fill: opp ? '#FFE45C' : '#F8FAFC' });
    T(rg, -60, ry + 8, lbStr, { size: 24, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(rg, 210, ry + 8, ubStr, { size: 24, weight: 700, anchor: 'middle', fill: opp ? '#56D69B' : '#E2E8F0', font: FB });
    return rg;
  });
  T(tbl, 0, 192, 'Opposite Bounds for Minus & Divide!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Jet Turbine Tolerance */
  const cJet = ym11Card(d.fg, '**Aerospace tolerance:** blade **65.00 ± 0.02 mm**\nError interval: **64.98 mm ≤ L < 65.02 mm**\nGuarantees **UB(blade)** never touches **LB(casing)**!', {
    w: 690, size: 28, stroke: YM11.teal, boldFill: '#56D69B', tab: 'REAL WORLD', tabCol: '#0F766E',
  });

  /* Worked example: w = p / q + suitable accuracy */
  const workSteps = ym11Steps(d.fg, 'WORKED EXAMPLE:  w = p ÷ q  (p = 84.6, q = 12.4)', [
    ['1. BOUNDS', '**84.55 ≤ p < 84.65**, **12.35 ≤ q < 12.45** (M1)'],
    ['2. UB(w)', '84.65 ÷ 12.35 = **6.85425…**'],
    ['3. LB(w)', '84.55 ÷ 12.45 = **6.79116…**'],
    ['4. COMPARE', '2 s.f.: 6.9 vs 6.8 (no) · **1 s.f.: both → 7**'],
  ], { w: 760, stroke: YM11.sky });
  const cSuit = ym11Card(d.fg, '**“To a suitable degree of accuracy”:**\n**w = 7** (to **1 s.f.**, as both UB and LB round to **7**)', {
    w: 690, size: 29, stroke: '#56D69B', boldFill: '#56D69B', tab: 'FINAL ANSWER', tabCol: '#15803D',
  });
  const stSuit = ym11Stamp(d.fg, 'w = 7 (1 s.f.)', '#56D69B');

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('ananya_sp') - 0.05, { set: 'room', cast: { ananya: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('interval') - 0.05, { conf: 'bound', cast: { bound: { x: 255, y: 435, s: 1.08, mood: 'annoyed' } } })
    .shot(at('trunc') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'neutral' } } })
    .shot(at('combine') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('jet') - 0.05, { conf: 'bound', cast: { bound: { x: 255, y: 435, s: 1.08, mood: 'happy' } } })
    .shot(at('work1') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('suit') - 0.05, { conf: 'bound', cast: { bound: { x: 255, y: 435, s: 1.08, mood: 'smug' } } });

  d.pop(cSprint, at('sprint') + 0.06, end('sprint') + 0.2, 765, 345);
  d.pop(cSpeedEq, at('ananya_sp') + 0.06, end('ananya_sp') + 0.2, 765, 345);
  d.pop(cInterval, at('interval') + 0.06, end('interval') + 0.2, 785, 365);
  d.pop(nlPanel, at('trunc') + 0.05, end('trunc') + 0.2, 770, 385);
  d.pop(tbl, at('combine') + 0.05, end('combine') + 0.2, 770, 385);
  d.pop(cJet, at('jet') + 0.06, end('jet') + 0.2, 785, 365);
  d.pop(workSteps, at('work1') + 0.06, end('work2') + 0.2, 765, 380);
  d.pop(cSuit, at('suit') + 0.06, end('suit') + 0.25, 785, 310);

  return t => {
    d.upd(t);
    // Animate Rounded vs Truncated number line bars
    const pR = P(t, mid('trunc', 0.16), 0.75, easeOut);
    op(rG, clamp(pR * 2));
    attr(rBar, 'x1', lerp(0, -130, pR));
    attr(rBar, 'x2', lerp(0, 130, pR));
    op(rDotL, P(t, mid('trunc', 0.28), 0.2, linear));
    op(rDotR, P(t, mid('trunc', 0.28), 0.2, linear));

    const pT = P(t, mid('trunc', 0.56), 0.75, easeOut);
    op(tG, clamp(pT * 2));
    attr(tBar, 'x1', 0);
    attr(tBar, 'x2', lerp(0, 260, pT));
    op(tDotL, P(t, mid('trunc', 0.58), 0.2, linear));
    op(tDotR, P(t, mid('trunc', 0.68), 0.2, linear));

    // Progressive rows in combining table
    combRows.forEach((rg, i) => {
      const t0 = i < 2 ? mid('combine', 0.12 + i * 0.12) : mid('combine', 0.45 + (i - 2) * 0.18);
      op(rg, P(t, t0, 0.25, linear));
    });

    // Progressive steps in worked example
    if (t < at('work2')) workSteps.step(P(t, mid('work1', 0.35), 0.35, linear));
    else workSteps.step(1 + P(t, mid('work2', 0.08), 0.3, linear) + P(t, mid('work2', 0.38), 0.3, linear) + P(t, mid('work2', 0.70), 0.3, linear));

    // Final suitable-accuracy stamp
    const showSt = t >= mid('suit', 0.45);
    if (showSt) {
      tr(stSuit, 785, 495);
      stSuit.set(P(t, mid('suit', 0.45), 0.35, linear));
    } else op(stSuit, 0);
  };
});
