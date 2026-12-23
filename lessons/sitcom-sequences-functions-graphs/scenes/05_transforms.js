/* Scene 5: Transformations of graphs y = f(x).
   Discovery y = (x + 3)^2 & IHO/OVO golden rule -> SHOWPIECE 1 animated parabola shifting LEFT 4 under f(x + 4)
   and flipping across x-axis under -f(x) -> SHOWPIECE 2 animated stretch & reflection matrix (f(kx) divides x by k!) ->
   worked tracking A(6, -4) -> boss multi-step minimum-to-maximum flip P(4, -6) -> trig column vector & audio equaliser. */
scene('transforms', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* Discovery + IHO & OVO card */
  const cDisc = ym11Card(d.fg, '**y = (x + 3)²:**  minimum needs **x + 3 = 0**  →  **x = −3** (3 **LEFT**!)\n• **IHO:** **I**nside **H**orizontal **O**pposite  (affects x inversely!)\n• **OVO:** **O**utside **V**ertical **O**beys  (affects y as written!)', {
    w: 710, size: 26, stroke: YM11.gold, boldFill: '#FFE45C', tab: 'IHO & OVO', tabCol: '#B45309',
  });

  /* SHOWPIECE 1: Animated Translation & Reflection Graph Stage */
  const trPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, trPanel);
  T(trPanel, 0, -190, 'INSIDE REVERSES x   ·   OUTSIDE OBEYS ON y', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes origin at (0, 20), 1 unit = 44 px
  const tx = x => x * 44;
  const ty = y => 20 - y * 44;
  const axT = ep4Axes(trPanel, { x0: -325, x1: 325, y0: -145, y1: 185, ox: 0, oy: 20, grid: 44 });

  const makeParaD = (vx, vy, flip) => {
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const dx = -2.2 + (4.4 * i) / 28;
      const xv = vx + dx;
      const yv = vy + (flip ? -1 : 1) * (0.95 * dx * dx);
      pts.push([tx(xv), ty(yv)]);
    }
    return openPath(pts);
  };

  // Original blue parabola f(x) with vertex (2, -2)
  E('path', { d: makeParaD(2, -2, false), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, axT);
  E('circle', { cx: tx(2), cy: ty(-2), r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, axT);
  T(axT, tx(4.2) + 12, ty(2.3), 'f(x): (2, −2)', { size: 20, weight: 800, fill: '#38BDF8' });

  // Sliding teal parabola f(x + 4) moving from vx=2 to vx=-2
  const slideG = G(axT);
  E('path', { d: makeParaD(2, -2, false), fill: 'none', stroke: '#2DD4BF', 'stroke-width': 4.5, 'stroke-dasharray': '9 5', 'stroke-linecap': 'round' }, slideG);
  E('circle', { cx: tx(2), cy: ty(-2), r: 7, fill: '#2DD4BF', stroke: '#FFFFFF', 'stroke-width': 2 }, slideG);
  const slideLbl = T(axT, tx(-2) - 18, ty(-2) + 32, 'f(x + 4): (−2, −2)', { size: 20, weight: 800, anchor: 'end', fill: '#2DD4BF' });
  const shiftArr = arrow(axT, tx(1.75), ty(-2.55), tx(-1.75), ty(-2.55), { color: '#56D69B', width: 4 });
  const shiftTxt = ep4Pill(axT, 'shift LEFT 4  (−4, 0)', { size: 17, stroke: '#56D69B', color: '#56D69B', fill: 'rgba(13,21,40,0.94)' });
  tr(shiftTxt, 0, ty(-3.45));

  // Reflected rose parabola -f(x) with vertex (2, 2)
  const flipG = G(axT);
  E('path', { d: makeParaD(2, 2, true), fill: 'none', stroke: '#F06A8A', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, flipG);
  E('circle', { cx: tx(2), cy: ty(2), r: 7, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2 }, flipG);
  T(flipG, tx(2), ty(2) - 24, '−f(x): (2, 2)', { size: 20, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(trPanel, 0, 212, 'f(x + 4) subtracts 4 from x  ·  −f(x) flips y across x-axis', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* SHOWPIECE 2: All 6 Transformations Reference & Stretch Panel */
  const matPanel = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, matPanel);
  T(matPanel, 0, -190, 'REFLECTIONS & STRETCHES:  EFFECT ON (x, y)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mRows = [
    ['y = f(x) + a', 'Translation vector (0, a)', '(x,  y + a)', false],
    ['y = f(x + a)', 'Translation vector (−a, 0)  [LEFT!]', '(x − a,  y)', true],
    ['y = −f(x)', 'Reflection in x-axis  (y = 0)', '(x,  −y)', false],
    ['y = f(−x)', 'Reflection in y-axis  (x = 0)', '(−x,  y)', true],
    ['y = k f(x)', 'Stretch // y-axis, scale factor k', '(x,  ky)', false],
    ['y = f(kx)', 'Stretch // x-axis, scale factor 1/k', '(x/k,  y)', true],
  ].map(([eq, desc, pt, inside], i) => {
    const rg = G(matPanel), ry = -132 + i * 58;
    E('rect', {
      x: -350, y: ry - 23, width: 700, height: 48, rx: 10,
      fill: inside ? 'rgba(245,183,49,0.14)' : 'rgba(56,189,248,0.10)',
      stroke: inside ? 'rgba(245,183,49,0.55)' : 'rgba(56,189,248,0.35)', 'stroke-width': 1.8,
    }, rg);
    T(rg, -330, ry + 8, eq, { size: 22, weight: 800, fill: inside ? '#FFE45C' : '#38BDF8' });
    T(rg, -148, ry + 8, desc, { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
    T(rg, 332, ry + 8, pt, { size: 22, weight: 800, anchor: 'end', fill: inside ? '#56D69B' : '#E2E8F0' });
    return rg;
  });
  T(matPanel, 0, 214, 'Gold rows = INSIDE bracket (horizontal & OPPOSITE!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Worked tracking A(6, -4) */
  const tpSteps = ym11Steps(d.fg, 'TRACKING MINIMUM A(6, −4) ON y = f(x)', [
    ['(a) f(x+2)−5', 'x: 6 − 2 = **4** · y: −4 − 5 = **−9**  →  **(4, −9)**'],
    ['(b) f(3x)', 'Horizontal scale **1/3**: 6 ÷ 3 = **2**  →  **(2, −4)**'],
    ['(c) −f(−x)', 'Negate both x and y (180° rot.)  →  **(−6, 4)**'],
  ], { w: 760, stroke: YM11.sky });

  /* Boss multi-step minimum-to-maximum flip */
  const cBoss = ym11Card(d.fg, '**Minimum P(4, −6)** on **y = −2f(x − 1) + 5**\n• **Inside:** set x_new − 1 = 4  →  **x = 5**\n• **Outside (BIDMAS):**  −2(−6) + 5 = 12 + 5 = **17**\n• Minus on **−2f** flips min → **MAXIMUM (5, 17)**!', {
    w: 710, size: 26, stroke: YM11.rose, boldFill: '#56D69B', tab: 'MULTI-STEP BOSS', tabCol: '#BE123C',
  });
  const stMax = ym11Stamp(d.fg, 'MAX (5, 17)!', '#56D69B');

  /* Trig column vector & audio equaliser */
  const cTrig = ym11Card(d.fg, '**y = cos x  →  y = cos(x − 60°):**\n✓ **Translation by column vector (60, 0)**, written stacked  (NEVER say “shifted”!)\nMaximum **(0°, 1)** moves to **(60°, 1)**\nAudio EQ: volume **k f(t)** · octave **f(2t)** · delay **f(t − d)**', {
    w: 715, size: 25, stroke: YM11.teal, boldFill: '#FFE45C', tab: 'EDEXCEL WORDING', tabCol: '#0F766E',
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('shiftanim') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('refstr') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('tpwork') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('multistep') - 0.05, { conf: 'surd', cast: { surd: { x: 250, y: 435, s: 1.06, mood: 'smug' } } })
    .shot(at('trigword') - 0.05, { conf: 'bound', cast: { bound: { x: 250, y: 435, s: 1.06, mood: 'happy' } } });

  d.pop(cDisc, at('discshift') + 0.06, end('discshift') + 0.2, 765, 360);
  d.pop(trPanel, at('shiftanim') + 0.05, end('shiftanim') + 0.2, 770, 385);
  d.pop(matPanel, at('refstr') + 0.05, end('refstr') + 0.2, 770, 385);
  d.pop(tpSteps, at('tpwork') + 0.06, end('tpwork') + 0.2, 765, 375);
  d.pop(cBoss, at('multistep') + 0.06, end('multistep') + 0.2, 780, 315);
  d.pop(cTrig, at('trigword') + 0.06, end('trigword') + 0.25, 780, 360);

  return t => {
    d.upd(t);
    // Slide teal curve left by 4 units (-176 px) during first half of shiftanim
    const pSl = P(t, mid('shiftanim', 0.14), 0.9, ease);
    op(slideG, clamp(pSl * 2));
    tr(slideG, lerp(0, -176, pSl), 0);
    shiftArr.set(P(t, mid('shiftanim', 0.22), 0.55, easeOut));
    op(slideLbl, P(t, mid('shiftanim', 0.36), 0.25, linear));
    op(shiftTxt, P(t, mid('shiftanim', 0.30), 0.25, linear));
    // Reveal rose reflection across x-axis in second half
    const pFl = P(t, mid('shiftanim', 0.62), 0.55, pop);
    op(flipG, clamp(pFl * 2));

    // Progressive matrix rows
    mRows.forEach((rg, i) => {
      const t0 = mid('refstr', 0.06 + i * 0.12);
      op(rg, P(t, t0, 0.25, linear));
    });

    // Progressive tracking steps
    tpSteps.step(
      P(t, mid('tpwork', 0.16), 0.3, linear) +
      P(t, mid('tpwork', 0.48), 0.3, linear) +
      P(t, mid('tpwork', 0.74), 0.3, linear)
    );

    // Boss maximum stamp
    const showMax = t >= mid('multistep', 0.62) && t < end('multistep') + 0.2;
    if (showMax) {
      tr(stMax, 780, 505);
      stMax.set(P(t, mid('multistep', 0.62), 0.35, linear));
    } else op(stMax, 0);
  };
});
