/* Scene 2: Factorising ax² + bx + c & Difference of Two Squares.
   3-step checklist -> "Factorise fully" common factor first -> DOTS A²-B² (and A²+B² warning) ->
   compound DOTS (2x+3)²-(x-1)² -> SHOWPIECE animated ac-method rectangle area grid for 6x²-11x-10 ->
   negative third-term grouping 4x²+5x-6 -> sign shortcut & mental FOIL check. */
scene('factorise', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const cCheck = ym11Steps(d.fg, 'STRICT 3-STEP FACTORISING CHECKLIST', [
    ['1. COMMON', 'Pull out any **common numerical / algebraic factor**'],
    ['2. DOTS', 'Two terms **A² − B²** → **(A − B)(A + B)**'],
    ['3. ac-SPLIT', 'Three terms **ax² + bx + c** (**a > 1**) → split **bx**'],
  ], { w: 750, stroke: YM11.sky });

  const cFully = ym11Card(d.fg, '**“Factorise fully”** = common factor FIRST!\n**18x² − 50y² = 2(9x² − 25y²)**\n✗ **(6x − 4)(x + 2)**   →   ✓ **2(3x − 2)(x + 2)**', {
    w: 690, size: 28, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'CODE PHRASE', tabCol: '#6D28D9',
  });

  const cDots = ep2Eq(d.fg, 'A² − B²  ≡  (A − B)(A + B)', {
    w: 710, size: 39, color: '#56D69B', stroke: '#56D69B',
    sub: '2(9x² − 25y²) = **2(3x − 5y)(3x + 5y)**\n✗  **A² + B²** (sum of two squares) NEVER factorises over the reals!',
    tab: 'DIFFERENCE OF TWO SQUARES', tabCol: '#15803D',
  });

  const cComp = ym11Steps(d.fg, 'COMPOUND DOTS:  (2x + 3)² − (x − 1)²', [
    ['1. SPOT A,B', 'A = **2x + 3**,   B = **x − 1**'],
    ['2. BRACKETS', '((2x + 3) − (x − 1))((2x + 3) + (x − 1))'],
    ['3. SIMPLIFY', 'Watch **−(−1) = +1**:   **(x + 4)(3x + 2)**'],
  ], { w: 750, stroke: YM11.gold });

  /* SHOWPIECE: Animated ac-Method Rectangle Area Grid for 6x² − 11x − 10 */
  const acPanel = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, acPanel);
  T(acPanel, 0, -186, 'ac-METHOD AREA GRID:   6x² − 11x − 10', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: 2x2 area rectangle (x: -320..-40, y: -100..110)
  const rx0 = -310, ry0 = -96, rw = 264, rh = 200;
  E('rect', { x: rx0, y: ry0, width: rw, height: rh, rx: 12, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 3 }, acPanel);
  E('line', { x1: rx0 + rw / 2, y1: ry0, x2: rx0 + rw / 2, y2: ry0 + rh, stroke: '#475569', 'stroke-width': 2.5 }, acPanel);
  E('line', { x1: rx0, y1: ry0 + rh / 2, x2: rx0 + rw, y2: ry0 + rh / 2, stroke: '#475569', 'stroke-width': 2.5 }, acPanel);

  // Outer factor labels (revealed during ac_grid)
  const lblTop = G(acPanel);
  T(lblTop, rx0 + rw * 0.25, ry0 - 14, '2x', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lblTop, rx0 + rw * 0.75, ry0 - 14, '−5', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lblLeft = G(acPanel);
  T(lblLeft, rx0 - 14, ry0 + rh * 0.25 + 8, '3x', { size: 24, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(lblLeft, rx0 - 14, ry0 + rh * 0.75 + 8, '+2', { size: 24, weight: 800, anchor: 'end', fill: '#38BDF8' });

  // 4 inner area tiles
  const mkTile = (cx, cy, txt, bg, st, col) => {
    const tg = G(acPanel);
    E('rect', { x: cx - 58, y: cy - 42, width: 116, height: 84, rx: 8, fill: bg, stroke: st, 'stroke-width': 2.5 }, tg);
    T(tg, cx, cy + 10, txt, { size: 29, weight: 800, anchor: 'middle', fill: col });
    return tg;
  };
  const t6x2 = mkTile(rx0 + 66, ry0 + 50, '6x²', 'rgba(56,189,248,0.18)', '#38BDF8', '#7DD3FC');
  const tm10 = mkTile(rx0 + 198, ry0 + 150, '−10', 'rgba(34,197,94,0.18)', '#22C55E', '#86EFAC');
  const tm15 = mkTile(rx0 + 198, ry0 + 50, '−15x', 'rgba(245,183,49,0.22)', '#F5B731', '#FDE68A');
  const tp4x = mkTile(rx0 + 66, ry0 + 150, '+4x', 'rgba(245,183,49,0.22)', '#F5B731', '#FDE68A');

  // Right: algebraic ac-split card (x: -10..345, y: -116..114)
  E('rect', { x: -8, y: -116, width: 356, height: 230, rx: 14, fill: 'rgba(30,41,59,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, acPanel);
  const acRow1 = T(acPanel, 170, -76, 'ac = 6 × (−10) = −60', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const acRow2 = T(acPanel, 170, -34, '−15 × 4 = −60   ·   −15 + 4 = −11', { size: 21, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  const acRow3 = T(acPanel, 170, 14, '6x² − 15x + 4x − 10', { size: 24, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const acRow4 = T(acPanel, 170, 56, '3x(2x − 5) + 2(2x − 5)', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const acRow5 = T(acPanel, 170, 96, '=  (3x + 2)(2x − 5)', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  T(acPanel, 0, 172, 'Both diagonals multiply to −60x² while x-terms add to −11x!', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* Negative grouping */
  const cNeg = ym11Steps(d.fg, 'NEGATIVE THIRD TERM:  4x² + 5x − 6', [
    ['1. SPLIT', 'ac = −24 → **+8** & **−3**:  4x² + 8x − 3x − 6'],
    ['2. FLIP', 'Factor out **−3**:  4x(x + 2) **− 3(x + 2)**'],
    ['3. FINAL', '**(4x − 3)(x + 2)**'],
  ], { w: 720, stroke: YM11.rose });

  /* Sign table & FOIL check */
  const signTbl = G(d.fg);
  E('rect', { x: -365, y: -185, width: 730, height: 370, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, signTbl);
  T(signTbl, 0, -142, 'ac SIGN SHORTCUT  +  5-SECOND FOIL CHECK', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['ac > 0,  b > 0', 'Both split numbers **POSITIVE**  (+, +)', '#56D69B'],
    ['ac > 0,  b < 0', 'Both split numbers **NEGATIVE**  (−, −)', '#38BDF8'],
    ['ac < 0', '**OPPOSITE** signs (bigger matches **b**)', '#F5B731'],
  ].forEach(([cond, desc, col], i) => {
    const ry = -78 + i * 74;
    E('rect', { x: -335, y: ry - 26, width: 670, height: 58, rx: 12, fill: 'rgba(30,41,59,0.8)', stroke: col, 'stroke-width': 2 }, signTbl);
    T(signTbl, -315, ry + 8, cond, { size: 22, weight: 800, fill: col });
    T(signTbl, -142, ry + 8, desc, { size: 21, weight: 700, fill: '#F8FAFC', boldFill: col, font: FB });
  });
  T(signTbl, 0, 148, 'Mentally expand your brackets — 5 seconds secures full marks!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('fully') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('dots') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('comp') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('ac_disc') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('ac_grid') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('neg_grp') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('foil') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } });

  d.pop(cCheck, at('check') + 0.06, end('check') + 0.2, 765, 365);
  d.pop(cFully, at('fully') + 0.06, end('fully') + 0.2, 785, 365);
  d.pop(cDots, at('dots') + 0.06, end('dots') + 0.2, 765, 355);
  d.pop(cComp, at('comp') + 0.06, end('comp') + 0.2, 765, 365);
  d.pop(acPanel, at('ac_disc') + 0.05, end('ac_grid') + 0.22, 770, 380);
  d.pop(cNeg, at('neg_grp') + 0.06, end('neg_grp') + 0.2, 780, 370);
  d.pop(signTbl, at('foil') + 0.06, end('foil') + 0.25, 765, 370);

  return t => {
    d.upd(t);
    cCheck.step(P(t, mid('check', 0.14), 0.3, linear) + P(t, mid('check', 0.44), 0.3, linear) + P(t, mid('check', 0.72), 0.3, linear));
    cComp.step(P(t, mid('comp', 0.14), 0.3, linear) + P(t, mid('comp', 0.45), 0.3, linear) + P(t, mid('comp', 0.74), 0.3, linear));

    // Animate ac-method grid across ac_disc & ac_grid
    op(t6x2, P(t, mid('ac_disc', 0.12), 0.3, pop));
    op(tm10, P(t, mid('ac_disc', 0.22), 0.3, pop));
    op(acRow1, P(t, mid('ac_disc', 0.28), 0.3, linear));
    op(acRow2, P(t, mid('ac_disc', 0.62), 0.3, linear));
    op(tm15, P(t, mid('ac_grid', 0.08), 0.3, pop));
    op(tp4x, P(t, mid('ac_grid', 0.16), 0.3, pop));
    op(acRow3, P(t, mid('ac_grid', 0.12), 0.3, linear));
    op(lblTop, P(t, mid('ac_grid', 0.45), 0.3, linear));
    op(lblLeft, P(t, mid('ac_grid', 0.52), 0.3, linear));
    op(acRow4, P(t, mid('ac_grid', 0.50), 0.3, linear));
    op(acRow5, P(t, mid('ac_grid', 0.72), 0.35, pop));

    cNeg.step(P(t, mid('neg_grp', 0.12), 0.3, linear) + P(t, mid('neg_grp', 0.48), 0.3, linear) + P(t, mid('neg_grp', 0.75), 0.3, linear));
  };
});
