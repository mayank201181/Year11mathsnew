/* Scene 3: Tree diagrams & conditional probability.
   Animated counter bag (4R, 6B -> 10 drops to 9!) -> FLAGSHIP SHOWPIECE 3: full without-replacement
   branching probability tree highlighting reduced /9 denominators and common /90 outcomes + RB/BR highlight
   + 1 - P(none) -> conditional probability P(A | B) sample-space shrink -> Maya's chocolates worked example
   (35/66 and 21/31) -> algebraic n(n - 1) & medical screening real-world card. */
scene('prob', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* Beat 1: Animated Counter Bag (4 Red, 6 Blue -> 10 drops to 9!) */
  const bagPanel = ep8Panel(d.fg, 730, 420, 'WITHOUT REPLACEMENT:  DEPENDENT EVENTS', { stroke: YM11.rose });
  E('rect', { x: -330, y: -88, width: 280, height: 196, rx: 24, fill: 'rgba(30,41,59,0.92)', stroke: '#94A3B8', 'stroke-width': 3 }, bagPanel);
  const bagCount = T(bagPanel, -190, 144, '10 counters  (4R, 6B)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cPos = [
    [-275, -44, '#EF4444'], [-218, -44, '#EF4444'], [-161, -44, '#EF4444'], [-104, -44, '#EF4444'],
    [-275, 16, '#38BDF8'], [-218, 16, '#38BDF8'], [-161, 16, '#38BDF8'],
    [-275, 70, '#38BDF8'], [-218, 70, '#38BDF8'], [-161, 70, '#38BDF8'],
  ];
  const balls = cPos.map(([bx, by, col]) => E('circle', { cx: bx, cy: by, r: 16, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, bagPanel));
  const outBall = balls[3]; // 4th red ball moves cleanly above bag mouth
  const outLbl = T(bagPanel, -184, -122, '1st picked (out!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right side calculation contrast
  const wrongBox = G(bagPanel);
  E('rect', { x: -16, y: -126, width: 348, height: 96, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, wrongBox);
  T(wrongBox, 158, -88, '✗  (4/10) × (4/10) = 16/100', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wrongBox, 158, -52, 'Impossible — 1st red is in your hand!', { size: 18, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  const rightBox = G(bagPanel);
  E('rect', { x: -16, y: -10, width: 348, height: 152, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3.5 }, rightBox);
  T(rightBox, 158, 28, '✓  3 reds left out of 9:', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(rightBox, 158, 72, 'P(RR) = (4/10) × (3/9)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightBox, 158, 114, '= 12/90  =  2/15', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* FLAGSHIP SHOWPIECE 3: Full Without-Replacement Probability Tree (10 -> 9 -> /90) */
  const treeP = ep8Panel(d.fg, 760, 476, 'PROBABILITY TREE:  DENOMINATOR DROPS 10 → 9', { stroke: YM11.sky });
  T(treeP, -230, -158, '1st Pick (/10)', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(treeP, -20, -158, '2nd Pick (/9!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(treeP, 225, -158, 'Outcome (keep /90)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const rootPt = [-335, 4];
  const nR = [-165, -76], nB = [-165, 84];
  const lRR = [72, -118], lRB = [72, -34], lBR = [72, 42], lBB = [72, 126];

  const mkEdge = (p1, p2, col, sw) => E('line', {
    x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1],
    stroke: col, 'stroke-width': sw || 4.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, treeP);

  const eR = mkEdge(rootPt, nR, '#EF4444', 5);
  const eB = mkEdge(rootPt, nB, '#38BDF8', 5);
  const eRR = mkEdge(nR, lRR, '#EF4444', 4);
  const eRB = mkEdge(nR, lRB, '#38BDF8', 4.5);
  const eBR = mkEdge(nB, lBR, '#EF4444', 4.5);
  const eBB = mkEdge(nB, lBB, '#38BDF8', 4);

  // Stage 1 labels & nodes
  T(treeP, -262, -48, '4/10', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(treeP, -262, 68, '6/10', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('circle', { cx: rootPt[0], cy: rootPt[1], r: 7, fill: '#FFFFFF' }, treeP);
  const mkNode = (pt, lbl, fill, stroke) => {
    E('circle', { cx: pt[0], cy: pt[1], r: 20, fill, stroke, 'stroke-width': 3 }, treeP);
    T(treeP, pt[0], pt[1] + 7, lbl, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  };
  mkNode(nR, 'R', '#991B1B', '#EF4444');
  mkNode(nB, 'B', '#1E3A8A', '#38BDF8');

  // Stage 2 denominator-9 badges & outcome labels
  const s2Lbls = [
    [-52, -108, '3/9', '#FFE45C'],
    [-52, -26, '6/9', '#FFE45C'],
    [-52, 42, '4/9', '#FFE45C'],
    [-52, 122, '5/9', '#FFE45C'],
  ].map(([x, y, txt, col]) => T(treeP, x, y, txt, { size: 22, weight: 800, anchor: 'middle', fill: col }));

  const outRows = [
    [lRR, 'RR:  12/90', '#E2E8F0'],
    [lRB, 'RB:  24/90', '#FFE45C'],
    [lBR, 'BR:  24/90', '#FFE45C'],
    [lBB, 'BB:  30/90', '#E2E8F0'],
  ].map(([pt, txt, col]) => {
    const g = G(treeP);
    E('rect', { x: pt[0] + 12, y: pt[1] - 20, width: 256, height: 40, rx: 10, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2 }, g);
    T(g, pt[0] + 140, pt[1] + 7, txt, { size: 22, weight: 800, anchor: 'middle', fill: col });
    return g;
  });

  // Glowing highlight box around RB + BR for "one of each"
  const oneEachHL = E('rect', { x: 80, y: -58, width: 266, height: 124, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, treeP);
  const treeFoot1 = T(treeP, 0, 198, 'AND → multiply along   ·   OR → add branches   ·   Sum = 90/90 = 1 ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const treeFoot2 = T(treeP, 0, 198, 'One of each = RB + BR = 48/90   ·   P(at least 1) = 1 − P(none)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Beat 3: Conditional Probability P(A | B) = P(A ∩ B) / P(B) */
  const condP = ep8Panel(d.fg, 720, 420, 'CONDITIONAL PROBABILITY:  P(A | B)', { stroke: YM11.violet });
  // Mini Venn shrinking universe to B only!
  E('rect', { x: -326, y: -130, width: 310, height: 215, rx: 12, fill: 'rgba(15,23,42,0.7)', stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, condP);
  T(condP, -310, -102, 'ξ (ignored!)', { size: 17, weight: 700, fill: '#64748B', font: FB });
  E('circle', { cx: -214, cy: -18, r: 72, fill: 'rgba(148,163,184,0.1)', stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, condP);
  E('circle', { cx: -126, cy: -18, r: 72, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 4 }, condP);
  E('path', { d: 'M-170,-75 A72,72 0 0,1 -170,39 A72,72 0 0,1 -170,-75 Z', fill: 'rgba(245,183,49,0.68)', stroke: '#FFE45C', 'stroke-width': 3 }, condP);
  T(condP, -242, -12, 'A', { size: 22, weight: 800, anchor: 'middle', fill: '#64748B' });
  T(condP, -170, -12, 'A∩B', { size: 17, weight: 800, anchor: 'middle', fill: '#0D1528' });
  T(condP, -104, -12, 'B', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(condP, -170, 114, 'New universe = B ONLY!', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Formula box on right
  E('rect', { x: 8, y: -130, width: 320, height: 274, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: '#FFE45C', 'stroke-width': 3 }, condP);
  T(condP, 168, -86, 'A given B has happened:', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(condP, 168, -36, 'P(A | B) = P(A ∩ B) ÷ P(B)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(condP, 168, 12, 'From a Venn diagram:', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(condP, 168, 56, 'P(A | B) = n(A ∩ B) ÷ n(B)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(condP, 168, 112, 'Denom = n(B) — NEVER n(ξ)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  /* Beat 4: Maya's Chocolates (5 Dark, 7 Milk -> 12 total, 2nd denom 11) */
  const chocSteps = ym11Steps(d.fg, 'MAYA’S CHOCOLATES:  5 DARK, 7 MILK  (12 → 11)', [
    ['DM + MD', '(5/12)(7/11) + (7/12)(5/11) = **70/132 = 35/66**'],
    ['DD & MM', 'P(DD) = **20/132**   ·   P(MM) = **42/132**'],
    ['P(same)', '20/132 + 42/132 = **62/132**'],
    ['P(MM|same)', '(42/132) ÷ (62/132) = 42/62 = **21/31** ✓'],
  ], { w: 750, stroke: YM11.gold });

  /* Beat 5: Algebraic n(n-1) + Medical Screening */
  const cAlgMed = ym11Card(d.fg, '**Algebraic counter questions:**\nGiven n sweets & P(RR) = 1/3 → clear **n(n − 1)** to build a **quadratic equation**!\n\n**Real-world medicine:**\nDoctors care about **P(has condition | positive test)** — NEVER confuse it with P(positive | condition)!', {
    w: 710, size: 25, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'QUADRATICS & MEDICINE', tabCol: '#047857',
  });

  /* shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('drop') - 0.05, { set: 'stage', cast: { bound: { x: 185, y: 475, s: 0.92, mood: 'annoyed' } } })
    .shot(at('tree') - 0.05, { set: 'stage', cast: { grad: { x: 180, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('traps') - 0.05, { set: 'stage', cast: { ananya: { x: 180, y: 490, s: 0.90, mood: 'happy' } } })
    .shot(at('cond') - 0.05, { set: 'room', cast: { dr_tan: { x: 190, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('choc1') - 0.05, { set: 'room', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('choc2') - 0.05, { set: 'room', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('algmed') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } });

  d.pop(bagPanel, at('bag') + 0.05, end('drop') + 0.2, 765, 375);
  d.pop(treeP, at('tree') + 0.04, end('traps') + 0.2, 770, 385);
  d.pop(condP, at('cond') + 0.05, end('cond') + 0.2, 765, 375);
  d.pop(chocSteps, at('choc1') + 0.05, end('choc2') + 0.2, 770, 380);
  d.pop(cAlgMed, at('algmed') + 0.05, end('algmed') + 0.25, 765, 370);

  return t => {
    d.upd(t);
    // Eject 4th red ball cleanly above bag mouth (well below title!)
    const pOut = P(t, at('drop') + 0.12, 0.75, easeOut);
    attr(outBall, 'cx', lerp(-104, -104, pOut));
    attr(outBall, 'cy', lerp(-44, -124, pOut));
    op(outLbl, P(t, at('drop') + 0.35, 0.3, linear));
    setText(bagCount, pOut > 0.45 ? '9 left!  (3R, 6B)' : '10 counters  (4R, 6B)');
    op(wrongBox, P(t, at('drop') + 0.05, 0.3, linear));
    op(rightBox, P(t, mid('drop', 0.42), 0.35, pop));

    // Showpiece 3: Probability tree drawing progressively
    const p1 = P(t, at('tree') + 0.06, 0.55, easeOut);
    const p2 = P(t, mid('tree', 0.28), 0.65, easeOut);
    [eR, eB].forEach(e => attr(e, 'stroke-dashoffset', (1 - p1).toFixed(4)));
    [eRR, eRB, eBR, eBB].forEach(e => attr(e, 'stroke-dashoffset', (1 - p2).toFixed(4)));
    s2Lbls.forEach(l => op(l, P(t, mid('tree', 0.38), 0.3, linear)));
    outRows.forEach((r, i) => op(r, P(t, mid('tree', 0.52) + i * 0.15, 0.3, pop)));
    const inTraps = t >= at('traps') - 0.02;
    op(treeFoot1, !inTraps ? 1 : 0);
    op(treeFoot2, inTraps ? 1 : 0);
    op(oneEachHL, P(t, at('traps') + 0.15, 0.35, pop));

    chocSteps.step(
      P(t, mid('choc1', 0.28), 0.3, linear) +
      P(t, mid('choc2', 0.08), 0.3, linear) +
      P(t, mid('choc2', 0.32), 0.3, linear) +
      P(t, mid('choc2', 0.56), 0.3, linear)
    );
  };
});
