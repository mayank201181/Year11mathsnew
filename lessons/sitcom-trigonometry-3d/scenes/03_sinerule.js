/* Scene 3: Sine Rule & the obtuse trap.
   Sine vs Cosine Rule Selector -> twin formulas (unknown on top!) + height proof ->
   worked example finding side AC = 15.7 cm -> Bound sin 50 = sin 130 alert ->
   SHOWPIECE animated SSA swinging compass-arc triangle (QR = 9 cm swinging between acute R2 55.5 deg
   and obtuse R1 124.5 deg) -> worked obtuse solution 180 - 55.519 = 124.5 deg. */
scene('sinerule', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('grad'); d.who('bound'); d.who('surd');

  /* Panel 1: Sine Rule Decision Selector */
  const sel = ep7RuleSelector(d.fg, 'sine');

  /* Panel 2: Twin Sine Rule Formulas + Height Proof */
  const formP = G(d.fg);
  E('rect', { x: -370, y: -215, width: 740, height: 430, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, formP);
  T(formP, 0, -172, 'THE SINE RULE · PUT THE UNKNOWN ON TOP', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Side box
  E('rect', { x: -340, y: -130, width: 325, height: 156, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, formP);
  T(formP, -178, -94, 'FINDING A SIDE', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ep7Frac(formP, -262, -32, 'a', 'sin A', { size: 25, fill: '#FFFFFF', numFill: '#FFE45C' });
  T(formP, -196, -24, '=', { size: 28, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  ep7Frac(formP, -130, -32, 'b', 'sin B', { size: 25, fill: '#FFFFFF', numFill: '#FFE45C' });
  // Angle box
  E('rect', { x: 15, y: -130, width: 325, height: 156, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 3 }, formP);
  T(formP, 178, -94, 'FINDING AN ANGLE', { size: 21, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  ep7Frac(formP, 96, -32, 'sin A', 'a', { size: 25, fill: '#FFFFFF', numFill: '#FFE45C' });
  T(formP, 166, -24, '=', { size: 28, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  ep7Frac(formP, 236, -32, 'sin B', 'b', { size: 25, fill: '#FFFFFF', numFill: '#FFE45C' });
  // Why it works strip
  E('rect', { x: -340, y: 54, width: 680, height: 126, rx: 16, fill: 'rgba(30,41,59,0.88)', stroke: '#56D69B', 'stroke-width': 2.5 }, formP);
  T(formP, 0, 96, 'Why it works:  h = b sin A = a sin B  →  a / sin A = b / sin B', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(formP, 0, 142, 'Used in GPS triangulation & river surveying', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* Panel 3: Worked Side Example (ABC: 42 deg, 73 deg, BC = 11 cm -> AC = 15.7 cm) */
  const sideP = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.teal, 'stroke-width': 4 }, sideP);
  T(sideP, 0, -182, 'WORKED EXAMPLE · FINDING A MISSING SIDE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Triangle ABC on left
  E('polygon', { points: '-310,95 -55,95 -125,-95', fill: 'rgba(20,184,166,0.18)', stroke: '#14B8A6', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, sideP);
  T(sideP, -328, 102, 'A', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(sideP, -42, 102, 'B', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(sideP, -125, -108, 'C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sideP, -278, 84, '42°', { size: 21, weight: 800, fill: '#FFE45C' });
  T(sideP, -102, 84, '73°', { size: 21, weight: 800, fill: '#38BDF8' });
  T(sideP, -66, -2, '11 cm', { size: 22, weight: 800, fill: '#FFE45C' });
  T(sideP, -242, -8, 'b = ?', { size: 23, weight: 800, anchor: 'end', fill: '#38BDF8' });
  // Opposite pair arrows
  arrow(sideP, -252, 66, -98, 6, { color: '#FFE45C', width: 3.5, head: 12 });
  arrow(sideP, -98, 62, -206, 6, { color: '#38BDF8', width: 3.5, head: 12 });
  // Steps on right
  const sStep1 = G(sideP); tr(sStep1, 175, -52);
  E('rect', { x: -165, y: -58, width: 330, height: 116, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sStep1);
  T(sStep1, 0, -20, '1. Unknown b on top:', { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(sStep1, 0, 26, 'b / sin 73° = 11 / sin 42°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sStep2 = G(sideP); tr(sStep2, 175, 92);
  E('rect', { x: -165, y: -62, width: 330, height: 134, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#56D69B', 'stroke-width': 3 }, sStep2);
  T(sStep2, 0, -24, '2. Multiply by sin 73°:', { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(sStep2, 0, 14, 'b = 11 sin 73° ÷ sin 42°', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sStep2, 0, 52, '= 15.72… = 15.7 cm (1 d.p.)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Panel 4: Bound confessional — sin 50 = sin 130 */
  const ambCard = ym11Card(d.fg, '**sin 50° = 0.7660…**   AND   **sin 130° = 0.7660…**\nIdentity: **sin(180° − θ) = sin θ**\nEvery sine **< 1** hides an **acute θ** AND an **obtuse 180° − θ**!', {
    w: 670, size: 28, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'AMBIGUOUS CASE', tabCol: '#BE123C',
  });
  const stAcuteOnly = ym11Stamp(d.fg, 'sin⁻¹ ONLY ACUTE!', '#FF6B6B');

  /* SHOWPIECE PANEL 5: Swinging SSA Compass-Arc Triangle (PQR, PQ=14, QR=9, P=32) */
  const ssaPanel = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.rose, 'stroke-width': 4 }, ssaPanel);
  T(ssaPanel, 0, -188, 'THE OBTUSE AMBIGUOUS CASE · SWINGING COMPASS ARC', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Base line y = 84; P = (-340, 84); Q = (-85, -82) (approx 33 deg); PQ = 304 px -> QR (9/14) = 196 px
  // Distance Q to base = 166; dx = sqrt(196^2 - 166^2) = 104 px
  // R1 (obtuse) = (-189, 84); R2 (acute) = (19, 84)
  E('line', { x1: -350, y1: 84, x2: 96, y2: 84, stroke: '#94A3B8', 'stroke-width': 3 }, ssaPanel);
  // Dashed compass arc centred at Q(-85, -82), radius 196
  E('path', { d: 'M-215,65 A196,196 0 0 0 45,65', fill: 'none', stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, ssaPanel);
  // Fixed side PQ
  E('line', { x1: -340, y1: 84, x2: -85, y2: -82, stroke: '#FFFFFF', 'stroke-width': 4 }, ssaPanel);
  // Ghost acute triangle QR2 (blue dashed)
  E('line', { x1: -85, y1: -82, x2: 19, y2: 84, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 5', opacity: 0.75 }, ssaPanel);
  // Ghost obtuse triangle QR1 (red dashed)
  E('line', { x1: -85, y1: -82, x2: -189, y2: 84, stroke: '#F06A8A', 'stroke-width': 3, 'stroke-dasharray': '8 5', opacity: 0.75 }, ssaPanel);
  // Animated swinging arm from Q(-85, -82)
  const swingArm = E('line', { x1: -85, y1: -82, x2: 19, y2: 84, stroke: '#FFE45C', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, ssaPanel);
  const swingTip = E('circle', { cx: 19, cy: 84, r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, ssaPanel);
  // Vertices & labels
  T(ssaPanel, -356, 92, 'P', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(ssaPanel, -85, -96, 'Q', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ssaPanel, -296, 76, '32°', { size: 20, weight: 800, fill: '#FFE45C' });
  T(ssaPanel, -236, -12, '14 cm', { size: 21, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  T(ssaPanel, -168, -4, '9 cm', { size: 20, weight: 800, anchor: 'end', fill: '#F06A8A' });
  T(ssaPanel, -12, 2, '9 cm', { size: 20, weight: 800, anchor: 'start', fill: '#38BDF8' });
  T(ssaPanel, -189, 116, 'R₁ (obtuse)', { size: 19, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(ssaPanel, 19, 116, 'R₂ (acute)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ssaPanel, -206, 72, '124.5°', { size: 18, weight: 800, anchor: 'end', fill: '#F06A8A' });
  T(ssaPanel, -24, 72, '55.5°', { size: 18, weight: 800, anchor: 'end', fill: '#38BDF8' });

  // Worked steps panel on right side of ssaPanel (x: 112..358)
  const obtSteps = G(ssaPanel);
  E('rect', { x: 112, y: -144, width: 246, height: 284, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#F06A8A', 'stroke-width': 3 }, obtSteps);
  T(obtSteps, 235, -108, 'OBTUSE CHECK', { size: 20, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  const oL1 = T(obtSteps, 235, -62, 'sin R / 14 = sin 32° / 9', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const oL2 = T(obtSteps, 235, -18, 'sin R = 0.8243…', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const oL3 = T(obtSteps, 235, 26, 'Acute = 55.519…°', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const oL4 = T(obtSteps, 235, 72, '180° − 55.519…°', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const oL5 = T(obtSteps, 235, 116, '= 124.5° (1 d.p.)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom bar
  T(ssaPanel, 0, 184, 'Scan the question for “obtuse” → ALWAYS compute 180° − θ!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('form') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('side1') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('ambig1') - 0.05, { conf: 'bound', cast: { bound: { x: 255, y: 435, s: 1.08, mood: 'annoyed' } } })
    .shot(at('ambig2') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'neutral' } } })
    .shot(at('obt1') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'annoyed' } } })
    .shot(at('obt2') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } });

  d.pop(sel, at('choose') + 0.05, end('choose') + 0.2, 770, 385);
  d.pop(formP, at('form') + 0.05, end('form') + 0.2, 770, 385);
  d.pop(sideP, at('side1') + 0.05, end('side2') + 0.2, 770, 385);
  d.pop(ambCard, at('ambig1') + 0.06, end('ambig1') + 0.2, 785, 315);
  d.pop(ssaPanel, at('ambig2') + 0.05, end('obt2') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    sel.oppArr.set(P(t, mid('choose', 0.2), 0.5, easeOut));

    op(sStep1, P(t, mid('side1', 0.4), 0.3, linear));
    op(sStep2, P(t, at('side2') + 0.08, 0.35, pop));

    const showSt = t >= mid('ambig1', 0.5) && t < end('ambig1') + 0.2;
    if (showSt) {
      tr(stAcuteOnly, 785, 505);
      stAcuteOnly.set(P(t, mid('ambig1', 0.5), 0.35, linear));
    } else op(stAcuteOnly, 0);

    // Animate swinging 9 cm compass arm along circle centred at Q(-85, -82), R = 196
    const aR2 = Math.atan2(166, 104), aR1 = Math.atan2(166, -104);
    let ang = aR1;
    if (t < at('obt1')) {
      const f = wave(t - at('ambig2'), 2.8);
      ang = lerp(aR2, aR1, f);
    } else {
      ang = lerp(aR2, aR1, P(t, at('obt1'), 0.65, ease));
    }
    const tx = -85 + Math.cos(ang) * 196;
    const ty = -82 + Math.sin(ang) * 196;
    attr(swingArm, 'x2', tx); attr(swingArm, 'y2', ty);
    attr(swingTip, 'cx', tx); attr(swingTip, 'cy', ty);

    op(obtSteps, P(t, at('obt1') + 0.05, 0.35, linear));
    op(oL1, P(t, mid('obt1', 0.45), 0.3, linear));
    op(oL2, P(t, at('obt2') + 0.05, 0.25, linear));
    op(oL3, P(t, mid('obt2', 0.28), 0.25, linear));
    op(oL4, P(t, mid('obt2', 0.45), 0.25, linear));
    op(oL5, P(t, mid('obt2', 0.62), 0.28, pop));
  };
});
