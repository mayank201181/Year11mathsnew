/* Scene 5: Rationalising denominators with conjugates.
   Single-term 12/sqrt(6) -> failed sqrt(5) attempt on 10/(3 + sqrt(5)) -> conjugate (3 - sqrt(5)) ->
   SHOWPIECE animated Conjugate Difference-of-Two-Squares canceller for (3 + 2 sqrt(2))(3 - 2 sqrt(2)) = 1 ->
   exam "Show that" (5 + sqrt(3))/(2 - sqrt(3)) = 13 + 7 sqrt(3) -> factorised & BOTH-terms cancellation ->
   ZERO MARKS stamp for bare calculator answers. */
scene('conjugates', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad');

  /* Single-term rationalisation */
  const cDef = G(d.fg);
  E('rect', { x: -355, y: -170, width: 710, height: 340, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, cDef);
  T(cDef, 0, -122, 'RATIONALISING THE DENOMINATOR  (No roots on bottom!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep1Frac(cDef, -230, 8, '12', '√6', { size: 32, fill: '#FFFFFF', barCol: '#38BDF8' });
  T(cDef, -162, 16, '×', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep1Frac(cDef, -100, 8, '√6', '√6', { size: 32, fill: '#56D69B', barCol: '#56D69B' });
  T(cDef, -32, 16, '=', { size: 32, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  ep1Frac(cDef, 62, 8, '12√6', '6', { size: 32, fill: '#FFFFFF', barCol: '#38BDF8' });
  T(cDef, 152, 16, '=', { size: 32, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(cDef, 240, 18, '2√6', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cDef, 0, 128, 'Single term: multiply top & bottom by √a  (since √a × √a = a)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cFail = ym11Card(d.fg, '**Two-term bottom:**  10 ÷ (3 + √5)\nMultiply by √5?  Bottom becomes **3√5 + 5**!\n✗ The surd didn’t leave — it just changed seats!', {
    w: 700, size: 28, stroke: YM11.bad, boldFill: '#FCA5A5', icon: 'cross', tab: 'WHY √5 FAILS', tabCol: '#DC2626',
  });
  const cConj = ep1Eq(d.fg, '(3 + √5)(3 − √5)  =  3² − (√5)²  =  4', {
    w: 700, size: 33, color: '#56D69B', stroke: YM11.violet,
    sub: '**Conjugate:** flip ONLY the middle sign!  Triggers (A + B)(A − B) = A² − B²', tab: 'CONJUGATE', tabCol: '#6D28D9',
  });

  /* SHOWPIECE: Animated Conjugate Difference-of-Two-Squares Canceller */
  const dotsG = G(d.fg);
  E('rect', { x: -380, y: -230, width: 760, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, dotsG);
  T(dotsG, 0, -184, 'DIFFERENCE OF TWO SQUARES:  (3 + 2√2)(3 − 2√2)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkTile = (cx, txt, col) => {
    const tg = G(dotsG); tr(tg, cx, -64);
    E('rect', { x: -82, y: -44, width: 164, height: 88, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, 10, txt, { size: 27, weight: 800, anchor: 'middle', fill: col });
    return tg;
  };
  const tile1 = mkTile(-276, '3² = 9', '#38BDF8');
  const tile2 = mkTile(-92, '− 6√2', '#FCA5A5');
  const tile3 = mkTile(92, '+ 6√2', '#FCA5A5');
  const tile4 = mkTile(276, '− (2√2)² = −8', '#38BDF8');
  // Note: make tile4 slightly narrower text so it fits inside 164px cleanly
  tile4.lastChild.setAttribute('font-size', '22');

  const stMid1 = strike(dotsG, -158, -64, -26, '#EF4444');
  const stMid2 = strike(dotsG, 26, -64, 158, '#EF4444');
  const zeroBadge = chip(dotsG, 'Opposite middle surds sum to 0!', { size: 22, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', sw: 2.5, color: '#FCA5A5' });
  tr(zeroBadge, 0, 12);

  const intBox = G(dotsG); tr(intBox, 0, 96);
  E('rect', { x: -240, y: -34, width: 480, height: 68, rx: 16, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 3.5 }, intBox);
  T(intBox, 0, 11, '9 − 8  =  1   (PURE INTEGER!)', { size: 31, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const negNote = T(dotsG, 0, 184, 'Conjugate of **−2 + √5** is **−2 − √5**  (flip ONLY the middle sign!)', {
    size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB,
  });

  const cShow = ym11Steps(d.fg, 'EXAM “SHOW THAT”:  (5 + √3) ÷ (2 − √3) = a + b√3', [
    ['1. FLIP ±', 'Multiply top & bottom by **(2 + √3)**'],
    ['2. BOTTOM', '(2 − √3)(2 + √3) = 4 − 3 = **1**'],
    ['3. TOP', '10 + 5√3 + 2√3 + 3  =  **13 + 7√3**'],
    ['4. RESULT', '**13 + 7√3**   (so a = 13, b = 7)'],
  ], { w: 750, stroke: YM11.gold });

  const cCancel = ym11Card(d.fg, '**Final cancellation checks:**\n• Keep factorised tops: **14(3 + √2) ÷ 7 = 2(3 + √2) = 6 + 2√2**\n• Divide **BOTH** top terms: **(6 + 2√5) ÷ 2 = 3 + √5**  (✗ not 3 + 2√5)', {
    w: 710, size: 26, stroke: YM11.sky, boldFill: '#56D69B', tab: 'SIMPLIFY CAREFULLY', tabCol: '#0284C7',
  });

  const cWarn = ym11Card(d.fg, '**Edexcel 4MA1 Calculator Papers:**\nOn “Show that” or “Show clear algebraic working”, a bare calculator answer earns **1 mark at most, often 0**! Always show the conjugate step!', {
    w: 690, size: 28, stroke: '#EF4444', boldFill: '#FCA5A5', tab: 'EXAMINER WARNING', tabCol: '#DC2626',
  });
  const stZero = ym11Stamp(d.fg, 'MARKS LOST', '#EF4444');

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('fail') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 485, s: 0.94, mood: 'shock' } } })
    .shot(at('conj') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'smug' } } })
    .shot(at('dots') - 0.05, { set: 'stage', cast: { dr_tan: { x: 180, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('show1') - 0.05, { set: 'room', cast: { ananya: { x: 190, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('cancel') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'deadpan' } } })
    .shot(at('show_warn') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.96, mood: 'annoyed' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 765, 355);
  d.pop(cFail, at('fail') + 0.06, end('fail') + 0.2, 765, 355);
  d.pop(cConj, at('conj') + 0.06, end('conj') + 0.2, 780, 365);
  d.pop(dotsG, at('dots') + 0.05, end('dots') + 0.22, 775, 385);
  d.pop(cShow, at('show1') + 0.06, end('show1') + 0.2, 765, 380);
  d.pop(cCancel, at('cancel') + 0.06, end('cancel') + 0.2, 780, 365);
  d.pop(cWarn, at('show_warn') + 0.06, end('show_warn') + 0.25, 765, 310);

  return t => {
    d.upd(t);
    // Conjugate canceller choreography
    const pTiles = P(t, mid('dots', 0.14), 0.35, pop);
    op(tile1, pTiles); op(tile2, pTiles); op(tile3, pTiles); op(tile4, pTiles);
    const pCut = P(t, mid('dots', 0.32), 0.5, easeOut);
    stMid1.set(pCut); stMid2.set(pCut);
    op(zeroBadge, P(t, mid('dots', 0.38), 0.3, pop));
    if (pCut > 0.6) {
      const dim = lerp(1, 0.38, (pCut - 0.6) / 0.4);
      op(tile2, dim); op(tile3, dim);
    }
    op(intBox, P(t, mid('dots', 0.52), 0.35, pop));
    op(negNote, P(t, mid('dots', 0.72), 0.35, linear));

    cShow.step(P(t, mid('show1', 0.12), 0.3, linear) + P(t, mid('show1', 0.36), 0.3, linear) + P(t, mid('show1', 0.60), 0.3, linear) + P(t, mid('show1', 0.82), 0.3, linear));

    const showZ = t >= mid('show_warn', 0.42);
    if (showZ) { tr(stZero, 765, 505); stZero.set(P(t, mid('show_warn', 0.42), 0.35, linear)); }
    else op(stZero, 0);
  };
});
