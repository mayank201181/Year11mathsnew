/* Scene 1: Vector geometry, ratios & collinearity proofs.
   Vector vs scalar + column magnitude (3, -4) -> reverse & scalar multiple -> discovery AB = b - a ->
   ratio m/(m + n) bar divider -> FLAGSHIP SHOWPIECE 1: animated triangle OAB with P dividing AB in 2 : 3
   and collinear extension ray O -> P -> Q highlighting BOTH parallel scalar multiple AND glowing shared point O ->
   P + P = Parallel + Point + real-world air traffic & ray tracing. */
scene('vectors', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* Beat 1: Vector vs Scalar + Column Vector (3, -4) Magnitude */
  const vecDef = ep8Panel(d.fg, 720, 420, 'COLUMN VECTORS & MAGNITUDE', { stroke: YM11.sky });
  // Left box: Vector vs Scalar
  E('rect', { x: -332, y: -136, width: 295, height: 292, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2.5 }, vecDef);
  T(vecDef, -184, -98, 'VECTOR vs SCALAR', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(vecDef, -312, -56, '**Vector:** size + direction', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(vecDef, -312, -22, '**Scalar:** size only', { size: 20, weight: 700, fill: '#CBD5E1', boldFill: '#CBD5E1', font: FB });
  // Column vector bracket graphic
  E('path', { d: 'M-240,14 Q-254,60 -240,108 M-130,14 Q-116,60 -130,108', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, vecDef);
  T(vecDef, -185, 50, 'x  (horiz)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vecDef, -185, 92, 'y  (vert)', { size: 22, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(vecDef, -185, 138, 'v = (x, y)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right box: Pythagoras for (3, -4)
  const magBox = G(vecDef);
  E('rect', { x: -16, y: -136, width: 348, height: 292, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: YM11.violet, 'stroke-width': 3 }, magBox);
  T(magBox, 158, -98, 'MAGNITUDE  |v| = √(x² + y²)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right triangle for (3, -4)
  E('line', { x1: 50, y1: -56, x2: 131, y2: -56, stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, magBox);
  E('line', { x1: 131, y1: -56, x2: 131, y2: 52, stroke: '#FB7185', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, magBox);
  const magArr = arrow(magBox, 50, -56, 131, 52, { color: '#FFE45C', width: 5, head: 16 });
  T(magBox, 91, -68, '+3', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(magBox, 141, 4, '−4', { size: 20, weight: 800, anchor: 'start', fill: '#FB7185' });
  T(magBox, 245, -18, '(−4)² = +16', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(magBox, 158, 96, '√(3² + (−4)²) = √(9 + 16)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(magBox, 158, 134, '|v| = √25 = 5', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Beat 2: Reverse & Scalar Multiples */
  const revPanel = ep8Panel(d.fg, 710, 390, 'REVERSE & SCALAR MULTIPLES', { stroke: YM11.gold });
  const rA1 = arrow(revPanel, -240, -72, -110, -98, { color: '#38BDF8', width: 6, head: 18 });
  T(revPanel, -170, -116, 'AB = a', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const rA2 = arrow(revPanel, -110, -2, -240, 24, { color: '#FB7185', width: 6, head: 18 });
  T(revPanel, -170, 52, 'BA = −AB = −a', { size: 23, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const rA3 = arrow(revPanel, 20, -58, 280, -110, { color: '#56D69B', width: 6, head: 18 });
  T(revPanel, 150, -122, '2a  (parallel, 2× length)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const rA4 = arrow(revPanel, 247, 8, 52, 47, { color: '#FFE45C', width: 6, head: 18 });
  T(revPanel, 150, 74, '−1.5a  (parallel, opposite)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: 106, width: 630, height: 62, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM11.gold, 'stroke-width': 2.5 }, revPanel);
  T(revPanel, 0, 145, 'k·a  is PARALLEL to  a   (length |k| times as long)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* Beat 3: Discovery AB = AO + OB = b - a */
  const discPanel = ep8Panel(d.fg, 720, 430, 'NOSE-TO-TAIL ROUTING:  A → O → B', { stroke: YM11.sky });
  const ptO = [-250, 115], ptA = [-128, -85], ptB = [88, 115];
  const dOA = arrow(discPanel, ptO[0], ptO[1], ptA[0], ptA[1], { color: '#38BDF8', width: 5, head: 16 });
  const dOB = arrow(discPanel, ptO[0], ptO[1], ptB[0], ptB[1], { color: '#56D69B', width: 5, head: 16 });
  const dAB = arrow(discPanel, ptA[0], ptA[1], ptB[0], ptB[1], { color: '#FFE45C', width: 6, head: 18 });
  // Highlight backwards arrow A -> O
  const backAO = arrow(discPanel, ptA[0] - 18, ptA[1] + 6, ptO[0] - 18, ptO[1] - 6, { color: '#FB7185', width: 5, head: 15 });
  [[ptO, 'O', -274, 128], [ptA, 'A', -132, -104], [ptB, 'B', 104, 128]].forEach(([pt, lbl, lx, ly]) => {
    E('circle', { cx: pt[0], cy: pt[1], r: 7, fill: '#FFFFFF', stroke: '#0D1528', 'stroke-width': 2.5 }, discPanel);
    T(discPanel, lx, ly, lbl, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(discPanel, -162, 24, 'a', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(discPanel, -238, 2, '−a', { size: 24, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(discPanel, -80, 148, '+b', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(discPanel, 6, -4, 'AB = b − a', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Rule box on right
  E('rect', { x: 118, y: -120, width: 222, height: 158, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#FFE45C', 'stroke-width': 2.5 }, discPanel);
  T(discPanel, 229, -82, 'AB = AO + OB', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(discPanel, 229, -46, '= −a + b = b − a', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(discPanel, 229, -12, 'END − START', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(discPanel, 229, 22, 'NOT a − b  ✗', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* Beat 4: Ratio division bar AP : PB = 2 : 3 -> 5 total parts */
  const ratPanel = ep8Panel(d.fg, 720, 380, 'RATIO DIVISION:  AP : PB = m : n', { stroke: YM11.rose });
  // Segmented bar 5 parts (each 104 px wide -> total 520 px from -260 to +260)
  for (let i = 0; i < 5; i++) {
    const isAP = i < 2;
    E('rect', {
      x: -260 + i * 104, y: -64, width: 100, height: 64, rx: 10,
      fill: isAP ? 'rgba(56,189,248,0.38)' : 'rgba(167,139,250,0.32)',
      stroke: isAP ? '#38BDF8' : '#A78BFA', 'stroke-width': 3,
    }, ratPanel);
    T(ratPanel, -210 + i * 104, -24, '1/5', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  E('circle', { cx: -260, cy: -32, r: 8, fill: '#FFFFFF' }, ratPanel);
  E('circle', { cx: -52, cy: -32, r: 9, fill: '#FFE45C', stroke: '#0D1528', 'stroke-width': 2.5 }, ratPanel);
  E('circle', { cx: 260, cy: -32, r: 8, fill: '#FFFFFF' }, ratPanel);
  T(ratPanel, -260, -82, 'A', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ratPanel, -52, -82, 'P  (2 : 3)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ratPanel, 260, -82, 'B', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ratPanel, -156, 36, '2 parts  →  AP = (2/5) AB', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ratPanel, 104, 36, '3 parts  →  PB = (3/5) AB', { size: 22, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('rect', { x: -315, y: 74, width: 630, height: 84, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM11.gold, 'stroke-width': 2.5 }, ratPanel);
  T(ratPanel, 0, 108, 'Total parts = m + n  =  2 + 3 = 5', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ratPanel, 0, 142, 'AP = (2/5) AB  ✓      NEVER  (2/3) AB  ✗', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* FLAGSHIP SHOWPIECE 1: Animated Collinearity Triangle OAB -> P (2:3) -> Q */
  const colPanel = ep8Panel(d.fg, 760, 476, 'COLLINEARITY PROOF:  O, P & Q ON ONE LINE', { stroke: YM11.gold });
  // Triangle vertices in panel space (left half)
  // O=(-325, 165), A=(-235, -90), B=(-55, 165)
  // P = A + (2/5)(B - A) = (-235 + 72, -90 + 102) = (-163, 12)
  // Direction OP = (162, -153). To fit Q nicely inside diagram, plot Q at O + 1.9 * OP = (-17, -126) labelled "OQ = 3 OP"
  const cO = [-325, 146], cA = [-267, -6], cB = [-155, 146], cP = [-222, 55], cQ = [-17, -128];

  const cOA = arrow(colPanel, cO[0], cO[1], cA[0], cA[1], { color: '#38BDF8', width: 4.5, head: 15 });
  const cOB = arrow(colPanel, cO[0], cO[1], cB[0], cB[1], { color: '#38BDF8', width: 4.5, head: 15 });
  const cAB = arrow(colPanel, cA[0], cA[1], cB[0], cB[1], { color: '#94A3B8', width: 3.5, head: 13 });
  const cOP = arrow(colPanel, cO[0], cO[1], cP[0], cP[1], { color: '#56D69B', width: 5.5, head: 16 });
  const cOQ = arrow(colPanel, cO[0], cO[1], cQ[0], cQ[1], { color: '#FFE45C', width: 4.5, head: 17 });
  const rayDash = E('line', { x1: cO[0], y1: cO[1], x2: cQ[0], y2: cQ[1], stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '8 6', opacity: 0.65 }, colPanel);

  // Glowing shared-point halo on O!
  const oHalo = E('circle', { cx: cO[0], cy: cO[1], r: 28, fill: glow('#FFE45C') }, colPanel);
  const oRing = E('circle', { cx: cO[0], cy: cO[1], r: 18, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, colPanel);

  [[cO, 'O', -345, 166, '#FFE45C'], [cA, 'A', -274, -20, '#FFFFFF'], [cB, 'B', -136, 158, '#FFFFFF']].forEach(([pt, lbl, lx, ly, col]) => {
    E('circle', { cx: pt[0], cy: pt[1], r: 6.5, fill: col, stroke: '#0D1528', 'stroke-width': 2 }, colPanel);
    T(colPanel, lx, ly, lbl, { size: 22, weight: 800, anchor: 'middle', fill: col });
  });
  const dotP = G(colPanel);
  E('circle', { cx: cP[0], cy: cP[1], r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, dotP);
  T(dotP, cP[0] + 14, cP[1] + 6, 'P (2:3)', { size: 19, weight: 800, anchor: 'start', fill: '#56D69B' });

  const dotQ = G(colPanel);
  E('circle', { cx: cQ[0], cy: cQ[1], r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, dotQ);
  T(dotQ, cQ[0] + 12, cQ[1] - 4, 'Q', { size: 23, weight: 800, anchor: 'start', fill: '#FFE45C' });

  T(colPanel, -314, 66, 'a', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(colPanel, -236, 174, 'b', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const sharedTag = chip(colPanel, 'SHARED POINT O!', { size: 17, fill: '#B45309', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(sharedTag, -238, 204);

  // Right side: progressive proof box
  const proofBox = G(colPanel);
  E('rect', { x: 26, y: -162, width: 332, height: 378, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: '#475569', 'stroke-width': 2.5 }, proofBox);
  const pRows = [
    ['1. AB = b − a', 'AP = (2/5)(b − a)', '#38BDF8', -148, 72],
    ['2. OP = a + (2/5)(b − a)', '= (3/5)a + (2/5)b', '#56D69B', -66, 72],
    ['3. Factorise both:', 'OP = (1/5)(3a + 2b)\nOQ = (3/5)(3a + 2b)', '#FFE45C', 16, 88],
    ['4. OQ = 3 OP  ✓', 'Parallel + shared pt O\n⇒ O, P, Q collinear!', '#86EFAC', 114, 88],
  ].map(([top, bot, col, ry, rh]) => {
    const r = G(proofBox);
    E('rect', { x: 40, y: ry, width: 304, height: rh, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: col, 'stroke-width': 2 }, r);
    T(r, 54, ry + 25, top, { size: 18, weight: 800, fill: col });
    T(r, 54, ry + 48, bot, { size: 17, weight: 700, fill: '#FFFFFF', font: FB, lh: 21 });
    return r;
  });

  /* Beat 6: P + P hook & Real-World */
  const cReal = ym11Card(d.fg, '**HOOK:  P + P = Parallel + Point**\n1. Show scalar multiple **OQ = k · OP** (parallel).\n2. Name the **common point O**!\n\n**Real world:** Pilots add air velocity + wind velocity nose-to-tail; ray-tracers test collinear hits using **OP = a + t(b − a)**.', {
    w: 710, size: 25, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'PARALLEL + POINT', tabCol: '#047857',
  });

  /* shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('mag') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('rev') - 0.05, { set: 'stage', cast: { grad: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('disc') - 0.05, { set: 'stage', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('ratio') - 0.05, { conf: 'bound', cast: { bound: { x: 240, y: 430, s: 1.05, mood: 'annoyed' } } })
    .shot(at('work1') - 0.05, { set: 'stage', cast: { ananya: { x: 180, y: 490, s: 0.90, mood: 'happy' } } })
    .shot(at('collin') - 0.05, { set: 'stage', cast: { dr_tan: { x: 180, y: 490, s: 0.90, mood: 'happy' } } })
    .shot(at('realv') - 0.05, { set: 'room', cast: { grad: { x: 195, y: 475, s: 0.92, mood: 'happy' } } });

  d.pop(vecDef, at('def') + 0.05, end('mag') + 0.2, 765, 375);
  d.pop(revPanel, at('rev') + 0.05, end('rev') + 0.2, 765, 375);
  d.pop(discPanel, at('disc') + 0.05, end('disc') + 0.2, 765, 375);
  d.pop(ratPanel, at('ratio') + 0.05, end('ratio') + 0.2, 780, 375);
  d.pop(colPanel, at('work1') + 0.04, end('collin') + 0.2, 770, 385);
  d.pop(cReal, at('realv') + 0.05, end('realv') + 0.25, 765, 370);

  return t => {
    d.upd(t);
    op(magBox, P(t, at('mag') + 0.05, 0.35, pop));
    magArr.set(P(t, at('mag') + 0.15, 0.65, easeOut));

    rA1.set(P(t, at('rev') + 0.08, 0.45, easeOut));
    rA2.set(P(t, mid('rev', 0.22), 0.45, easeOut));
    rA3.set(P(t, mid('rev', 0.50), 0.45, easeOut));
    rA4.set(P(t, mid('rev', 0.72), 0.45, easeOut));

    dOA.set(P(t, at('disc') + 0.08, 0.4, easeOut));
    dOB.set(P(t, at('disc') + 0.22, 0.4, easeOut));
    backAO.set(P(t, mid('disc', 0.35), 0.5, easeOut));
    dAB.set(P(t, mid('disc', 0.62), 0.5, easeOut));

    // Showpiece 1 progression across work1 -> work2 -> collin
    cOA.set(P(t, at('work1') + 0.06, 0.4, easeOut));
    cOB.set(P(t, at('work1') + 0.18, 0.4, easeOut));
    cAB.set(P(t, mid('work1', 0.42), 0.45, easeOut));
    op(dotP, P(t, mid('work1', 0.65), 0.35, pop));
    cOP.set(P(t, at('work2') + 0.08, 0.55, easeOut));
    cOQ.set(P(t, mid('work2', 0.55), 0.65, easeOut));
    op(rayDash, P(t, mid('work2', 0.55), 0.4, linear));
    op(dotQ, P(t, mid('work2', 0.78), 0.35, pop));

    const colGlow = P(t, mid('collin', 0.38), 0.4, pop);
    op(oHalo, colGlow * (0.65 + 0.35 * wave(t, 1.1)));
    op(oRing, colGlow);
    attr(oRing, 'r', 18 + 3.5 * wave(t, 1.1));
    op(sharedTag, colGlow);

    op(pRows[0], P(t, mid('work1', 0.25), 0.3, linear));
    op(pRows[1], P(t, mid('work2', 0.12), 0.3, linear));
    op(pRows[2], P(t, mid('work2', 0.55), 0.3, linear));
    op(pRows[3], P(t, mid('collin', 0.22), 0.35, pop));
  };
});
