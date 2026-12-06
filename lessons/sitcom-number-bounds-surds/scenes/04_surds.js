/* Scene 4: Simplifying surds & expanding brackets.
   Surd definition + A4 paper (1 : sqrt(2)) -> root split law test (9 and 16) -> simplifying sqrt(72) ->
   collecting like surds (sqrt(50)+sqrt(18), sqrt(75)-sqrt(12)) -> SHOWPIECE animated 2x2 expansion grid
   for (3 + 2 sqrt(5))(4 - sqrt(5)) -> squaring (5 - 2 sqrt(3))^2. */
scene('surds', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad');

  /* Intro card + A4 sheet visual */
  const a4G = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, a4G);
  T(a4G, 0, -152, 'SURD = IRRATIONAL ROOT KEPT EXACT  (√2, √3, √5)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // A4 rectangle (ratio 1 : sqrt(2) -> 220 x 155)
  const sheet = G(a4G); tr(sheet, -155, 22);
  E('rect', { x: -110, y: -78, width: 220, height: 156, rx: 6, fill: '#F8FAFC', stroke: '#A78BFA', 'stroke-width': 4 }, sheet);
  const cutLine = E('line', { x1: 0, y1: -86, x2: 0, y2: 86, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, sheet);
  T(sheet, 0, -90, '√2', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sheet, -134, 8, '1', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sheet, -55, 10, 'A5', { size: 28, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(sheet, 55, 10, 'A5', { size: 28, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(a4G, 162, -26, 'A4 Paper Ratio:\n**1 : √2**\nCut in half →\n**√2/2 = 1/√2**\nExact same shape!', { size: 24, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB, lh: 34 });

  const cmpSplit = ym11Compare(d.fg,
    { title: '✗ NEVER SPLIT + OR −', body: '√(9 + 16) = √25 = **5**\n√9 + √16 = 3 + 4 = **7**\n\n**5 ≠ 7**!', col: YM11.bad },
    { title: '✓ SPLITS OVER × AND ÷', body: '√(9 × 16) = √144 = **12**\n√9 × √16 = 3 × 4 = **12**\n\n**√(ab) = √a × √b**', col: YM11.good },
    { w: 720 }
  );

  const cSimp = ep1Eq(d.fg, '√72  =  √(36 × 2)  =  6√2', {
    w: 690, size: 42, color: '#FFE45C', stroke: YM11.sky,
    sub: 'Pull out the largest square factor: 4, 9, 16, 25, 36, 49, 64…', tab: 'SIMPLIFY SURDS', tabCol: '#0284C7',
  });
  const cColl = ym11Card(d.fg, '**Simplify first, then collect like surds:**\n√50 + √18 = **5√2 + 3√2 = 8√2**   (✗ NEVER √68!)\n√75 − √12 = **5√3 − 2√3 = 3√3**', {
    w: 720, size: 28, stroke: YM11.violet, boldFill: '#56D69B', tab: 'LIKE SURDS', tabCol: '#6D28D9',
  });

  /* SHOWPIECE: Animated 2x2 Grid Expansion for (3 + 2 sqrt(5))(4 - sqrt(5)) */
  const gridP = G(d.fg);
  E('rect', { x: -380, y: -230, width: 760, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, gridP);
  T(gridP, 0, -184, 'EXPANDING SURD BRACKETS:  (3 + 2√5)(4 − √5)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Headers
  T(gridP, -110, -124, '4', { size: 30, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(gridP, 60, -124, '− √5', { size: 30, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gridP, -225, -44, '3', { size: 30, weight: 800, anchor: 'end', fill: '#F8FAFC' });
  T(gridP, -225, 62, '+ 2√5', { size: 28, weight: 800, anchor: 'end', fill: '#38BDF8' });

  const mkCell = (x, y, fill, stroke, txt, sub) => {
    const cg = G(gridP); tr(cg, x, y);
    const box = E('rect', { x: -82, y: -46, width: 164, height: 92, rx: 12, fill, stroke, 'stroke-width': 3 }, cg);
    if (sub) {
      T(cg, 0, -8, sub, { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      T(cg, 0, 26, txt, { size: 29, weight: 800, anchor: 'middle', fill: '#56D69B' });
    } else {
      T(cg, 0, 10, txt, { size: 31, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    }
    cg.box = box;
    return cg;
  };
  const cellTL = mkCell(-110, -54, 'rgba(56,189,248,0.18)', '#38BDF8', '12', null);
  const cellTR = mkCell(60, -54, 'rgba(245,183,49,0.16)', '#F5B731', '− 3√5', null);
  const cellBL = mkCell(-110, 52, 'rgba(245,183,49,0.16)', '#F5B731', '+ 8√5', null);
  const cellBR = mkCell(60, 52, 'rgba(34,197,94,0.18)', '#22C55E', '= −10', '−2 × (√5)²');

  // Right-side combining summary
  const sumInt = G(gridP); tr(sumInt, 262, -52);
  E('rect', { x: -96, y: -38, width: 192, height: 76, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sumInt);
  T(sumInt, 0, -6, 'Integers:', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(sumInt, 0, 24, '12 − 10 = 2', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const sumSurd = G(gridP); tr(sumSurd, 262, 48);
  E('rect', { x: -96, y: -38, width: 192, height: 76, rx: 14, fill: 'rgba(245,183,49,0.15)', stroke: '#F5B731', 'stroke-width': 2.5 }, sumSurd);
  T(sumSurd, 0, -6, 'Like surds:', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(sumSurd, 0, 24, '(−3 + 8)√5 = 5√5', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sumFinal = G(gridP); tr(sumFinal, 0, 162);
  E('rect', { x: -240, y: -34, width: 480, height: 68, rx: 16, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 3.5 }, sumFinal);
  T(sumFinal, 0, 11, 'Final exact answer:   2 + 5√5', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cSq = ym11Steps(d.fg, 'SQUARING A SURD BRACKET:  (5 − 2√3)²', [
    ['1. TWICE', '(5 − 2√3)(5 − 2√3)'],
    ['2. EXPAND', '25 − 10√3 − 10√3 + **(2√3)²**'],
    ['3. SQUARE', '(2√3)² = **4 × 3 = 12**  (square 2 & √3!)'],
    ['4. COLLECT', '(25 + 12) − 20√3  =  **37 − 20√3**'],
  ], { w: 740, stroke: YM11.sky });

  /* Shots */
  d.shot(0, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.04, mood: 'happy' } } })
    .shot(at('split') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 485, s: 0.94, mood: 'neutral' } } })
    .shot(at('simp') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('collect') - 0.05, { set: 'stage', cast: { surd: { x: 190, y: 475, s: 0.94, mood: 'annoyed' } } })
    .shot(at('grid1') - 0.05, { set: 'stage', cast: { dr_tan: { x: 180, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('grid2') - 0.05, { set: 'stage', cast: { ananya: { x: 180, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('sq_brack') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'smug' } } });

  d.pop(a4G, at('intro') + 0.06, end('intro') + 0.2, 780, 375);
  d.pop(cmpSplit, at('split') + 0.06, end('split') + 0.2, 765, 365);
  d.pop(cSimp, at('simp') + 0.06, end('simp') + 0.2, 765, 345);
  d.pop(cColl, at('collect') + 0.06, end('collect') + 0.2, 765, 355);
  d.pop(gridP, at('grid1') + 0.05, end('grid2') + 0.22, 775, 385);
  d.pop(cSq, at('sq_brack') + 0.06, end('sq_brack') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    op(cutLine, P(t, mid('intro', 0.55), 0.35, linear));
    // Grid cell reveals
    op(cellTL, P(t, mid('grid1', 0.35), 0.3, pop));
    op(cellTR, P(t, mid('grid1', 0.50), 0.3, pop));
    op(cellBL, P(t, mid('grid1', 0.65), 0.3, pop));
    op(cellBR, P(t, mid('grid1', 0.80), 0.3, pop));
    op(sumInt, P(t, mid('grid2', 0.16), 0.35, pop));
    op(sumSurd, P(t, mid('grid2', 0.44), 0.35, pop));
    op(sumFinal, P(t, mid('grid2', 0.72), 0.35, pop));
    // Squaring steps
    cSq.step(P(t, mid('sq_brack', 0.08), 0.3, linear) + P(t, mid('sq_brack', 0.28), 0.3, linear) + P(t, mid('sq_brack', 0.52), 0.3, linear) + P(t, mid('sq_brack', 0.76), 0.3, linear));
  };
});
