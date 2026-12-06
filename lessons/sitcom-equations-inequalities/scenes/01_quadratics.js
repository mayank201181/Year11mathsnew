/* Scene 1: Quadratics & disguised quadratics.
   Zero-Product Property -> 3 core methods -> factorising 2x² - 7x - 15 = 0 ->
   quadratic formula 2x² - 5x - 6 = 0 + (-b)² trap -> SHOWPIECE animated 3-panel discriminant
   parabola explorer -> disguised quadratics (u = x², u = sqrt(x)) & context filter. */
scene('quadratics', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* 1. Zero-Product Property comparison */
  const cZero = ym11Compare(d.fg,
    { title: '✗ DIVIDE BY x', body: 'x² = 5x\n÷ x → **x = 5** only\nLoses **x = 0**!' },
    { title: '✓ FACTOR TO ZERO', body: 'x² − 5x = 0\n**x(x − 5) = 0**\n**x = 0** or **x = 5** ✔' },
    { w: 720 }
  );
  const cZpp = ep3Pill(d.fg, 'Zero-Product Property:  AB = 0  ⇒  A = 0  or  B = 0', { size: 23, stroke: YM11.gold });

  /* 2. Three core methods */
  const cMethods = ym11Steps(d.fg, 'SOLVING  ax² + bx + c = 0  (3 CORE METHODS)', [
    ['1. FACTOR', 'Zero-product **AB = 0** — check first (exact)'],
    ['2. SQUARE', '**a(x + p)² + q = 0**, take **±√** (exact surds)'],
    ['3. FORMULA', '**x = (−b ± √(b² − 4ac)) ÷ 2a**  (3 s.f.)'],
  ], { w: 740, stroke: YM11.sky });

  /* 3. Factorising 2x² - 7x - 15 = 0 */
  const cFac = ym11Steps(d.fg, 'WORKED EXAMPLE:  2x² − 7x − 15 = 0', [
    ['ac = −30', 'a = 2, b = −7, c = −15  →  split **−10** and **+3**'],
    ['GROUP', '2x(x − 5) + 3(x − 5) = **(2x + 3)(x − 5) = 0**'],
    ['ROOTS', '2x + 3 = 0  or  x − 5 = 0  ⇒  **x = −1.5** or **x = 5**'],
  ], { w: 750, stroke: '#56D69B' });

  /* 4. Quadratic formula 2x² - 5x - 6 = 0 + calculator trap */
  const cForm = ym11Steps(d.fg, '4MA1 FORMULA:  2x² − 5x − 6 = 0  (3 s.f.)', [
    ['a, b, c', 'a = 2,  **b = −5**,  **c = −6**  (keep signs!)'],
    ['SUB (M1)', 'x = **(−(−5) ± √((−5)² − 4(2)(−6))) / 4**'],
    ['ROOT Δ', '25 + 48 = **73**  →  x = **(5 ± √73) ÷ 4**'],
    ['3 S.F.', '**x = 3.39**  or  **x = −0.886**  ✔'],
  ], { w: 760, stroke: YM11.gold });
  const stampZero = ym11Stamp(d.fg, '0 MARKS IF BARE!', '#EF4444');
  const cTrapB = ym11Card(d.fg, '**Calculator −b² trap:**\n✗  −7² = **−49**   (squares 7, then negates!)\n✓  **(−7)² = +49**   (ALWAYS bracket negative b!)', {
    w: 690, size: 25, stroke: YM11.violet, boldFill: '#56D69B', tab: 'SIGN GUARD', tabCol: '#6D28D9',
  });

  /* 5. SHOWPIECE: Animated 3-Panel Discriminant Explorer */
  const discPanel = G(d.fg);
  E('rect', { x: -380, y: -230, width: 760, height: 460, rx: 22, fill: 'rgba(13,21,40,0.97)', stroke: YM11.sky, 'stroke-width': 4 }, discPanel);
  T(discPanel, 0, -184, 'DISCRIMINANT  Δ = b² − 4ac  (y = ax² + bx + c)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dCards = [
    { cx: -242, col: '#38BDF8', lbl: 'Δ > 0', sub: '2 distinct roots', cap: 'Crosses x-axis twice', dy: 46, k: 0.020, roots: [-48, 48] },
    { cx: 0,    col: '#A78BFA', lbl: 'Δ = 0', sub: '1 repeated root',  cap: 'Touches (tangent)',    dy: 0,  k: 0.020, roots: [0] },
    { cx: 242,  col: '#2DD4BF', lbl: 'Δ < 0', sub: '0 real roots',     cap: 'Misses x-axis',        dy: -28, k: 0.018, roots: [] },
  ].map(cfg => {
    const pg = G(discPanel); tr(pg, cfg.cx, 10);
    E('rect', { x: -112, y: -158, width: 224, height: 325, rx: 14, fill: 'rgba(30,41,59,0.82)', stroke: cfg.col, 'stroke-width': 2.5 }, pg);
    T(pg, 0, -122, cfg.lbl, { size: 26, weight: 800, anchor: 'middle', fill: cfg.col });
    // x-axis at y = 32
    E('line', { x1: -92, y1: 32, x2: 92, y2: 32, stroke: '#94A3B8', 'stroke-width': 3 }, pg);
    T(pg, 88, 22, 'x', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
    // U-shaped parabola: vertex at (0, 32 + dy), opening upward (smaller y in SVG)
    const pts = [];
    for (let i = -80; i <= 80; i += 8) {
      const yy = (32 + cfg.dy) - cfg.k * i * i;
      if (yy >= -96 && yy <= 92) pts.push([i, yy]);
    }
    const curve = E('path', {
      d: openPath(pts), fill: 'none', stroke: cfg.col, 'stroke-width': 5,
      'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
    }, pg);
    const rDots = cfg.roots.map(rx => {
      const dg = G(pg); tr(dg, rx, 32);
      E('circle', { r: 16, fill: glow(cfg.roots.length === 1 ? '#FFE45C' : '#FF6B6B') }, dg);
      E('circle', { r: 7, fill: cfg.roots.length === 1 ? '#FFE45C' : '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, dg);
      return dg;
    });
    T(pg, 0, 118, cfg.sub, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(pg, 0, 146, cfg.cap, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { pg, curve, rDots };
  });

  /* 6. Disguised quadratics & context models */
  const cDisg = ym11Steps(d.fg, 'DISGUISED QUADRATIC:  x⁴ − 13x² + 36 = 0', [
    ['LET u = x²', '**u² − 13u + 36 = 0**  →  **(u − 4)(u − 9) = 0**'],
    ['SOLVE u', '**u = 4**   or   **u = 9**'],
    ['UNDO SUB', 'x² = 4 or 9  ⇒  **x = ±2**  or  **x = ±3**  (4 roots!)'],
  ], { w: 750, stroke: YM11.violet });
  const cCtx = ym11Card(d.fg, '**Another substitution:**  x − 7√x + 12 = 0  (let **u = √x**)\n(u − 3)(u − 4) = 0  ⇒  u = 3, 4  ⇒  **x = 9** or **x = 16**\n**Context models** (area, Pythagoras, kinematics): reject **x ≤ 0**!', {
    w: 710, size: 25, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'CONTEXT CHECK', tabCol: '#BE123C',
  });

  /* shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('threeways') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('facex') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('formex') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'neutral' } } })
    .shot(at('formans') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.05, mood: 'annoyed' } } })
    .shot(at('discrim') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 485, s: 0.92, mood: 'smug' } } })
    .shot(at('disguised') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('context') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.05, mood: 'happy' } } });

  d.pop(cZero, at('zeroprod') + 0.06, end('zeroprod') + 0.2, 775, 320);
  d.pop(cZpp, mid('zeroprod', 0.42), end('zeroprod') + 0.2, 775, 510);
  d.pop(cMethods, at('threeways') + 0.06, end('threeways') + 0.2, 775, 370);
  d.pop(cFac, at('facex') + 0.06, end('facex') + 0.2, 775, 370);
  d.pop(cForm, at('formex') + 0.06, mid('formans', 0.52), 775, 365);
  d.pop(cTrapB, mid('formans', 0.54), end('formans') + 0.2, 785, 365);
  d.pop(discPanel, at('discrim') + 0.05, end('discrim') + 0.22, 775, 385);
  d.pop(cDisg, at('disguised') + 0.06, end('disguised') + 0.2, 775, 370);
  d.pop(cCtx, at('context') + 0.06, end('context') + 0.25, 785, 370);

  return t => {
    d.upd(t);

    cMethods.step(
      P(t, mid('threeways', 0.08), 0.3, linear) +
      P(t, mid('threeways', 0.30), 0.3, linear) +
      P(t, mid('threeways', 0.62), 0.3, linear)
    );
    cFac.step(
      P(t, mid('facex', 0.12), 0.3, linear) +
      P(t, mid('facex', 0.46), 0.3, linear) +
      P(t, mid('facex', 0.72), 0.3, linear)
    );

    if (t < at('formans')) {
      cForm.step(P(t, mid('formex', 0.22), 0.3, linear) + P(t, mid('formex', 0.52), 0.3, linear));
    } else {
      cForm.step(2 + P(t, mid('formans', 0.05), 0.25, linear) + P(t, mid('formans', 0.28), 0.25, linear));
    }

    const showZero = t >= mid('formex', 0.72) && t < at('formans') - 0.04;
    if (showZero) {
      tr(stampZero, 775, 560, 0.76);
      stampZero.set(P(t, mid('formex', 0.72), 0.3, linear));
    } else op(stampZero, 0);

    // Animate 3 discriminant panels sequentially during `discrim`
    dCards.forEach((dc, idx) => {
      const f0 = 0.22 + idx * 0.24;
      const pDraw = P(t, mid('discrim', f0), 0.55, easeOut);
      op(dc.pg, clamp(P(t, mid('discrim', f0 - 0.08), 0.25, linear)));
      attr(dc.curve, 'stroke-dashoffset', 1 - pDraw);
      dc.rDots.forEach(rd => op(rd, P(t, mid('discrim', f0 + 0.10), 0.25, pop)));
    });

    cDisg.step(
      P(t, mid('disguised', 0.22), 0.3, linear) +
      P(t, mid('disguised', 0.52), 0.3, linear) +
      P(t, mid('disguised', 0.76), 0.3, linear)
    );
  };
});
