/* Scene 5: Circle theorems II — tangents, alternate segment & intersecting chords/secants.
   Tangent ⊥ radius (90° + GPS horizon) -> Two equal tangents (PA = PB, kite 180°) ->
   SHOWPIECE 1: Alternate Segment Theorem visualizer (∠BAT = ∠ACB = x + dashed diameter AD proof) ->
   Internal chords (AP×PB = CP×PD) -> External secants (OUT × WHOLE) ->
   SHOWPIECE 2: Tangent-secant worked example (PT=6, PA=4 -> PB=9 -> chord AB = 5 cm!). */
scene('tangents', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const rad = deg => deg * Math.PI / 180;
  const pt = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];

  /* Theorem 5: Tangent ⊥ radius (90°) */
  const trB = ep6Board(d.fg, 710, 445, 'THEOREM 5:  TANGENT  ⊥  RADIUS  =  90°', { stroke: YM11.sky });
  const tOx = -170, tOy = -12, tR = 115;
  E('circle', { cx: tOx, cy: tOy, r: tR, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 3.5 }, trB);
  E('line', { x1: tOx, y1: tOy, x2: tOx, y2: tOy + tR, stroke: '#56D69B', 'stroke-width': 4 }, trB);
  E('line', { x1: tOx - 148, y1: tOy + tR, x2: tOx + 148, y2: tOy + tR, stroke: '#FF6B6B', 'stroke-width': 4.5 }, trB);
  ep6RightAngle(trB, tOx, tOy + tR, 0, -1, 1, 0, 18, '#FFE45C');
  T(trB, tOx + 38, tOy + tR - 22, '90°', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trB, tOx - 36, tOy + 56, 'radius', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(trB, tOx, tOy + tR + 32, 'tangent (touches once)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep6Dot(trB, tOx, tOy, 'O', 0, -16, { col: '#FFFFFF', size: 20 });
  ep6Dot(trB, tOx, tOy + tR, 'T', -18, 22, { fill: '#FF6B6B', col: '#FCA5A5', size: 20 });

  E('rect', { x: 4, y: -124, width: 320, height: 248, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, trB);
  T(trB, 164, -84, 'EXACT EDEXCEL REASON', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(trB, 164, -44, 'A tangent to a circle is\nperpendicular to the\nradius at contact (90°).', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 30 });
  T(trB, 164, 68, 'GPS signals graze Earth\nat 90° to Earth’s radius!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 26 });

  /* Theorem 6: Two equal tangents from P */
  const twoB = ep6Board(d.fg, 700, 445, 'THEOREM 6:  TWO EQUAL TANGENTS  (PA = PB)', { stroke: YM11.gold });
  const kOx = -90, kOy = 10, kR = 92, kPx = -292, kPy = 10;
  const distOP = kOx - kPx; // 202
  const phi = Math.acos(kR / distOP) * 180 / Math.PI; // ~62.9 deg
  const [kAx, kAy] = pt(kOx, kOy, kR, 180 - phi);
  const [kBx, kBy] = pt(kOx, kOy, kR, 180 + phi);
  E('circle', { cx: kOx, cy: kOy, r: kR, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 3.5 }, twoB);
  E('line', { x1: kPx, y1: kPy, x2: kAx.toFixed(1), y2: kAy.toFixed(1), stroke: '#56D69B', 'stroke-width': 4 }, twoB);
  E('line', { x1: kPx, y1: kPy, x2: kBx.toFixed(1), y2: kBy.toFixed(1), stroke: '#56D69B', 'stroke-width': 4 }, twoB);
  E('line', { x1: kOx, y1: kOy, x2: kAx.toFixed(1), y2: kAy.toFixed(1), stroke: '#38BDF8', 'stroke-width': 3 }, twoB);
  E('line', { x1: kOx, y1: kOy, x2: kBx.toFixed(1), y2: kBy.toFixed(1), stroke: '#38BDF8', 'stroke-width': 3 }, twoB);
  E('line', { x1: kAx.toFixed(1), y1: kAy.toFixed(1), x2: kBx.toFixed(1), y2: kBy.toFixed(1), stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, twoB);
  ep6Tick(twoB, kPx, kPy, kAx, kAy, '#56D69B', 8);
  ep6Tick(twoB, kPx, kPy, kBx, kBy, '#56D69B', 8);
  // Exact 90 deg corners at A and B
  const uOA = [(kOx - kAx) / kR, (kOy - kAy) / kR], uPA = [(kPx - kAx) / Math.hypot(kPx - kAx, kPy - kAy), (kPy - kAy) / Math.hypot(kPx - kAx, kPy - kAy)];
  const uOB = [(kOx - kBx) / kR, (kOy - kBy) / kR], uPB = [(kPx - kBx) / Math.hypot(kPx - kBx, kPy - kBy), (kPy - kBy) / Math.hypot(kPx - kBx, kPy - kBy)];
  ep6RightAngle(twoB, kAx, kAy, uOA[0], uOA[1], uPA[0], uPA[1], 14, '#FF6B6B');
  ep6RightAngle(twoB, kBx, kBy, uOB[0], uOB[1], uPB[0], uPB[1], 14, '#FF6B6B');
  ep6Dot(twoB, kOx, kOy, 'O', 18, 8, { col: '#FFFFFF', size: 20 });
  ep6Dot(twoB, kPx, kPy, 'P', -20, 8, { fill: '#56D69B', col: '#56D69B', size: 21 });
  ep6Dot(twoB, kAx, kAy, 'A', -6, 26, { col: '#FFE45C', size: 20 });
  ep6Dot(twoB, kBx, kBy, 'B', -6, -16, { col: '#FFE45C', size: 20 });

  E('rect', { x: 26, y: -124, width: 298, height: 248, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, twoB);
  T(twoB, 175, -86, 'CONSEQUENCES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twoB, 175, -44, '• PA = PB (equal tangents)\n• △PAB is isosceles\n  ∠PAB = ∠PBA\n• Kite OAPB has two 90°s:\n  ∠AOB + ∠APB = 180°', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 30 });

  /* SHOWPIECE 1: Alternate Segment Theorem Visualizer + Diameter Proof */
  const altB = ep6Board(d.fg, 740, 495, 'THEOREM 7:  ALTERNATE SEGMENT THEOREM', { stroke: YM11.violet, tab: '∠BAT = ∠ACB', tabCol: '#6D28D9' });
  const aOx = -175, aOy = 0, aR = 132;
  const [aAx, aAy] = pt(aOx, aOy, aR, 90);    // (-175, 132)
  const [aBx, aBy] = pt(aOx, aOy, aR, -20);   // (-51.0, -45.1)
  const [aCx, aCy] = pt(aOx, aOy, aR, -145);  // (-283.1, -75.7)
  const [aDx, aDy] = pt(aOx, aOy, aR, -90);   // (-175, -132) top of diameter AD

  E('circle', { cx: aOx, cy: aOy, r: aR, fill: 'rgba(167,139,250,0.08)', stroke: '#A78BFA', 'stroke-width': 3.5 }, altB);
  // Tangent at A
  E('line', { x1: aAx - 140, y1: aAy, x2: aAx + 165, y2: aAy, stroke: '#FF6B6B', 'stroke-width': 4.5 }, altB);
  T(altB, aAx + 148, aAy + 26, 'T', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Inscribed triangle ABC
  E('polygon', {
    points: `${aAx.toFixed(1)},${aAy.toFixed(1)} ${aBx.toFixed(1)},${aBy.toFixed(1)} ${aCx.toFixed(1)},${aCy.toFixed(1)}`,
    fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linejoin': 'round',
  }, altB);
  // Matched angle arcs: ∠BAT = 55° (from -55° to 0°) and ∠ACB = 55°
  const angAB = Math.atan2(aBy - aAy, aBx - aAx) * 180 / Math.PI; // -55°
  ep6AngleArc(altB, aAx, aAy, 42, angAB, 0, { fill: '#FF6B6B', stroke: '#FFE45C', sw: 3.5, fillOp: 0.35 });
  T(altB, aAx + 56, aAy - 14, 'x', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const angCA = Math.atan2(aAy - aCy, aAx - aCx) * 180 / Math.PI;
  const angCB = Math.atan2(aBy - aCy, aBx - aCx) * 180 / Math.PI;
  ep6AngleArc(altB, aCx, aCy, 42, angCB, angCA, { fill: '#FF6B6B', stroke: '#FFE45C', sw: 3.5, fillOp: 0.35 });
  T(altB, aCx + 52, aCy + 34, 'x', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Proof overlay (dashed diameter AD + chord DB + 90° box at B), fades in on altpf
  const altPfG = G(altB);
  E('line', { x1: aAx, y1: aAy, x2: aDx, y2: aDy, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, altPfG);
  E('line', { x1: aDx, y1: aDy, x2: aBx.toFixed(1), y2: aBy.toFixed(1), stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, altPfG);
  const dBA = Math.hypot(aAx - aBx, aAy - aBy), dBD = Math.hypot(aDx - aBx, aDy - aBy);
  ep6RightAngle(altPfG, aBx, aBy, (aAx - aBx) / dBA, (aAy - aBy) / dBA, (aDx - aBx) / dBD, (aDy - aBy) / dBD, 15, '#56D69B');
  ep6Dot(altPfG, aDx, aDy, 'D', 0, -16, { fill: '#56D69B', col: '#56D69B', size: 20 });
  T(altPfG, aDx + 16, aDy + 40, 'x', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  ep6Dot(altB, aAx, aAy, 'A', 0, 26, { col: '#FFFFFF', size: 21 });
  ep6Dot(altB, aBx, aBy, 'B', 20, 4, { col: '#7DD3FC', size: 21 });
  ep6Dot(altB, aCx, aCy, 'C', -20, -6, { col: '#FFE45C', size: 21 });

  // Right explanation boxes inside altB (generous spacing, zero overlap!)
  E('rect', { x: 4, y: -164, width: 340, height: 162, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#A78BFA', 'stroke-width': 3 }, altB);
  T(altB, 174, -132, 'EXACT WORDING', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(altB, 174, -98, 'Angle between tangent &\nchord = angle in the\nalternate segment.', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 26 });
  T(altB, 174, -16, '✗ Never "tangent-triangle rule"', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const altPfBox = G(altB);
  E('rect', { x: 4, y: 16, width: 340, height: 174, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, altPfBox);
  T(altPfBox, 174, 50, 'PROOF VIA DIAMETER AD', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(altPfBox, 174, 84, '• AD ⊥ TA  ⇒  ∠DAB = 90° − x\n• Semicircle  ⇒  ∠ABD = 90°\n• △ABD  ⇒  ∠ADB = x\n• Same segment  ⇒  ∠ACB = x', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 26 });

  /* Internal Intersecting Chords (chords) */
  const chdB = ep6Board(d.fg, 710, 445, 'INTERSECTING CHORDS  (LENGTHS, NOT ANGLES!)', { stroke: YM11.sky });
  const iOx = -170, iOy = 12, iR = 128;
  const [iA, iB, iC, iD] = [pt(iOx, iOy, iR, 155), pt(iOx, iOy, iR, -20), pt(iOx, iOy, iR, -125), pt(iOx, iOy, iR, 58)];
  // Compute exact intersection P of AB and CD
  const det = (iA[0] - iB[0]) * (iC[1] - iD[1]) - (iA[1] - iB[1]) * (iC[0] - iD[0]);
  const iPx = ((iA[0] * iB[1] - iA[1] * iB[0]) * (iC[0] - iD[0]) - (iA[0] - iB[0]) * (iC[0] * iD[1] - iC[1] * iD[0])) / det;
  const iPy = ((iA[0] * iB[1] - iA[1] * iB[0]) * (iC[1] - iD[1]) - (iA[1] - iB[1]) * (iC[0] * iD[1] - iC[1] * iD[0])) / det;
  E('circle', { cx: iOx, cy: iOy, r: iR, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 3.5 }, chdB);
  E('line', { x1: iA[0].toFixed(1), y1: iA[1].toFixed(1), x2: iB[0].toFixed(1), y2: iB[1].toFixed(1), stroke: '#FFE45C', 'stroke-width': 4 }, chdB);
  E('line', { x1: iC[0].toFixed(1), y1: iC[1].toFixed(1), x2: iD[0].toFixed(1), y2: iD[1].toFixed(1), stroke: '#56D69B', 'stroke-width': 4 }, chdB);
  ep6Dot(chdB, iA[0], iA[1], 'A', -18, 6, { col: '#FFE45C', size: 20 });
  ep6Dot(chdB, iB[0], iB[1], 'B', 18, -4, { col: '#FFE45C', size: 20 });
  ep6Dot(chdB, iC[0], iC[1], 'C', -14, -14, { col: '#56D69B', size: 20 });
  ep6Dot(chdB, iD[0], iD[1], 'D', 14, 18, { col: '#56D69B', size: 20 });
  ep6Dot(chdB, iPx, iPy, 'P', 18, 22, { fill: '#FF6B6B', col: '#FCA5A5', size: 21 });

  E('rect', { x: 4, y: -128, width: 320, height: 262, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, chdB);
  T(chdB, 164, -88, 'INTERNAL CHORDS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chdB, 164, -36, 'AP × PB  =  CP × PD', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chdB, 164, 18, 'Proven by similar triangles\n(angles in same segment).\nMultiply the two parts\nof each chord!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 26 });

  /* External Secants Rules Card (secants) */
  const cSec = ym11Card(d.fg, '**OUT × WHOLE  =  OUT × WHOLE**  (start at external **P**!)\n• External secants: **PA × PB = PC × PD**\n• Tangent-secant: **PT² = PA × PB**\n• Always measure **PB = PA + AB** (never **AB** alone!)', {
    w: 700, size: 27, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'START AT P!', tabCol: '#BE123C',
  });

  /* SHOWPIECE 2: Tangent-Secant Worked Example (PT = 6, PA = 4 -> PB = 9 -> AB = 5 cm) */
  const tsB = ep6Board(d.fg, 740, 495, 'TANGENT-SECANT WORKED EXAMPLE:  FIND CHORD AB', { stroke: YM11.gold, tab: 'PT² = PA × PB', tabCol: '#B45309' });
  // Place circle cleanly left so B has 35+ px clearance from the right step column
  const sOx = -124, sOy = -34, sR = 88, sPx = -322, sPy = 62;
  const baseAng = Math.atan2(sOy - sPy, sOx - sPx); // angle from P to O (~ -24.5 deg)
  const dOP = Math.hypot(sOx - sPx, sOy - sPy);
  const alphaT = Math.asin(sR / dOP); // angle between PO and PT
  // Tangent point T on upper side of circle: length PT = sqrt(dOP^2 - sR^2)
  const lenPT = Math.sqrt(dOP * dOP - sR * sR);
  const tAng = baseAng - alphaT;
  const sTx = sPx + lenPT * Math.cos(tAng), sTy = sPy + lenPT * Math.sin(tAng);
  // Secant along horizontal-ish ray from P at angle -8 deg (cuts circle cleanly at A and B!)
  const secAng = -0.14; // radians (~ -8 deg)
  const dxS = Math.cos(secAng), dyS = Math.sin(secAng);
  // Solve |(P + u*dir) - O|^2 = R^2
  const fxS = sPx - sOx, fyS = sPy - sOy;
  const bS = 2 * (fxS * dxS + fyS * dyS), cS = fxS * fxS + fyS * fyS - sR * sR;
  const discS = Math.sqrt(bS * bS - 4 * cS);
  const u1 = (-bS - discS) / 2, u2 = (-bS + discS) / 2;
  const sAx = sPx + u1 * dxS, sAy = sPy + u1 * dyS;
  const sBx = sPx + u2 * dxS, sBy = sPy + u2 * dyS;

  E('circle', { cx: sOx, cy: sOy, r: sR, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 3.5 }, tsB);
  // Tangent PT (rose)
  E('line', { x1: sPx, y1: sPy, x2: sTx.toFixed(1), y2: sTy.toFixed(1), stroke: '#FF6B6B', 'stroke-width': 4.5 }, tsB);
  T(tsB, (sPx + sTx) / 2 - 22, (sPy + sTy) / 2 - 18, 'PT = 6', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Outside PA (sky) + Chord AB (emerald)
  E('line', { x1: sPx, y1: sPy, x2: sAx.toFixed(1), y2: sAy.toFixed(1), stroke: '#38BDF8', 'stroke-width': 5 }, tsB);
  E('line', { x1: sAx.toFixed(1), y1: sAy.toFixed(1), x2: sBx.toFixed(1), y2: sBy.toFixed(1), stroke: '#56D69B', 'stroke-width': 5.5 }, tsB);
  T(tsB, (sPx + sAx) / 2, (sPy + sAy) / 2 - 16, 'PA = 4', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const chordAnsLbl = T(tsB, (sAx + sBx) / 2 + 4, (sAy + sBy) / 2 - 16, 'AB = 5', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Whole PB bracket underneath
  const pbBrace = G(tsB);
  E('path', {
    d: `M${sPx},${sPy + 34} L${sPx},${sPy + 52} L${sBx.toFixed(1)},${(sBy + 66).toFixed(1)} L${sBx.toFixed(1)},${(sBy + 48).toFixed(1)}`,
    fill: 'none', stroke: '#FFE45C', 'stroke-width': 3,
  }, pbBrace);
  T(pbBrace, (sPx + sBx) / 2, sPy + 82, 'WHOLE  PB = 9 cm', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  ep6Dot(tsB, sPx, sPy, 'P', -18, 8, { fill: '#FFFFFF', col: '#FFFFFF', size: 21 });
  ep6Dot(tsB, sTx, sTy, 'T', -6, -16, { fill: '#FF6B6B', col: '#FCA5A5', size: 21 });
  ep6Dot(tsB, sAx, sAy, 'A', -6, 26, { fill: '#38BDF8', col: '#7DD3FC', size: 20 });
  ep6Dot(tsB, sBx, sBy, 'B', 16, -12, { fill: '#56D69B', col: '#56D69B', size: 20 });

  // Right side step boxes inside tsB (x = 18 to 348)
  const ts1 = G(tsB);
  E('rect', { x: 24, y: -156, width: 324, height: 152, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ts1);
  T(ts1, 186, -122, '1. Apply PT² = PA × PB', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(ts1, 186, -86, '6² = 4 × PB', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ts1, 186, -52, '36 = 4 × PB', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ts1, 186, -18, 'Whole PB = 9 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ts2 = G(tsB);
  E('rect', { x: 24, y: 18, width: 324, height: 166, rx: 16, fill: 'rgba(20,83,45,0.32)', stroke: '#56D69B', 'stroke-width': 3 }, ts2);
  T(ts2, 186, 54, "DON'T STOP AT 9!", { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ts2, 186, 92, 'Question wants chord AB:', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ts2, 186, 130, 'AB = PB − PA', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ts2, 186, 166, 'AB = 9 − 4 = 5 cm', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('twotan') - 0.05, { conf: 'ananya', cast: { ananya: { x: 240, y: 445, s: 1.02, mood: 'happy' } } })
    .shot(at('altseg') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('altpf') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('chords') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('secants') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('exts') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('exsub') - 0.05, { set: 'stage', cast: { bound: { x: 185, y: 475, s: 0.92, mood: 'shock' } } });

  d.pop(trB, at('tanrad') + 0.05, end('tanrad') + 0.2, 770, 385);
  d.pop(twoB, at('twotan') + 0.05, end('twotan') + 0.2, 780, 385);
  d.pop(altB, at('altseg') + 0.05, end('altpf') + 0.2, 770, 392);
  d.pop(chdB, at('chords') + 0.05, end('chords') + 0.2, 770, 385);
  d.pop(cSec, at('secants') + 0.06, end('secants') + 0.2, 780, 370);
  d.pop(tsB, at('exts') + 0.05, end('exsub') + 0.25, 770, 392);

  return t => {
    d.upd(t);

    // Showpiece 1: Proof diameter reveals during altpf
    op(altPfG, P(t, at('altpf') + 0.08, 0.4, linear));
    op(altPfBox, P(t, at('altpf') + 0.12, 0.4, pop));

    // Showpiece 2: Tangent-secant steps
    op(ts1, P(t, mid('exts', 0.28), 0.35, pop));
    op(pbBrace, P(t, mid('exts', 0.65), 0.35, linear));
    op(ts2, P(t, at('exsub') + 0.08, 0.35, pop));
    op(chordAnsLbl, P(t, mid('exsub', 0.45), 0.35, pop));
  };
});
