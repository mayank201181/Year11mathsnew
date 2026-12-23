/* Scene 4: Calculus optimisation ("Show that").
   Animated 3-sided brick-wall fence resizing to optimal 10m x 20m (200 m^2) ->
   4-step optimisation recipe -> 3D isometric open-topped cuboid tank + constraint algebra ->
   worked Show-that & max volume 108 cm^3 + d^2V/dx^2 = -9 < 0 -> real-world 330 ml can & marginal profit. */
scene('optimisation', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* SHOWPIECE: Brick-wall 3-sided fence resizing to optimal x = 10 m, L = 20 m, A = 200 m^2 */
  const penPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, penPanel);
  T(penPanel, 0, -192, 'OPTIMISING A 40 m FENCE AGAINST A BRICK WALL', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Brick wall along top of diagram
  E('rect', { x: -325, y: -152, width: 650, height: 30, rx: 6, fill: '#9A3412', stroke: '#F97316', 'stroke-width': 2.5 }, penPanel);
  for (let i = -300; i <= 290; i += 44) {
    E('line', { x1: i, y1: -152, x2: i, y2: -122, stroke: '#431407', 'stroke-width': 2 }, penPanel);
  }
  T(penPanel, 0, -130, 'EXISTING BRICK WALL  (NO FENCE NEEDED)', { size: 17, weight: 800, anchor: 'middle', fill: '#FED7AA' });

  // Animated 3-sided fence rectangle hanging down from y = -122
  const grass = E('rect', { x: -160, y: -122, width: 320, height: 150, fill: 'rgba(34,197,94,0.22)', stroke: 'none' }, penPanel);
  const fencePath = E('path', { d: 'M-160,-122 L-160,28 L160,28 L160,-122', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linejoin': 'round' }, penPanel);
  const lblW = T(penPanel, -180, -42, 'x = 10 m', { size: 22, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const lblL = T(penPanel, 0, 56, '40 − 2x = 20 m', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const lblA = T(penPanel, 0, -40, 'Area = 200 m²', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom calculus summary bar inside penPanel
  const penMath = G(penPanel);
  E('rect', { x: -335, y: 88, width: 670, height: 118, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, penMath);
  T(penMath, 0, 124, 'A = x(40 − 2x) = 40x − 2x²', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(penMath, 0, 160, 'dA/dx = 40 − 4x = 0   →   x = 10 m', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(penMath, 0, 192, 'Maximum enclosed area = 10 × 20 = 200 m²', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 4-step recipe */
  const recSteps = ym11Steps(d.fg, '4-STEP CALCULUS OPTIMISATION RECIPE', [
    ['1. ELIMINATE', 'Use constraint to write **V** or **A** in **one** variable'],
    ['2. DIFF', 'Expand to **axⁿ** and find **dV/dx** or **dA/dx**'],
    ['3. SOLVE = 0', 'Solve derivative **= 0**; reject impossible **x ≤ 0**'],
    ['4. JUSTIFY', 'Answer **x** OR max **V**, and prove with **d²V/dx²**'],
  ], { w: 760, stroke: YM11.gold });

  /* 3D Isometric Open-Topped Cuboid Tank + Constraint Algebra */
  const tankPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, tankPanel);
  T(tankPanel, 0, -192, 'OPEN-TOPPED CUBOID TANK  (SURFACE AREA = 108 cm²)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Isometric open-topped box on left half (centered around x = -195, y = 10)
  const box = G(tankPanel); tr(box, -195, 22);
  // Back inner faces (darker)
  E('polygon', { points: '-105,-92 0,-138 0,34 -105,80', fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, box);
  E('polygon', { points: '105,-92 0,-138 0,34 105,80', fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, box);
  // Square base (highlighted emerald)
  E('polygon', { points: '0,126 -105,80 0,34 105,80', fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, box);
  // Front two translucent walls
  E('polygon', { points: '-105,-92 0,-46 0,126 -105,80', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, box);
  E('polygon', { points: '105,-92 0,-46 0,126 105,80', fill: 'rgba(14,116,144,0.3)', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, box);
  // Open-top glowing rim
  E('polygon', { points: '0,-138 105,-92 0,-46 -105,-92', fill: 'rgba(255,228,92,0.08)', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linejoin': 'round' }, box);
  T(box, 0, -90, 'OPEN TOP', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(box, -64, 124, 'x cm', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(box, 64, 124, 'x cm', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(box, 128, 4, 'h cm', { size: 22, weight: 800, fill: '#38BDF8' });

  // Right-side constraint box inside tankPanel
  const tAlg = G(tankPanel);
  E('rect', { x: -20, y: -146, width: 374, height: 342, rx: 16, fill: 'rgba(30,41,59,0.93)', stroke: '#475569', 'stroke-width': 2.5 }, tAlg);
  T(tAlg, 167, -106, '1 BASE + 4 WALLS = 108', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tAlg, 167, -64, 'x² + 4xh = 108', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const tAlg2 = G(tAlg);
  T(tAlg2, 167, -16, '4xh = 108 − x²', { size: 25, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 8, y: 12, width: 318, height: 68, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: '#FFE45C', 'stroke-width': 2.5 }, tAlg2);
  T(tAlg2, 167, 55, 'h = (108 − x²) / (4x)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tAlg2, 167, 122, 'Show EVERY step for', { size: 20, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  T(tAlg2, 167, 152, '"Show that V = …" marks!', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });

  /* Tank Volume Show-That + Max Volume + Second Derivative Check */
  const tankSteps = ym11Steps(d.fg, 'PROVE V = 27x − (1/4)x³  &  MAXIMISE VOLUME', [
    ['1. SUB h', 'V = x² · (108 − x²)/(4x) = **27x − (1/4)x³**'],
    ['2. dV/dx=0', '27 − (3/4)x² = 0  →  x² = 36  →  **x = 6 cm**'],
    ['3. MAX V', 'V = 27(6) − (1/4)(216) = 162 − 54 = **108 cm³**'],
    ['4. PROVE', 'd²V/dx² = −(3/2)x = **−9 < 0**  →  **Maximum!**'],
  ], { w: 760, stroke: '#56D69B' });

  /* Real-world optimisation card */
  const cReal = ym11Compare(d.fg,
    { title: 'PACKAGING (330 ml CAN)', body: 'Solving **dA/dr = 0** finds the **330 ml** cylinder with least surface area: height = diameter. (Real cans are taller.)', col: YM11.sky },
    { title: 'ECONOMICS (PROFIT)', body: 'Maximum profit occurs where marginal profit **dP/dx = 0** and **d²P/dx² < 0**!', col: YM11.gold },
    { w: 740 }
  );

  /* shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('fence') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('recipe') - 0.05, { set: 'room', cast: { grad: { x: 195, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('tank1') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('tank2') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('tank3') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('tank4') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 430, s: 1.05, mood: 'happy' } } })
    .shot(at('realopt') - 0.05, { set: 'room', cast: { grad: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(penPanel, at('def') + 0.05, end('fence') + 0.2, 770, 385);
  d.pop(recSteps, at('recipe') + 0.06, end('recipe') + 0.2, 765, 380);
  d.pop(tankPanel, at('tank1') + 0.05, end('tank2') + 0.2, 770, 385);
  d.pop(tankSteps, at('tank3') + 0.06, end('tank4') + 0.2, 765, 380);
  d.pop(cReal, at('realopt') + 0.06, end('realopt') + 0.25, 765, 370);

  return t => {
    d.upd(t);

    // Morph 3-sided fence from x = 4 m (L=32) -> x = 10 m (L=20, optimal!) during def -> fence
    const pOpt = P(t, at('fence') + 0.05, Math.max(1.2, (end('fence') - at('fence')) * 0.55), ease);
    const xm = lerp(4, 10, pOpt);
    const lm = 40 - 2 * xm;
    const am = xm * lm;
    const wPx = lm * 15;   // 32m -> 480px; 20m -> 300px
    const hPx = xm * 15;   // 4m -> 60px; 10m -> 150px
    attr(grass, 'x', -wPx / 2); attr(grass, 'width', wPx); attr(grass, 'height', hPx);
    attr(fencePath, 'd', `M${(-wPx / 2).toFixed(1)},-122 L${(-wPx / 2).toFixed(1)},${(-122 + hPx).toFixed(1)} L${(wPx / 2).toFixed(1)},${(-122 + hPx).toFixed(1)} L${(wPx / 2).toFixed(1)},-122`);
    attr(lblW, 'x', -wPx / 2 - 14); attr(lblW, 'y', -122 + hPx / 2 + 8);
    setText(lblW, `x = ${xm.toFixed(0)} m`);
    attr(lblL, 'y', -122 + hPx + 30);
    setText(lblL, `40 − 2x = ${lm.toFixed(0)} m`);
    attr(lblA, 'y', -122 + hPx / 2 + 10);
    setText(lblA, `Area = ${Math.round(am)} m²`);
    op(penMath, P(t, at('fence') + 0.05, 0.35, linear));

    recSteps.step(
      P(t, mid('recipe', 0.08), 0.25, linear) +
      P(t, mid('recipe', 0.32), 0.25, linear) +
      P(t, mid('recipe', 0.56), 0.25, linear) +
      P(t, mid('recipe', 0.78), 0.25, linear)
    );

    op(tAlg2, P(t, at('tank2') + 0.15, 0.35, pop));

    tankSteps.step(
      P(t, mid('tank3', 0.12), 0.3, linear) +
      P(t, mid('tank3', 0.56), 0.3, linear) +
      P(t, mid('tank4', 0.18), 0.3, linear) +
      P(t, mid('tank4', 0.62), 0.3, linear)
    );
  };
});
