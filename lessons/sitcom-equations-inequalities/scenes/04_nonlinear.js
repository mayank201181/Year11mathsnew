/* Scene 4: Linear-quadratic simultaneous equations.
   Always substitution (GPS radar line-circle) -> 5-step Grade 9 routine on y = 2x - 1 & x² + y² = 29
   -> explicit linear pairing -> SHOWPIECE animated Circle-Line Coordinate Explorer (busted fake point
   (-2, +5) + live gliding line Secant Δ>0 -> Tangent Δ=0 -> Miss Δ<0) -> first-quadrant example. */
scene('nonlinear', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad');

  /* 1. Always Substitution + GPS/Radar context */
  const cSub = ym11Card(d.fg, '**Linear + Non-linear (x², xy, y²):**\nElimination fails — **ALWAYS use substitution!** (5-mark Grade 8–9)\n**Real world:** Air-traffic radar finds where flight path **y = mx + c** enters and exits circular zone **x² + y² = r²**!', {
    w: 710, size: 26, stroke: YM11.sky, boldFill: '#FFE45C', tab: 'GRADE 8–9 STAPLE', tabCol: '#0284C7',
  });

  /* 2. 5-step Grade 9 routine */
  const cSteps = ym11Steps(d.fg, 'GRADE 9 ROUTINE:  y = 2x − 1  &  x² + y² = 29', [
    ['1. LINEAR', 'Isolate easiest letter in **linear** eq: **y = 2x − 1**'],
    ['2. SUB IN', 'Use brackets in circle: **x² + (2x − 1)² = 29**'],
    ['3. FOIL!', '(2x − 1)² = **4x² − 4x + 1**  (NEVER 4x² + 1!)'],
    ['4. SOLVE', '**5x² − 4x − 28 = 0**  ⇒  **x = 2.8** or **x = −2**'],
  ], { w: 760, stroke: YM11.gold });

  /* 3. Explicit linear pairing */
  const cPair = ym11Card(d.fg, '**Step 5 — Substitute each x into the LINEAR equation:**\n• When **x = 2.8**:  y = 2(2.8) − 1 = **4.6**  →  **(2.8, 4.6)**\n• When **x = −2**:  y = 2(−2) − 1 = **−5**  →  **(−2, −5)**\nNever leave x₁, x₂ and y₁, y₂ as an unsorted pile!', {
    w: 710, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B', tab: 'PAIR EXPLICITLY', tabCol: '#15803D',
  });

  /* 4. SHOWPIECE: Animated Circle-Line Explorer (fake point bust + sliding tangent demo) */
  const expPanel = G(d.fg);
  E('rect', { x: -385, y: -242, width: 770, height: 484, rx: 22, fill: 'rgba(13,21,40,0.97)', stroke: YM11.violet, 'stroke-width': 4 }, expPanel);
  const expHead = T(expPanel, 0, -198, 'CIRCLE  x² + y² = 29   &   LINE  y = 2x − 1', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate box on left: x in [-360, -10], y in [-162, 192]
  const ox = -185, oy = 15, sc = 24;
  const cx = x => ox + x * sc;
  const cy = y => oy - y * sc;
  E('rect', { x: -360, y: -162, width: 350, height: 354, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#334155', 'stroke-width': 2 }, expPanel);
  // Clip path for plotted curves inside coordinate box
  const clipId = 'ep3circclip';
  const cp = E('clipPath', { id: clipId }, defs());
  E('rect', { x: -358, y: -160, width: 346, height: 350, rx: 12 }, cp);
  const plotG = G(expPanel, { 'clip-path': `url(#${clipId})` });
  // Axes
  E('line', { x1: -356, y1: oy, x2: -14, y2: oy, stroke: '#64748B', 'stroke-width': 2.5 }, plotG);
  E('line', { x1: ox, y1: -158, x2: ox, y2: 188, stroke: '#64748B', 'stroke-width': 2.5 }, plotG);
  T(plotG, -20, oy - 8, 'x', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(plotG, ox + 10, -140, 'y', { size: 17, weight: 700, fill: '#94A3B8', font: FB });
  // Circle x² + y² = 29 (radius = sqrt(29) ≈ 5.385)
  const radPx = Math.sqrt(29) * sc;
  E('circle', { cx: ox, cy: oy, r: radPx, fill: 'rgba(167,139,250,0.08)', stroke: '#A78BFA', 'stroke-width': 4 }, plotG);
  // Gliding line y = 2x + k (default k = -1)
  const glideLine = E('line', { x1: cx(-8), y1: cy(-17), x2: cx(8), y2: cy(15), stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, plotG);

  // True intersection dots for k = -1: (2.8, 4.6) and (-2, -5)
  const pt1 = G(plotG); tr(pt1, cx(2.8), cy(4.6));
  E('circle', { r: 16, fill: glow('#56D69B') }, pt1);
  E('circle', { r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, pt1);
  T(pt1, 10, 20, '(2.8, 4.6)', { size: 17, weight: 800, fill: '#56D69B' });

  const pt2 = G(plotG); tr(pt2, cx(-2), cy(-5));
  E('circle', { r: 16, fill: glow('#56D69B') }, pt2);
  E('circle', { r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, pt2);
  T(pt2, 12, 6, '(−2, −5)', { size: 17, weight: 800, fill: '#56D69B' });

  // Fake ghost point (-2, +5) during `fakept`
  const fakeG = G(plotG);
  E('line', { x1: cx(-2), y1: cy(-5), x2: cx(-2), y2: cy(5), stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, fakeG);
  const fakeX = cross(fakeG, 10, '#EF4444'); tr(fakeX, cx(-2), cy(5));
  T(fakeG, cx(-2) + 8, cy(5) - 22, '✗ (−2, +5) FAKE!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Exact tangent point for y = 2x + sqrt(145): (-4.817, 2.408)
  const tanPt = G(plotG); tr(tanPt, cx(-4.817), cy(2.408));
  E('circle', { r: 22, fill: glow('#FFE45C') }, tanPt);
  E('circle', { r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, tanPt);
  T(tanPt, 14, -10, 'TANGENT!', { size: 17, weight: 800, fill: '#FFE45C' });

  // Right info pane: swaps cleanly between fake-point explanation and 3-case discriminant readout
  const infoFake = G(expPanel); tr(infoFake, 185, 10);
  E('rect', { x: -175, y: -158, width: 350, height: 325, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#EF4444', 'stroke-width': 3 }, infoFake);
  T(infoFake, 0, -118, 'WHY NOT THE CIRCLE?', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(infoFake, 0, -70, '(−2)² + y² = 29', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(infoFake, 0, -32, 'y² = 25  ⇒  y = ±5', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(infoFake, 0, 18, '(−2, +5) lies on circle,', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(infoFake, 0, 48, 'NOT on y = 2x − 1!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -152, y: 84, width: 304, height: 58, rx: 12, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 2.5 }, infoFake);
  T(infoFake, 0, 120, 'Sub into LINEAR only ✔', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const infoTan = G(expPanel); tr(infoTan, 185, 10);
  E('rect', { x: -175, y: -158, width: 350, height: 325, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: YM11.sky, 'stroke-width': 3 }, infoTan);
  T(infoTan, 0, -120, 'LINE × CURVE (Δ)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tanRows = [
    ['Δ > 0', 'Secant (2 pts)', '#56D69B', -58],
    ['Δ = 0', 'Tangent (1 pt)', '#FFE45C', 28],
    ['Δ < 0', 'Misses (0 pts)', '#F06A8A', 114],
  ].map(([k, desc, col, ry]) => {
    const rg = G(infoTan); tr(rg, 0, ry);
    const box = E('rect', { x: -152, y: -32, width: 304, height: 66, rx: 12, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -132, 8, k, { size: 24, weight: 800, fill: col });
    T(rg, -32, 8, desc, { size: 21, weight: 700, fill: '#FFFFFF', font: FB });
    return { rg, box };
  });

  /* 5. First-quadrant example */
  const cQuad = ym11Steps(d.fg, 'FIRST QUADRANT:  y = x + 2  &  x² + y² = 20', [
    ['SUB IN', 'x² + (x + 2)² = 20  ⇒  **2x² + 4x − 16 = 0**'],
    ['FACTOR', 'x² + 2x − 8 = 0  ⇒  **(x + 4)(x − 2) = 0**'],
    ['x, y > 0', 'First quadrant: **x = 2**,  y = 2 + 2 = **4**  ⇒  **(2, 4)** ✔'],
  ], { w: 750, stroke: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('step12') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('step34') - 0.05, { conf: 'surd', cast: { surd: { x: 245, y: 435, s: 1.05, mood: 'annoyed' } } })
    .shot(at('pairlin') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('fakept') - 0.05, { set: 'stage', cast: { grad: { x: 178, y: 485, s: 0.88, mood: 'annoyed' } } })
    .shot(at('tangent') - 0.05, { set: 'stage', cast: { grad: { x: 178, y: 485, s: 0.88, mood: 'smug' } } })
    .shot(at('quadex') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.94, mood: 'happy' } } });

  d.pop(cSub, at('subonly') + 0.06, end('subonly') + 0.2, 775, 365);
  d.pop(cSteps, at('step12') + 0.06, end('step34') + 0.2, 775, 375);
  d.pop(cPair, at('pairlin') + 0.06, end('pairlin') + 0.2, 775, 365);
  d.pop(expPanel, at('fakept') + 0.05, end('tangent') + 0.22, 775, 385);
  d.pop(cQuad, at('quadex') + 0.06, end('quadex') + 0.25, 775, 370);

  return t => {
    d.upd(t);

    if (t < at('step34')) {
      cSteps.step(P(t, mid('step12', 0.28), 0.3, linear) + P(t, mid('step12', 0.62), 0.3, linear));
    } else {
      cSteps.step(2 + P(t, mid('step34', 0.14), 0.3, linear) + P(t, mid('step34', 0.56), 0.3, linear));
    }

    // Circle-Line Explorer state
    const inTan = t >= at('tangent') - 0.04;
    op(infoFake, inTan ? 0 : 1);
    op(infoTan, inTan ? 1 : 0);
    setText(expHead, inTan ? 'INTERSECTIONS & TANGENCY  (Δ = b² − 4ac)' : 'CIRCLE  x² + y² = 29   &   LINE  y = 2x − 1');

    if (!inTan) {
      // Static y = 2x - 1 showing true points + fake ghost point (-2, +5)
      attr(glideLine, 'x1', cx(-8)); attr(glideLine, 'y1', cy(-17));
      attr(glideLine, 'x2', cx(8));  attr(glideLine, 'y2', cy(15));
      attr(glideLine, 'stroke', '#38BDF8');
      op(pt1, 1); op(pt2, 1);
      op(fakeG, P(t, mid('fakept', 0.38), 0.35, pop));
      op(tanPt, 0);
    } else {
      op(fakeG, 0);
      // Glide intercept k from -1 (secant) -> 12.042 (tangent) -> 15.2 (miss)
      const p1 = P(t, mid('tangent', 0.25), 0.75, ease);
      const p2 = P(t, mid('tangent', 0.78), 0.75, ease);
      const k = lerp(lerp(-1, 12.042, p1), 15.2, p2);
      attr(glideLine, 'x1', cx(-10)); attr(glideLine, 'y1', cy(-20 + k));
      attr(glideLine, 'x2', cx(10));  attr(glideLine, 'y2', cy(20 + k));
      const mode = p1 < 0.5 ? 0 : (p2 < 0.5 ? 1 : 2);
      attr(glideLine, 'stroke', mode === 0 ? '#56D69B' : (mode === 1 ? '#FFE45C' : '#F06A8A'));
      op(pt1, 1 - clamp(p1 * 3));
      op(pt2, 1 - clamp(p1 * 3));
      op(tanPt, p1 > 0.78 && p2 < 0.28 ? 1 : 0);
      tanRows.forEach((tr_, idx) => {
        attr(tr_.box, 'fill', idx === mode ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.85)');
        attr(tr_.box, 'stroke-width', idx === mode ? 4 : 2);
      });
    }

    cQuad.step(
      P(t, mid('quadex', 0.20), 0.3, linear) +
      P(t, mid('quadex', 0.48), 0.3, linear) +
      P(t, mid('quadex', 0.74), 0.3, linear)
    );
  };
});
