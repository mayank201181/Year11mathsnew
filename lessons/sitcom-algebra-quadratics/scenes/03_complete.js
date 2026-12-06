/* Scene 3: Completing the square a(x + p)² + q & turning points.
   Discovery x²-6x+13 = (x-3)²+4 >= 4 > 0 -> geometric corner square (b/2)² ->
   "Inside LIES, Outside TELLS THE TRUTH" -> Case 2 (a>1): 2x²-12x+11 ->
   SHOWPIECE Phase 1: Animated parabola vertex & turning-point shift for y = 2(x-3)²-7 (min (3,-7), x=3) ->
   Case 3 (a<0): 7+8x-2x² = 15-2(x-2)² ->
   SHOWPIECE Phase 2: Inverted parabola y = 15-2(x-2)² (max (2,15), x=2) ->
   Real-world fountain arc h(t) = 21.5 - 5(t-2)². */
scene('complete', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const cDisc = ep2Eq(d.fg, 'x² − 6x + 13  ≡  (x − 3)² + 4', {
    w: 710, size: 37, color: '#FFE45C', stroke: YM11.sky,
    sub: 'Rewritten so **x** appears **once only**! Why can it NEVER drop below **4**?',
    tab: 'COMPLETING THE SQUARE', tabCol: '#0284C7',
  });
  const cNonNeg = ym11Card(d.fg, '**Non-negativity of squares:**\n**(x − 3)² ≥ 0** for all real **x**  (zero only at **x = 3**)\n⇒  **(x − 3)² + 4 ≥ 4 > 0**   ·   Minimum **(3, 4)**!', {
    w: 700, size: 28, stroke: '#56D69B', boldFill: '#56D69B', tab: 'ALWAYS POSITIVE PROOF', tabCol: '#15803D',
  });

  /* Geometric corner-square visual (a = 1) */
  const geomP = G(d.fg);
  E('rect', { x: -345, y: -190, width: 690, height: 380, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, geomP);
  T(geomP, 0, -148, 'GEOMETRY OF COMPLETING THE SQUARE  (a = 1)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Square x by x + two (b/2) by x strips + missing corner (b/2)²
  const sqG = G(geomP); tr(sqG, -175, 16);
  E('rect', { x: -108, y: -108, width: 144, height: 144, rx: 6, fill: 'rgba(56,189,248,0.24)', stroke: '#38BDF8', 'stroke-width': 3 }, sqG);
  T(sqG, -36, -26, 'x²', { size: 34, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: 40, y: -108, width: 66, height: 144, rx: 6, fill: 'rgba(167,139,250,0.24)', stroke: '#A78BFA', 'stroke-width': 3 }, sqG);
  T(sqG, 73, -26, '½bx', { size: 22, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  E('rect', { x: -108, y: 40, width: 144, height: 66, rx: 6, fill: 'rgba(167,139,250,0.24)', stroke: '#A78BFA', 'stroke-width': 3 }, sqG);
  T(sqG, -36, 82, '½bx', { size: 22, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const corner = G(sqG);
  E('rect', { x: 40, y: 40, width: 66, height: 66, rx: 6, fill: 'rgba(245,183,49,0.32)', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, corner);
  T(corner, 73, 81, '(b/2)²', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(geomP, 145, -42, 'x² + bx + c =', { size: 25, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(geomP, 145, 8, '(x + b/2)² − (b/2)² + c', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(geomP, 145, 68, 'Add & subtract the missing', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(geomP, 145, 98, 'corner square  (b/2)²!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Memory hook: Inside LIES, Outside TELLS THE TRUTH */
  const cLies = ym11Card(d.fg, '**“Inside LIES, Outside TELLS THE TRUTH”**\nFor  **y = a(x + p)² + q**:\nTurning point (vertex):  **(−p, q)**  (flip inside, keep outside!)\nAxis of symmetry:  **x = −p**', {
    w: 700, size: 27, stroke: YM11.gold, boldFill: '#FFE45C', tab: 'MEMORY HOOK', tabCol: '#B45309',
  });

  /* Case 2 steps: 2x² - 12x + 11 */
  const cCase2 = ym11Steps(d.fg, 'CASE 2 (a > 1):   2x² − 12x + 11', [
    ['1. FACTOR a', 'First two terms ONLY:  **2(x² − 6x) + 11**'],
    ['2. SHIELD', 'Complete inside:  **2((x − 3)² − 9) + 11**'],
    ['3. EXPAND', 'Multiply **2 × (−9)**:  **2(x − 3)² − 18 + 11**'],
    ['4. RESULT', '**2(x − 3)² − 7**   →   Min **(3, −7)**'],
  ], { w: 755, stroke: YM11.sky });

  /* SHOWPIECE PHASE 1: Animated Parabola Vertex & Turning-Point Shift (y = 2(x − 3)² − 7) */
  const p1Panel = G(d.fg);
  E('rect', { x: -375, y: -232, width: 750, height: 464, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, p1Panel);
  T(p1Panel, 0, -190, 'PARABOLA SHIFT:   y = 2(x − 3)² − 7   (a = 2 > 0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes inside y: -152..152, x: -320..320 (math origin at px=-150, py=24; scaleX=58, scaleY=12.5)
  const ox1 = -150, oy1 = 24, sx1 = 58, sy1 = 12.5;
  E('line', { x1: -315, y1: oy1, x2: 325, y2: oy1, stroke: '#64748B', 'stroke-width': 2.5 }, p1Panel);
  E('line', { x1: ox1, y1: -148, x2: ox1, y2: 146, stroke: '#64748B', 'stroke-width': 2.5 }, p1Panel);
  T(p1Panel, 316, oy1 - 10, 'x', { size: 21, weight: 800, fill: '#94A3B8' });
  T(p1Panel, ox1 + 12, -134, 'y', { size: 21, weight: 800, fill: '#94A3B8' });
  T(p1Panel, ox1 - 14, oy1 + 22, 'O', { size: 19, weight: 700, fill: '#94A3B8' });
  // Dashed ghost parabola y = 2x² at origin
  const ghostPts = [];
  for (let i = -24; i <= 24; i++) {
    const mx = i * 0.1;
    const my = 2 * mx * mx;
    if (my <= 13) ghostPts.push([ox1 + mx * sx1, oy1 - my * sy1]);
  }
  E('path', { d: openPath(ghostPts), fill: 'none', stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '7 5', opacity: 0.7 }, p1Panel);
  T(p1Panel, ox1 - 75, -106, 'y = 2x²', { size: 19, weight: 700, anchor: 'middle', fill: '#64748B' });

  // Axis of symmetry x = 3 (px = -150 + 3*58 = +24)
  const sym1 = E('line', { x1: ox1 + 3 * sx1, y1: -148, x2: ox1 + 3 * sx1, y2: 146, stroke: '#F87171', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, p1Panel);
  const sym1Lbl = T(p1Panel, ox1 + 3 * sx1 + 10, -124, 'axis  x = 3', { size: 22, weight: 800, fill: '#FCA5A5' });

  // Animated shifting parabola path
  const p1Curve = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, p1Panel);
  // Shift arrows (+3 right, −7 down)
  const arrR = arrow(p1Panel, ox1 + 6, oy1, ox1 + 3 * sx1 - 6, oy1, { color: '#FFE45C', width: 4 });
  const arrD = arrow(p1Panel, ox1 + 3 * sx1, oy1 + 6, ox1 + 3 * sx1, oy1 + 7 * sy1 - 10, { color: '#56D69B', width: 4 });
  const lblShift = T(p1Panel, ox1 + 1.5 * sx1, oy1 - 18, 'shift +3', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vDot1 = G(p1Panel);
  E('circle', { r: 22, fill: glow('#56D69B') }, vDot1);
  E('circle', { r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, vDot1);
  const vLbl1 = T(p1Panel, ox1 + 3 * sx1 + 18, oy1 + 7 * sy1 + 8, 'Minimum (3, −7)', { size: 24, weight: 800, fill: '#56D69B' });

  const trapPill1 = ep2Pill(p1Panel, 'Trap:  2x² + 12x + 7 = 2(x + 3)² − 11   (2 × −9 + 7, NOT −2!)', {
    size: 20, stroke: YM11.rose, color: '#FCA5A5',
  });
  tr(trapPill1, 0, 194);

  /* Case 3 steps: 7 + 8x - 2x² */
  const cCase3 = ym11Steps(d.fg, 'CASE 3 (a < 0):   7 + 8x − 2x²', [
    ['1. SIGN FLIP', 'Factor **−2**:  **−2(x² − 4x) + 7**  (+8x → −4x!)'],
    ['2. COMPLETE', '**−2((x − 2)² − 4) + 7**'],
    ['3. EXPAND', '(−2)(−4) = **+8**:  **−2(x − 2)² + 8 + 7**'],
    ['4. RESULT', '**15 − 2(x − 2)²**   →   Max **(2, 15)**'],
  ], { w: 755, stroke: YM11.rose });

  /* SHOWPIECE PHASE 2: Inverted Parabola y = 15 − 2(x − 2)² */
  const p2Panel = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.rose, 'stroke-width': 4 }, p2Panel);
  T(p2Panel, 0, -188, 'INVERTED PARABOLA:   y = 15 − 2(x − 2)²   (a = −2 < 0)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ox2 = -95, oy2 = 104, sx2 = 58, sy2 = 12.2;
  E('line', { x1: -315, y1: oy2, x2: 325, y2: oy2, stroke: '#64748B', 'stroke-width': 2.5 }, p2Panel);
  E('line', { x1: ox2, y1: -145, x2: ox2, y2: 146, stroke: '#64748B', 'stroke-width': 2.5 }, p2Panel);
  T(p2Panel, 316, oy2 - 10, 'x', { size: 21, weight: 800, fill: '#94A3B8' });
  T(p2Panel, ox2 + 12, -132, 'y', { size: 21, weight: 800, fill: '#94A3B8' });
  T(p2Panel, ox2 - 14, oy2 + 22, 'O', { size: 19, weight: 700, fill: '#94A3B8' });
  const sym2 = E('line', { x1: ox2 + 2 * sx2, y1: -145, x2: ox2 + 2 * sx2, y2: 146, stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, p2Panel);
  const sym2Lbl = T(p2Panel, ox2 + 2 * sx2 + 12, 134, 'axis  x = 2', { size: 22, weight: 800, fill: '#FDE68A' });
  const p2Curve = E('path', { d: '', fill: 'none', stroke: '#F06A8A', 'stroke-width': 5, 'stroke-linecap': 'round' }, p2Panel);
  const vDot2 = G(p2Panel);
  E('circle', { r: 24, fill: glow('#FFE45C') }, vDot2);
  E('circle', { r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, vDot2);
  tr(vDot2, ox2 + 2 * sx2, oy2 - 15 * sy2);
  const vLbl2 = T(p2Panel, ox2 + 2 * sx2 + 18, oy2 - 15 * sy2 - 10, 'Maximum (2, 15)', { size: 25, weight: 800, fill: '#FFE45C' });
  T(p2Panel, 0, 192, 'Since 2(x − 2)² ≥ 0, subtracting it peaks at y = 15 when x = 2!', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* Fountain arc real-world card */
  const cFount = ep2Eq(d.fg, 'h(t) = −5t² + 20t + 1.5 = 21.5 − 5(t − 2)²', {
    w: 710, size: 30, color: '#56D69B', stroke: YM11.teal,
    sub: 'Maximum fountain height = **21.5 m** at **t = 2 s** — zero calculus required!',
    tab: 'FOUNTAIN ARC', tabCol: '#0F766E',
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('nonneg') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('geom') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'smug' } } })
    .shot(at('lies') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'smug' } } })
    .shot(at('case2') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('parab1') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('case3') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('parab2') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('fountain') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'happy' } } });

  d.pop(cDisc, at('disc') + 0.06, end('disc') + 0.2, 765, 345);
  d.pop(cNonNeg, at('nonneg') + 0.06, end('nonneg') + 0.2, 765, 355);
  d.pop(geomP, at('geom') + 0.06, end('geom') + 0.2, 785, 375);
  d.pop(cLies, at('lies') + 0.06, end('lies') + 0.2, 785, 365);
  d.pop(cCase2, at('case2') + 0.06, end('case2') + 0.2, 765, 380);
  d.pop(p1Panel, at('parab1') + 0.05, end('parab1') + 0.22, 770, 380);
  d.pop(cCase3, at('case3') + 0.06, end('case3') + 0.2, 765, 380);
  d.pop(p2Panel, at('parab2') + 0.05, end('parab2') + 0.22, 770, 380);
  d.pop(cFount, at('fountain') + 0.06, end('fountain') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    op(corner, P(t, mid('geom', 0.45), 0.35, pop));

    cCase2.step(P(t, mid('case2', 0.08), 0.28, linear) + P(t, mid('case2', 0.32), 0.28, linear) + P(t, mid('case2', 0.56), 0.28, linear) + P(t, mid('case2', 0.78), 0.28, linear));

    // Animate Phase 1 parabola shift: (0,0) -> (3,0) -> (3,-7)
    const pX = P(t, mid('parab1', 0.05), 0.85, ease);
    const pY = P(t, mid('parab1', 0.22), 0.85, ease);
    const vx1 = lerp(0, 3, pX), vy1 = lerp(0, -7, pY);
    const pts1 = [];
    for (let i = -30; i <= 30; i++) {
      const dx = i * 0.1;
      const mx = vx1 + dx, my = 2 * dx * dx + vy1;
      const px = ox1 + mx * sx1, py = oy1 - my * sy1;
      if (py >= -146 && py <= 144 && px >= -312 && px <= 318) pts1.push([px, py]);
    }
    if (pts1.length > 2) attr(p1Curve, 'd', openPath(pts1));
    tr(vDot1, ox1 + vx1 * sx1, oy1 - vy1 * sy1, 1 + 0.08 * wave(t, 1.2));
    arrR.set(pX); op(lblShift, pX > 0.25 ? 1 : 0);
    arrD.set(pY);
    op(sym1, P(t, mid('parab1', 0.32), 0.3, linear));
    op(sym1Lbl, P(t, mid('parab1', 0.35), 0.3, linear));
    op(vLbl1, P(t, mid('parab1', 0.36), 0.3, linear));
    op(trapPill1, P(t, mid('parab1', 0.62), 0.35, pop));

    cCase3.step(P(t, mid('case3', 0.08), 0.28, linear) + P(t, mid('case3', 0.34), 0.28, linear) + P(t, mid('case3', 0.58), 0.28, linear) + P(t, mid('case3', 0.78), 0.28, linear));

    // Animate Phase 2 inverted parabola flipping from a=+2 to a=-2 and peaking at (2, 15)
    const pFlip = P(t, mid('parab2', 0.06), 0.95, ease);
    const aCur = lerp(1.5, -2, pFlip);
    const vy2 = lerp(2, 15, pFlip);
    const pts2 = [];
    for (let i = -32; i <= 32; i++) {
      const dx = i * 0.1;
      const mx = 2 + dx, my = aCur * dx * dx + vy2;
      const px = ox2 + mx * sx2, py = oy2 - my * sy2;
      if (py >= -142 && py <= 144 && px >= -312 && px <= 318) pts2.push([px, py]);
    }
    if (pts2.length > 2) attr(p2Curve, 'd', openPath(pts2));
    op(sym2, P(t, mid('parab2', 0.28), 0.3, linear));
    op(sym2Lbl, P(t, mid('parab2', 0.32), 0.3, linear));
    op(vDot2, P(t, mid('parab2', 0.36), 0.3, pop));
    op(vLbl2, P(t, mid('parab2', 0.40), 0.3, linear));
  };
});
