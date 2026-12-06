/* Scene 1: Triple brackets & polynomial manipulation.
   Discovery (x+2)(x-3)(x+4) vs x^3-24 at x=1 -> 2-stage M1 rule ->
   SHOWPIECE animated 3x2 multiplication grid for (2x^2 + 5x - 12)(x - 1) with glowing diagonals ->
   squared-bracket trap (3x-4)^2 -> protective-bracket subtraction (3x+2)^2 - (2x-5)^2 ->
   open-box 3D volume cubic x(20-2x)(30-2x). */
scene('expand', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const cDisc1 = ym11Card(d.fg, '**Polynomials:** sums of whole-number powers of **x** (quadratics, cubics).\nClaim: **(x + 2)(x − 3)(x + 4) = x³ − 24**   — True or False?', {
    w: 710, size: 28, stroke: YM11.sky, boldFill: '#FFE45C', tab: 'DISCOVERY', tabCol: '#0284C7',
  });
  const cDisc2 = ym11Compare(d.fg,
    { title: '✗  x³ − 24 at x = 1', body: '1³ − 24 = **−23**\n\nMissing 7 units — middle terms vanished!', col: YM11.bad },
    { title: '✓  Brackets at x = 1', body: '(1+2)(1−3)(1+4)\n= 3 × (−2) × 5 = **−30**', col: YM11.good },
    { w: 720 }
  );
  const cStages = ym11Steps(d.fg, 'TWO-STAGE EXPANSION  (2 × 2 × 2 = 8 products)', [
    ['STAGE 1', 'Simplify **first pair** → **Ax² + Bx + C** (M1!)'],
    ['STAGE 2', 'Multiply quadratic by **3rd bracket** (3 × 2 grid)'],
    ['RESULT', '(x + 2)(x − 3)(x + 4) = **x³ + 3x² − 10x − 24**'],
  ], { w: 750, stroke: YM11.gold });

  /* SHOWPIECE: Animated 3 × 2 Multiplication Grid for (2x² + 5x − 12)(x − 1) */
  const gridP = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, gridP);
  T(gridP, 0, -186, 'WORKED EXAMPLE:  (2x − 3)(x + 4)(x − 1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const st1Pill = ep2Pill(gridP, 'Stage 1:  (2x − 3)(x + 4) = 2x² + 5x − 12', { size: 22, stroke: '#56D69B', color: '#56D69B' });
  tr(st1Pill, 0, -138);

  // Grid frame (x: -315..315, y: -96..102)
  const gx = [-315, -185, -18, 148, 315];
  const gy = [-96, -34, 34, 102];
  E('rect', { x: gx[0], y: gy[0], width: 630, height: 198, rx: 12, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2.5 }, gridP);
  // Column & row headers
  T(gridP, (gx[0] + gx[1]) / 2, -57, '×', { size: 28, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  [['2x²', 1], ['+5x', 2], ['−12', 3]].forEach(([lbl, ci]) =>
    T(gridP, (gx[ci] + gx[ci + 1]) / 2, -57, lbl, { size: 26, weight: 800, anchor: 'middle', fill: '#F8FAFC' })
  );
  [['x', 1], ['−1', 2]].forEach(([lbl, ri]) =>
    T(gridP, (gx[0] + gx[1]) / 2, (gy[ri] + gy[ri + 1]) / 2 + 9, lbl, { size: 26, weight: 800, anchor: 'middle', fill: '#F8FAFC' })
  );
  // Grid lines
  for (let i = 1; i < 4; i++) E('line', { x1: gx[i], y1: gy[0], x2: gx[i], y2: gy[3], stroke: i === 1 ? '#94A3B8' : '#334155', 'stroke-width': i === 1 ? 3 : 2 }, gridP);
  for (let i = 1; i < 3; i++) E('line', { x1: gx[0], y1: gy[i], x2: gx[4], y2: gy[i], stroke: i === 1 ? '#94A3B8' : '#334155', 'stroke-width': i === 1 ? 3 : 2 }, gridP);

  // 6 cells: [colIdx(1..3), rowIdx(1..2), text, bgFill, strokeCol, txtFill]
  const cellDefs = [
    [1, 1, '2x³', 'rgba(56,189,248,0.18)', '#38BDF8', '#7DD3FC'],
    [2, 1, '+5x²', 'rgba(245,183,49,0.22)', '#F5B731', '#FDE68A'],
    [3, 1, '−12x', 'rgba(34,197,94,0.20)', '#22C55E', '#86EFAC'],
    [1, 2, '−2x²', 'rgba(245,183,49,0.22)', '#F5B731', '#FDE68A'],
    [2, 2, '−5x', 'rgba(34,197,94,0.20)', '#22C55E', '#86EFAC'],
    [3, 2, '+12', 'rgba(148,163,184,0.15)', '#94A3B8', '#E2E8F0'],
  ];
  const cells = cellDefs.map(([ci, ri, txt, bgCol, stCol, tCol]) => {
    const cg = G(gridP);
    const x0 = gx[ci] + 4, y0 = gy[ri] + 4, cw = gx[ci + 1] - gx[ci] - 8, ch = gy[ri + 1] - gy[ri] - 8;
    cg.box = E('rect', { x: x0, y: y0, width: cw, height: ch, rx: 8, fill: bgCol, stroke: stCol, 'stroke-width': 2.5 }, cg);
    T(cg, x0 + cw / 2, y0 + ch / 2 + 10, txt, { size: 28, weight: 800, anchor: 'middle', fill: tCol });
    return cg;
  });

  const diagNote = T(gridP, 0, 144, 'Diagonals:   (+5x² − 2x²) = +3x²   ·   (−12x − 5x) = −17x', {
    size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB,
  });
  const ansBox = ep2Pill(gridP, '=  2x³ + 3x² − 17x + 12', { size: 27, stroke: '#56D69B', color: '#56D69B' });
  tr(ansBox, 0, 192);

  /* Squared-bracket trap */
  const cSq = ym11Compare(d.fg,
    { title: '✗  DROPPED 2ab', body: '(3x − 4)² = 9x² − 16\n\nNEVER square terms separately!', col: YM11.bad },
    { title: '✓  IDENTITY (all x)', body: '(a ± b)² ≡ **a² ± 2ab + b²**\n(3x − 4)² = **9x² − 24x + 16**', col: YM11.good },
    { w: 720 }
  );

  /* Subtracted squared brackets */
  const cSub = ym11Steps(d.fg, 'PROTECTIVE BRACKETS:  (3x + 2)² − (2x − 5)²', [
    ['1. BRACKET', '(9x² + 12x + 4) − **(4x² − 20x + 25)**'],
    ['2. MINUS', '9x² + 12x + 4 **− 4x² + 20x − 25**'],
    ['3. COLLECT', '**5x² + 32x − 21**   (check x = 1: 25 − 9 = 16 ✓)'],
  ], { w: 750, stroke: YM11.rose });

  /* Open-box cubic real-world prop */
  const boxPanel = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.teal, 'stroke-width': 4 }, boxPanel);
  const bxTab = chip(boxPanel, 'REAL WORLD + CHECK', { size: 22, fill: '#0F766E', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(bxTab, -345 + 26 + bxTab.w / 2, -175, 1, -2);
  // 20 x 30 sheet with corner x-squares cut out
  const net = G(boxPanel); tr(net, -185, 8);
  E('rect', { x: -110, y: -74, width: 220, height: 148, rx: 6, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, net);
  [[-110, -74], [76, -74], [-110, 40], [76, 40]].forEach(([cx, cy]) =>
    E('rect', { x: cx, y: cy, width: 34, height: 34, fill: 'rgba(239,68,68,0.35)', stroke: '#F87171', 'stroke-width': 2.5, 'stroke-dasharray': '5 3' }, net)
  );
  T(net, 0, -86, '30 − 2x', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(net, 0, 102, '20 cm × 30 cm sheet', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(net, -93, -51, 'x', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(net, 93, -51, 'x', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(boxPanel, 135, -52, 'Open-box Volume:', { size: 24, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(boxPanel, 135, -4, 'V = x(20 − 2x)(30 − 2x)', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(boxPanel, 135, 58, 'Always check your cubic', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(boxPanel, 135, 92, 'by plugging in  x = 1!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('disc2') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 485, s: 0.95, mood: 'shock' } } })
    .shot(at('stages') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('grid1') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('grid2') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('sq_trap') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('sub_ex') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('box') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'happy' } } });

  d.pop(cDisc1, at('disc1') + 0.06, end('disc1') + 0.2, 765, 345);
  d.pop(cDisc2, at('disc2') + 0.06, end('disc2') + 0.2, 770, 355);
  d.pop(cStages, at('stages') + 0.06, end('stages') + 0.2, 765, 365);
  d.pop(gridP, at('grid1') + 0.05, end('grid2') + 0.22, 770, 380);
  d.pop(cSq, at('sq_trap') + 0.06, end('sq_trap') + 0.2, 780, 370);
  d.pop(cSub, at('sub_ex') + 0.06, end('sub_ex') + 0.2, 765, 365);
  d.pop(boxPanel, at('box') + 0.06, end('box') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    cStages.step(P(t, mid('stages', 0.1), 0.3, linear) + P(t, mid('stages', 0.48), 0.3, linear) + P(t, mid('stages', 0.72), 0.3, linear));

    // Animate 3x2 grid cells sequentially across grid1 & grid2
    op(st1Pill, P(t, mid('grid1', 0.22), 0.35, pop));
    cells.forEach((cg, i) => {
      const t0 = i < 3 ? mid('grid1', 0.56 + i * 0.12) : mid('grid2', 0.06 + (i - 3) * 0.11);
      op(cg, P(t, t0, 0.28, linear));
    });
    op(diagNote, P(t, mid('grid2', 0.32), 0.3, linear));
    op(ansBox, P(t, mid('grid2', 0.66), 0.35, pop));

    // Protective brackets steps
    cSub.step(P(t, mid('sub_ex', 0.12), 0.3, linear) + P(t, mid('sub_ex', 0.45), 0.3, linear) + P(t, mid('sub_ex', 0.72), 0.3, linear));
  };
});
