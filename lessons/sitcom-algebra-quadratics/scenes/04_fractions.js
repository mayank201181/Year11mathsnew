/* Scene 4: Simplifying & combining algebraic fractions.
   Crime-scene x=4 test -> "Married by +, Divorced by ×" ->
   SHOWPIECE: Animated Factor-Before-Cancel Machine for (x²+5x+6)/(x²-4) ->
   Common factor + reversed subtraction (3-x)/(x-3) = -1 ->
   Dividing algebraic fractions (2x²+5x-3)/(x²-9) ÷ (2x-1)/(x+4) ->
   4-mark quadratic LCD subtraction 4/(x-2) - (x+18)/(x²+x-6) with final cancellation to 3/(x+3). */
scene('fractions', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const cCrime = ym11Compare(d.fg,
    { title: '✗  Crossing out x²', body: '(5x + 6) ÷ (−4)\nAt x = 4:\n26 ÷ (−4) = **−13/2**', col: YM11.bad },
    { title: '✓  True fraction', body: '(x² + 5x + 6) ÷ (x² − 4)\nAt x = 4:\n42 ÷ 12 = **7/2**', col: YM11.good },
    { w: 720 }
  );

  const cMarried = ym11Card(d.fg, '**“Married by +, Divorced by ×”**\nTerms joined by **+** or **−** stay glued into one package!\n✗  **(x + 3) ÷ x** CANNOT cancel **x**\n✓  Only multiplied **FACTORS** cancel!', {
    w: 700, size: 28, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'MEMORY HOOK', tabCol: '#6D28D9',
  });

  /* SHOWPIECE: Animated Factor-Before-Cancel Machine */
  const machP = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, machP);
  T(machP, 0, -186, 'FACTOR-BEFORE-CANCEL MACHINE', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Chamber 1: Input (x = -258)
  const ch1 = G(machP); tr(ch1, -258, -6);
  E('rect', { x: -94, y: -112, width: 188, height: 224, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#F87171', 'stroke-width': 3 }, ch1);
  T(ch1, 0, -82, '1. INPUT', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep2Frac(ch1, 0, -4, 'x² + 5x + 6', 'x² − 4', { size: 24, fill: '#FFFFFF' });
  T(ch1, 0, 74, '✗ Added terms', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(ch1, 0, 98, 'DO NOT CANCEL!', { size: 17, weight: 800, anchor: 'middle', fill: '#F87171' });

  // Arrow 1 -> 2
  const mArr1 = arrow(machP, -158, -6, -120, -6, { color: '#38BDF8', width: 5 });

  // Chamber 2: Factorise & Cancel (x = 0)
  const ch2 = G(machP); tr(ch2, 0, -6);
  E('rect', { x: -114, y: -112, width: 228, height: 224, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3.5 }, ch2);
  T(ch2, 0, -82, '2. FACTORISE', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  ep2Frac(ch2, 0, -4, '(x + 2)(x + 3)', '(x − 2)(x + 2)', { size: 23, fill: '#FFFFFF' });
  const cSlTop = E('line', { x1: -76, y1: -26, x2: -76, y2: -26, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, ch2);
  const cSlBot = E('line', { x1: 6, y1: 10, x2: 6, y2: 10, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, ch2);
  const ch2Note = T(ch2, 0, 84, 'Cancel factor (x + 2)!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Arrow 2 -> 3
  const mArr2 = arrow(machP, 120, -6, 158, -6, { color: '#56D69B', width: 5 });

  // Chamber 3: Output (x = +258)
  const ch3 = G(machP); tr(ch3, 258, -6);
  E('rect', { x: -94, y: -112, width: 188, height: 224, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 3.5 }, ch3);
  T(ch3, 0, -82, '3. OUTPUT', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  ep2Frac(ch3, 0, -4, 'x + 3', 'x − 2', { size: 32, fill: '#56D69B' });
  T(ch3, 0, 82, 'x = 4 → 7/2 ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const machFoot = ep2Pill(machP, 'Dividing top & bottom by K multiplies the fraction by K/K = 1!', { size: 21, stroke: YM11.sky, color: '#E2E8F0' });
  tr(machFoot, 0, 174);

  /* Common factor + reversed subtraction */
  const cRev1 = ym11Card(d.fg, '**Common factor FIRST:**\n**(3x² − 12) ÷ (x² + 5x + 6)** = **3(x − 2)(x + 2) ÷ ((x + 2)(x + 3))**\n= **3(x − 2) ÷ (x + 3)**', {
    w: 700, size: 25, stroke: YM11.sky, boldFill: '#7DD3FC', tab: 'POWER MOVE 1', tabCol: '#0284C7',
  });
  const cRev2 = ep2Eq(d.fg, '(3 − x) ÷ (x − 3)  =  −1', {
    w: 700, size: 36, color: '#FFE45C', stroke: YM11.gold,
    sub: 'Reversed subtraction identity: **b − a = −(a − b)**  (so **(b − a) ÷ (a − b) = −1**, a ≠ b)',
    tab: 'POWER MOVE 2', tabCol: '#B45309',
  });

  /* Dividing algebraic fractions */
  const cDiv = ym11Steps(d.fg, 'DIVIDING:  (2x² + 5x − 3)/(x² − 9) ÷ (2x − 1)/(x + 4)', [
    ['1. FLIP ×', '(2x² + 5x − 3)/(x² − 9) × **(x + 4)/(2x − 1)**'],
    ['2. FACTOR', '**(2x−1)(x+3)** / **(x−3)(x+3)** × (x+4)/(2x−1)'],
    ['3. CANCEL', 'Cancel **(x + 3)** and **(2x − 1)**'],
    ['4. RESULT', '**(x + 4) ÷ (x − 3)**'],
  ], { w: 760, stroke: YM11.teal });

  /* 4-mark quadratic LCD subtraction panel (spans lcd -> sub_num -> final_c) */
  const subP = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, subP);
  T(subP, 0, -186, '4-MARK SUBTRACTION:   4/(x − 2)  −  (x + 18)/(x² + x − 6)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sRows = [
    ['1. LCD', 'x² + x − 6 = **(x − 2)(x + 3)**  (contains x − 2!)', '#38BDF8'],
    ['2. BRACKET', '( **4(x + 3) − (x + 18)** )  ÷  (x − 2)(x + 3)', '#F5B731'],
    ['3. TOP', '4x + 12 − x − 18 = **3x − 6**  (watch −18!)', '#F06A8A'],
    ['4. CANCEL!', '**3(x − 2)** ÷ ((x − 2)(x + 3))  =  **3 ÷ (x + 3)**', '#56D69B'],
  ].map(([tag, txt, col], i) => {
    const rg = G(subP), ry = -126 + i * 72;
    E('rect', { x: -346, y: ry - 27, width: 692, height: 58, rx: 14, fill: 'rgba(30,41,59,0.85)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -332, y: ry - 18, width: 132, height: 38, rx: 9, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -266, ry + 7, tag, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(rg, -182, ry + 7, txt, { size: 21, weight: 700, fill: '#F8FAFC', boldFill: col, font: FB });
    return rg;
  });
  const subStamp = ym11Stamp(subP, '3 ÷ (x + 3)', '#56D69B');
  tr(subStamp, 210, 178, 0.66);
  T(subP, -110, 184, 'Always check for a final cancel!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ananya: { x: 200, y: 485, s: 0.95, mood: 'shock' } } })
    .shot(at('married') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('machine') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('rev') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'smug' } } })
    .shot(at('div_ex') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('lcd') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('sub_num') - 0.05, { set: 'stage', cast: { bound: { x: 185, y: 475, s: 0.92, mood: 'annoyed' } } })
    .shot(at('final_c') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } });

  d.pop(cCrime, at('crime') + 0.06, end('crime') + 0.2, 765, 355);
  d.pop(cMarried, at('married') + 0.06, end('married') + 0.2, 785, 365);
  d.pop(machP, at('machine') + 0.05, end('machine') + 0.22, 770, 380);
  d.pop(cRev1, at('rev') + 0.06, end('rev') + 0.2, 785, 255);
  d.pop(cRev2, mid('rev', 0.42), end('rev') + 0.2, 785, 470);
  d.pop(cDiv, at('div_ex') + 0.06, end('div_ex') + 0.2, 765, 380);
  d.pop(subP, at('lcd') + 0.05, end('final_c') + 0.25, 770, 380);

  return t => {
    d.upd(t);
    // Animate Factor-Before-Cancel Machine during machine
    op(ch1, P(t, mid('machine', 0.04), 0.3, pop));
    mArr1.set(P(t, mid('machine', 0.18), 0.3, linear));
    op(ch2, P(t, mid('machine', 0.24), 0.35, pop));
    const pC = P(t, mid('machine', 0.48), 0.35, easeOut);
    attr(cSlTop, 'x2', lerp(-76, -4, pC)); attr(cSlTop, 'y2', lerp(-26, -6, pC)); op(cSlTop, pC > 0.02 ? 1 : 0);
    attr(cSlBot, 'x2', lerp(6, 78, pC)); attr(cSlBot, 'y2', lerp(10, 30, pC)); op(cSlBot, pC > 0.02 ? 1 : 0);
    op(ch2Note, P(t, mid('machine', 0.52), 0.25, linear));
    mArr2.set(P(t, mid('machine', 0.62), 0.3, linear));
    op(ch3, P(t, mid('machine', 0.68), 0.35, pop));
    op(machFoot, P(t, mid('machine', 0.78), 0.3, linear));

    // Dividing steps
    cDiv.step(P(t, mid('div_ex', 0.08), 0.28, linear) + P(t, mid('div_ex', 0.32), 0.28, linear) + P(t, mid('div_ex', 0.56), 0.28, linear) + P(t, mid('div_ex', 0.78), 0.28, linear));

    // 4-mark subtraction rows across lcd -> sub_num -> final_c
    op(sRows[0], P(t, mid('lcd', 0.22), 0.3, pop));
    op(sRows[1], P(t, mid('sub_num', 0.12), 0.3, pop));
    op(sRows[2], P(t, mid('sub_num', 0.55), 0.3, pop));
    op(sRows[3], P(t, mid('final_c', 0.25), 0.35, pop));
    if (t >= mid('final_c', 0.62)) subStamp.set(P(t, mid('final_c', 0.62), 0.35, linear));
    else op(subStamp, 0);
  };
});
