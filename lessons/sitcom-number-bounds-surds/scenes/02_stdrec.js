/* Scene 2: Standard form & recurring decimals to fractions.
   Standard form A x 10^n + cosmic scale -> multiply & re-normalise -> add/subtract matching powers ->
   calculator 0-marks trap -> SHOWPIECE animated decimal tail-cancellation for 0.3181818... = 7/22 ->
   second worked example 0.1363636... = 3/22. */
scene('stdrec', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('grad'); d.who('surd');

  const cDef = ym11Card(d.fg, '**Standard Form:   A × 10ⁿ**   (**1 ≤ A < 10**, integer **n**)\nPlanck’s constant: **6.63 × 10⁻³⁴ J s**\nMass of the Sun: **1.99 × 10³⁰ kg**   (64 orders of magnitude!)', {
    w: 720, size: 27, stroke: YM11.sky, boldFill: '#FFE45C', tab: 'STANDARD FORM', tabCol: '#0284C7',
  });
  const cMul = ym11Steps(d.fg, 'MULTIPLY & RE-NORMALISE', [
    ['1. MULTIPLY', '(6 × 10⁷) × (4 × 10⁻³)  =  **24 × 10⁴**'],
    ['2. CHECK A', '24 is NOT in 1 ≤ A < 10!'],
    ['3. ADJUST', '24 × 10⁴  =  2.4 × 10¹ × 10⁴  =  **2.4 × 10⁵**'],
  ], { w: 730, stroke: YM11.gold });
  const cAdd = ym11Card(d.fg, '**NEVER add powers of 10!** Match the power first:\n4.2 × 10⁵ + **8.5 × 10⁴**\n= 4.2 × 10⁵ + **0.85 × 10⁵**  =  **5.05 × 10⁵**', {
    w: 700, size: 28, stroke: YM11.sky, boldFill: '#56D69B', tab: 'ADDITION', tabCol: '#0369A1',
  });
  const cSub = ym11Card(d.fg, '**Worked subtraction:**\n(7.2 × 10⁻³) − **8.5 × 10⁻⁴**\n= (7.2 − **0.85**) × 10⁻³  =  **6.35 × 10⁻³**', {
    w: 700, size: 28, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'SUBTRACTION', tabCol: '#15803D',
  });
  const cRecDisc = ym11Card(d.fg, '**“Prove algebraically”** → Calculator button = **0 marks!**\nFor **x = 0.2454545…**, **100x − x = 24.3** works, but **1000x − 10x** gives a whole number!', {
    w: 700, size: 28, stroke: YM11.rose, boldFill: '#FCA5A5', tab: 'RECURRING PROOF', tabCol: '#BE123C',
  });
  const stZero = ym11Stamp(d.fg, '0 MARKS (CALC)', '#EF4444');

  /* SHOWPIECE: Animated Decimal Tail Cancellation for x = 0.3181818... */
  const tc = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, tc);
  T(tc, 0, -190, 'PROVE ALGEBRAICALLY:  0.3181818… = 7/22', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tailBox = E('rect', { x: 46, y: -146, width: 254, height: 142, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, tc);
  const tailTag = T(tc, 173, -156, 'IDENTICAL TAILS CANCEL!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const row1000 = G(tc);
  T(row1000, -135, -92, '1000x  =', { size: 34, weight: 800, anchor: 'end', fill: '#F8FAFC' });
  T(row1000, 42, -92, '318.', { size: 34, weight: 800, anchor: 'end', fill: '#F8FAFC' });
  T(row1000, 56, -92, '181818…', { size: 34, weight: 800, anchor: 'start', fill: '#56D69B' });

  const row10 = G(tc);
  T(row10, -135, -24, '−   10x  =', { size: 34, weight: 800, anchor: 'end', fill: '#F8FAFC' });
  T(row10, 42, -24, '3.', { size: 34, weight: 800, anchor: 'end', fill: '#F8FAFC' });
  T(row10, 56, -24, '181818…', { size: 34, weight: 800, anchor: 'start', fill: '#56D69B' });

  const strike1 = strike(tc, 54, -104, 286, '#FF6B6B');
  const strike2 = strike(tc, 54, -36, 286, '#FF6B6B');

  const subBar = E('line', { x1: -325, y1: 12, x2: 325, y2: 12, stroke: '#94A3B8', 'stroke-width': 4 }, tc);
  const rowDiff = G(tc);
  T(rowDiff, -135, 72, '990x  =', { size: 36, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(rowDiff, 42, 72, '315', { size: 36, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(rowDiff, 108, 72, '.000000…', { size: 28, weight: 700, anchor: 'start', fill: '#64748B' });

  const rowAns = G(tc);
  E('rect', { x: -290, y: 112, width: 580, height: 68, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, rowAns);
  T(rowAns, 0, 157, 'x  =  315 / 990  =  7 / 22   ✓  (M1 + A1)', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tc, 0, 212, 'Shift non-recurring digits left first, then shift 1 repeating cycle.', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cEx2 = ym11Steps(d.fg, 'SECOND CHECK:  x = 0.1363636…', [
    ['1. ALIGN', '10x = **1.363636…**   ·   1000x = **136.363636…**'],
    ['2. SUBTRACT', '1000x − 10x  ⇒  **990x = 135**'],
    ['3. CANCEL', 'Divide top & bottom by 45:  **x = 3/22**'],
  ], { w: 720, stroke: YM11.sky });

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('sf_mul') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('sf_add') - 0.05, { conf: 'grad', cast: { grad: { x: 255, y: 435, s: 1.08, mood: 'deadpan' } } })
    .shot(at('sf_sub') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('rec_disc') - 0.05, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.96, mood: 'annoyed' } } })
    .shot(at('rec_align') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('rec_sub') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rec_ex2') - 0.05, { conf: 'grad', cast: { grad: { x: 255, y: 435, s: 1.08, mood: 'smug' } } });

  d.pop(cDef, at('sf_def') + 0.06, end('sf_def') + 0.2, 765, 355);
  d.pop(cMul, at('sf_mul') + 0.06, end('sf_mul') + 0.2, 765, 365);
  d.pop(cAdd, at('sf_add') + 0.06, end('sf_add') + 0.2, 785, 365);
  d.pop(cSub, at('sf_sub') + 0.06, end('sf_sub') + 0.2, 765, 355);
  d.pop(cRecDisc, at('rec_disc') + 0.06, end('rec_disc') + 0.2, 765, 315);
  d.pop(tc, at('rec_align') + 0.05, end('rec_sub') + 0.22, 770, 385);
  d.pop(cEx2, at('rec_ex2') + 0.06, end('rec_ex2') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    cMul.step(P(t, at('sf_mul') + 0.15, 0.3, linear) + P(t, mid('sf_mul', 0.45), 0.3, linear) + P(t, mid('sf_mul', 0.72), 0.3, linear));
    cEx2.step(P(t, at('rec_ex2') + 0.12, 0.3, linear) + P(t, mid('rec_ex2', 0.42), 0.3, linear) + P(t, mid('rec_ex2', 0.74), 0.3, linear));

    const showZero = t >= mid('rec_disc', 0.32) && t < end('rec_disc') + 0.2;
    if (showZero) { tr(stZero, 765, 495); stZero.set(P(t, mid('rec_disc', 0.32), 0.35, linear)); }
    else op(stZero, 0);

    // Tail cancellation showpiece choreography
    op(row10, P(t, mid('rec_align', 0.38), 0.35, linear));
    op(row1000, P(t, mid('rec_align', 0.65), 0.35, linear));
    const tailOn = P(t, at('rec_sub') + 0.05, 0.35, linear);
    op(tailBox, tailOn); op(tailTag, tailOn);
    const pStrike = P(t, mid('rec_sub', 0.14), 0.55, easeOut);
    strike1.set(pStrike); strike2.set(pStrike);
    op(subBar, P(t, mid('rec_sub', 0.22), 0.25, linear));
    op(rowDiff, P(t, mid('rec_sub', 0.32), 0.35, linear));
    op(rowAns, P(t, mid('rec_sub', 0.62), 0.35, linear));
  };
});
