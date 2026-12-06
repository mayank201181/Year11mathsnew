/* Scene 4: Cosine Rule & area 1/2 ab sin C.
   Cosine Rule Selector (SAS / SSS) -> Pythagoras tilt-correction formula ->
   SHOWPIECE animated compass arms (7 cm & 8 cm) opening from 90 deg to obtuse 120 deg (BC = 13 cm) ->
   Bound BIDMAS & sign compare card -> SSS angle formula + worked plot (8, 11, 15 m -> 103.1 deg) ->
   SAS V-sandwich triangle area 1/2 ab sin C -> worked area 42.8 m^2. */
scene('cosarea', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('grad'); d.who('bound'); d.who('surd');

  /* Panel 1: Cosine Rule Selector */
  const sel = ep7RuleSelector(d.fg, 'cosine');

  /* Panel 2: Cosine Rule Side Formula + Pythagoras Link */
  const sasP = G(d.fg);
  E('rect', { x: -370, y: -200, width: 740, height: 400, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, sasP);
  T(sasP, 0, -156, 'COSINE RULE (SAS) · PYTHAGORAS + TILT', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -335, y: -110, width: 670, height: 96, rx: 16, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3.5 }, sasP);
  T(sasP, -78, -50, 'a² = b² + c²', { size: 40, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const tiltTerm = T(sasP, 175, -50, '− 2bc cos A', { size: 40, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  const pythBox = G(sasP); tr(pythBox, 0, 74);
  E('rect', { x: -335, y: -56, width: 670, height: 122, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#56D69B', 'stroke-width': 3 }, pythBox);
  T(pythBox, 0, -14, 'When A = 90°:   cos 90° = 0   →   −2bc(0) = 0', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pythBox, 0, 32, 'Collapses straight back to Pythagoras:  a² = b² + c²!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* SHOWPIECE PANEL 3: Opening Compass Arms (7 cm, 8 cm: 90 deg -> 120 deg) */
  const openP = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, openP);
  T(openP, 0, -182, 'OBTUSE COSINE RULE · OPENING PAST 90°', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pivot A at (-70, 82), arm AB = 8 cm -> 224 px to B (154, 82), arm AC = 7 cm -> 196 px rotating from 90 deg to 120 deg
  const triPoly = E('polygon', { points: '-70,82 154,82 -168,-88', fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', 'stroke-width': 3 }, openP);
  E('line', { x1: -70, y1: 82, x2: 154, y2: 82, stroke: '#FFE45C', 'stroke-width': 5 }, openP);
  const armAC = E('line', { x1: -70, y1: 82, x2: -70, y2: -114, stroke: '#FFE45C', 'stroke-width': 5 }, openP);
  const sideBC = E('line', { x1: 154, y1: 82, x2: -70, y2: -114, stroke: '#F06A8A', 'stroke-width': 5.5 }, openP);
  const angArc = E('path', { d: 'M-22,82 A48,48 0 0 0 -70,34', fill: 'none', stroke: '#F06A8A', 'stroke-width': 4 }, openP);
  T(openP, -78, 114, 'A', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(openP, 168, 92, 'B', { size: 22, weight: 800, fill: '#FFFFFF' });
  const lblC = T(openP, -184, -92, 'C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(openP, 42, 114, 'c = 8 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lblB = T(openP, -148, 8, 'b = 7 cm', { size: 21, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const lblAng = T(openP, -36, 36, '120°', { size: 24, weight: 800, fill: '#F06A8A' });
  const lblBC = T(openP, 38, -28, 'BC = 13 cm', { size: 24, weight: 800, anchor: 'start', fill: '#56D69B' });
  E('rect', { x: -340, y: 140, width: 680, height: 60, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F06A8A', 'stroke-width': 2.5 }, openP);
  T(openP, 0, 178, 'BC² = 7² + 8² − 2(7)(8) cos 120°   (cos 120° = −½!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Panel 4: Bound BIDMAS & Sign Compare */
  const cmpBid = ym11Compare(d.fg,
    { title: '✗ NEVER DO THIS', body: '49 + 64 − 112 = 1 first\nor subtracting 56\nor leaving **BC² = 169**', col: YM11.bad },
    { title: '✓ BIDMAS + SIGN', body: '2(7)(8)(−½) = **−56**\n113 − (−56) = **169**\n**BC = √169 = 13 cm**', col: YM11.good },
    { w: 720 }
  );

  /* Panel 5: SSS Formula + Worked Plot (8, 11, 15 m -> 103.1 deg) */
  const sssForm = ep7Eq(d.fg, 'cos A  =  (b² + c² − a²) ÷ (2bc)', {
    w: 710, size: 35, color: '#FFE45C', stroke: YM11.sky,
    sub: 'Subtracted **−a²** MUST match angle **A** · Largest angle faces longest side!',
    tab: 'SSS ANGLE', tabCol: '#0284C7',
  });
  const sssSteps = ym11Steps(d.fg, 'SSS PLOT:  8 m, 11 m, 15 m  (largest angle C opposite 15 m)', [
    ['1. SETUP', 'cos C = **(8² + 11² − 15²) ÷ (2 × 8 × 11)**'],
    ['2. RATIO', '(64 + 121 − 225) ÷ 176 = **−40/176 = −5/22**'],
    ['3. OBTUSE', 'Negative cosine → **C = 103.1366…° = 103.1°**'],
  ], { w: 760, stroke: YM11.sky });

  /* Panel 6: SAS V-Sandwich Area Panel (1/2 ab sin C -> 42.8 m^2) */
  const areaP = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, areaP);
  T(areaP, 0, -182, 'AREA OF ANY TRIANGLE · SAS V-SANDWICH', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Triangle showing glowing V-sandwich at C (8 m, 11 m, 103.1 deg)
  E('polygon', { points: '-205,86 15,86 -255,-72', fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, areaP);
  E('line', { x1: -205, y1: 86, x2: 15, y2: 86, stroke: '#FFE45C', 'stroke-width': 5.5 }, areaP);
  E('line', { x1: -205, y1: 86, x2: -255, y2: -72, stroke: '#FFE45C', 'stroke-width': 5.5 }, areaP);
  E('path', { d: 'M-158,86 A47,47 0 0 0 -220,41', fill: 'none', stroke: '#F06A8A', 'stroke-width': 4 }, areaP);
  T(areaP, -180, 48, 'C', { size: 25, weight: 800, fill: '#F06A8A' });
  T(areaP, -95, 120, 'b = 11 m', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(areaP, -245, 14, 'a = 8 m', { size: 21, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(areaP, -108, -14, '15 m', { size: 20, weight: 700, fill: '#94A3B8' });
  // Formula & calculation boxes on right
  E('rect', { x: 45, y: -128, width: 310, height: 112, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, areaP);
  T(areaP, 200, -84, 'Area = ½ ab sin C', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(areaP, 200, -44, 'C MUST be included!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const areaCalc = G(areaP);
  E('rect', { x: 45, y: 12, width: 310, height: 158, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: YM11.gold, 'stroke-width': 3 }, areaCalc);
  T(areaCalc, 200, 48, 'KEEP UNROUNDED C:', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(areaCalc, 200, 86, '½ × 8 × 11 × sin(103.1366°)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(areaCalc, 200, 134, '= 42.8 m² (1 d.p.)', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('sas') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('obt1') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('obt2') - 0.05, { conf: 'bound', cast: { bound: { x: 255, y: 435, s: 1.08, mood: 'annoyed' } } })
    .shot(at('sss1') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('sss2') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('area1') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('area2') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } });

  d.pop(sel, at('choose') + 0.05, end('choose') + 0.2, 770, 385);
  d.pop(sasP, at('sas') + 0.05, end('sas') + 0.2, 770, 385);
  d.pop(openP, at('obt1') + 0.05, end('obt1') + 0.2, 770, 385);
  d.pop(cmpBid, at('obt2') + 0.06, end('obt2') + 0.2, 785, 380);
  d.pop(sssForm, at('sss1') + 0.06, end('sss1') + 0.2, 765, 355);
  d.pop(sssSteps, at('sss2') + 0.05, end('sss2') + 0.2, 765, 375);
  d.pop(areaP, at('area1') + 0.05, end('area2') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    // Fade tilt term to show Pythagoras when A = 90
    const p90 = P(t, mid('sas', 0.45), 0.45, ease);
    op(tiltTerm, lerp(1, 0.28, p90));
    op(pythBox, P(t, mid('sas', 0.42), 0.35, linear));

    // Animate compass opening from 90 deg to 120 deg during obt1
    const pOp = P(t, mid('obt1', 0.08), 1.4, ease);
    const deg = lerp(90, 120, pOp);
    const rad = deg * Math.PI / 180;
    // Pivot A(-70, 82), arm length 196; angle measured CCW from +x axis (B is at +x)
    const cx = -70 + Math.cos(rad) * 196;
    const cy = 82 - Math.sin(rad) * 196;
    attr(triPoly, 'points', `-70,82 154,82 ${cx.toFixed(1)},${cy.toFixed(1)}`);
    attr(armAC, 'x2', cx); attr(armAC, 'y2', cy);
    attr(sideBC, 'x2', cx); attr(sideBC, 'y2', cy);
    const ax = -70 + Math.cos(rad) * 48, ay = 82 - Math.sin(rad) * 48;
    attr(angArc, 'd', `M-22,82 A48,48 0 0 0 ${ax.toFixed(1)},${ay.toFixed(1)}`);
    attr(lblC, 'x', cx - 16); attr(lblC, 'y', cy - 6);
    attr(lblB, 'x', (-70 + cx) / 2 - 14); attr(lblB, 'y', (82 + cy) / 2 + 12);
    setText(lblAng, `${Math.round(deg)}°`);
    const curBC = Math.sqrt(49 + 64 - 112 * Math.cos(rad));
    setText(lblBC, pOp > 0.92 ? 'BC = 13 cm' : `BC = ${curBC.toFixed(1)} cm`);

    // SSS steps
    sssSteps.step(P(t, at('sss2') + 0.08, 0.3, linear) + P(t, mid('sss2', 0.38), 0.3, linear) + P(t, mid('sss2', 0.68), 0.3, linear));

    // Area calculation
    op(areaCalc, P(t, at('area2') + 0.08, 0.35, pop));
  };
});
