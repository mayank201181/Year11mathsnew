/* Scene 4: Circle theorems I — centre, semicircle, same segment & cyclic quadrilaterals.
   Exact vocabulary rule -> SHOWPIECE 1: Angle at centre = 2x (isosceles radii proof) ->
   Semicircle = 90° -> Same segment (NO "BOWTIE"!) ->
   SHOWPIECE 2: Cyclic Quad (all 4 on circle) vs Arrowhead Trap (O at centre, reflex angle) ->
   SHOWPIECE 3: Animated worked proof (∠OAB = 32° -> 116° -> 58° -> 122°) with exact Edexcel reasons. */
scene('angles', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const rad = deg => deg * Math.PI / 180;
  const pt = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];

  /* 1. Exact vocabulary card */
  const cVocab = ym11Card(d.fg, '**“Give a reason for each stage of your working”**\n✗ Slang like **“bowtie angle”** or **“Z-angle”** scores **ZERO**!\n• **Subtended:** an angle formed at a point by lines stretching from both ends of an arc or chord.', {
    w: 710, size: 27, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'EXACT WORDING', tabCol: '#BE123C',
  });

  /* SHOWPIECE 1: Angle at centre = 2 × angle at circumference */
  const cenB = ep6Board(d.fg, 740, 490, 'THEOREM 1:  ANGLE AT CENTRE  =  2 × CIRCUMFERENCE', { stroke: YM11.sky });
  const cOx = -175, cOy = 22, cR = 142;
  const [cAx, cAy] = pt(cOx, cOy, cR, 140);
  const [cBx, cBy] = pt(cOx, cOy, cR, 40);
  const [cCx, cCy] = pt(cOx, cOy, cR, -82);
  E('circle', { cx: cOx, cy: cOy, r: cR, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 3.5 }, cenB);
  E('polyline', { points: `${cAx.toFixed(1)},${cAy.toFixed(1)} ${cCx.toFixed(1)},${cCy.toFixed(1)} ${cBx.toFixed(1)},${cBy.toFixed(1)}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, cenB);
  E('polyline', { points: `${cAx.toFixed(1)},${cAy.toFixed(1)} ${cOx},${cOy} ${cBx.toFixed(1)},${cBy.toFixed(1)}`, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4 }, cenB);
  // Proof radius OC
  const radOC = G(cenB);
  E('line', { x1: cOx, y1: cOy, x2: cCx.toFixed(1), y2: cCy.toFixed(1), stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, radOC);
  ep6Tick(radOC, cOx, cOy, cAx, cAy, '#56D69B', 7);
  ep6Tick(radOC, cOx, cOy, cBx, cBy, '#56D69B', 7);
  ep6Tick(radOC, cOx, cOy, cCx, cCy, '#56D69B', 7);
  // Angles 2x and x
  ep6AngleArc(cenB, cOx, cOy, 36, 40, 140, { fill: '#FF6B6B', stroke: '#FF6B6B', sw: 3, fillOp: 0.32 });
  T(cenB, cOx, cOy + 58, '2x', { size: 26, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const aCA = Math.atan2(cAy - cCy, cAx - cCx) * 180 / Math.PI;
  const aCB = Math.atan2(cBy - cCy, cBx - cCx) * 180 / Math.PI;
  ep6AngleArc(cenB, cCx, cCy, 36, aCB, aCA, { fill: '#FFE45C', stroke: '#FFE45C', sw: 3, fillOp: 0.32 });
  T(cenB, cCx - 2, cCy + 56, 'x', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep6Dot(cenB, cOx, cOy, 'O', -16, -12, { col: '#FFFFFF', size: 21 });
  ep6Dot(cenB, cAx, cAy, 'A', -20, 14, { col: '#7DD3FC', size: 21 });
  ep6Dot(cenB, cBx, cBy, 'B', 20, 14, { col: '#7DD3FC', size: 21 });
  ep6Dot(cenB, cCx, cCy, 'C', 2, -16, { col: '#FFE45C', size: 21 });
  // Right column exact reason & proof
  E('rect', { x: 0, y: -150, width: 342, height: 152, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, cenB);
  T(cenB, 171, -114, 'EXACT EDEXCEL REASON', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cenB, 171, -74, 'The angle at the centre is\ntwice the angle at the\ncircumference.', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 29 });
  E('rect', { x: 0, y: 22, width: 342, height: 146, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, cenB);
  T(cenB, 171, 58, 'WHY IT WORKS', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cenB, 171, 92, 'Radii OA = OB = OC form two\nisosceles triangles (α, β):\n∠AOB = 2α + 2β = 2(α + β)', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 28 });

  /* Theorem 2: Semicircle = 90° */
  const semiB = ep6Board(d.fg, 700, 445, 'THEOREM 2:  ANGLE IN A SEMICIRCLE  =  90°', { stroke: '#56D69B' });
  const sOx = -165, sOy = 18, sR = 132;
  const [sAx, sAy] = [sOx - sR, sOy], [sBx, sBy] = [sOx + sR, sOy];
  const [sCx, sCy] = pt(sOx, sOy, sR, -52);
  E('circle', { cx: sOx, cy: sOy, r: sR, fill: 'rgba(34,197,94,0.1)', stroke: '#56D69B', 'stroke-width': 3.5 }, semiB);
  E('line', { x1: sAx, y1: sAy, x2: sBx, y2: sBy, stroke: '#FFE45C', 'stroke-width': 4.5 }, semiB);
  E('polyline', { points: `${sAx},${sAy} ${sCx.toFixed(1)},${sCy.toFixed(1)} ${sBx},${sBy}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3.5 }, semiB);
  const dCA = Math.hypot(sAx - sCx, sAy - sCy), dCB = Math.hypot(sBx - sCx, sBy - sCy);
  ep6RightAngle(semiB, sCx, sCy, (sAx - sCx) / dCA, (sAy - sCy) / dCA, (sBx - sCx) / dCB, (sBy - sCy) / dCB, 18, '#FF6B6B');
  T(semiB, sCx - 16, sCy + 42, '90°', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(semiB, sOx, sOy + 32, 'diameter (180°)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep6Dot(semiB, sOx, sOy, 'O', 0, -14, { col: '#FFE45C', size: 20 });
  ep6Dot(semiB, sAx, sAy, 'A', -18, 8, { col: '#FFFFFF', size: 20 });
  ep6Dot(semiB, sBx, sBy, 'B', 18, 8, { col: '#FFFFFF', size: 20 });
  ep6Dot(semiB, sCx, sCy, 'C', 14, -14, { col: '#56D69B', size: 20 });
  E('rect', { x: 4, y: -120, width: 316, height: 240, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, semiB);
  T(semiB, 162, -78, 'EXACT REASON', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(semiB, 162, -32, 'The angle in a\nsemicircle is 90°.', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 34 });
  T(semiB, 162, 54, 'Special case of centre\ntheorem: 180° ÷ 2 = 90°', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 28 });

  /* Theorem 3: Same segment + NO BOWTIE stamp */
  const sameB = ep6Board(d.fg, 700, 445, 'THEOREM 3:  ANGLES IN THE SAME SEGMENT', { stroke: YM11.gold });
  const mOx = -165, mOy = 18, mR = 132;
  const [mAx, mAy] = pt(mOx, mOy, mR, 140), [mBx, mBy] = pt(mOx, mOy, mR, 40);
  const [mCx, mCy] = pt(mOx, mOy, mR, -122), [mDx, mDy] = pt(mOx, mOy, mR, -55);
  E('circle', { cx: mOx, cy: mOy, r: mR, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 3.5 }, sameB);
  E('line', { x1: mAx.toFixed(1), y1: mAy.toFixed(1), x2: mBx.toFixed(1), y2: mBy.toFixed(1), stroke: '#F5B731', 'stroke-width': 4 }, sameB);
  E('polyline', { points: `${mAx.toFixed(1)},${mAy.toFixed(1)} ${mCx.toFixed(1)},${mCy.toFixed(1)} ${mBx.toFixed(1)},${mBy.toFixed(1)}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, sameB);
  E('polyline', { points: `${mAx.toFixed(1)},${mAy.toFixed(1)} ${mDx.toFixed(1)},${mDy.toFixed(1)} ${mBx.toFixed(1)},${mBy.toFixed(1)}`, fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, sameB);
  T(sameB, mCx + 10, mCy + 42, 'x', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sameB, mDx - 12, mDy + 42, 'x', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sameB, mOx, mAy + 36, 'same chord AB', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep6Dot(sameB, mAx, mAy, 'A', -18, 12, { col: '#FFE45C', size: 20 });
  ep6Dot(sameB, mBx, mBy, 'B', 18, 12, { col: '#FFE45C', size: 20 });
  ep6Dot(sameB, mCx, mCy, 'C', -12, -14, { col: '#38BDF8', size: 20 });
  ep6Dot(sameB, mDx, mDy, 'D', 12, -14, { col: '#56D69B', size: 20 });
  E('rect', { x: 4, y: -128, width: 316, height: 158, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, sameB);
  T(sameB, 162, -92, 'EXACT REASON', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sameB, 162, -52, 'Angles in the same\nsegment are equal.', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 32 });
  T(sameB, 162, 8, 'Theatre seats on one arc!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const stBowtie = ym11Stamp(sameB, 'NO "BOWTIE"!', '#EF4444');
  tr(stBowtie, 162, 102, 0.72);

  /* SHOWPIECE 2: Cyclic Quad vs Arrowhead Trap */
  const cycB = ep6Board(d.fg, 740, 490, 'CYCLIC QUADRILATERAL  vs  ARROWHEAD TRAP', { stroke: YM11.rose });
  // Left circle: true cyclic quad
  const lCx = -175, lCy = 4, lR = 116;
  const q1 = pt(lCx, lCy, lR, -145), q2 = pt(lCx, lCy, lR, -35), q3 = pt(lCx, lCy, lR, 42), q4 = pt(lCx, lCy, lR, 142);
  E('circle', { cx: lCx, cy: lCy, r: lR, fill: 'rgba(34,197,94,0.08)', stroke: '#56D69B', 'stroke-width': 3.5 }, cycB);
  E('polygon', { points: [q1, q2, q3, q4].map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 3.5 }, cycB);
  [q1, q2, q3, q4].forEach(p => E('circle', { cx: p[0], cy: p[1], r: 7, fill: '#56D69B', stroke: '#0D1528', 'stroke-width': 2.5 }, cycB));
  T(cycB, q1[0] + 28, q1[1] + 24, 'a', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cycB, q3[0] - 28, q3[1] - 10, 'b', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cycB, lCx, -142, '✓ ALL 4 ON CIRCLE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cycB, lCx, 160, 'Opposite angles sum to 180°', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cycB, lCx, 190, 'a + b = 180°', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Divider
  E('line', { x1: 0, y1: -162, x2: 0, y2: 202, stroke: '#334155', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, cycB);

  // Right circle: Arrowhead trap (O at centre — NOT cyclic!)
  const arrPanel = G(cycB);
  const rCx = 175, rCy = 4, rR = 116;
  const aA = pt(rCx, rCy, rR, 145), aB = pt(rCx, rCy, rR, 35), aC = pt(rCx, rCy, rR, 90);
  E('circle', { cx: rCx, cy: rCy, r: rR, fill: 'rgba(239,68,68,0.08)', stroke: '#EF4444', 'stroke-width': 3.5 }, arrPanel);
  E('polygon', {
    points: `${rCx},${rCy} ${aA[0].toFixed(1)},${aA[1].toFixed(1)} ${aC[0].toFixed(1)},${aC[1].toFixed(1)} ${aB[0].toFixed(1)},${aB[1].toFixed(1)}`,
    fill: 'rgba(239,68,68,0.2)', stroke: '#FCA5A5', 'stroke-width': 3.5,
  }, arrPanel);
  // Reflex arc at O (from 145° clockwise through 270° to 35° => sweep=1, large=1)
  ep6AngleArc(arrPanel, rCx, rCy, 34, 145, 35, { fill: '#F5B731', stroke: '#FFE45C', sw: 3, fillOp: 0.32, large: true, sweep: 1 });
  T(arrPanel, rCx, rCy - 42, 'reflex', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep6Dot(arrPanel, rCx, rCy, 'O', 20, -4, { fill: '#EF4444', col: '#FCA5A5', size: 20 });
  ep6Dot(arrPanel, aC[0], aC[1], 'C', 0, 22, { fill: '#FFE45C', col: '#FFE45C', size: 19 });
  ep6Dot(arrPanel, aA[0], aA[1], 'A', -18, 12, { fill: '#38BDF8', col: '#7DD3FC', size: 19 });
  ep6Dot(arrPanel, aB[0], aB[1], 'B', 18, 12, { fill: '#38BDF8', col: '#7DD3FC', size: 19 });
  T(arrPanel, rCx, -142, '✗ O AT CENTRE (NOT CYCLIC)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(arrPanel, rCx, 160, 'Do NOT add ∠AOB + ∠ACB = 180°', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(arrPanel, rCx, 190, '∠ACB = ½(360° − ∠AOB)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* SHOWPIECE 3: Worked Proof Circle (∠OAB = 32° -> 116° -> 58° -> 122°) */
  const pfB = ep6Board(d.fg, 740, 495, 'WORKED PROOF:  CHAINING CIRCLE THEOREMS', { stroke: '#56D69B', tab: '∠OAB = 32°', tabCol: '#15803D' });
  const pOx = -180, pOy = 12, pR = 140;
  const [pAx, pAy] = pt(pOx, pOy, pR, 148);
  const [pBx, pBy] = pt(pOx, pOy, pR, 32);
  const [pCx, pCy] = pt(pOx, pOy, pR, -90);
  const [pDx, pDy] = pt(pOx, pOy, pR, 90);
  E('circle', { cx: pOx, cy: pOy, r: pR, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 3.5 }, pfB);
  // Triangle OAB (always on in chain1)
  E('polygon', { points: `${pOx},${pOy} ${pAx.toFixed(1)},${pAy.toFixed(1)} ${pBx.toFixed(1)},${pBy.toFixed(1)}`, fill: 'rgba(245,183,49,0.16)', stroke: '#FFE45C', 'stroke-width': 3.5 }, pfB);
  ep6Tick(pfB, pOx, pOy, pAx, pAy, '#FFE45C', 8);
  ep6Tick(pfB, pOx, pOy, pBx, pBy, '#FFE45C', 8);
  T(pfB, pAx + 44, pAy - 14, '32°', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pfB, pBx - 44, pBy - 14, '32°', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lbl116 = T(pfB, pOx, pOy + 36, '116°', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Chords to C (58°) and D (122°) revealed during chain2
  const chC = G(pfB);
  E('polyline', { points: `${pAx.toFixed(1)},${pAy.toFixed(1)} ${pCx.toFixed(1)},${pCy.toFixed(1)} ${pBx.toFixed(1)},${pBy.toFixed(1)}`, fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, chC);
  T(chC, pCx, pCy + 44, '58°', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const chD = G(pfB);
  E('polyline', { points: `${pAx.toFixed(1)},${pAy.toFixed(1)} ${pDx.toFixed(1)},${pDy.toFixed(1)} ${pBx.toFixed(1)},${pBy.toFixed(1)}`, fill: 'none', stroke: '#F06A8A', 'stroke-width': 3.5 }, chD);
  T(chD, pDx, pDy - 24, '122°', { size: 21, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  ep6Dot(pfB, pOx, pOy, 'O', 0, -14, { col: '#FFFFFF', size: 20 });
  ep6Dot(pfB, pAx, pAy, 'A', -24, 10, { col: '#FFFFFF', size: 20 });
  ep6Dot(pfB, pBx, pBy, 'B', 24, 10, { col: '#FFFFFF', size: 20 });
  ep6Dot(pfB, pCx, pCy, 'C', 0, -16, { col: '#56D69B', size: 20 });
  ep6Dot(pfB, pDx, pDy, 'D', 0, 24, { col: '#FDA4AF', size: 20 });

  // Right side 3 step boxes inside pfB
  const pf1 = G(pfB);
  E('rect', { x: -10, y: -158, width: 356, height: 108, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, pf1);
  T(pf1, 168, -124, '1. OA = OB  (radii are equal)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pf1, 168, -94, 'Isosceles △OAB ⇒ ∠OBA = 32°', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pf1, 168, -64, '∠AOB = 180° − 64° = 116°', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  const pf2 = G(pfB);
  E('rect', { x: -10, y: -32, width: 356, height: 106, rx: 14, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, pf2);
  T(pf2, 168, 2, '2. ∠ACB = 116° ÷ 2 = 58°', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pf2, 168, 34, 'Angle at the centre is twice the', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pf2, 168, 58, 'angle at the circumference.', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const pf3 = G(pfB);
  E('rect', { x: -10, y: 92, width: 356, height: 108, rx: 14, fill: 'rgba(136,19,55,0.32)', stroke: '#F06A8A', 'stroke-width': 2.5 }, pf3);
  T(pf3, 168, 126, '3. ∠ADB = 180° − 58° = 122°', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(pf3, 168, 158, 'Opposite angles of a cyclic', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pf3, 168, 182, 'quadrilateral sum to 180°.', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.96, mood: 'annoyed' } } })
    .shot(at('centre') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('semi') - 0.05, { conf: 'surd', cast: { surd: { x: 240, y: 435, s: 1.02, mood: 'smug' } } })
    .shot(at('same') - 0.05, { conf: 'grad', cast: { grad: { x: 240, y: 435, s: 1.02, mood: 'deadpan' } } })
    .shot(at('cyclic') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('arrow') - 0.05, { set: 'stage', cast: { bound: { x: 185, y: 475, s: 0.92, mood: 'shock' } } })
    .shot(at('chain1') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('chain2') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } });

  d.pop(cVocab, at('vocab') + 0.06, end('vocab') + 0.2, 765, 355);
  d.pop(cenB, at('centre') + 0.05, end('centre') + 0.2, 770, 390);
  d.pop(semiB, at('semi') + 0.05, end('semi') + 0.2, 780, 385);
  d.pop(sameB, at('same') + 0.05, end('same') + 0.2, 780, 385);
  d.pop(cycB, at('cyclic') + 0.05, end('arrow') + 0.2, 770, 390);
  d.pop(pfB, at('chain1') + 0.05, end('chain2') + 0.25, 770, 392);

  return t => {
    d.upd(t);

    op(radOC, P(t, mid('centre', 0.45), 0.35, linear));

    const showBow = t >= mid('same', 0.35) && t < end('same') + 0.2;
    if (showBow) stBowtie.set(P(t, mid('same', 0.35), 0.35, linear));
    else op(stBowtie, 0);

    op(arrPanel, P(t, at('arrow') + 0.08, 0.4, linear));

    // Worked proof steps
    op(lbl116, P(t, mid('chain1', 0.65), 0.3, pop));
    op(pf1, P(t, mid('chain1', 0.25), 0.35, pop));
    op(chC, P(t, at('chain2') + 0.1, 0.35, linear));
    op(pf2, P(t, at('chain2') + 0.1, 0.35, pop));
    op(chD, P(t, mid('chain2', 0.5), 0.35, linear));
    op(pf3, P(t, mid('chain2', 0.5), 0.35, pop));
  };
});
