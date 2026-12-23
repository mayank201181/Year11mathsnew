/* Scene 5: Changing the subject (x appears twice) & algebraic proof.
   Zero-marks trap (x on both sides) -> SHOWPIECE 1: Animated CFFD 4-step flowchart
   (Clear, Collect, Factorise, Divide) for y = (3x-5)/(2x+1) + lens optics ->
   Why algebraic proof beats testing numbers -> Parity toolkit table ->
   SHOWPIECE 2: Animated Algebraic Proof Even/Odd Expansion Blocks for (2n+1)² - (2n-1)² = 8n ->
   Mandatory factorisation 8(n+1) & concluding sentence -> Disproof by counterexample n = 41. */
scene('proof', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const cBadSubj = ym11Card(d.fg, '**Make x the subject of  y = (3x − 5) ÷ (2x + 1)**\n✗  Student stops at:  **x = (2xy + y + 5) ÷ 3**\n**x** still appears on BOTH sides!', {
    w: 700, size: 28, stroke: YM11.bad, boldFill: '#FCA5A5', tab: 'NOT FINISHED', tabCol: '#B91C1C',
  });
  const stZero = ym11Stamp(d.fg, 'MARKS LOST', '#EF4444');

  /* SHOWPIECE 1: Animated CFFD 4-Step Flowchart */
  const cffdP = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, cffdP);
  T(cffdP, 0, -186, 'CFFD ALGORITHM:   y = (3x − 5) ÷ (2x + 1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cfBoxes = [
    [-180, -86, '1. CLEAR', '2xy + y = 3x − 5', '#38BDF8'],
    [180, -86, '2. COLLECT', 'y + 5 = 3x − 2xy', '#F5B731'],
    [-180, 62, '3. FACTORISE ★', 'y + 5 = x(3 − 2y)', '#F06A8A'],
    [180, 62, '4. DIVIDE', 'x = (y + 5) ÷ (3 − 2y)', '#56D69B'],
  ].map(([cx, cy, title, eq, col]) => {
    const bg = G(cffdP); tr(bg, cx, cy);
    E('rect', { x: -158, y: -56, width: 316, height: 112, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 3.5 }, bg);
    T(bg, 0, -18, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 26, eq, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return bg;
  });
  const cfA1 = arrow(cffdP, -16, -86, 16, -86, { color: '#F5B731', width: 4 });
  const cfA2 = arrow(cffdP, 125, -24, -125, 2, { color: '#F06A8A', width: 4 });
  const cfA3 = arrow(cffdP, -16, 62, 16, 62, { color: '#56D69B', width: 4 });

  const cfNote = ep2Pill(cffdP, 'Also valid: (−y − 5)/(2y − 3)  ·  Lens: 1/u + 1/v = 1/f → v = uf/(u − f)', {
    size: 19, stroke: YM11.sky, color: '#E2E8F0',
  });
  tr(cfNote, 0, 178);

  /* Proof vs numerical testing */
  const cProofWhy = ym11Compare(d.fg,
    { title: '✗  Testing n = 1, 3, 5', body: 'Checking a few numbers\n**NEVER** proves an\n“always true” statement!', col: YM11.bad },
    { title: '✓  Algebraic Proof', body: 'Let **n** be ANY integer:\none piece of algebra proves\n**infinitely many** cases!', col: YM11.good },
    { w: 720 }
  );

  /* Parity toolkit table */
  const parTbl = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.rose, 'stroke-width': 4 }, parTbl);
  T(parTbl, 0, -172, 'ALGEBRAIC PROOF PARITY TOOLKIT  (integers n, m)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['Even integer', '**2n**', '#38BDF8'],
    ['Odd integer', '**2n + 1**  (or **2n − 1**)', '#56D69B'],
    ['3 consecutive integers', '**n,  n + 1,  n + 2**', '#A78BFA'],
    ['2 consecutive ODD integers', '**2n − 1** and **2n + 1**  (gap of **2**!)', '#F5B731'],
    ['2 UNRELATED even integers', '**2m** and **2n**  (different letters!)', '#F06A8A'],
  ].map(([lbl, expr, col], i) => {
    const ry = -114 + i * 66;
    E('rect', { x: -330, y: ry - 23, width: 660, height: 52, rx: 11, fill: 'rgba(30,41,59,0.82)', stroke: col, 'stroke-width': 2 }, parTbl);
    T(parTbl, -310, ry + 8, lbl, { size: 21, weight: 700, fill: '#E2E8F0', font: FB });
    T(parTbl, 310, ry + 8, expr, { size: 22, weight: 800, anchor: 'end', fill: '#FFFFFF', boldFill: col });
  });

  /* SHOWPIECE 2: Animated Algebraic Proof Even/Odd Expansion Blocks */
  const blkP = G(d.fg);
  E('rect', { x: -375, y: -232, width: 750, height: 464, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, blkP);
  T(blkP, 0, -190, 'PROVE:  (2n + 1)² − (2n − 1)²  IS A MULTIPLE OF 8', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkBlk = (x, y, w, h, txt, fill, st, col) => {
    const g = G(blkP); tr(g, x, y);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill, stroke: st, 'stroke-width': 3 }, g);
    T(g, 0, 10, txt, { size: 28, weight: 800, anchor: 'middle', fill: col });
    return g;
  };

  // Row 1: (2n + 1)²
  const row1Lbl = T(blkP, -352, -104, '(2n + 1)² =', { size: 22, weight: 800, fill: '#7DD3FC' });
  const b1A = mkBlk(-76, -112, 124, 62, '4n²', 'rgba(56,189,248,0.22)', '#38BDF8', '#7DD3FC');
  const b1B = mkBlk(80, -112, 124, 62, '+4n', 'rgba(34,197,94,0.22)', '#56D69B', '#86EFAC');
  const b1C = mkBlk(236, -112, 124, 62, '+1', 'rgba(167,139,250,0.22)', '#A78BFA', '#DDD6FE');

  // Row 2: − (2n − 1)² raw inside protective brackets -> distributed signs
  const row2Lbl = T(blkP, -352, -2, '−(2n − 1)² =', { size: 22, weight: 800, fill: '#FCA5A5' });
  const b2Raw = G(blkP);
  T(b2Raw, 80, 0, '− (  4n²   −   4n   +   1  )', { size: 27, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const b2Dist = G(blkP);
  const b2A = mkBlk(-76, -8, 124, 62, '−4n²', 'rgba(56,189,248,0.14)', '#38BDF8', '#7DD3FC');
  const b2B = mkBlk(80, -8, 124, 62, '+4n', 'rgba(34,197,94,0.26)', '#56D69B', '#86EFAC');
  const b2C = mkBlk(236, -8, 124, 62, '−1', 'rgba(167,139,250,0.14)', '#A78BFA', '#DDD6FE');
  b2Dist.appendChild(b2A); b2Dist.appendChild(b2B); b2Dist.appendChild(b2C);

  // Cancellation bars for 4n² / -4n² and +1 / -1
  const canL = G(blkP);
  E('line', { x1: -124, y1: -136, x2: -28, y2: 16, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, canL);
  E('line', { x1: -28, y1: -136, x2: -124, y2: 16, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, canL);
  T(canL, -76, 56, '= 0', { size: 23, weight: 800, anchor: 'middle', fill: '#F87171' });

  const canR = G(blkP);
  E('line', { x1: 188, y1: -136, x2: 284, y2: 16, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, canR);
  E('line', { x1: 284, y1: -136, x2: 188, y2: 16, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, canR);
  T(canR, 236, 56, '= 0', { size: 23, weight: 800, anchor: 'middle', fill: '#F87171' });

  // Surviving middle arrow + glowing 8n result block
  const midArr = arrow(blkP, 80, 28, 80, 92, { color: '#56D69B', width: 5 });
  const res8n = G(blkP); tr(res8n, 80, 148);
  E('rect', { x: -245, y: -44, width: 490, height: 88, rx: 18, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 4 }, res8n);
  T(res8n, 0, -4, '4n + 4n  =  8n', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(res8n, 0, 28, 'MULTIPLE OF 8  (for every integer n)  ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Mandatory conclusion card */
  const cConcl = ym11Card(d.fg, '**Full-mark Edexcel proof ending:**\n1. Factor out the divisor explicitly:  **8n + 8 = 8(n + 1)**\n2. Write a concluding sentence:\n**“Since n is an integer, 8n is a multiple of 8.”**', {
    w: 710, size: 27, stroke: '#56D69B', boldFill: '#56D69B', tab: 'EXAMINER CHECK', tabCol: '#15803D',
  });

  /* Counterexample disproof card */
  const cCount = ym11Card(d.fg, '**Disprove:** “n² + n + 41 is always prime”\nOne **counterexample** is watertight!\nTry **n = 41**:  **41² + 41 + 41 = 41 × 43**  (composite!)', {
    w: 690, size: 28, stroke: YM11.gold, boldFill: '#FFE45C', tab: 'COUNTEREXAMPLE', tabCol: '#B45309',
  });
  const stDis = ym11Stamp(d.fg, 'DISPROVED!', '#56D69B');

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cffd') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('cffd2') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('proof_why') - 0.05, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('parity') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('blk1') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('blk2') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('conclude') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('counter') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'smug' } } });

  d.pop(cBadSubj, at('subj_bad') + 0.06, end('subj_bad') + 0.2, 765, 315);
  d.pop(cffdP, at('cffd') + 0.05, end('cffd2') + 0.22, 770, 380);
  d.pop(cProofWhy, at('proof_why') + 0.06, end('proof_why') + 0.2, 765, 360);
  d.pop(parTbl, at('parity') + 0.05, end('parity') + 0.22, 785, 380);
  d.pop(blkP, at('blk1') + 0.05, end('blk2') + 0.22, 770, 380);
  d.pop(cConcl, at('conclude') + 0.06, end('conclude') + 0.2, 765, 365);
  d.pop(cCount, at('counter') + 0.06, end('counter') + 0.25, 785, 315);

  return t => {
    d.upd(t);
    // 0 MARKS stamp on subj_bad
    if (t >= mid('subj_bad', 0.52) && t < end('subj_bad') + 0.2) {
      tr(stZero, 765, 495);
      stZero.set(P(t, mid('subj_bad', 0.52), 0.35, linear));
    } else op(stZero, 0);

    // Progressive CFFD flowchart across cffd & cffd2
    op(cfBoxes[0], P(t, mid('cffd', 0.25), 0.3, pop));
    cfA1.set(P(t, mid('cffd', 0.55), 0.25, linear));
    op(cfBoxes[1], P(t, mid('cffd', 0.62), 0.3, pop));
    cfA2.set(P(t, mid('cffd2', 0.06), 0.25, linear));
    op(cfBoxes[2], P(t, mid('cffd2', 0.12), 0.3, pop));
    cfA3.set(P(t, mid('cffd2', 0.42), 0.25, linear));
    op(cfBoxes[3], P(t, mid('cffd2', 0.48), 0.3, pop));
    op(cfNote, P(t, mid('cffd2', 0.72), 0.3, linear));

    // Expansion blocks animation across blk1 & blk2
    op(row1Lbl, P(t, mid('blk1', 0.42), 0.25, linear));
    op(b1A, P(t, mid('blk1', 0.52), 0.3, pop));
    op(b1B, P(t, mid('blk1', 0.62), 0.3, pop));
    op(b1C, P(t, mid('blk1', 0.72), 0.3, pop));
    op(row2Lbl, P(t, mid('blk2', 0.05), 0.25, linear));
    const showDist = t >= mid('blk2', 0.38);
    op(b2Raw, showDist ? 0 : P(t, mid('blk2', 0.12), 0.25, linear));
    op(b2Dist, showDist ? P(t, mid('blk2', 0.38), 0.3, pop) : 0);
    op(canL, P(t, mid('blk2', 0.52), 0.25, linear));
    op(canR, P(t, mid('blk2', 0.62), 0.25, linear));
    midArr.set(P(t, mid('blk2', 0.70), 0.25, linear));
    op(res8n, P(t, mid('blk2', 0.76), 0.35, pop));

    // Counterexample stamp
    if (t >= mid('counter', 0.62)) {
      tr(stDis, 785, 505);
      stDis.set(P(t, mid('counter', 0.62), 0.35, linear));
    } else op(stDis, 0);
  };
});
