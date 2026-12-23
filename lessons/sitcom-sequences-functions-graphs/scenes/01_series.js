/* Scene 1: Arithmetic series & quadratic sequences.
   Gauss 1..100 pairing -> SHOWPIECE 1 animated Gauss staircase bars snapping into an n x (a + l) rectangle ->
   AP definitions & u_n = a + (n-1)d -> stadium tiers real-world -> worked simultaneous clues (u_5=23, S_10=240) ->
   rejecting n = -12.5 -> SHOWPIECE 2 animated quadratic second-difference cascade (2a = 4 -> a = 2) -> 2n^2 + n + 2. */
scene('series', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* Gauss 1..100 discovery card */
  const cGauss = ym11Card(d.fg, '**Forwards:**   1  +  2  +  3  +  …  +  99  +  100\n**Backwards:** 100 + 99 + 98  +  …  +   2  +   1\n**100 pairs of 101** = 10,100  →  half = **5,050**!', {
    w: 710, size: 28, stroke: YM11.sky, boldFill: '#FFE45C', tab: 'GAUSS PAIRING', tabCol: '#0284C7',
  });

  /* SHOWPIECE 1: Animated Gauss Pairing Staircase Bars */
  const stairPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, stairPanel);
  T(stairPanel, 0, -190, 'GAUSS STAIRCASE:  2 × Sₙ = n × (a + l)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const baseY = 108, colW = 68, gapX = 12, startX = -325;
  const heights = [48, 86, 124, 162];
  const sumH = 210; // a + l total rectangle height (48 + 162)
  const labelsBot = ['a', 'a+d', 'a+2d', 'l'];
  const labelsTop = ['l', 'a+2d', 'a+d', 'a'];
  const botBars = [], topBars = [];
  for (let i = 0; i < 4; i++) {
    const bx = startX + i * (colW + gapX);
    const bh = heights[i];
    const bg = G(stairPanel);
    E('rect', { x: bx, y: baseY - bh, width: colW, height: bh, rx: 7, fill: '#6366F1', stroke: '#C7D2FE', 'stroke-width': 2.5 }, bg);
    T(bg, bx + colW / 2, baseY - bh / 2 + 8, labelsBot[i], { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    botBars.push(bg);

    const th = sumH - bh;
    const tg = G(stairPanel);
    E('rect', { x: bx, y: baseY - sumH, width: colW, height: th, rx: 7, fill: '#F59E0B', stroke: '#FDE68A', 'stroke-width': 2.5 }, tg);
    T(tg, bx + colW / 2, baseY - sumH + th / 2 + 8, labelsTop[i], { size: 20, weight: 800, anchor: 'middle', fill: '#1E293B' });
    topBars.push(tg);
  }
  T(stairPanel, startX + 2 * (colW + gapX) - gapX / 2, baseY + 34, 'n columns wide', { size: 22, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const braceG = G(stairPanel);
  E('line', { x1: 6, y1: baseY - sumH, x2: 6, y2: baseY, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, braceG);
  T(braceG, 24, -68, 'Height = a + l', { size: 24, weight: 800, fill: '#56D69B' });
  T(braceG, 24, -34, '= 2a + (n − 1)d', { size: 23, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: 20, y: 2, width: 332, height: 112, rx: 14, fill: 'rgba(99,102,241,0.18)', stroke: YM11.gold, 'stroke-width': 3 }, braceG);
  T(braceG, 186, 44, 'Sₙ = (n/2)(a + l)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(braceG, 186, 86, 'Sₙ = (n/2)(2a + (n − 1)d)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(stairPanel, 0, 198, 'Half the n × (a + l) rectangle gives any arithmetic sum!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* Definitions & warnings */
  const cDefs = ym11Card(d.fg, '**Arithmetic sequence:** first term **a**, common difference **d**\n**uₙ = a + (n − 1)d**   (n − 1 jumps — NEVER nd!)\n• Decreasing AP: wrap **negative d** in brackets\n• Sum formula: NEVER drop the **2** in **2a**!', {
    w: 710, size: 26, stroke: YM11.gold, boldFill: '#FFE45C', tab: 'KEY FORMULAS', tabCol: '#B45309',
  });

  /* Real-world auditorium seating */
  const cAudit = ym11Card(d.fg, '**Concert Hall & Stadium Tiers**\nRow 1: **a** seats · Each row back adds **+d** seats\nTotal capacity of **n** rows: **Sₙ = (n/2)(2a + (n − 1)d)**', {
    w: 690, size: 27, stroke: YM11.teal, boldFill: '#56D69B', tab: 'REAL WORLD', tabCol: '#0F766E',
  });

  /* Worked Example 1: Simultaneous clues */
  const simSteps = ym11Steps(d.fg, 'WORKED EXAMPLE:  u₅ = 23  and  S₁₀ = 240', [
    ['1. 5th TERM', 'u₅ = a + 4d = **23**   (eq 1)'],
    ['2. SUM S₁₀', '5(2a + 9d) = 240  →  **2a + 9d = 48**   (eq 2)'],
    ['3. DOUBLE (1)', '2a + 8d = **46**   (eq 3)'],
    ['4. SOLVE', '(2) − (3): **d = 2**  →  a + 8 = 23  →  **a = 15**'],
  ], { w: 760, stroke: YM11.sky });

  /* Quadratic S_n = K rejection */
  const cQuadN = ym11Card(d.fg, 'Solving **Sₙ = K** → quadratic **(n − 12)(2n + 25) = 0**\n✓ Keep **n = 12**   (positive integer!)\n✗ Cross out **n = −12.5**   (term count cannot be negative/fractional)', {
    w: 700, size: 26, stroke: YM11.rose, boldFill: '#56D69B', tab: 'EXAM TRAP', tabCol: '#BE123C',
  });
  const stN = ym11Stamp(d.fg, 'n = 12 ONLY', '#56D69B');

  /* SHOWPIECE 2: Quadratic Sequence Second-Difference Cascade */
  const qPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, qPanel);
  T(qPanel, 0, -192, 'EXTENSION: QUADRATIC SEQUENCE  uₙ = an² + bn + c', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const xs = [-240, -120, 0, 120, 240];
  const orig = ['5', '12', '23', '38', '57'];
  const d1 = ['+7', '+11', '+15', '+19'];
  const d2 = ['+4', '+4', '+4'];

  orig.forEach((v, i) => {
    E('rect', { x: xs[i] - 36, y: -158, width: 72, height: 46, rx: 10, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 2.5 }, qPanel);
    T(qPanel, xs[i], -127, v, { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(qPanel, -330, -127, 'uₙ', { size: 22, weight: 800, fill: '#94A3B8' });

  const d1G = G(qPanel);
  T(d1G, -330, -64, '1st', { size: 21, weight: 800, fill: '#38BDF8' });
  d1.forEach((v, i) => {
    const mx = (xs[i] + xs[i + 1]) / 2;
    E('path', { d: `M${xs[i] + 10},-108 Q${mx},-84 ${xs[i + 1] - 10},-108`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5 }, d1G);
    T(d1G, mx, -64, v, { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  });

  const d2G = G(qPanel);
  T(d2G, -330, -4, '2nd', { size: 21, weight: 800, fill: '#FFE45C' });
  d2.forEach((v, i) => {
    const xL = (xs[i] + xs[i + 1]) / 2, xR = (xs[i + 1] + xs[i + 2]) / 2, mx = (xL + xR) / 2;
    E('path', { d: `M${xL + 8},-50 Q${mx},-26 ${xR - 8},-50`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, d2G);
    T(d2G, mx, -4, v, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  const aBadge = ep4Pill(d2G, '2a = 4  →  a = 2   (NOT a = 4!)', { size: 22, stroke: '#FFE45C', color: '#FFE45C' });
  tr(aBadge, 0, 44);

  const remG = G(qPanel);
  E('line', { x1: -340, y1: 82, x2: 340, y2: 82, stroke: '#334155', 'stroke-width': 2 }, remG);
  T(remG, -335, 118, '− 2n²:', { size: 22, weight: 800, fill: '#FCA5A5' });
  ['2', '8', '18', '32', '50'].forEach((v, i) => T(remG, xs[i], 118, v, { size: 23, weight: 700, anchor: 'middle', fill: '#FCA5A5' }));
  T(remG, -335, 158, 'Left:', { size: 22, weight: 800, fill: '#56D69B' });
  ['3', '4', '5', '6', '7'].forEach((v, i) => T(remG, xs[i], 158, v, { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' }));
  T(remG, 0, 206, 'Linear remainder = n + 2   ⇒   uₙ = 2n² + n + 2', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('stair') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('defs') - 0.05, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('auditorium') - 0.05, { conf: 'ananya', cast: { ananya: { x: 250, y: 440, s: 1.05, mood: 'happy' } } })
    .shot(at('sim1') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('sim2') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('quadn') - 0.05, { conf: 'bound', cast: { bound: { x: 250, y: 435, s: 1.06, mood: 'annoyed' } } })
    .shot(at('qseq1') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('qseq2') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'happy' } } });

  d.pop(cGauss, at('gauss') + 0.06, end('gauss') + 0.2, 765, 345);
  d.pop(stairPanel, at('stair') + 0.05, end('stair') + 0.2, 770, 385);
  d.pop(cDefs, at('defs') + 0.06, end('defs') + 0.2, 765, 360);
  d.pop(cAudit, at('auditorium') + 0.06, end('auditorium') + 0.2, 780, 355);
  d.pop(simSteps, at('sim1') + 0.06, end('sim2') + 0.2, 765, 380);
  d.pop(cQuadN, at('quadn') + 0.06, end('quadn') + 0.2, 780, 305);
  d.pop(qPanel, at('qseq1') + 0.05, end('qseq2') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    // Animate Gauss staircase bars rising and amber reversed copy dropping into place
    botBars.forEach((bg, i) => {
      const p = P(t, mid('stair', 0.04 + i * 0.05), 0.35, easeOut);
      op(bg, clamp(p * 2));
      tr(bg, 0, lerp(30, 0, p));
    });
    topBars.forEach((tg, i) => {
      const p = P(t, mid('stair', 0.28 + i * 0.05), 0.45, easeOut);
      op(tg, clamp(p * 2));
      tr(tg, 0, lerp(-95, 0, p));
    });
    op(braceG, P(t, mid('stair', 0.56), 0.4, linear));

    // Progressive simultaneous steps
    if (t < at('sim2')) {
      simSteps.step(P(t, mid('sim1', 0.25), 0.35, linear) + P(t, mid('sim1', 0.62), 0.35, linear));
    } else {
      simSteps.step(2 + P(t, mid('sim2', 0.12), 0.35, linear) + P(t, mid('sim2', 0.52), 0.35, linear));
    }

    // Stamp for positive integer n
    const showN = t >= mid('quadn', 0.55) && t < end('quadn') + 0.2;
    if (showN) {
      tr(stN, 780, 490);
      stN.set(P(t, mid('quadn', 0.55), 0.35, linear));
    } else op(stN, 0);

    // Quadratic sequence difference cascade
    op(d1G, P(t, mid('qseq1', 0.25), 0.35, linear));
    op(d2G, P(t, mid('qseq1', 0.55), 0.4, linear));
    op(remG, P(t, mid('qseq2', 0.14), 0.45, linear));
  };
});
