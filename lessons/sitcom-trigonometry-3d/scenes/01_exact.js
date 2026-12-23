/* Scene 1: Exact trig surds & elevation.
   SOHCAHTOA labelled triangle -> SHOWPIECE animated equilateral triangle slicing into 1-sqrt(3)-2
   paired with 1-1-sqrt(2) -> Exact Sine Root Ladder table (0, 30, 45, 60, 90) ->
   worked example sin 60 cos 30 + tan 45 = 7/4 -> horizontal elevation/depression cliff diagram (42 m, 28 deg -> 79.0 m). */
scene('exact', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad');

  /* Panel 1: SOHCAHTOA right triangle */
  const sohPanel = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, sohPanel);
  T(sohPanel, 0, -172, 'RIGHT-ANGLED TRIG · SOHCAHTOA', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '-240,86 80,86 80,-94', fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linejoin': 'round' }, sohPanel);
  ep7RightMark(sohPanel, 80, 86, -240, 86, 80, -94, 22, '#FFE45C');
  E('path', { d: 'M-185,86 A55,55 0 0 0 -193,59', fill: 'none', stroke: '#F06A8A', 'stroke-width': 4 }, sohPanel);
  T(sohPanel, -162, 74, 'θ', { size: 30, weight: 800, fill: '#F06A8A' });
  T(sohPanel, -108, -22, 'Hypotenuse (H)', { size: 22, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(sohPanel, 102, 4, 'Opposite (O)', { size: 22, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(sohPanel, -80, 122, 'Adjacent (A)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sohBar = G(sohPanel); tr(sohBar, 0, 170);
  E('rect', { x: -335, y: -26, width: 670, height: 52, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM11.gold, 'stroke-width': 2.5 }, sohBar);
  T(sohBar, -215, 8, 'sin θ = O / H', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sohBar, 0, 8, 'cos θ = A / H', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sohBar, 215, 8, 'tan θ = O / A', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* SHOWPIECE: Two exact reference triangles (bisected equilateral + 45-45-90) */
  const refPanel = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, refPanel);
  T(refPanel, 0, -182, 'TWO EXACT REFERENCE TRIANGLES', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Equilateral side 2 slicing into 1-sqrt(3)-2
  const eqG = G(refPanel); tr(eqG, -170, 20);
  const ghostL = E('polygon', { points: '-120,104 0,104 0,-104', fill: 'rgba(148,163,184,0.12)', stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, eqG);
  E('polygon', { points: '0,104 120,104 0,-104', fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 4, 'stroke-linejoin': 'round' }, eqG);
  const sliceLine = E('line', { x1: 0, y1: -116, x2: 0, y2: -116, stroke: '#F06A8A', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, eqG);
  ep7RightMark(eqG, 0, 104, 120, 104, 0, -104, 18, '#FFE45C');
  T(eqG, 62, 134, '1', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const baseL = T(eqG, -60, 134, '1', { size: 24, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(eqG, 78, -8, '2', { size: 26, weight: 800, anchor: 'start', fill: '#FFE45C' });
  const htLbl = T(eqG, -16, 12, '√3', { size: 28, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(eqG, 18, -50, '30°', { size: 21, weight: 800, fill: '#F06A8A' });
  T(eqG, 70, 92, '60°', { size: 21, weight: 800, fill: '#38BDF8' });
  T(eqG, 0, 174, '√(2² − 1²) = √3', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Isosceles 1-1-sqrt(2) for 45 deg
  const isoG = G(refPanel); tr(isoG, 175, 20);
  E('polygon', { points: '-95,104 95,104 95,-86', fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linejoin': 'round' }, isoG);
  ep7RightMark(isoG, 95, 104, -95, 104, 95, -86, 18, '#FFE45C');
  T(isoG, 0, 134, '1', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(isoG, 114, 16, '1', { size: 26, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  T(isoG, -22, -8, '√2', { size: 28, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(isoG, -48, 92, '45°', { size: 21, weight: 800, fill: '#FFE45C' });
  T(isoG, 46, -34, '45°', { size: 21, weight: 800, fill: '#FFE45C' });
  T(isoG, 0, 174, 'sin 45° = √2/2 · tan 30° = √3/3', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  /* Panel 3: Root Ladder Exact Values Table */
  const tbl = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, tbl);
  T(tbl, 0, -182, 'EXTRA: EXACT TRIG VALUES · ROOT LADDER', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [-270, -162, -54, 54, 162, 270];
  const hdrs = ['Angle θ', '0°', '30°', '45°', '60°', '90°'];
  hdrs.forEach((h, i) => T(tbl, cols[i], -130, h, { size: 22, weight: 800, anchor: 'middle', fill: i === 0 ? '#94A3B8' : '#FFE45C' }));
  E('line', { x1: -345, y1: -112, x2: 345, y2: -112, stroke: '#334155', 'stroke-width': 2 }, tbl);
  const tRows = [
    ['sin θ', ['0', '1/2', '√2/2', '√3/2', '1'], '#38BDF8'],
    ['cos θ', ['1', '√3/2', '√2/2', '1/2', '0'], '#56D69B'],
    ['tan θ', ['0', '√3/3', '1', '√3', 'undef'], '#F5B731'],
  ].map(([lbl, vals, col], r) => {
    const rg = G(tbl), ry = -62 + r * 76;
    E('rect', { x: -348, y: ry - 28, width: 696, height: 58, rx: 12, fill: 'rgba(30,41,59,0.72)' }, rg);
    T(rg, cols[0], ry + 9, lbl, { size: 24, weight: 800, anchor: 'middle', fill: col });
    vals.forEach((v, c) => T(rg, cols[c + 1], ry + 9, v, { size: v === 'undef' ? 20 : 24, weight: 800, anchor: 'middle', fill: v === 'undef' ? '#FCA5A5' : '#FFFFFF' }));
    return rg;
  });
  T(tbl, 0, 152, 'Root Ladder for sin:  √0/2,  √1/2,  √2/2,  √3/2,  √4/2', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tbl, 0, 190, 'Cosine counts backwards · sin 30° = cos 60° = ½', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* Panel 4: Worked example sin 60 * cos 30 + tan 45 = 7/4 */
  const workSteps = ym11Steps(d.fg, 'SHOW THAT:  sin 60° × cos 30° + tan 45° = 7/4', [
    ['1. EXACT', 'sin 60° = **√3/2**, cos 30° = **√3/2**, tan 45° = **1**'],
    ['2. MULTIPLY', '(√3/2) × (√3/2) = **3/4**'],
    ['3. ADD 1', '3/4 + 4/4 = **7/4**  (exact!)'],
  ], { w: 750, stroke: YM11.violet });
  const stampExact = ym11Stamp(d.fg, '7/4 EXACT!', '#56D69B');

  /* Panel 5: Elevation & Depression cliff diagram (42 m, 28 deg -> 79.0 m) */
  const cliffP = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.teal, 'stroke-width': 4 }, cliffP);
  T(cliffP, 0, -182, 'ELEVATION & DEPRESSION · ALWAYS HORIZONTAL', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // sea & cliff
  E('rect', { x: -340, y: 84, width: 680, height: 34, rx: 6, fill: 'rgba(56,189,248,0.22)' }, cliffP);
  E('polygon', { points: '-330,84 -190,84 -190,-106 -330,-106', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, cliffP);
  // horizontal sightlines (parallel!)
  E('line', { x1: -190, y1: -106, x2: 260, y2: -106, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, cliffP);
  E('line', { x1: -190, y1: 84, x2: 260, y2: 84, stroke: '#38BDF8', 'stroke-width': 3 }, cliffP);
  // line of sight from cliff top (-190,-106) to buoy (220,84)
  E('line', { x1: -190, y1: -106, x2: 220, y2: 84, stroke: '#56D69B', 'stroke-width': 4 }, cliffP);
  E('circle', { cx: 220, cy: 84, r: 9, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cliffP);
  T(cliffP, 240, 80, 'Buoy', { size: 21, weight: 800, fill: '#F06A8A' });
  ep7RightMark(cliffP, -190, 84, 220, 84, -190, -106, 18, '#FFE45C');
  // Alternate angle arcs (depression top & elevation bottom)
  E('path', { d: 'M-118,-106 A72,72 0 0 1 -125,-76', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, cliffP);
  E('path', { d: 'M148,84 A72,72 0 0 1 155,54', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, cliffP);
  T(cliffP, -104, -76, 'Depression', { size: 19, weight: 800, fill: '#FFE45C' });
  T(cliffP, 42, 72, 'Elevation', { size: 19, weight: 800, fill: '#FFE45C' });
  const badWall = G(cliffP);
  T(badWall, -172, -32, '✗ NOT wall!', { size: 19, weight: 800, fill: '#FCA5A5' });
  const cliffNums = G(cliffP);
  T(cliffNums, -260, -2, '42 m', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cliffNums, -104, -116, '28°', { size: 24, weight: 800, fill: '#FFE45C' });
  T(cliffNums, 134, 74, '28°', { size: 23, weight: 800, fill: '#FFE45C' });
  T(cliffNums, 15, 114, 'd = ?', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -335, y: 138, width: 670, height: 62, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, cliffNums);
  T(cliffNums, 0, 177, 'tan 28° = 42 / d   →   d = 42 ÷ tan 28° = 79.0 m (1 d.p.)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('tri1') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 470, s: 0.92, mood: 'happy' } } })
    .shot(at('tri2') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 490, s: 0.92, mood: 'smug' } } })
    .shot(at('work1') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('elev') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'annoyed' } } })
    .shot(at('cliff') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 490, s: 0.92, mood: 'happy' } } });

  d.pop(sohPanel, at('soh') + 0.06, end('soh') + 0.2, 770, 385);
  d.pop(refPanel, at('tri1') + 0.05, end('tri2') + 0.2, 770, 385);
  d.pop(tbl, at('ladder') + 0.05, end('ladder') + 0.2, 770, 385);
  d.pop(workSteps, at('work1') + 0.06, end('work2') + 0.22, 770, 340);
  d.pop(cliffP, at('elev') + 0.05, end('cliff') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    op(sohBar, P(t, mid('soh', 0.45), 0.3, pop));

    // Animate equilateral slice
    const pSl = P(t, mid('tri1', 0.12), 0.7, easeOut);
    attr(sliceLine, 'y2', lerp(-116, 118, pSl));
    op(ghostL, lerp(0.95, 0.35, P(t, mid('tri1', 0.35), 0.45, ease)));
    op(baseL, P(t, mid('tri1', 0.32), 0.3, linear));
    op(htLbl, P(t, mid('tri1', 0.55), 0.35, pop));

    // Reveal 45-45-90 triangle during tri2
    const pIso = P(t, at('tri2') + 0.05, 0.45, pop);
    op(isoG, clamp(pIso * 2));
    tr(isoG, 175, 20, Math.max(0.01, 0.75 + 0.25 * pIso));

    // Reveal table rows sequentially
    tRows.forEach((rg, i) => op(rg, P(t, mid('ladder', 0.08 + i * 0.24), 0.25, linear)));

    // Progressive worked example
    if (t < at('work2')) workSteps.step(P(t, mid('work1', 0.45), 0.3, linear));
    else workSteps.step(1 + P(t, mid('work2', 0.1), 0.3, linear) + P(t, mid('work2', 0.5), 0.3, linear));

    const showSt = t >= mid('work2', 0.6) && t < end('work2') + 0.22;
    if (showSt) {
      tr(stampExact, 770, 560);
      stampExact.set(P(t, mid('work2', 0.6), 0.35, linear));
    } else op(stampExact, 0);

    // Elevation vs Cliff worked numbers
    op(badWall, t < at('cliff') ? P(t, mid('elev', 0.35), 0.3, linear) : 0);
    op(cliffNums, P(t, at('cliff') + 0.1, 0.35, linear));
  };
});
