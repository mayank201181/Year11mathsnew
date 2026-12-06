/* Scene 1: Arcs, sectors & minor segments.
   Pizza discovery (r=12, 60 deg) -> Arc & sector formulas -> Crust + Two Cuts (+2r) ->
   SHOWPIECE animated Sector & Minor Segment Slicer separating triangle (36√3) from minor segment (24π - 36√3) ->
   Worked example (r=10, 90 deg: 20 + 5π cm and 28.5 cm²) -> Working backwards (θ = 112.5°). */
scene('sectors', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const cPizza = ym11Card(d.fg, '**Discovery:** Pizza slice **sector** (radius **12 cm**, angle **60°**)\nSlice straight along the **chord** between crust tips.\nWhat is the exact area of the curved **minor segment**?', {
    w: 710, size: 28, stroke: YM11.sky, boldFill: '#FFE45C', tab: 'PIZZA DISCOVERY', tabCol: '#0284C7',
  });

  const cFrac = ym11Card(d.fg, '**Fraction of a full circle = θ ÷ 360**\n• **Arc length** = **(θ/360) × 2πr**   (uses circumference)\n• **Sector area** = **(θ/360) × πr²**   (uses disc area)', {
    w: 710, size: 28, stroke: YM11.gold, boldFill: '#56D69B', tab: 'CORE FORMULAS', tabCol: '#B45309',
  });

  const cPerim = ep6Eq(d.fg, 'P = (θ/360) × 2πr  +  2r', {
    w: 690, size: 38, color: '#FFE45C', stroke: YM11.rose,
    sub: 'Crust + Two Cuts: curved arc PLUS both straight radii!  ✗ Never drop + 2r',
    tab: 'PERIMETER TRAP', tabCol: '#BE123C',
  });

  /* SHOWPIECE: Bespoke animated Sector & Minor Segment Slicer (r = 12 cm, θ = 60°) */
  const slicer = ep6Board(d.fg, 740, 490, 'MINOR SEGMENT  =  SECTOR  −  TRIANGLE', { stroke: YM11.sky, tab: 'DEG MODE', tabCol: '#0F766E' });
  // Geometry in board-local coords: O at (-260, 125), R = 240, A at (-20, 125) [0 deg], B at (-140, -82.8) [-60 deg]
  const Ox = -275, Oy = 128, R = 245;
  const Ax = Ox + R, Ay = Oy; // (-30, 128)
  const Bx = Ox + R * Math.cos(-Math.PI / 3), By = Oy + R * Math.sin(-Math.PI / 3); // (-152.5, -84.2)

  // Triangle OAB group (slides slightly down-left when separating)
  const triG = G(slicer);
  E('polygon', {
    points: `${Ox},${Oy} ${Ax},${Ay} ${Bx.toFixed(1)},${By.toFixed(1)}`,
    fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linejoin': 'round',
  }, triG);
  ep6AngleArc(triG, Ox, Oy, 48, -60, 0, { fill: '#38BDF8', stroke: '#38BDF8', sw: 2.5, fillOp: 0.3 });
  T(triG, Ox + 68, Oy - 16, '60°', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(triG, Ox + 115, Oy + 30, 'r = 12 cm', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(triG, Ox + 24, Oy - 102, '12', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(triG, Ox + 98, Oy - 62, '½r² sin θ', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  ep6Dot(triG, Ox, Oy, 'O', -18, 8, { col: '#FFFFFF', size: 22 });

  // Minor segment group (pulls slightly up-right when sliced!)
  const segG = G(slicer);
  E('path', {
    d: `M${Ax},${Ay} A${R},${R} 0 0 0 ${Bx.toFixed(1)},${By.toFixed(1)} L${Ax},${Ay} Z`,
    fill: 'rgba(245,183,49,0.34)', stroke: '#F5B731', 'stroke-width': 4, 'stroke-linejoin': 'round',
  }, segG);
  T(segG, -68, -22, 'MINOR', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(segG, -68, -2, 'SEGMENT', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated red dashed chord knife
  const chordLine = E('line', {
    x1: Bx.toFixed(1), y1: By.toFixed(1), x2: Ax, y2: Ay,
    stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-dasharray': '10 7', 'stroke-linecap': 'round',
    pathLength: 1,
  }, slicer);
  const chordLbl = T(slicer, -120, 100, 'chord AB', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep6Dot(slicer, Ax, Ay, 'A', 16, 12, { col: '#FFE45C', size: 22 });
  ep6Dot(slicer, Bx, By, 'B', -4, -18, { col: '#FFE45C', size: 22 });

  // Right-side formula & calculation column inside slicer board (x from 40 to 340)
  const calcG = G(slicer);
  const box1 = G(calcG);
  E('rect', { x: 40, y: -148, width: 300, height: 86, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, box1);
  T(box1, 190, -112, 'Sector area:', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(box1, 190, -78, '(60/360)π(12²) = 24π', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const box2 = G(calcG);
  E('rect', { x: 40, y: -42, width: 300, height: 86, rx: 14, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 2.5 }, box2);
  T(box2, 190, -6, 'Triangle area:', { size: 21, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(box2, 190, 28, '½(12²) sin 60° = 36√3', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const box3 = G(calcG);
  E('rect', { x: 40, y: 66, width: 300, height: 94, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, box3);
  T(box3, 190, 102, 'Exact Minor Segment:', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(box3, 190, 138, '24π − 36√3 cm²', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(slicer, 0, 214, 'Formula:  (θ/360)πr² − ½r² sin θ   (works even when θ > 90°)', {
    size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB,
  });

  /* Worked example 1: r = 10 cm, θ = 90° */
  const workSteps = ym11Steps(d.fg, 'WORKED EXAMPLE:  r = 10 cm,  ∠AOB = 90°', [
    ['1. ARC AB', '(90/360) × 2π × 10 = **5π cm**'],
    ['2. PERIMETER', '5π + 10 + 10 = **20 + 5π cm** (exact!)'],
    ['3. SECTOR', '(90/360) × π × 10² = **25π cm²**'],
    ['4. SEGMENT', '25π − ½(10)(10)sin 90° = 25π − 50 = **28.5 cm²**'],
  ], { w: 740, stroke: YM11.sky });

  /* Worked example 2: Working backwards (r = 8, A = 20π) */
  const backSteps = ym11Steps(d.fg, 'WORKING BACKWARDS:  r = 8 cm,  Area = 20π cm²', [
    ['1. SET UP', '(θ/360) × π × 8² = **20π**'],
    ['2. CANCEL π', '64θ ÷ 360 = **20**   (cancel π early!)'],
    ['3. SOLVE θ', 'θ = (20 × 360) ÷ 64 = **112.5°**'],
  ], { w: 720, stroke: YM11.gold });

  /* shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 200, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('frac') - 0.05, { set: 'room', cast: { ananya: { x: 200, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('perim') - 0.05, { conf: 'bound', cast: { bound: { x: 250, y: 435, s: 1.06, mood: 'annoyed' } } })
    .shot(at('segrule') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('pizzaans') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('work1') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('back') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'smug' } } });

  d.pop(cPizza, at('pizza') + 0.06, end('pizza') + 0.2, 765, 355);
  d.pop(cFrac, at('frac') + 0.06, end('frac') + 0.2, 765, 355);
  d.pop(cPerim, at('perim') + 0.06, end('perim') + 0.2, 780, 365);
  d.pop(slicer, at('segrule') + 0.05, end('pizzaans') + 0.2, 770, 390);
  d.pop(workSteps, at('work1') + 0.06, end('work2') + 0.2, 765, 385);
  d.pop(backSteps, at('back') + 0.06, end('back') + 0.25, 780, 380);

  return t => {
    d.upd(t);

    // Animate Sector & Minor Segment Slicer during segrule -> pizzaans
    const pCut = P(t, mid('segrule', 0.15), 0.7, easeOut);
    op(chordLine, clamp(pCut * 2));
    op(chordLbl, P(t, mid('segrule', 0.28), 0.3, linear));

    const pSplit = P(t, mid('segrule', 0.55), 0.85, easeOut);
    tr(segG, 18 * pSplit, -12 * pSplit);
    tr(triG, -5 * pSplit, 4 * pSplit);

    op(box1, P(t, mid('pizzaans', 0.08), 0.3, pop));
    op(box2, P(t, mid('pizzaans', 0.36), 0.3, pop));
    op(box3, P(t, mid('pizzaans', 0.66), 0.35, pop));

    // Progressive steps in worked example 1
    if (t < at('work2')) {
      workSteps.step(P(t, mid('work1', 0.2), 0.3, linear) + P(t, mid('work1', 0.62), 0.3, linear));
    } else {
      workSteps.step(2 + P(t, mid('work2', 0.12), 0.3, linear) + P(t, mid('work2', 0.52), 0.35, linear));
    }

    // Progressive steps in backwards example
    backSteps.step(
      P(t, mid('back', 0.08), 0.28, linear) +
      P(t, mid('back', 0.38), 0.28, linear) +
      P(t, mid('back', 0.68), 0.28, linear)
    );
  };
});
