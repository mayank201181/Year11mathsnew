/* Scene 5: Bearings & trig graphs (0 to 360 deg).
   N-C-3 compass checklist -> Parallel North-arrow ferry triangle (050, 230, 170 -> 60 deg -> AC = 14 km) ->
   SHOWPIECE animated 0-360 deg trig graphs (sin x, cos x, tan x with asymptotes & sweeping horizontal
   solution cutter lighting paired roots: sin 30/150, cos 120/240, tan x/x+180) -> CAST quadrant wheel. */
scene('beargraphs', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('grad'); d.who('bound'); d.who('surd');

  /* Panel 1: N-C-3 Bearings Checklist + Compass Rose */
  const nc3P = G(d.fg);
  E('rect', { x: -365, y: -210, width: 730, height: 420, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.rose, 'stroke-width': 4 }, nc3P);
  T(nc3P, 0, -166, 'THREE-FIGURE BEARINGS · N–C–3', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Compass rose on left
  const compG = G(nc3P); tr(compG, -195, 22);
  E('circle', { cx: 0, cy: 0, r: 108, fill: 'rgba(56,189,248,0.1)', stroke: '#64748B', 'stroke-width': 3 }, compG);
  arrow(compG, 0, 16, 0, -98, { color: '#FFE45C', width: 4.5, head: 14 });
  T(compG, 0, -116, 'N (000°)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 065 deg clockwise ray
  const bRad = (65 - 90) * Math.PI / 180;
  E('line', { x1: 0, y1: 0, x2: Math.cos(bRad) * 96, y2: Math.sin(bRad) * 96, stroke: '#56D69B', 'stroke-width': 4.5 }, compG);
  E('path', { d: `M0,-54 A54,54 0 0 1 ${(Math.cos(bRad) * 54).toFixed(1)},${(Math.sin(bRad) * 54).toFixed(1)}`, fill: 'none', stroke: '#F06A8A', 'stroke-width': 4 }, compG);
  T(compG, 52, -46, '065°', { size: 23, weight: 800, fill: '#56D69B' });
  // Three rules on right
  const rItems = [
    ['N · NORTH', 'Always start from the North arrow', '#FFE45C'],
    ['C · CLOCKWISE', 'Sweep clockwise from North', '#38BDF8'],
    ['3 · 3 DIGITS', 'Write 065° — NEVER 65°!', '#56D69B'],
  ];
  rItems.forEach(([hd, desc, col], i) => {
    const ry = -84 + i * 84;
    E('rect', { x: -32, y: ry - 26, width: 365, height: 68, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 2.5 }, nc3P);
    T(nc3P, -12, ry + 2, hd, { size: 21, weight: 800, fill: col });
    T(nc3P, -12, ry + 30, desc, { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
  });
  T(nc3P, 0, 178, 'Bearing of B FROM A → plant the North needle at A!', { size: 22, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  /* Panel 2: Parallel North Lines + Ferry Cosine Rule (050, 230, 170 -> 60 deg -> AC = 14 km) */
  const ferryP = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.teal, 'stroke-width': 4 }, ferryP);
  T(ferryP, 0, -182, 'PARALLEL NORTH LINES & FERRY JOURNEY', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Map vertices on left: A(-290, 96), B(-125, -42), C(-88, 128)
  E('polygon', { points: '-290,8 -194,-72 -159,125', fill: 'rgba(20,184,166,0.18)', stroke: '#14B8A6', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, ferryP);
  // Parallel North arrows at A and B
  arrow(ferryP, -290, 8, -290, -98, { color: '#FFE45C', width: 3.5, head: 12 });
  T(ferryP, -290, -108, 'N', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(ferryP, -194, -72, -194, -142, { color: '#FFE45C', width: 3.5, head: 12 });
  T(ferryP, -194, -152, 'N', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ferryP, -312, 20, 'A', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(ferryP, -178, -70, 'B', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(ferryP, -144, 134, 'C', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(ferryP, -284, -48, '050°', { size: 19, weight: 800, fill: '#38BDF8' });
  T(ferryP, -226, 2, '10 km', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(ferryP, -160, 42, '16 km', { size: 19, weight: 800, fill: '#E2E8F0' });
  T(ferryP, -207, -30, '60°', { size: 19, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(ferryP, -266, 104, 'AC = 14 km', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right-side working cards
  const backBox = G(ferryP); tr(backBox, 180, -64);
  E('rect', { x: -170, y: -64, width: 340, height: 128, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, backBox);
  T(backBox, 0, -28, 'BACK-BEARING (±180°)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(backBox, 0, 8, 'A from B = 050° + 180° = 230°', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(backBox, 0, 42, '∠ABC = 230° − 170° = 60°', { size: 20, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  const ferryCalc = G(ferryP); tr(ferryCalc, 180, 90);
  E('rect', { x: -170, y: -68, width: 340, height: 148, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, ferryCalc);
  T(ferryCalc, 0, -34, 'COSINE RULE ON ΔABC', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ferryCalc, 0, -2, 'AC² = 10² + 16² − 2(10)(16) cos 60°', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(ferryCalc, 0, 30, '= 100 + 256 − 160 = 196', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ferryCalc, 0, 62, 'AC = √196 = 14 km', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* SHOWPIECE PANEL 3: 0-360 deg Trig Graphs (sin x, cos x, tan x) */
  const graphP = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, graphP);
  const gTitle = T(graphP, 0, -188, 'TRIG GRAPHS ON 0° ≤ x ≤ 360°', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate frame: x from -280 (0 deg) to +280 (360 deg), width 560; y axis = 0 at y = 6, amp = 112
  const gx = deg => -280 + (deg / 360) * 560;
  const gy = val => 6 - val * 112;
  E('line', { x1: -292, y1: 6, x2: 300, y2: 6, stroke: '#94A3B8', 'stroke-width': 2.5 }, graphP);
  E('line', { x1: -280, y1: -130, x2: -280, y2: 140, stroke: '#94A3B8', 'stroke-width': 2.5 }, graphP);
  [0, 90, 180, 270, 360].forEach(deg => {
    const x = gx(deg);
    E('line', { x1: x, y1: 0, x2: x, y2: 12, stroke: '#CBD5E1', 'stroke-width': 2 }, graphP);
    if (deg > 0) T(graphP, x, 34, `${deg}°`, { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  });
  const unitG = G(graphP);
  T(unitG, -296, gy(1) + 7, '+1', { size: 19, weight: 800, anchor: 'end', fill: '#94A3B8' });
  T(unitG, -296, gy(-1) + 7, '−1', { size: 19, weight: 800, anchor: 'end', fill: '#94A3B8' });
  E('line', { x1: -280, y1: gy(1), x2: 280, y2: gy(1), stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, unitG);
  E('line', { x1: -280, y1: gy(-1), x2: 280, y2: gy(-1), stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, unitG);

  // Build exact sin & cos paths
  let dSin = '', dCos = '';
  for (let i = 0; i <= 72; i++) {
    const deg = i * 5, rad = deg * Math.PI / 180;
    dSin += (i ? 'L' : 'M') + gx(deg).toFixed(1) + ',' + gy(Math.sin(rad)).toFixed(1) + ' ';
    dCos += (i ? 'L' : 'M') + gx(deg).toFixed(1) + ',' + gy(Math.cos(rad)).toFixed(1) + ' ';
  }
  const pSin = E('path', { d: dSin, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, graphP);
  const pCos = E('path', { d: dCos, fill: 'none', stroke: '#F06A8A', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, graphP);

  // Sine symmetry layer: y = 0.5 -> 30 deg & 150 deg
  const sinSym = G(graphP);
  E('line', { x1: -280, y1: gy(0.5), x2: 280, y2: gy(0.5), stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, sinSym);
  E('circle', { cx: gx(30), cy: gy(0.5), r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, sinSym);
  E('circle', { cx: gx(150), cy: gy(0.5), r: 9, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, sinSym);
  T(sinSym, gx(30), gy(0.5) - 18, '30°', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sinSym, gx(150), gy(0.5) - 18, '150°', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sinSym, gx(90), gy(1) - 12, 'Peak (90°, 1)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Cosine symmetry layer: y = -0.5 -> 120 deg & 240 deg + mirror axis x = 180
  const cosSym = G(graphP);
  E('line', { x1: gx(180), y1: -128, x2: gx(180), y2: 136, stroke: '#A78BFA', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, cosSym);
  E('line', { x1: -280, y1: gy(-0.5), x2: 280, y2: gy(-0.5), stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, cosSym);
  E('circle', { cx: gx(120), cy: gy(-0.5), r: 9, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cosSym);
  E('circle', { cx: gx(240), cy: gy(-0.5), r: 9, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cosSym);
  T(cosSym, gx(120) - 14, gy(-0.5) + 28, '120°', { size: 20, weight: 800, anchor: 'end', fill: '#F06A8A' });
  T(cosSym, gx(240) + 14, gy(-0.5) + 28, '240°', { size: 20, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(cosSym, gx(180), -136, 'Mirror x = 180°', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Tan x layer: graceful S-curves approaching vertical asymptotes at 90 and 270
  const tanG = G(graphP);
  const gyTan = val => 6 - clamp(val, -3.5, 3.5) * 36;
  const tanSeg = (d0, d1) => {
    let s = '';
    for (let deg = d0; deg <= d1; deg += 2) {
      s += (deg === d0 ? 'M' : 'L') + gx(deg).toFixed(1) + ',' + gyTan(Math.tan(deg * Math.PI / 180)).toFixed(1) + ' ';
    }
    return E('path', { d: s, fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, tanG);
  };
  [1, -1].forEach(v => {
    E('line', { x1: -280, y1: gyTan(v), x2: 280, y2: gyTan(v), stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, tanG);
    T(tanG, -296, gyTan(v) + 7, v > 0 ? '+1' : '−1', { size: 19, weight: 800, anchor: 'end', fill: '#94A3B8' });
  });
  tanSeg(0, 74); tanSeg(106, 254); tanSeg(286, 360);
  // Asymptotes at 90 and 270
  [90, 270].forEach(deg => {
    E('line', { x1: gx(deg), y1: -128, x2: gx(deg), y2: 138, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '7 6' }, tanG);
    T(tanG, gx(deg), -136, `Asymptote ${deg}°`, { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  });
  E('circle', { cx: gx(45), cy: gyTan(1), r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, tanG);
  E('circle', { cx: gx(225), cy: gyTan(1), r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, tanG);
  T(tanG, gx(45) - 12, gyTan(1) - 12, 'x', { size: 20, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(tanG, gx(225) - 14, gyTan(1) - 12, 'x + 180°', { size: 19, weight: 800, anchor: 'end', fill: '#56D69B' });

  // Bottom rule bar on graphP
  E('rect', { x: -345, y: 158, width: 690, height: 52, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM11.gold, 'stroke-width': 2.5 }, graphP);
  const gFoot = T(graphP, 0, 192, 'Period 360° · Range −1 ≤ y ≤ 1', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Panel 4: CAST Quadrant Wheel */
  const castP = G(d.fg);
  E('rect', { x: -365, y: -220, width: 730, height: 440, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, castP);
  T(castP, 0, -176, 'CAST · ALL STUDENTS TAKE CALCULUS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const quads = [
    [-168, -56, 'S · SINE (+)', '90°–180°\n180° − θ', '#38BDF8'],
    [168, -56, 'A · ALL (+)', '0°–90°\nθ', '#56D69B'],
    [-168, 92, 'T · TAN (+)', '180°–270°\n180° + θ', '#F5B731'],
    [168, 92, 'C · COS (+)', '270°–360°\n360° − θ', '#F06A8A'],
  ];
  const qEls = quads.map(([qx, qy, hd, sub, col]) => {
    const qg = G(castP); tr(qg, qx, qy);
    E('rect', { x: -152, y: -64, width: 304, height: 128, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 3.5 }, qg);
    T(qg, 0, -18, hd, { size: 25, weight: 800, anchor: 'middle', fill: col });
    T(qg, 0, 20, sub, { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', lh: 28, font: FB });
    return qg;
  });
  T(castP, 0, 192, 'Always sketch the 0°–360° wave to catch BOTH roots!', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { bound: { x: 185, y: 475, s: 0.92, mood: 'annoyed' } } })
    .shot(at('back') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('ferry') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('waves') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('sinw') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('cosw') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('tanw') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('cast') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } });

  d.pop(nc3P, at('nc3') + 0.05, end('nc3') + 0.2, 770, 385);
  d.pop(ferryP, at('back') + 0.05, end('ferry') + 0.2, 770, 385);
  d.pop(graphP, at('waves') + 0.05, end('tanw') + 0.2, 770, 385);
  d.pop(castP, at('cast') + 0.05, end('cast') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    op(ferryCalc, P(t, at('ferry') + 0.1, 0.35, pop));

    // Trig graphs mode switching (the ±1 marks for sin and cos do not fit the tan scale)
    op(unitG, t < at('tanw') ? 1 : 0);
    if (t < at('sinw')) {
      setText(gTitle, 'TRIG GRAPHS ON 0° ≤ x ≤ 360°');
      setText(gFoot, 'sin x (blue) & cos x (pink) · Period 360° · Range −1 ≤ y ≤ 1');
      op(pSin, 1); op(pCos, 1); op(sinSym, 0); op(cosSym, 0); op(tanG, 0);
    } else if (t < at('cosw')) {
      setText(gTitle, 'y = sin x  ·  PAIR x WITH 180° − x');
      setText(gFoot, 'sin x = 0.5  →  x = 30°  and  180° − 30° = 150°');
      op(pSin, 1); op(pCos, 0.18); op(sinSym, P(t, mid('sinw', 0.2), 0.35, linear)); op(cosSym, 0); op(tanG, 0);
    } else if (t < at('tanw')) {
      setText(gTitle, 'y = cos x  ·  PAIR x WITH 360° − x');
      setText(gFoot, 'cos x = −0.5  →  x = 120°  and  360° − 120° = 240°');
      op(pSin, 0.18); op(pCos, 1); op(sinSym, 0); op(cosSym, P(t, mid('cosw', 0.2), 0.35, linear)); op(tanG, 0);
    } else {
      setText(gTitle, 'y = tan x  ·  PERIOD 180° & ASYMPTOTES');
      setText(gFoot, 'Asymptotes at 90° & 270° · Pair x with x + 180°');
      op(pSin, 0); op(pCos, 0); op(sinSym, 0); op(cosSym, 0); op(tanG, P(t, at('tanw') + 0.08, 0.35, linear));
    }

    qEls.forEach((q, i) => op(q, P(t, mid('cast', 0.08 + i * 0.17), 0.25, pop)));
  };
});
