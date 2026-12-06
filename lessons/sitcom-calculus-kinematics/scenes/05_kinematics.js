/* Scene 5: Kinematics: s -> v -> a & reversals.
   FLAGSHIP SHOWPIECE 2A: Animated S -> V -> A Differentiation Escalator ->
   SUVAT vs Calculus compare -> Edexcel kinematics vocabulary decoder ->
   FLAGSHIP SHOWPIECE 2B: Animated particle turnaround tracker for s = 8t - t^2 (0 <= t <= 6) comparing
   net displacement (12 m) vs total distance (20 m) -> cubic double-reversal worked example (28 m) -> rocket telemetry. */
scene('kinematics', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* FLAGSHIP SHOWPIECE 2A: S -> V -> A Differentiation Escalator */
  const esc = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, esc);
  T(esc, 0, -192, 'THE  S → V → A  DIFFERENTIATION ESCALATOR', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Step 1: Displacement s(t) (top-left)
  const tierS = G(esc);
  E('rect', { x: -335, y: -158, width: 316, height: 90, rx: 16, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3.5 }, tierS);
  T(tierS, -177, -118, 's(t)   DISPLACEMENT', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tierS, -177, -86, 'Position from O   (units: m)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Arrow 1: strictly inside the 48px gap (-68 -> -20)
  const escA1 = arrow(esc, -116, -64, -76, -24, { color: '#FFE45C', width: 5 });
  const escL1 = T(esc, -56, -38, 'd/dt  (differentiate)', { size: 19, weight: 800, fill: '#FFE45C' });

  // Step 2: Velocity v = ds/dt (middle)
  const tierV = G(esc);
  E('rect', { x: -165, y: -20, width: 336, height: 90, rx: 16, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3.5 }, tierV);
  T(tierV, 3, 20, 'v = ds/dt   VELOCITY', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tierV, 3, 52, 'Rate of change of s   (units: m/s)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Arrow 2: strictly inside the 48px gap (70 -> 118)
  const escA2 = arrow(esc, 72, 74, 112, 114, { color: '#FFE45C', width: 5 });
  const escL2 = T(esc, 130, 100, 'd/dt  (differentiate)', { size: 19, weight: 800, fill: '#FFE45C' });

  // Step 3: Acceleration a = dv/dt (bottom-right)
  const tierA = G(esc);
  E('rect', { x: 10, y: 118, width: 332, height: 90, rx: 16, fill: 'rgba(244,63,94,0.2)', stroke: '#FB7185', 'stroke-width': 3.5 }, tierA);
  T(tierA, 176, 158, 'a = dv/dt   ACCELERATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(tierA, 176, 190, 'Rate of change of v   (units: m/s²)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* SUVAT vs Calculus Compare */
  const cmpSuvat = ym11Compare(d.fg,
    { title: '✗ ILLEGAL SUVAT', body: 's = t³ − 6t² + 9t\nUsing **v = u + at**?\n\n**WRONG!** SUVAT works ONLY for constant acceleration!', col: YM11.bad },
    { title: '✓ USE CALCULUS', body: 'v = ds/dt = **3t² − 12t + 9**\na = dv/dt = **6t − 12**\n\nAcceleration **varies with t** — MUST differentiate!', col: YM11.good },
    { w: 740 }
  );

  /* Edexcel Kinematics Vocabulary Decoder */
  const vocSteps = ym11Steps(d.fg, 'DECODING EDEXCEL KINEMATICS VOCABULARY', [
    ['Initially', 'Set **t = 0**   (start of motion)'],
    ['At origin O', 'Set displacement **s = 0**'],
    ['Instant rest', 'Set velocity **v = ds/dt = 0**   (NOT s = 0, NOT a = 0!)'],
    ['Speed & Max', 'Speed = **|v| ≥ 0**  ·  Max s → **v = 0**  ·  Max v → **a = 0**'],
  ], { w: 760, stroke: YM11.gold });

  /* FLAGSHIP SHOWPIECE 2B: Particle Turnaround Tracker (s = 8t - t^2, 0 <= t <= 6) */
  const trk = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, trk);
  T(trk, 0, -192, 'THE REVERSAL TRAP:  s = 8t − t²   (0 ≤ t ≤ 6 s)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Number line axis: s in [0..16] mapped to x in [-285 .. +255] (scale = 33.75 px per metre)
  const sx = s => -285 + s * 33.75;
  E('line', { x1: -320, y1: 42, x2: 315, y2: 42, stroke: '#94A3B8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, trk);
  [0, 4, 8, 12, 16].forEach(m => {
    E('line', { x1: sx(m), y1: 33, x2: sx(m), y2: 51, stroke: '#CBD5E1', 'stroke-width': 2.5 }, trk);
    T(trk, sx(m), 76, `${m} m`, { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  });
  E('circle', { cx: sx(0), cy: 42, r: 7, fill: '#FFFFFF' }, trk);
  T(trk, sx(0), 102, 'O (t = 0)', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Leg 1 path (forward: s = 0 -> 16 along y = -18)
  const leg1 = E('path', {
    d: `M${sx(0)},-18 L${sx(16)},-18`,
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, trk);
  const leg1Lbl = T(trk, sx(5.6), -34, 'Leg 1: +16 m forward (t = 0 → 4 s)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // U-turn arc + Leg 2 path (reverse: s = 16 -> 12 along y = -76)
  const leg2 = E('path', {
    d: `M${sx(16)},-18 C${sx(16) + 44},-18 ${sx(16) + 44},-76 ${sx(16)},-76 L${sx(12)},-76`,
    fill: 'none', stroke: '#FB7185', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, trk);
  const leg2Lbl = T(trk, sx(13.2), -94, 'Leg 2: 4 m back (t = 4 → 6 s)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // Turnaround v = 0 beacon at s = 16 m (t = 4 s)
  const turnMark = G(trk);
  E('circle', { cx: sx(16) + 28, cy: -47, r: 10, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, turnMark);
  E('rect', { x: sx(16) - 86, y: -156, width: 184, height: 42, rx: 10, fill: '#DC2626', stroke: '#FFFFFF', 'stroke-width': 2 }, turnMark);
  T(turnMark, sx(16) + 6, -128, 'TURN: v = 0 (t = 4)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // End drop-line at s = 12 m (t = 6 s)
  const endMark = G(trk);
  E('line', { x1: sx(12), y1: -76, x2: sx(12), y2: 42, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, endMark);
  E('circle', { cx: sx(12), cy: 42, r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, endMark);
  T(endMark, sx(12), 102, 'End (t = 6)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Moving glowing particle dot
  const pDotHalo = E('circle', { cx: sx(0), cy: -18, r: 19, fill: glow('#FFE45C') }, trk);
  const pDot = E('circle', { cx: sx(0), cy: -18, r: 9, fill: '#FFE45C', stroke: '#0D1528', 'stroke-width': 2.5 }, trk);

  // Bottom comparison strip inside trk
  const trkBar = G(trk);
  E('rect', { x: -335, y: 122, width: 325, height: 86, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2.5 }, trkBar);
  T(trkBar, -172, 154, 'NET DISPLACEMENT', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(trkBar, -172, 190, 's(6) − s(0) = 12 m', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 10, y: 122, width: 325, height: 86, rx: 14, fill: 'rgba(136,19,55,0.42)', stroke: '#FFE45C', 'stroke-width': 2.5 }, trkBar);
  T(trkBar, 172, 154, 'TOTAL DISTANCE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trkBar, 172, 190, '16 + 4 = 20 m', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Cubic double-reversal worked example */
  const kinSteps = ym11Steps(d.fg, 'WORKED:  s = t³ − 9t² + 24t   (0 ≤ t ≤ 5 s)', [
    ['1. REST v=0', 'v = 3(t − 2)(t − 4) = 0   →   **t = 2 s,  4 s**'],
    ['2. ACCEL', 'a = 6t − 18   →   **−6 m/s²** (2s),  **+6 m/s²** (4s)'],
    ['3. STOPS s', 's(0)=**0**,  s(2)=**20**,  s(4)=**16**,  s(5)=**20**'],
    ['4. DISTANCE', '|20−0| + |16−20| + |20−16| = 20+4+4 = **28 m**'],
  ], { w: 760, stroke: YM11.violet });

  /* Rocket telemetry card */
  const rockCard = G(d.fg);
  E('rect', { x: -370, y: -170, width: 740, height: 340, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, rockCard);
  T(rockCard, 0, -124, 'REAL-WORLD: ROCKET TELEMETRY & RE-ENTRY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Simple sleek SVG rocket on left
  const rkt = G(rockCard); tr(rkt, -262, 18);
  E('path', { d: 'M0,-84 C24,-50 28,-10 26,44 L-26,44 C-28,-10 -24,-50 0,-84 Z', fill: '#E2E8F0', stroke: '#38BDF8', 'stroke-width': 3.5 }, rkt);
  E('polygon', { points: '-26,14 -52,52 -24,44', fill: '#EF4444' }, rkt);
  E('polygon', { points: '26,14 52,52 24,44', fill: '#EF4444' }, rkt);
  E('circle', { cx: 0, cy: -22, r: 12, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 3 }, rkt);
  const flame = E('path', { d: 'M-14,44 Q0,98 14,44 Z', fill: '#F59E0B' }, rkt);
  // Telemetry ladder on right
  T(rockCard, -168, -42, '• Radar tracks position:  **s(t)**  (m)', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8' });
  T(rockCard, -168, 16, '• Differentiate once → velocity:  **ds/dt**  (m/s)', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(rockCard, -168, 74, '• Differentiate twice → g-force:  **dv/dt**  (m/s²)', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FDA4AF' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('suvat') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'annoyed' } } })
    .shot(at('vocab') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 430, s: 1.05, mood: 'annoyed' } } })
    .shot(at('maxv') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('turn1') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('turn2') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('ex1') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('ex2') - 0.05, { set: 'room', cast: { surd: { x: 195, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('rocket') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(esc, at('ladder') + 0.05, end('ladder') + 0.2, 770, 385);
  d.pop(cmpSuvat, at('suvat') + 0.06, end('suvat') + 0.2, 765, 370);
  d.pop(vocSteps, at('vocab') + 0.06, end('maxv') + 0.2, 770, 380);
  d.pop(trk, at('turn1') + 0.05, end('turn2') + 0.2, 770, 385);
  d.pop(kinSteps, at('ex1') + 0.06, end('ex2') + 0.2, 765, 380);
  d.pop(rockCard, at('rocket') + 0.06, end('rocket') + 0.25, 765, 370);

  return t => {
    d.upd(t);

    // Escalator sequential reveal across ladder
    op(tierS, P(t, mid('ladder', 0.10), 0.3, pop));
    escA1.set(P(t, mid('ladder', 0.34), 0.35, easeOut));
    op(escL1, P(t, mid('ladder', 0.38), 0.25, linear));
    op(tierV, P(t, mid('ladder', 0.44), 0.3, pop));
    escA2.set(P(t, mid('ladder', 0.68), 0.35, easeOut));
    op(escL2, P(t, mid('ladder', 0.72), 0.25, linear));
    op(tierA, P(t, mid('ladder', 0.76), 0.3, pop));

    // Vocab steps across vocab + maxv
    vocSteps.step(
      P(t, mid('vocab', 0.12), 0.25, linear) +
      P(t, mid('vocab', 0.35), 0.25, linear) +
      P(t, mid('vocab', 0.62), 0.25, linear) +
      P(t, at('maxv') + 0.12, 0.3, linear)
    );

    // Particle Turnaround Tracker across turn1 + turn2
    const pLeg1 = P(t, at('turn1') + 0.15, Math.max(1.2, end('turn1') - at('turn1') - 0.1), ease);
    const pLeg2 = P(t, at('turn2') + 0.15, Math.max(1.0, (end('turn2') - at('turn2')) * 0.52), ease);
    attr(leg1, 'stroke-dashoffset', (1 - pLeg1).toFixed(4));
    op(leg1Lbl, P(t, mid('turn1', 0.25), 0.3, linear));
    op(turnMark, P(t, mid('turn1', 0.75), 0.35, pop));
    attr(leg2, 'stroke-dashoffset', (1 - pLeg2).toFixed(4));
    op(leg2Lbl, P(t, mid('turn2', 0.30), 0.3, linear));
    op(endMark, P(t, mid('turn2', 0.50), 0.3, linear));
    op(trkBar, P(t, mid('turn2', 0.55), 0.35, pop));

    // Particle dot coordinates along Leg 1 -> U-turn -> Leg 2
    let dotX, dotY;
    if (pLeg2 <= 0.001) {
      dotX = lerp(sx(0), sx(16), pLeg1);
      dotY = -18;
    } else if (pLeg2 < 0.35) {
      const a = lerp(Math.PI / 2, -Math.PI / 2, pLeg2 / 0.35);
      dotX = sx(16) + Math.cos(a) * 29;
      dotY = -47 + Math.sin(a) * 29;
    } else {
      dotX = lerp(sx(16), sx(12), (pLeg2 - 0.35) / 0.65);
      dotY = -76;
    }
    attr(pDot, 'cx', dotX); attr(pDot, 'cy', dotY);
    attr(pDotHalo, 'cx', dotX); attr(pDotHalo, 'cy', dotY);

    // Worked cubic steps across ex1 + ex2
    kinSteps.step(
      P(t, mid('ex1', 0.18), 0.3, linear) +
      P(t, mid('ex1', 0.62), 0.3, linear) +
      P(t, mid('ex2', 0.18), 0.3, linear) +
      P(t, mid('ex2', 0.56), 0.3, linear)
    );

    // Gentle rocket flicker
    const fl = 0.85 + 0.25 * wave(t, 0.25);
    tr(flame, 0, 0, `1 ${fl.toFixed(2)}`);
  };
});
